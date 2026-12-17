import { useEffect, useRef, useState } from 'react'

const HERO_IMAGE_URL =
  'https://www.thecocktaildb.com/images/media/drink/vuquyv1468876052.jpg'

const navigationItems = [
  { href: '#inspiration', label: 'Entdecken' },
  { href: '#occasions', label: 'Anlässe' },
]

export function SiteHeader({ onFavoritesClick }) {
  function handleFavoritesClick(event) {
    event.preventDefault()
    onFavoritesClick?.(event.currentTarget)
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand" href="#main" aria-label="MIX & CHILL – Startseite">
          <svg
            className="brand__mark"
            viewBox="0 0 36 36"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M5 7h26L18 20 5 7Z" />
            <path d="M18 20v9m-7 0h14" />
          </svg>
          <span>MIX <span aria-hidden="true">&amp;</span> CHILL</span>
        </a>

        <nav className="site-nav site-nav--desktop" aria-label="Hauptnavigation">
          {navigationItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href="#favorites" onClick={handleFavoritesClick}>
            <svg
              className="site-nav__favorite-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M20.8 4.7a5.4 5.4 0 0 0-7.6 0L12 5.9l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.5 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z" />
            </svg>
            Favoriten
          </a>
        </nav>

        <details className="site-menu">
          <summary aria-label="Menü öffnen">
            Menü
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="m3 6 5 5 5-5" />
            </svg>
          </summary>
          <nav className="site-menu__links" aria-label="Mobiles Hauptmenü">
            {navigationItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href="#favorites" onClick={handleFavoritesClick}>
              Favoriten
            </a>
          </nav>
        </details>
      </div>
    </header>
  )
}

export function HeroSection({
  query,
  onQueryChange,
  onSearch,
  featuredDrink,
  featuredStatus,
}) {
  return (
    <section className="hero" id="discover" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="hero__eyebrow">Drinks für jeden Anlass</p>
        <h1 id="hero-title">
          Deine Drinks.
          <br />
          Deine Party.
          <br />
          <em>Dein Moment.</em>
        </h1>

        <form
          className="search-form"
          role="search"
          onSubmit={onSearch}
          aria-label="Getränk suchen"
        >
          <label htmlFor="cocktail-search">Getränk suchen</label>
          <div className="search-form__controls">
            <input
              id="cocktail-search"
              name="query"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Getränk suchen …"
              autoComplete="off"
              required
            />
            <button type="submit">Suchen</button>
          </div>
        </form>
        <p className="hero__description">
          z. B. Mojito, Martini oder Margarita …
        </p>
      </div>

      <figure className="hero__visual">
        <div className="hero__visual-frame">
          {featuredDrink?.imageUrl ? (
            <img
              className="hero__image"
              src={HERO_IMAGE_URL}
              alt=""
              width="500"
              height="500"
              fetchPriority="high"
            />
          ) : (
            <div className="hero__image-fallback" role="status">
              {featuredStatus === 'error'
                ? 'Das Getränkefoto konnte nicht geladen werden.'
                : 'Cocktail-Inspiration wird geladen …'}
            </div>
          )}
          <div className="hero__image-scrim" aria-hidden="true" />
        </div>
      </figure>
    </section>
  )
}

export function OccasionSection({
  occasions,
  selectedOccasionId,
  onSelectOccasion,
}) {
  const [showAll, setShowAll] = useState(false)
  const visibleOccasions = showAll ? occasions : occasions.slice(0, 6)

  return (
    <section
      className="occasion-section page-section"
      id="occasions"
      aria-labelledby="occasions-title"
    >
      <div className="section-heading">
        <div>
          <p className="section-heading__overline">Dein Anlass</p>
          <h2 id="occasions-title">Momente, die gefeiert werden.</h2>
        </div>
        {!showAll && occasions.length > 6 && (
          <button
            className="section-heading__action"
            type="button"
            aria-controls="occasion-grid"
            aria-expanded={showAll}
            onClick={() => setShowAll(true)}
          >
            Alle Anlässe ansehen
            <span aria-hidden="true">→</span>
          </button>
        )}
      </div>

      <div className="occasion-grid" id="occasion-grid">
        {visibleOccasions.map((occasion) => (
          <button
            className="occasion-card"
            key={occasion.id}
            type="button"
            aria-label={occasion.name}
            aria-pressed={selectedOccasionId === occasion.id}
            onClick={() => onSelectOccasion(occasion.id)}
          >
            <img
              className="occasion-card__image"
              src={occasion.image}
              alt={occasion.imageAlt}
              width="1200"
              height="720"
              loading="lazy"
            />
            <div className="occasion-card__scrim" aria-hidden="true" />
            <h3>{occasion.name}</h3>
          </button>
        ))}
      </div>
    </section>
  )
}

export function DrinkCard({
  drink,
  isFavorite = false,
  onToggleFavorite,
  onOpenRecipe,
}) {
  const alcoholStatusLabel =
    drink.alcoholicStatus === 'Alcoholic'
      ? 'Alkoholhaltig'
      : drink.alcoholicStatus === 'Non alcoholic'
        ? 'Alkoholfrei'
        : null

  return (
    <article className="drink-card">
      <div className="drink-card__image-frame">
        {drink.imageUrl ? (
          <img
            className="drink-card__image"
            src={drink.imageUrl}
            alt=""
            width="500"
            height="500"
            loading="lazy"
          />
        ) : (
          <div
            className="drink-card__image-fallback"
            role="img"
            aria-label={`Für ${drink.name} ist kein Bild verfügbar`}
          >
            Bild nicht verfügbar
          </div>
        )}
        <button
          className="drink-card__favorite"
          type="button"
          aria-label={
            isFavorite ? 'Aus Favoriten entfernen' : 'Zu Favoriten hinzufügen'
          }
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite?.(drink)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M20.8 4.7a5.4 5.4 0 0 0-7.6 0L12 5.9l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.5 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z" />
          </svg>
        </button>
      </div>
      <div className="drink-card__body">
        <h3 className="drink-card__name">{drink.name}</h3>
        {alcoholStatusLabel && (
          <p
            className={`drink-card__status${alcoholStatusLabel === 'Alkoholfrei' ? ' drink-card__status--alcohol-free' : ''}`}
          >
            {alcoholStatusLabel}
          </p>
        )}
        {onOpenRecipe && (
          <button
            className="drink-card__recipe-action"
            type="button"
            onClick={(event) => onOpenRecipe(drink, event.currentTarget)}
          >
            Rezept ansehen
          </button>
        )}
      </div>
    </article>
  )
}

export function NonAlcoholicPromotion({ drink, status }) {
  return (
    <aside
      className="nonalcoholic-promotion"
      aria-label="Alkoholfreie Auswahl"
      aria-busy={status === 'loading'}
    >
      <div className="nonalcoholic-promotion__visual">
        {drink?.imageUrl ? (
          <img
            src={drink.imageUrl}
            alt=""
            width="500"
            height="500"
            loading="lazy"
          />
        ) : (
          <div className="nonalcoholic-promotion__fallback" aria-hidden="true" />
        )}
      </div>
      <div className="nonalcoholic-promotion__content">
        <p className="section-heading__overline">Ohne Alkohol</p>
        <h2>Alkoholfreie Auswahl.</h2>
        <p>Entdecke erfrischende Drinks aus der TheCocktailDB.</p>
        <a className="button" href="#non-alcoholic">
          Jetzt entdecken
        </a>
      </div>
    </aside>
  )
}

export function NonAlcoholicSelection({
  drinks,
  status,
  errorMessage,
  favorites,
  onToggleFavorite,
  onOpenRecipe,
}) {
  return (
    <section
      className="nonalcoholic-selection page-section"
      id="non-alcoholic"
      aria-labelledby="nonalcoholic-title"
      aria-busy={status === 'loading'}
    >
      <div className="section-heading">
        <div>
          <p className="section-heading__overline">Ohne Alkohol</p>
          <h2 id="nonalcoholic-title">Alkoholfreie Auswahl.</h2>
        </div>
      </div>
      <div className="cocktail-grid nonalcoholic-selection__grid">
        {drinks.map((drink) => (
          <DrinkCard
            key={drink.id}
            drink={drink}
            isFavorite={favorites.some((favorite) => favorite.id === drink.id)}
            onToggleFavorite={onToggleFavorite}
            onOpenRecipe={onOpenRecipe}
          />
        ))}
      </div>
      <CollectionFeedback
        status={status === 'success' && drinks.length === 0 ? 'empty' : status}
        errorMessage={errorMessage}
        emptyMessage="Zurzeit sind keine alkoholfreien Getränke verfügbar."
      />
    </section>
  )
}

export function FavoritesDialog({
  favorites,
  errorMessage,
  onClose,
  onSelectDrink,
}) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }

    if (event.key !== 'Tab') {
      return
    }

    const dialog = event.currentTarget
    const focusableElements = dialog.querySelectorAll(
      'button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault()
      lastElement?.focus()
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault()
      firstElement?.focus()
    }
  }

  return (
    <div className="dialog-backdrop">
      <section
        className="favorites-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="favorites-dialog-title"
        onKeyDown={handleKeyDown}
      >
        <div className="favorites-dialog__heading">
          <div>
            <p className="section-heading__overline">Deine Auswahl</p>
            <h2 id="favorites-dialog-title">Favoriten</h2>
          </div>
          <button
            ref={closeButtonRef}
            className="dialog-close"
            type="button"
            aria-label="Favoriten schließen"
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        {errorMessage && (
          <p className="favorites-dialog__error" role="alert">
            {errorMessage}
          </p>
        )}
        {favorites.length > 0 ? (
          <ul className="favorites-dialog__list">
            {favorites.map((drink) => (
              <li className="favorites-dialog__item" key={drink.id}>
                {drink.imageUrl ? (
                  <img src={drink.imageUrl} alt="" width="56" height="56" />
                ) : (
                  <span
                    className="favorites-dialog__image-fallback"
                    aria-hidden="true"
                  />
                )}
                <div>
                  <h3>{drink.name}</h3>
                  <button
                    className="favorites-dialog__drink"
                    type="button"
                    aria-label={`${drink.name} ansehen`}
                    onClick={(event) =>
                      onSelectDrink(drink, event.currentTarget)
                    }
                  >
                    Rezept ansehen
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="favorites-dialog__empty">
            Du hast noch keine Favoriten gespeichert.
          </p>
        )}
      </section>
    </div>
  )
}

export function RecipeDialog({
  drink,
  recipe,
  status,
  errorMessage,
  isFavorite,
  onClose,
  onRetry,
  onToggleFavorite,
}) {
  const closeButtonRef = useRef(null)
  const displayedDrink = recipe ?? drink
  const alcoholStatusLabel =
    displayedDrink.alcoholicStatus === 'Alcoholic'
      ? 'Alkoholhaltig'
      : displayedDrink.alcoholicStatus === 'Non alcoholic'
        ? 'Alkoholfrei'
        : null
  const instructionSteps =
    recipe?.instructions
      ?.split(/\r?\n/)
      .map((step) => step.trim())
      .filter(Boolean) ?? []

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }

    if (event.key !== 'Tab') {
      return
    }

    const dialog = event.currentTarget
    const focusableElements = dialog.querySelectorAll(
      'button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault()
      lastElement?.focus()
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault()
      firstElement?.focus()
    }
  }

  return (
    <div className="dialog-backdrop">
      <section
        className="recipe-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="recipe-dialog-title"
        onKeyDown={handleKeyDown}
      >
        <button
          ref={closeButtonRef}
          className="dialog-close recipe-dialog__close"
          type="button"
          aria-label="Schließen"
          onClick={onClose}
        >
          <span aria-hidden="true">×</span>
        </button>
        <div className="recipe-dialog__layout">
          <div className="recipe-dialog__image">
            {displayedDrink.imageUrl ? (
              <img src={displayedDrink.imageUrl} alt="" width="700" height="900" />
            ) : (
              <div
                className="recipe-dialog__image-fallback"
                role="img"
                aria-label={`Für ${displayedDrink.name} ist kein Bild verfügbar`}
              >
                Bild nicht verfügbar
              </div>
            )}
          </div>
          <div className="recipe-dialog__content">
            <div className="recipe-dialog__title">
              <div>
                <p className="section-heading__overline">Rezept</p>
                <h2 id="recipe-dialog-title">{displayedDrink.name}</h2>
                {alcoholStatusLabel && (
                  <p
                    className={`drink-card__status${alcoholStatusLabel === 'Alkoholfrei' ? ' drink-card__status--alcohol-free' : ''}`}
                  >
                    {alcoholStatusLabel}
                  </p>
                )}
              </div>
              <button
                className="drink-card__favorite recipe-dialog__favorite"
                type="button"
                aria-label={
                  isFavorite
                    ? 'Aus Favoriten entfernen'
                    : 'Zu Favoriten hinzufügen'
                }
                aria-pressed={isFavorite}
                onClick={() => onToggleFavorite(displayedDrink)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M20.8 4.7a5.4 5.4 0 0 0-7.6 0L12 5.9l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.5 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z" />
                </svg>
              </button>
            </div>

            {status === 'loading' && (
              <p className="recipe-dialog__feedback" role="status">
                Rezept wird geladen …
              </p>
            )}
            {status === 'error' && (
              <div className="recipe-dialog__feedback" role="alert">
                <p>{errorMessage}</p>
                <button className="button" type="button" onClick={onRetry}>
                  Erneut versuchen
                </button>
              </div>
            )}
            {status === 'empty' && (
              <p className="recipe-dialog__feedback" role="status">
                Keine Rezeptdetails verfügbar.
              </p>
            )}
            {status === 'success' && recipe && (
              <div className="recipe-dialog__details">
                <div className="recipe-dialog__metadata">
                  {recipe.category && <p>{recipe.category}</p>}
                  {recipe.glass && <p>{recipe.glass}</p>}
                </div>
                {recipe.ingredients.length > 0 && (
                  <section aria-labelledby="recipe-ingredients-title">
                    <h3 id="recipe-ingredients-title">Zutaten</h3>
                    <ul className="recipe-dialog__ingredients">
                      {recipe.ingredients.map(({ name, measure }, index) => (
                        <li key={`${name}-${index}`}>
                          <span>{name}</span>
                          {measure && <span>{measure}</span>}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                {instructionSteps.length > 0 && (
                  <section aria-labelledby="recipe-instructions-title">
                    <h3 id="recipe-instructions-title">Zubereitung</h3>
                    {instructionSteps.length === 1 ? (
                      <p className="recipe-dialog__instructions">
                        {instructionSteps[0]}
                      </p>
                    ) : (
                      <ol className="recipe-dialog__instructions">
                        {instructionSteps.map((step, index) => (
                          <li key={`${index}-${step}`}>{step}</li>
                        ))}
                      </ol>
                    )}
                  </section>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export function CollectionFeedback({
  status,
  errorMessage,
  emptyMessage,
}) {
  if (status === 'loading') {
    return (
      <p className="collection-feedback" role="status">
        Getränke werden geladen …
      </p>
    )
  }

  if (status === 'error') {
    return (
      <p className="collection-feedback collection-feedback--error" role="alert">
        {errorMessage}
      </p>
    )
  }

  if (status === 'empty') {
    return <p className="collection-feedback">{emptyMessage}</p>
  }

  return null
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <a className="brand brand--footer" href="#main">
          <span>MIX <span aria-hidden="true">&amp;</span> CHILL</span>
        </a>
        <p>Drinks für jeden Anlass.</p>
        <nav aria-label="Footer-Navigation">
          <a href="#discover">Suche</a>
          <a href="#occasions">Anlässe</a>
          <a href="#inspiration">Inspiration</a>
          <a
            href="https://www.thecocktaildb.com/"
            target="_blank"
            rel="noreferrer"
          >
            TheCocktailDB
          </a>
        </nav>
      </div>
      <p className="site-footer__credit">
        Getränkedaten und -bilder von{' '}
        <a
          href="https://www.thecocktaildb.com/"
          target="_blank"
          rel="noreferrer"
        >
          TheCocktailDB
        </a>
        .
      </p>
    </footer>
  )
}
