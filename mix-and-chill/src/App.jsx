import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import {
  getCocktailDetailsById,
  normalizeCocktail,
  searchCocktailsByName,
} from './api/cocktailDb.js'
import {
  DrinkCard,
  FavoritesDialog,
  HeroSection,
  SearchDialog,
  RecipeDialog,
  SiteHeader,
} from './HomeSections.jsx'
import { classifyAlcoholStatus } from './alcoholStatus.js'
import { occasions } from './occasions.js'
import { nonAlcoholicThemes } from './nonAlcoholicThemes.js'
import './App.css'
import CocktailQuiz from './CocktailQuiz.jsx'
import OrangerieScene from './OrangerieScene.jsx'
import ElixirGallery from './ElixirGallery.jsx'
import OccasionShelf from './OccasionShelf.jsx'
import { createSiteRouter, paths } from './navigation.js'
import { AccountProvider, AccountRouter, SessionNotice, useSessionState } from './auth/session.jsx'

const AuthPage = lazy(() => import('./auth/AuthPage.jsx'))

const IngredientChamberPreview = import.meta.env.DEV
  ? lazy(() => import('./IngredientChamberPreview.jsx'))
  : null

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

function loadStoredFavorites(storageKey) {
  try {
    const storedFavorites = window.localStorage.getItem(storageKey)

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

function RoutedApp({ favoritesStorageKey }) {
  const view = useRouterState({ select: state => state.matches.at(-1)?.staticData.view ?? 'home' })
  const navigate = useNavigate()
  const goHome = () => navigate({ to: paths.home })
  const isCollectionView = view === 'occasions' || view === 'non-alcoholic'
  const isIngredientPreview = import.meta.env.DEV && view === 'ingredients'
  const quizReturnFocus = useRef(false)
  const collectionReturnTarget = useRef(null)
  const collectionBack = useRef(null)
  const homeTarget = useRef(null)
  useEffect(() => {
    if (isCollectionView) {
      const main = collectionBack.current?.closest('main')
      main?.scrollIntoView?.({ block: 'start' })
      const target = view === 'occasions'
        ? main?.querySelector('.occasion-shelf__navigation .magic-brand')
        : collectionBack.current
      target?.focus({ preventScroll: true })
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
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    collectionReturnTarget.current = event.currentTarget.pathname
    navigate({ to: event.currentTarget.pathname })
  }

  function handleBackFromOrangerie() {
    goHome()
  }

  function navigateHome(event) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    if (view === 'home') return
    event.preventDefault()
    collectionReturnTarget.current = null
    homeTarget.current = event.currentTarget.hash
    navigate({ to: paths.home, hash: 'main' })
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
  const [favoriteState, setFavoriteState] = useState(() => loadStoredFavorites(favoritesStorageKey))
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
  const showElixirGallery = isThemeView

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
        favoritesStorageKey,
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
    if (selectedOccasionId === occasionId && occasionCollection.status !== 'error') {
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
      retry: occasionCollection.status === 'error',
      allowCatalogFallback: true,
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

  function loadDrinkGroup(ids, requestRef, setCollection, { onlyAlcoholFree, retry = false, errorMessage, allowCatalogFallback = false }) {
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
      .catch(async (error) => {
        if (
          requestRef.current !== request ||
          error?.name === 'AbortError'
        ) {
          return
        }

        let items = []
        if (allowCatalogFallback) {
          try {
            const { recipes } = await import('./data/ingredientRecipes.json')
            const catalog = new Map(recipes.map((recipe) => [recipe.idDrink, recipe]))
            items = ids.filter((id) => catalog.has(id)).map((id) => normalizeCocktail(catalog.get(id)))
              .filter((drink) => !onlyAlcoholFree || classifyAlcoholStatus(drink.alcoholicStatus) === 'Non alcoholic')
          } catch {
            // Keep the collection error visible if the local catalog cannot be loaded.
          }
        }
        if (requestRef.current === request) {
          setCollection({
            items,
            status: 'error',
            errorMessage: items.length
              ? 'Die Live-Daten sind gerade nicht erreichbar. Die gespeicherte Auswahl wird angezeigt.'
              : errorMessage,
          })
        }
      })
  }

  function handleResetOccasion() {
    abortOccasionRequests()
    setSelectedOccasionId(null)
    setOccasionCollection(INITIAL_COLLECTION)
  }

  function handleOpenRecipe(drink, focusTarget, { retry = false, localRecipe } = {}) {
    recipeRequest.current?.controller?.abort()
    const request = localRecipe ? null : requestDetailsById(drink.id, { retry })
    recipeRequest.current = request
    recipeFocusReturn.current = isSearchOpen ? searchTrigger.current : focusTarget
    if (isSearchOpen) {
      handleCloseSearch()
    }
    const cachedDetails = detailsCache.current.get(drink.id) ?? localRecipe

    if (!cachedDetails && request.error) {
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

      <main id="main" className={isCollectionView ? view + '-stage' : isIngredientPreview ? 'ingredient-preview-stage' : undefined}>
        <div className={view === 'quiz' ? 'quiz-stage' : view === 'home' ? 'magic-stage' : isIngredientPreview ? 'ingredient-preview-header' : undefined}>
          {!isThemeView && view !== 'occasions' && (
            <SiteHeader
              onFavoritesClick={handleFavoritesClick}
              onSearchClick={handleOpenSearch}
              onNavigate={navigateHome}
            />
          )}
          {view === 'home' ? <HeroSection onQuizStart={() => navigate({ to: paths.quiz })} onCollectionOpen={openCollection} /> :
            view === 'quiz' && <CocktailQuiz onExit={() => { quizReturnFocus.current = true; goHome() }} onOpenRecipe={handleOpenRecipe} favorites={favorites} onToggleFavorite={handleToggleFavorite} />}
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
        {isIngredientPreview && (
          <Suspense fallback={<p role="status">Die Vorschau wird geladen …</p>}>
            <IngredientChamberPreview onBack={goHome} favorites={favorites}
              onToggleFavorite={handleToggleFavorite} onOpenRecipe={handleOpenRecipe} />
          </Suspense>
        )}
        {view === 'occasions' && (
          <OccasionShelf
            navigation={(onAboutClick) => (
              <SiteHeader onFavoritesClick={handleFavoritesClick}
                onSearchClick={handleOpenSearch} onNavigate={navigateHome}
                onAboutClick={onAboutClick} />
            )}
            occasions={occasions} selection={selectedOccasion} collection={occasionCollection}
            favorites={favorites} backRef={collectionBack}
            onSelect={handleSelectOccasion}
            onOpenRecipe={(drink, trigger) => handleOpenRecipe(drink, trigger, { retry: true })}
            onToggleFavorite={handleToggleFavorite} onReset={handleResetOccasion}
            onExit={goHome} />
        )}

        {isThemeView && (
          <OrangerieScene
            themes={nonAlcoholicThemes}
            selectedThemeId={selectedTheme?.id}
            onSelectTheme={handleSelectTheme}
            navigation={
              <SiteHeader
                onFavoritesClick={handleFavoritesClick}
                onSearchClick={handleOpenSearch}
                onNavigate={navigateHome}
              />
            }
            backButton={
              <button ref={collectionBack} className="section-heading__action antique-plaque orangerie-back-plaque" type="button" onClick={handleBackFromOrangerie}>
                <span className="orangerie-back-plaque__arrow" aria-hidden="true" />
                Zurück
              </button>
            }
          />
        )}

        {isThemeView && (
          <p className="orangerie-visually-hidden" role="status">
            {themeCollection.status === 'success' && selectedTheme
              ? `${themeCollection.items.length} Elixiere für ${selectedTheme.name}.`
              : themeCollection.status === 'empty' && selectedTheme
                ? `Keine passenden alkoholfreien Elixiere für ${selectedTheme.name}.`
                : ''}
          </p>
        )}

        {showElixirGallery && (
          <ElixirGallery
            collection={selectedTheme ? themeCollection : null}
            onBack={handleBackFromOrangerie}
            favorites={favorites}
            onOpenRecipe={handleOpenRecipe}
            onToggleFavorite={handleToggleFavorite}
            onReset={(event) => {
              event.currentTarget.closest('main')?.querySelector('.orangerie__artefact[aria-pressed="true"]')?.focus({ preventScroll: true })
              handleResetTheme()
            }}
          />
        )}

      </main>
    </div>
  )
}

function AppRoute() {
  const view = useRouterState({ select: state => state.matches.at(-1)?.staticData.view })
  const { status, userId } = useSessionState()
  if (view === 'signIn' || view === 'signUp') return (
    <Suspense fallback={<SessionNotice status="loading" />}>
      <AuthPage key={view} registering={view === 'signUp'} />
    </Suspense>
  )
  // The actual grimoire is served by its own HTML entry during development.
  if (view === 'pilot') return status === 'signedIn'
    ? <p>Das Rezeptbuch ist in dieser Umgebung nicht verfügbar.</p>
    : <SessionNotice status={status} />
  const favoritesStorageKey = userId ? FAVORITES_STORAGE_KEY + ':' + userId : FAVORITES_STORAGE_KEY
  return <RoutedApp key={favoritesStorageKey} favoritesStorageKey={favoritesStorageKey} />
}

const router = createSiteRouter(AppRoute)

export default function App() {
  return <AccountProvider><AccountRouter router={router} /></AccountProvider>
}
