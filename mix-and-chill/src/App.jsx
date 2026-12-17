import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  getCocktailsByCategory,
  getCocktailDetailsById,
  getNonAlcoholicCocktails,
  searchCocktailsByName,
} from './api/cocktailDb.js'
import {
  CollectionFeedback,
  DrinkCard,
  FavoritesDialog,
  HeroSection,
  SearchDialog,
  NonAlcoholicPromotion,
  NonAlcoholicSelection,
  OccasionSection,
  RecipeDialog,
  SiteFooter,
  SiteHeader,
} from './HomeSections.jsx'
import { occasions } from './occasions.js'
import './App.css'

const FEATURED_DRINK_NAMES = [
  'Aperol Spritz',
  'Cosmopolitan',
  'Espresso Martini',
  'French Martini',
]

const INITIAL_COLLECTION = {
  items: [],
  status: 'loading',
  errorMessage: '',
}

const FAVORITES_STORAGE_KEY = 'mix-and-chill:favorites'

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

function loadCollection(loader, setCollection, signal, errorMessage) {
  loader({ signal })
    .then((items) => {
      if (signal.aborted) {
        return
      }

      setCollection({
        items,
        status: items.length > 0 ? 'success' : 'empty',
        errorMessage: '',
      })
    })
    .catch((error) => {
      if (signal.aborted || error?.name === 'AbortError') {
        return
      }

      setCollection({
        items: [],
        status: 'error',
        errorMessage,
      })
    })
}

function selectFeaturedDrinks(drinks, heroDrink) {
  const heroId = heroDrink?.id
  const preferredDrinks = FEATURED_DRINK_NAMES.map((name) =>
    drinks.find((drink) => drink.name === name),
  ).filter((drink) => drink && drink.id !== heroId)
  const selectedIds = new Set(preferredDrinks.map((drink) => drink.id))
  const remainingDrinks = drinks.filter(
    (drink) => drink.id !== heroId && !selectedIds.has(drink.id),
  )

  return [...preferredDrinks, ...remainingDrinks].slice(0, 4)
}

function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const searchTrigger = useRef(null)
  const [query, setQuery] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [cocktails, setCocktails] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [cocktailCollection, setCocktailCollection] =
    useState(INITIAL_COLLECTION)
  const [nonAlcoholicCollection, setNonAlcoholicCollection] =
    useState(INITIAL_COLLECTION)
  const [selectedOccasionId, setSelectedOccasionId] = useState(null)
  const [occasionCollection, setOccasionCollection] =
    useState(INITIAL_COLLECTION)
  const [statusById, setStatusById] = useState({})
  const [statusEnrichmentMessage, setStatusEnrichmentMessage] = useState('')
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
  const recipeRequest = useRef(null)
  const recipeFocusReturn = useRef(null)
  const favoritesTrigger = useRef(null)
  const favorites = favoriteState.items
  const isRecipeOpen = recipeState.status !== 'closed'
  const selectedOccasion = occasions.find(
    (occasion) => occasion.id === selectedOccasionId,
  )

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
    const controller = new AbortController()
    const detailRequests = pendingDetails.current

    loadCollection(
      (options) => getCocktailsByCategory('Cocktail', options),
      setCocktailCollection,
      controller.signal,
      'Die Cocktail-Inspiration konnte nicht geladen werden. Bitte versuche es später erneut.',
    )
    loadCollection(
      getNonAlcoholicCocktails,
      setNonAlcoholicCollection,
      controller.signal,
      'Die alkoholfreie Auswahl konnte nicht geladen werden. Bitte versuche es später erneut.',
    )

    return () => {
      controller.abort()
      activeRequest.current?.abort()
      recipeRequest.current?.controller?.abort()
      abortOccasionRequests()
      for (const request of detailRequests.values()) {
        request.controller.abort()
      }
    }
  }, [])

  const heroDrink = useMemo(
    () =>
      cocktailCollection.items.find((drink) => drink.name === 'Mojito') ??
      cocktailCollection.items[0] ??
      null,
    [cocktailCollection.items],
  )
  const featuredDrinks = useMemo(
    () => selectFeaturedDrinks(cocktailCollection.items, heroDrink),
    [cocktailCollection.items, heroDrink],
  )
  const visibleFeaturedDrinks = featuredDrinks.map((drink) => ({
    ...drink,
    alcoholicStatus: drink.alcoholicStatus ?? statusById[drink.id],
  }))
  const nonAlcoholicDrinks = useMemo(
    () => nonAlcoholicCollection.items.slice(0, 3),
    [nonAlcoholicCollection.items],
  )

  useEffect(() => {
    if (cocktailCollection.status !== 'success') {
      return undefined
    }

    const drinksNeedingStatus = featuredDrinks.filter(
      (drink) =>
        !drink.alcoholicStatus && !detailsCache.current.has(drink.id),
    )

    if (drinksNeedingStatus.length === 0) {
      return undefined
    }

    let isActive = true

    Promise.all(
      drinksNeedingStatus.map(async (drink) => {
        try {
          const request = requestDetailsById(drink.id)
          const details = await request.promise

          if (!isActive || !details) {
            return
          }

          if (details.alcoholicStatus) {
            setStatusById((currentStatuses) => ({
              ...currentStatuses,
              [drink.id]: details.alcoholicStatus,
            }))
          }
        } catch (error) {
          if (isActive && error?.name !== 'AbortError') {
          setStatusEnrichmentMessage(
            'Der Alkoholstatus einiger Cocktails konnte nicht überprüft werden.',
          )
          }
        }
      }),
    )

    return () => {
      isActive = false
    }
  }, [cocktailCollection.status, featuredDrinks, requestDetailsById])

  useEffect(() => {
    if (!isRecipeOpen) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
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
    setOccasionCollection({
      items: [],
      status: 'loading',
      errorMessage: '',
    })

    const requests = occasion.cocktailIds.map((id) =>
      requestDetailsById(id),
    )
    const request = { occasionId: occasion.id, requests }
    occasionRequest.current = request

    Promise.all(
      requests.map((detailRequest) =>
        detailRequest.error
          ? Promise.reject(detailRequest.error)
          : detailRequest.promise,
      ),
    )
      .then((drinks) => {
        if (occasionRequest.current !== request) {
          return
        }

        const availableDrinks = drinks.filter(
          (drink) =>
            drink &&
            (occasion.id !== 'children-birthday' ||
              drink.alcoholicStatus === 'Non alcoholic'),
        )

        setOccasionCollection({
          items: availableDrinks,
          status: availableDrinks.length > 0 ? 'success' : 'empty',
          errorMessage: '',
        })
      })
      .catch((error) => {
        if (
          occasionRequest.current !== request ||
          error?.name === 'AbortError'
        ) {
          return
        }

        setOccasionCollection({
          items: [],
          status: 'error',
          errorMessage:
            'Die Auswahl für diesen Anlass konnte nicht geladen werden. Bitte versuche es später erneut.',
        })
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

      <main id="main">
        <div className="magic-stage">
          <SiteHeader
            onFavoritesClick={handleFavoritesClick}
            onSearchClick={handleOpenSearch}
          />
          <HeroSection />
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
        {!isSearchOpen && searchResults}

        <OccasionSection
          occasions={occasions}
          selectedOccasionId={selectedOccasionId}
          onSelectOccasion={handleSelectOccasion}
        />

        {selectedOccasion && (
          <section
            className="occasion-results page-section"
            aria-label={`Drinks für ${selectedOccasion.name}`}
            aria-busy={occasionCollection.status === 'loading'}
          >
            <div className="section-heading">
              <div>
                <p className="section-heading__overline">Deine Auswahl</p>
                <h2>Drinks für {selectedOccasion.name}</h2>
              </div>
              <button
                className="section-heading__action"
                type="button"
                onClick={handleResetOccasion}
              >
                Anlass zurücksetzen
              </button>
            </div>

            {occasionCollection.items.length > 0 && (
              <div className="cocktail-grid">
                {occasionCollection.items.map((drink) => (
                  <DrinkCard
                    key={drink.id}
                    drink={drink}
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
              status={occasionCollection.status}
              errorMessage={occasionCollection.errorMessage}
              emptyMessage="Für diesen Anlass wurden keine passenden Drinks gefunden."
            />
          </section>
        )}

        <section className="discovery-section page-section">
          <div className="discovery-layout">
            <section
              className="inspiration"
              id="inspiration"
              aria-labelledby="inspiration-title"
              aria-busy={cocktailCollection.status === 'loading'}
            >
              <div className="section-heading section-heading--compact">
                <div>
                  <p className="section-heading__overline">
                    Aus der TheCocktailDB
                  </p>
                  <h2 id="inspiration-title">Cocktail-Inspiration.</h2>
                </div>
              </div>

              <div className="cocktail-grid cocktail-grid--inspiration">
                {visibleFeaturedDrinks.map((drink) => (
                  <DrinkCard
                    key={drink.id}
                    drink={drink}
                    isFavorite={favorites.some(
                      (favorite) => favorite.id === drink.id,
                    )}
                    onToggleFavorite={handleToggleFavorite}
                    onOpenRecipe={handleOpenRecipe}
                  />
                ))}
              </div>
              <CollectionFeedback
                status={
                  cocktailCollection.status === 'success' &&
                  featuredDrinks.length === 0
                    ? 'empty'
                    : cocktailCollection.status
                }
                errorMessage={cocktailCollection.errorMessage}
                emptyMessage="Zurzeit sind keine Cocktails verfügbar."
              />
              {statusEnrichmentMessage && (
                <p className="collection-feedback" aria-live="polite">
                  {statusEnrichmentMessage}
                </p>
              )}
            </section>

            <NonAlcoholicPromotion
              drink={nonAlcoholicDrinks[0]}
              status={nonAlcoholicCollection.status}
            />
          </div>
        </section>

        <NonAlcoholicSelection
          drinks={nonAlcoholicDrinks}
          status={nonAlcoholicCollection.status}
          errorMessage={nonAlcoholicCollection.errorMessage}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenRecipe={handleOpenRecipe}
        />

      </main>

      <SiteFooter />
    </div>
  )
}

export default App
