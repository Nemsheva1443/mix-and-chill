import { useEffect, useId, useRef, useState } from 'react'
import { classifyAlcoholStatus } from './alcoholStatus.js'
import { localizeIngredientMeasure, localizeIngredientName } from './recipeLocalization.js'
import CocktailImage from './CocktailImage.jsx'
import { paths } from './navigation.js'
import { AccountActions } from './auth/AccountActions.jsx'

export function SiteHeader({ onFavoritesClick, onSearchClick, onNavigate, onAboutClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  return <header className="magic-header" role="banner">
    <a className="magic-brand" href="/#main" onClick={onNavigate}>
      <svg viewBox="0 0 36 36" aria-hidden="true">
      <path d="M5 7h26L18 20 5 7ZM18 20v9m-7 0h14" />
      </svg>MIX &amp; CHILL</a>
    <button className="magic-menu-toggle" type="button" aria-expanded={isMenuOpen} aria-controls="magic-navigation" onClick={() => setIsMenuOpen(!isMenuOpen)}>Menü</button>
    <nav id="magic-navigation" className={isMenuOpen ? 'is-open' : ''} aria-label="Hauptnavigation">
      <a href="/#main" aria-current="page" onClick={onNavigate}>Home</a>
      <button type="button" onClick={(event) => onFavoritesClick(event.currentTarget)}>Favoriten</button>
      {onAboutClick
        ? <button type="button" aria-haspopup="dialog" onClick={onAboutClick}>Über das Projekt</button>
        : <span>Über das Projekt</span>}
      <AccountActions />
    </nav>
    <div className="magic-header__actions">
      <button type="button" aria-label="Suche öffnen" onClick={(event) => onSearchClick(event.currentTarget)}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10" cy="10" r="7" />
      <path d="m15 15 7 7" />
      </svg>
      </button>
      <button type="button" aria-label="Favoriten öffnen" onClick={(event) => onFavoritesClick(event.currentTarget)}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21 3 12C-3 4 7-2 12 5c5-7 15-1 9 7Z" />
      </svg>
      </button>
    </div>
  </header>
}

const magicCards = [
  { title: 'Verzaubere mich!', description: 'Finde den perfekten Drink für deine Stimmung.', illustration: 'wand', frame: 'left' },
  { title: 'Die Kammer der Zutaten', description: 'Welche Zutaten hast du gerade zur Hand?', illustration: 'potion', frame: 'level', href: import.meta.env.DEV ? paths.ingredients : undefined },
  { title: 'Magische Anlässe', description: 'Der passende Cocktail für jeden Moment.', illustration: 'candles', frame: 'right', href: paths.occasions },
  { title: 'Magie ohne Promille', description: 'Alkoholfreie Drinks – aber ebenso zauberhaft.', illustration: 'leaf', frame: 'level', href: paths['non-alcoholic'] },
]

const levelFramePath = 'M48 9 L422 9 Q425 23 437 27 Q441 39 460 43 L460 158 Q444 161 438 174 Q425 178 421 191 L48 191 Q44 178 31 174 Q27 161 10 158 L10 43 Q28 39 32 27 Q44 23 48 9 Z'

export function MagicFrame({ direction, panelColor }) {
  const id = useId()
  const upperPath = 'M48 9 L422 9 Q426 23 438 27 Q442 39 460 43 L460 158 Q443 161 439 174 Q426 178 422 191 L48 191 Q44 178 31 174 Q27 161 10 158 L10 43 Q28 39 32 27 Q44 23 48 9 Z'
  return (
    <svg className="magic-frame" viewBox="0 0 470 200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id + '-gold'} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#fff0c4" />
          <stop offset="0.12" stopColor="#b87832" />
          <stop offset="0.38" stopColor="#f3cb83" />
          <stop offset="0.56" stopColor="#563011" />
          <stop offset="0.8" stopColor="#d39b51" />
          <stop offset="1" stopColor="#f7d99b" />
        </linearGradient>
        <radialGradient id={id + '-panel'} cx="0.18" cy="0.5" r="0.9">
          <stop offset="0" stopColor="#0b2b1d" />
          <stop offset="0.55" stopColor="#04120b" />
          <stop offset="1" stopColor="#020704" />
        </radialGradient>
      </defs>
      <g transform={direction === 'right' ? 'translate(470 0) scale(-1 1)' : undefined}>
        <g className="magic-frame__perspective">
          <path d={upperPath} fill={panelColor ?? 'url(#' + id + '-panel)'} stroke="#291809" strokeWidth="10" />
          <path d={upperPath} fill="none" stroke={'url(#' + id + '-gold)'} strokeWidth="6" strokeOpacity=".85" />
          <path d={upperPath} fill="none" stroke="#503014" strokeWidth="2.2" />
          <path d={upperPath} transform="translate(6 5) scale(.974 .95)" fill="none" stroke="#e9c185" strokeWidth=".85" strokeOpacity=".78" />
        </g>
        <g className="magic-frame__level">
          <path d={levelFramePath} fill={panelColor ?? 'url(#' + id + '-panel)'} stroke="#291809" strokeWidth="10" />
          <path d={levelFramePath} fill="none" stroke={'url(#' + id + '-gold)'} strokeWidth="6" strokeOpacity=".85" />
          <path d={levelFramePath} fill="none" stroke="#503014" strokeWidth="2.2" />
          <path d={levelFramePath} transform="translate(6 5) scale(.974 .95)" fill="none" stroke="#e9c185" strokeWidth=".85" strokeOpacity=".78" />
        </g>
      </g>
    </svg>
  )
}

function MagicIllustration({ type }) {
  const id = useId()
  return (
    <svg className="magic-card__icon" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id + '-metal'} x2="0.6" y2="1">
          <stop stopColor="#ffe6ac" /><stop offset=".45" stopColor="#dca656" /><stop offset="1" stopColor="#8b592a" />
        </linearGradient>
        <radialGradient id={id + '-glow'}>
          <stop stopColor="#183b27" stopOpacity=".9" /><stop offset="1" stopColor="#0b2116" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="48" cy="52" r="47" fill={'url(#' + id + '-glow)'} stroke="none" />
      <g stroke={'url(#' + id + '-metal)'} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {type === 'wand' && <>
          <path d="M14 85 61 29l5 4-47 56ZM56 35l5 4M23 76l5 4" />
          <path d="m66 11 3 12 12 4-12 3-3 13-4-13-12-3 12-4Z" fill="#e9c185" strokeWidth=".8" />
          <path d="M41 15v7m-3-3h6M83 47v9m-4-5h8M78 11v5m-2-2h4M48 45v5m-3-2h6" />
          <g fill="#f5d494" stroke="none"><circle cx="49" cy="7" r="1.5" /><circle cx="87" cy="31" r="2" /><circle cx="37" cy="33" r="1.5" /></g>
        </>}
        {type === 'potion' && <>
          <path d="M38 12h24v7H38ZM43 19l-1 27C18 59 20 85 43 91h16c22-8 23-32-3-45V19" />
          <path d="M31 65q17 8 36 0c5 12-3 20-12 22H44c-10-4-15-11-13-22Z" fill={'url(#' + id + '-metal)'} />
          <path d="M46 24v24c-9 5-15 12-16 20M38 14h25" stroke="#ffe6ac" strokeWidth="1" />
          <g fill="#0b2b1d" stroke="none"><circle cx="43" cy="74" r="2" /><circle cx="57" cy="79" r="1.5" /><circle cx="53" cy="69" r="1" /></g>
        </>}
        {type === 'candles' && <>
          <path d="M19 48h11v33H19ZM43 32h12v49H43ZM68 51h11v30H68Z" fill="#e6c187" />
          <path d="M24 49v10m5-7v15M48 33v13m6-10v18M72 52v9" stroke="#fff0c4" strokeWidth="2.5" />
          <path d="M16 83h18m5 0h20m5 0h19M25 83v7m24-7v10m25-10v7M15 92h20m4 3h20m5-3h20M25 44c-8-4-1-12 0-19 5 9 7 15 0 19ZM49 28c-9-5 0-17 0-24 6 11 8 19 0 24ZM74 47c-8-4-1-12 0-19 5 9 7 15 0 19Z" fill="#ffe6ac" />
        </>}
        {type === 'leaf' && <>
          <path d="M18 86 83 17M28 73C9 35 63 42 89 9c-1 46-17 73-61 64Z" />
          <path d="M29 70 26 52m14 7-1-19m12 9 21-4m-9-8 16-6M37 67l24-4M19 67C4 57 9 34 19 26c2 11 8 15 13 19" />
          <path d="M31 72c24 6 44-17 52-45" stroke="#fce0a3" strokeWidth=".9" />
        </>}
      </g>
    </svg>
  )
}

export function AlchemyOrnament() {
  return (
    <div className="magic-ornament" aria-hidden="true">
      <span />
      <svg viewBox="0 0 48 48">
        <path d="M24 3 3 43h42ZM24 3v40" />
        <circle cx="24" cy="30" r="12" />
      </svg>
      <span />
    </div>
  )
}

export function HeroSection({ onQuizStart, onCollectionOpen }) {
  return (
    <section className="magic-hero" aria-labelledby="hero-title">
      <div className="magic-title">
        <h1 id="hero-title">MIX &amp; CHILL</h1>
        <AlchemyOrnament />
        <p>Der magische Cocktail-Guide</p>
      </div>
      <div className="magic-scene" aria-hidden="true" />
      <div className="magic-cards">
        {magicCards.map(({ title, description, href, illustration, frame }) => (
          <article className={'magic-card magic-card--' + frame} key={title}>
            <MagicFrame direction={frame} />
            <MagicIllustration type={illustration} />
            <div className="magic-card__copy">
              <h2>{title}</h2>
              <p>{description}</p>
              {!href && frame !== 'left' && <small>Bald verfügbar</small>}
            </div>
            {frame === 'left' && <button className="magic-card__link magic-quiz-trigger" type="button" onClick={onQuizStart} aria-label={title}><span aria-hidden="true">&#8594;</span></button>}
            {href && (
              <a className="magic-card__link" href={href} aria-label={title} onClick={onCollectionOpen}>
                <span aria-hidden="true">→</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export function SearchDialog({ query, onQueryChange, onSearch, onClose, children }) {
  const inputRef = useRef(null)
  useEffect(() => {
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()
    return () => {
      document.body.style.overflow = overflow
    }
  }, [])
  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    }
    if (event.key === 'Tab') {
      const controls = event.currentTarget.querySelectorAll('button:not(:disabled), input:not(:disabled), a[href], [tabindex="0"]')
      const first = controls[0]
      const last = controls[controls.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      }
      else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
  }
  return <div className="dialog-backdrop">
      <section className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-dialog-title" onKeyDown={handleKeyDown}>
    <div className="favorites-dialog__heading">
      <h2 id="search-dialog-title">Cocktailsuche</h2>
      <button className="dialog-close" type="button" aria-label="Suche schließen" onClick={onClose}>×</button>
      </div>
    <form className="search-form" role="search" onSubmit={onSearch} aria-label="Getränk suchen">
      <label htmlFor="cocktail-search">Getränk suchen</label>
      <div className="search-form__controls">
      <input ref={inputRef} id="cocktail-search" name="query" autoComplete="off" type="search" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Mojito oder Martini …" required />
      <button type="submit">Suchen</button>
    </div>
      </form>{children}
  </section>
      </div>
}

const portalApertures = [
  ['18%', '9%'],
  ['17%', '12%'],
  ['14%', '14%'],
  ['12%', '17%'],
  ['9%', '19%'],
]

const portalMagicColors = [
  '#ff9cb0', '#6ee6df', '#ff9136', '#ff645c', '#a8d7ff',
  '#c6a0ff', '#a6ed91', '#86acff', '#ff7eb8', '#ffd37e',
]

export function OccasionSection({
  occasions,
  selectedOccasionId,
  onSelectOccasion,
  framed,
  sectionId = 'occasions',
  title = 'Die Alchemie des Augenblicks',
  eyebrow = 'BESONDERE AUGENBLICKE',
  intro,
}) {
  const frameClip = useId()
  const extraPortalsId = useId()
  const arched = sectionId === 'occasions'
  const hasLevelFrame = framed && !arched
  const cardVariant = arched ? ' occasion-card--arched' : hasLevelFrame ? ' occasion-card--framed' : ''
  const [showAll, setShowAll] = useState(false)
  const visibleOccasions = arched || showAll ? occasions : occasions.slice(0, 6)
  const hiddenSelection = arched && !showAll
    ? occasions.slice(5).find((occasion) => occasion.id === selectedOccasionId)
    : undefined

  const cards = visibleOccasions.map((occasion, index) => (
    <button
      className={'occasion-card' + cardVariant}
      style={arched
        ? {
            '--portal-position': `${(index % 5) * 25}% ${index < 5 ? 0 : 100}%`,
            '--portal-left': portalApertures[index % 5][0],
            '--portal-right': portalApertures[index % 5][1],
            '--portal-top': index < 5 ? '21.5%' : '17.5%',
            '--portal-bottom': index < 5 ? '19%' : '24%',
            '--portal-magic': portalMagicColors[index],
          }
        : hasLevelFrame ? { '--occasion-frame-clip': 'url(#' + frameClip + ')' } : undefined}
      key={occasion.id}
      type="button"
      aria-label={occasion.name}
      aria-pressed={selectedOccasionId === occasion.id}
      onClick={() => onSelectOccasion(occasion.id)}
    >
      {arched ? (
        <div className="occasion-card__art" aria-hidden="true">
          <div className="occasion-card__portal-opening">
            <div className="occasion-card__portal-world" />
            <div className="occasion-card__portal-magic" />
          </div>
        </div>
      ) : (
        <div className="occasion-card__art">
          <img
            className="occasion-card__image"
            src={(framed && occasion.featuredImage?.src) || occasion.image}
            alt={(framed && occasion.featuredImage?.alt) || occasion.imageAlt}
            width="1200"
            height="720"
            loading="lazy"
          />
          <div className="occasion-card__scrim" aria-hidden="true" />
        </div>
      )}
      {hasLevelFrame && <MagicFrame direction="level" panelColor="none" />}
      <h3>{arched ? <span>{occasion.name}</span> : occasion.name}</h3>
      {hasLevelFrame && <span className="occasion-card__arrow" aria-hidden="true">&rarr;</span>}
    </button>
  ))

  return (
    <section
      className="occasion-section page-section"
      id={sectionId}
      aria-labelledby={sectionId + '-title'}
    >
      <div className="section-heading">
        <div>
          <p className="section-heading__overline">{eyebrow}</p>
          <h2 id={sectionId + '-title'}>{title}</h2>
          {sectionId === 'occasions' && <AlchemyOrnament />}
          {sectionId === 'non-alcoholic' && (
            <span className="botanical-ornament" aria-hidden="true"><span /></span>
          )}
          {intro && (
            <p className="occasion-intro">{intro}</p>
          )}
        </div>
        {!arched && !showAll && occasions.length > 6 && (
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

      {hasLevelFrame && (
        <svg className="occasion-frame-defs" width="0" height="0" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id={frameClip} clipPathUnits="objectBoundingBox">
              <path d={levelFramePath} transform="scale(.00212766 .005)" />
            </clipPath>
          </defs>
        </svg>
      )}
      {arched ? (
        <div className="portal-gallery">
          <div className="occasion-grid" id="occasion-grid">{cards.slice(0, 5)}</div>
          {cards.length > 5 && (
            <>
              <div className="portal-gallery__extra" id={extraPortalsId} hidden={!showAll}>
                <div className="occasion-grid">{cards.slice(5)}</div>
              </div>
              <div className="portal-gallery__disclosure">
                <button
                  className="portal-gallery__toggle"
                  type="button"
                  aria-expanded={showAll}
                  aria-controls={extraPortalsId}
                  aria-describedby={hiddenSelection ? extraPortalsId + '-selection' : undefined}
                  onClick={() => setShowAll(!showAll)}
                >
                  <span className="portal-gallery__toggle-label">
                    {showAll ? 'Weniger Portale anzeigen' : 'Weitere Portale entdecken'}
                    <span className="portal-gallery__chevron" aria-hidden="true" />
                  </span>
                </button>
                {hiddenSelection && (
                  <p className="portal-gallery__selection" id={extraPortalsId + '-selection'}>
                    Ausgewählt: {hiddenSelection.name}
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="occasion-grid" id="occasion-grid">{cards}</div>
      )}
    </section>
  )
}

export function DrinkCard({
  drink,
  variant,
  nameHeading: NameHeading = 'h3',
  recipeNote,
  alcoholStatusFallback = null,
  isFavorite = false,
  onToggleFavorite,
  onOpenRecipe,
}) {
  const isElixir = variant === 'elixir'
  const classifiedAlcoholStatus = classifyAlcoholStatus(drink.alcoholicStatus)
  const alcoholStatusLabel =
    classifiedAlcoholStatus === 'Alcoholic'
      ? 'Alkoholhaltig'
      : classifiedAlcoholStatus === 'Non alcoholic'
        ? 'Alkoholfrei'
        : alcoholStatusFallback

  return (
    <article className={isElixir ? 'drink-card drink-card--elixir' : 'drink-card'}>
      <div className="drink-card__image-frame">
        <CocktailImage
          drink={drink}
          className="drink-card__image"
          alt=""
          width="500"
          height="500"
          loading="lazy"
          fallback={
            <div
              className="drink-card__image-fallback"
              role="img"
              aria-label={`Für ${drink.name} ist kein Bild verfügbar`}
            >
              Bild nicht verfügbar
            </div>
          }
        />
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
        <NameHeading className="drink-card__name">{drink.name}</NameHeading>
        {alcoholStatusLabel && (
          <p
            className={`drink-card__status${alcoholStatusLabel === 'Alkoholfrei' ? ' drink-card__status--alcohol-free' : ''}`}
          >
            {alcoholStatusLabel}
          </p>
        )}
        {recipeNote}
        {onOpenRecipe && (
          <button
            className="drink-card__recipe-action"
            type="button"
            onClick={(event) => onOpenRecipe(drink, event.currentTarget)}
          >
            {isElixir ? 'Rezept entdecken' : 'Rezept ansehen'}
            {isElixir && <span className="drink-card__recipe-arrow" aria-hidden="true" />}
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
        <CocktailImage
          drink={drink}
          alt=""
          width="500"
          height="500"
          loading="lazy"
          fallback={<div className="nonalcoholic-promotion__fallback" aria-hidden="true" />}
        />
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
                <CocktailImage
                  drink={drink}
                  alt=""
                  width="56"
                  height="56"
                  fallback={
                    <span
                      className="favorites-dialog__image-fallback"
                      aria-hidden="true"
                    />
                  }
                />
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
  const classifiedAlcoholStatus = classifyAlcoholStatus(displayedDrink.alcoholicStatus)
  const alcoholStatusLabel =
    classifiedAlcoholStatus === 'Alcoholic'
      ? 'Alkoholhaltig'
      : classifiedAlcoholStatus === 'Non alcoholic'
        ? 'Alkoholfrei'
        : null
  const instructionSteps =
    recipe?.instructions
      ?.split(/\r?\n/)
      .map((step) => step.trim())
      .filter(Boolean) ?? []

  useEffect(() => {
    closeButtonRef.current?.focus({ preventScroll: true })
  }, [drink.id])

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
    <div className="dialog-backdrop recipe-dialog-backdrop">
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
        <div
          key={drink.id}
          className="recipe-dialog__scroll"
          role="region"
          aria-label="Rezeptinhalt"
          tabIndex={0}
        >
          <div className="recipe-dialog__layout">
            <div className="recipe-dialog__image">
              <CocktailImage
                drink={displayedDrink}
                alt=""
                width="700"
                height="900"
                fallback={
                  <div
                    className="recipe-dialog__image-fallback"
                    role="img"
                    aria-label={`Für ${displayedDrink.name} ist kein Bild verfügbar`}
                  >
                    Bild nicht verfügbar
                  </div>
                }
              />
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
                            <span>{localizeIngredientName(name)}</span>
                            {measure && <span>{localizeIngredientMeasure(measure, name)}</span>}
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
