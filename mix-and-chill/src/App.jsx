import { useCallback, useEffect, useRef, useState } from 'react'
import {
  getCocktailDetailsById,
  searchCocktailsByName,
} from './api/cocktailDb.js'
import {
  AlchemyOrnament,
  CollectionFeedback,
  DrinkCard,
  FavoritesDialog,
  HeroSection,
  SearchDialog,
  OccasionSection,
  RecipeDialog,
  SiteHeader,
} from './HomeSections.jsx'
import { classifyAlcoholStatus } from './alcoholStatus.js'
import { occasions } from './occasions.js'
import { nonAlcoholicThemes } from './nonAlcoholicThemes.js'
import './App.css'
import CocktailQuiz from './CocktailQuiz.jsx'

const INITIAL_COLLECTION = {
  items: [],
  status: 'loading',
  errorMessage: '',
}

const FAVORITES_STORAGE_KEY = 'mix-and-chill:favorites'

const OCCASION_RESULT_TITLES = {
  birthday: 'Elixiere für deinen Ehrentag',
  'summer-party': 'Elixiere der Sommernacht',
  halloween: 'Elixiere der dunklen Nacht',
  christmas: 'Winterzauber im Glas',
  'new-years-eve': 'Magie um Mitternacht',
  'children-birthday': 'Zaubertränke für kleine Alchemisten',
  'garden-party': 'Elixiere aus dem Zaubergarten',
  'cocktail-evening': 'Elixiere der goldenen Stunde',
  'romantic-evening': 'Elixiere der Leidenschaft',
  brunch: 'Elixiere im Morgenlicht',
}

function isStoredDrink(drink) {
  return (
    drink &&
    typeof drink === 'object' &&
    typeof drink.id === 'string' &&
    typeof drink.name === 'string' &&
    (drink.imageUrl === null || typeof drink.imageUrl === 'string')
  )
}

function loadStoredFavorites() {
  try {
    const storedFavorites = window.localStorage.getItem(FAVORITES_STORAGE_KEY)

    if (storedFavorites === null) {
      return { items: [], errorMessage: '' }
    }

    const parsedFavorites = JSON.parse(storedFavorites)

    if (!Array.isArray(parsedFavorites)) {
      throw new TypeError('Stored favorites must be an array.')
    }

    const items = parsedFavorites.filter(isStoredDrink)

    if (items.length !== parsedFavorites.length) {
      return {
        items,
        errorMessage: 'Einige gespeicherte Favoriten konnten nicht geladen werden.',
      }
    }

    return { items, errorMessage: '' }
  } catch {
    return {
      items: [],
      errorMessage: 'Gespeicherte Favoriten konnten nicht geladen werden.',
    }
  }
}

function App() {
  const [view, setView] = useState('home')
  const isCollectionView = view === 'occasions' || view === 'non-alcoholic'
  const quizReturnFocus = useRef(false)
  const collectionReturnTarget = useRef(null)
  const collectionBack = useRef(null)
  const homeTarget = useRef(null)
  useEffect(() => {
    if (isCollectionView) {
      collectionBack.current?.closest('main')?.scrollIntoView?.({ block: 'start' })
      collectionBack.current?.focus({ preventScroll: true })
      return
    }
    if (view !== 'home') return
    if (collectionReturnTarget.current) {
      document.querySelector('.magic-card__link[href="' + collectionReturnTarget.current + '"]')?.focus()
      collectionReturnTarget.current = null
    }
    if (quizReturnFocus.current) {
      document.querySelector('.magic-quiz-trigger')?.focus()
      quizReturnFocus.current = false
    }
    if (homeTarget.current) {
      document.querySelector(homeTarget.current)?.scrollIntoView?.()
      homeTarget.current = null
    }
  }, [isCollectionView, view])

  function openCollection(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    collectionReturnTarget.current = event.currentTarget.hash
    setView(event.currentTarget.hash.slice(1))
  }

  function navigateHome(event) {
    collectionReturnTarget.current = null
    homeTarget.current = event.currentTarget.getAttribute('href')
    setView('home')
  }
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const searchTrigger = useRef(null)
  const [query, setQuery] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [cocktails, setCocktails] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [selectedOccasionId, setSelectedOccasionId] = useState(null)
  const [selectedTheme, setSelectedTheme] = useState(null)
  const [themeCollection, setThemeCollection] = useState(INITIAL_COLLECTION)
  const [occasionCollection, setOccasionCollection] =
    useState(INITIAL_COLLECTION)
  const [favoriteState, setFavoriteState] = useState(loadStoredFavorites)
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false)
  const [recipeState, setRecipeState] = useState({
    drink: null,
    recipe: null,
    status: 'closed',
    errorMessage: '',
  })
  const activeRequest = useRef(null)
  const detailsCache = useRef(new Map())
  const detailErrors = useRef(new Map())
  const pendingDetails = useRef(new Map())
  const occasionRequest = useRef(null)
  const themeRequest = useRef(null)
  const recipeRequest = useRef(null)
  const recipeFocusReturn = useRef(null)
  const favoritesTrigger = useRef(null)
  const favorites = favoriteState.items
  const isRecipeOpen = recipeState.status !== 'closed'
  const selectedOccasion = occasions.find(
    (occasion) => occasion.id === selectedOccasionId,
  )

  const isThemeView = view === 'non-alcoholic'
  const selectedDrinkGroup = isThemeView ? selectedTheme : selectedOccasion
  const drinkGroupCollection = isThemeView ? themeCollection : occasionCollection

  function abortOccasionRequests() {
    occasionRequest.current?.requests.forEach((request) => {
      request.controller?.abort()
    })
    occasionRequest.current = null
  }

  const requestDetailsById = useCallback((id, { retry = false } = {}) => {
    const cachedDetails = detailsCache.current.get(id)

    if (cachedDetails) {
      return {
        promise: Promise.resolve(cachedDetails),
        controller: null,
        cached: true,
      }
    }

    if (retry) {
      detailErrors.current.delete(id)
    } else if (detailErrors.current.has(id)) {
      return {
        promise: null,
        controller: null,
        cached: false,
        error: detailErrors.current.get(id),
      }
    }

    const currentRequest = pendingDetails.current.get(id)

    if (currentRequest && !currentRequest.controller.signal.aborted) {
      return currentRequest
    }

    if (currentRequest) {
      pendingDetails.current.delete(id)
    }

    const controller = new AbortController()
    const request = {
      promise: getCocktailDetailsById(id, { signal: controller.signal }),
      controller,
      cached: false,
    }

    pendingDetails.current.set(id, request)
    request.promise.then(
      (details) => {
        if (!controller.signal.aborted && details) {
          detailsCache.current.set(id, details)
        }

        detailErrors.current.delete(id)
        if (pendingDetails.current.get(id) === request) {
          pendingDetails.current.delete(id)
        }
      },
      (error) => {
        if (!controller.signal.aborted) {
          detailErrors.current.set(id, error)
        }

        if (pendingDetails.current.get(id) === request) {
          pendingDetails.current.delete(id)
        }
      },
    )

    return request
  }, [])

  useEffect(() => {
    const detailRequests = pendingDetails.current
    return () => {
      activeRequest.current?.abort()
      recipeRequest.current?.controller?.abort()
      abortOccasionRequests()
      themeRequest.current = null
      for (const request of detailRequests.values()) {
        request.controller.abort()
      }
    }
  }, [])

  useEffect(() => {
    if (!isRecipeOpen) {
      return undefined
    }

    const root = document.documentElement
    const previousRootOverflow = root.style.overflow
    const previousOverflow = document.body.style.overflow
    root.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    return () => {
      root.style.overflow = previousRootOverflow
      document.body.style.overflow = previousOverflow
    }
  }, [isRecipeOpen])

  useEffect(() => {
    if (recipeState.status === 'closed' && recipeFocusReturn.current) {
      recipeFocusReturn.current.focus()
      recipeFocusReturn.current = null
    }
  }, [recipeState.status])

  async function handleSearch(event) {
    event.preventDefault()

    const searchTerm = query.trim()

    if (!searchTerm) {
      return
    }

    activeRequest.current?.abort()
    const controller = new AbortController()
    activeRequest.current = controller

    setSubmittedQuery(searchTerm)
    setCocktails(null)
    setErrorMessage('')
    setIsLoading(true)

    try {
      const results = await searchCocktailsByName(searchTerm, {
        signal: controller.signal,
      })

      if (activeRequest.current === controller) {
        setCocktails(results)
      }
    } catch (error) {
      if (
        !controller.signal.aborted &&
        error?.name !== 'AbortError' &&
        activeRequest.current === controller
      ) {
        setErrorMessage(
          `Die Suche nach „${searchTerm}“ konnte gerade nicht geladen werden. Bitte versuche es erneut.`,
        )
      }
    } finally {
      if (activeRequest.current === controller) {
        activeRequest.current = null
        setIsLoading(false)
      }
    }
  }

  function handleToggleFavorite(drink) {
    const isAlreadyFavorite = favorites.some(
      (favorite) => favorite.id === drink.id,
    )
    const items = isAlreadyFavorite
      ? favorites.filter((favorite) => favorite.id !== drink.id)
      : [...favorites, drink]

    try {
      window.localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(items),
      )
      setFavoriteState({ items, errorMessage: '' })
    } catch {
      setFavoriteState({
        items,
        errorMessage: 'Favoriten konnten nicht gespeichert werden.',
      })
    }
  }

  function handleCloseSearch() {
    activeRequest.current?.abort()
    activeRequest.current = null
    setIsLoading(false)
    setIsSearchOpen(false)
    searchTrigger.current?.focus()
  }

  function handleOpenSearch(trigger) {
    setIsFavoritesOpen(false)
    searchTrigger.current = trigger
    setIsSearchOpen(true)
  }

  function handleFavoritesClick(trigger) {
    handleCloseSearch()
    favoritesTrigger.current = trigger
    setIsFavoritesOpen(true)
  }

  function handleCloseFavorites() {
    setIsFavoritesOpen(false)
  }

  function handleSelectOccasion(occasionId) {
    if (selectedOccasionId === occasionId) {
      return
    }

    const occasion = occasions.find((item) => item.id === occasionId)

    if (!occasion) {
      throw new Error(`Unknown occasion: ${occasionId}`)
    }

    abortOccasionRequests()
    setSelectedOccasionId(occasion.id)
    loadDrinkGroup(occasion.cocktailIds, occasionRequest, setOccasionCollection, {
      onlyAlcoholFree: occasion.id === 'children-birthday',
      errorMessage: 'Die Auswahl für diesen Anlass konnte nicht geladen werden. Bitte versuche es später erneut.',
    })
  }

  function handleSelectTheme(themeId) {
    if (selectedTheme?.id === themeId && themeCollection.status !== 'error') return

    const theme = nonAlcoholicThemes.find(({ id }) => id === themeId)
    setSelectedTheme(theme)
    loadDrinkGroup(theme.cocktailIds, themeRequest, setThemeCollection, {
      onlyAlcoholFree: true,
      retry: true,
      errorMessage: 'Die alkoholfreien Drinks konnten nicht geladen werden. Bitte versuche es erneut.',
    })
  }

  function handleResetTheme() {
    themeRequest.current = null
    setSelectedTheme(null)
    setThemeCollection(INITIAL_COLLECTION)
  }

  function loadDrinkGroup(ids, requestRef, setCollection, { onlyAlcoholFree, retry = false, errorMessage }) {
    setCollection({ items: [], status: 'loading', errorMessage: '' })

    const requests = ids.map((id) => requestDetailsById(id, { retry }))
    const request = { requests }
    requestRef.current = request

    Promise.all(
      requests.map((detailRequest) =>
        detailRequest.error
          ? Promise.reject(detailRequest.error)
          : detailRequest.promise,
      ),
    )
      .then((drinks) => {
        if (requestRef.current !== request) {
          return
        }

        const availableDrinks = drinks.filter(
          (drink) =>
            drink &&
            (!onlyAlcoholFree ||
              classifyAlcoholStatus(drink.alcoholicStatus) === 'Non alcoholic'),
        )

        setCollection({
          items: availableDrinks,
          status: availableDrinks.length > 0 ? 'success' : 'empty',
          errorMessage: '',
        })
      })
      .catch((error) => {
        if (
          requestRef.current !== request ||
          error?.name === 'AbortError'
        ) {
          return
        }

        setCollection({ items: [], status: 'error', errorMessage })
      })
  }

  function handleResetOccasion() {
    abortOccasionRequests()
    setSelectedOccasionId(null)
    setOccasionCollection(INITIAL_COLLECTION)
  }

  function handleOpenRecipe(drink, focusTarget, { retry = false } = {}) {
    recipeRequest.current?.controller?.abort()
    const request = requestDetailsById(drink.id, { retry })
    recipeRequest.current = request
    recipeFocusReturn.current = isSearchOpen ? searchTrigger.current : focusTarget
    if (isSearchOpen) {
      handleCloseSearch()
    }
    const cachedDetails = detailsCache.current.get(drink.id)

    if (request.error) {
      setRecipeState({
        drink,
        recipe: null,
        status: 'error',
        errorMessage:
          'Das Rezept konnte nicht geladen werden. Bitte versuche es erneut.',
      })
      return
    }

    setRecipeState({
      drink,
      recipe: cachedDetails ?? null,
      status: cachedDetails ? 'success' : 'loading',
      errorMessage: '',
    })

    if (cachedDetails) {
      return
    }

    request.promise
      .then((recipe) => {
        if (
          request.controller?.signal.aborted ||
          recipeRequest.current !== request
        ) {
          return
        }

        setRecipeState({
          drink,
          recipe,
          status: recipe ? 'success' : 'empty',
          errorMessage: '',
        })
      })
      .catch((error) => {
        if (
          !request.controller?.signal.aborted &&
          error?.name !== 'AbortError' &&
          recipeRequest.current === request
        ) {
          setRecipeState({
            drink,
            recipe: null,
            status: 'error',
            errorMessage:
              'Das Rezept konnte nicht geladen werden. Bitte versuche es erneut.',
          })
        }
      })
  }

  function handleCloseRecipe() {
    recipeRequest.current?.controller?.abort()
    recipeRequest.current = null
    setRecipeState({
      drink: null,
      recipe: null,
      status: 'closed',
      errorMessage: '',
    })
  }

  function handleRetryRecipe() {
    if (recipeState.drink) {
      handleOpenRecipe(recipeState.drink, recipeFocusReturn.current, {
        retry: true,
      })
    }
  }

  function handleFavoriteSelect(drink, selectTrigger) {
    const focusTarget = favoritesTrigger.current ?? selectTrigger
    favoritesTrigger.current = null
    setIsFavoritesOpen(false)
    handleOpenRecipe(drink, focusTarget)
  }

  useEffect(() => {
    if (!isFavoritesOpen && favoritesTrigger.current) {
      favoritesTrigger.current.focus()
      favoritesTrigger.current = null
    }
  }, [isFavoritesOpen])

  const searchResults = (
    <section
    className="search-results"
    aria-label="Suchergebnisse"
    aria-busy={isLoading}
  >
    {isLoading && (
      <p className="search-message" role="status">
        Wir suchen passende Drinks für „{submittedQuery}“ …
      </p>
    )}

    {errorMessage && (
      <p className="search-message search-message--error" role="alert">
        {errorMessage}
      </p>
    )}

    {cocktails?.length === 0 && !errorMessage && !isLoading && (
      <p className="search-message">
        Für „{submittedQuery}“ wurden keine Drinks gefunden.
      </p>
    )}

    {cocktails?.length > 0 && (
      <>
        <div className="search-results__heading">
          <p className="eyebrow">Für deinen Moment</p>
          <h2>Suchergebnisse für „{submittedQuery}“</h2>
        </div>
        <div className="cocktail-grid">
          {cocktails.map((cocktail) => (
            <DrinkCard
              key={cocktail.id}
              drink={cocktail}
              isFavorite={favorites.some(
                (favorite) => favorite.id === cocktail.id,
              )}
              onToggleFavorite={handleToggleFavorite}
              onOpenRecipe={handleOpenRecipe}
            />
          ))}
        </div>
      </>
    )}
  </section>
  )

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Zum Inhalt springen
      </a>

      {favoriteState.errorMessage && (
        <p className="favorites-storage-error" role="alert">
          {favoriteState.errorMessage}
        </p>
      )}
      {isFavoritesOpen && (
        <FavoritesDialog
          favorites={favorites}
          errorMessage={favoriteState.errorMessage}
          onClose={handleCloseFavorites}
          onSelectDrink={handleFavoriteSelect}
        />
      )}
      {isRecipeOpen && (
        <RecipeDialog
          drink={recipeState.drink}
          recipe={recipeState.recipe}
          status={recipeState.status}
          errorMessage={recipeState.errorMessage}
          isFavorite={favorites.some(
            (favorite) => favorite.id === recipeState.drink.id,
          )}
          onClose={handleCloseRecipe}
          onRetry={handleRetryRecipe}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      <main id="main" className={isCollectionView ? view + '-stage' : undefined}>
        <div className={view === 'quiz' ? 'quiz-stage' : view === 'home' ? 'magic-stage' : undefined}>
          <SiteHeader
            onFavoritesClick={handleFavoritesClick}
            onSearchClick={handleOpenSearch}
            onNavigate={navigateHome}
          />
          {view === 'home' ? <HeroSection onQuizStart={() => setView('quiz')} onCollectionOpen={openCollection} /> :
            view === 'quiz' && <CocktailQuiz onExit={() => { quizReturnFocus.current = true; setView('home') }} onOpenRecipe={handleOpenRecipe} favorites={favorites} onToggleFavorite={handleToggleFavorite} />}
        </div>
        {isSearchOpen && !isRecipeOpen && (
          <SearchDialog
            query={query}
            onQueryChange={setQuery}
            onSearch={handleSearch}
            onClose={handleCloseSearch}
          >
            {searchResults}
          </SearchDialog>
        )}
        {view === 'home' && !isSearchOpen && searchResults}
        {isCollectionView && (
          <div className="collection-view-back page-section">
            <button ref={collectionBack} className="section-heading__action" type="button" onClick={() => setView('home')}>Zurück</button>
          </div>
        )}
        {view === 'occasions' && (
        <OccasionSection
          occasions={occasions}
          selectedOccasionId={selectedOccasionId}
          onSelectOccasion={handleSelectOccasion}
          framed
        />
        )}

        {isThemeView && (
          <OccasionSection
            occasions={nonAlcoholicThemes}
            selectedOccasionId={selectedTheme?.id}
            onSelectOccasion={handleSelectTheme}
            sectionId="non-alcoholic"
            title="Magie ohne Promille"
            eyebrow="DIE MAGIE DER NATUR"
            intro="Entdecke die pure Magie natürlicher Essenzen."
          />
        )}

        {isCollectionView && selectedDrinkGroup && (
          <section
            className={isThemeView
              ? 'occasion-results page-section elixir-collection botanical-collection'
              : 'occasion-results page-section elixir-collection'}
            aria-label={`Drinks für ${selectedDrinkGroup.name}`}
            aria-busy={drinkGroupCollection.status === 'loading'}
          >
            <div className="section-heading">
              <div>
                <p className="section-heading__overline">
                  {isThemeView ? selectedDrinkGroup.name : 'DAS PORTAL IST GEÖFFNET'}
                </p>
                <h2>{isThemeView
                  ? 'Die Sammlung der reinen Elixiere'
                  : OCCASION_RESULT_TITLES[selectedDrinkGroup.id]
                    ?? `Elixiere für ${selectedDrinkGroup.name}`}
                </h2>
                {!isThemeView && <AlchemyOrnament />}
              </div>
              <button
                className="section-heading__action"
                type="button"
                onClick={isThemeView ? handleResetTheme : handleResetOccasion}
              >
                {isThemeView ? 'Auswahl zurücksetzen' : 'Anlass zurücksetzen'}
              </button>
            </div>

            {drinkGroupCollection.items.length > 0 && (
              <div className="cocktail-grid">
                {drinkGroupCollection.items.map((drink) => (
                  <DrinkCard
                    key={drink.id}
                    drink={drink}
                    variant="elixir"
                    isFavorite={favorites.some(
                      (favorite) => favorite.id === drink.id,
                    )}
                    onToggleFavorite={handleToggleFavorite}
                    onOpenRecipe={handleOpenRecipe}
                  />
                ))}
              </div>
            )}

            <CollectionFeedback
              status={drinkGroupCollection.status}
              errorMessage={drinkGroupCollection.errorMessage}
              emptyMessage={isThemeView
                ? 'Für diese Auswahl wurden keine passenden alkoholfreien Drinks gefunden.'
                : 'Für diesen Anlass wurden keine passenden Drinks gefunden.'}
            />
          </section>
        )}

      </main>
    </div>
  )
}

export default App
