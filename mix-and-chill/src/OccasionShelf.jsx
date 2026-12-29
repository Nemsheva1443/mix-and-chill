import { useId, useRef } from 'react'
import { CollectionFeedback } from './HomeSections.jsx'
import { occasionGlassAssets } from './occasionGlassAssets.js'
import './AntiquePlaque.css'
import './OccasionShelf.css'

const positions = [
  [12.4, 28, 12.3, 14.2], [28.2, 28, 12.2, 14.2], [44, 28, 12.2, 14.2],
  [59.5, 28, 12.3, 14.2], [76, 28, 12.4, 14.2], [11.2, 45, 14.8, 16.2],
  [29.5, 45, 12.4, 16.2], [45, 45, 12.2, 16.2], [60, 45, 15.6, 16.2],
  [78.2, 45, 11.6, 16.2],
]

function Glass({ asset }) {
  const id = useId()
  if (!asset.path) return <img className="occasion-shelf__glass" src={asset.src} alt="" />

  return (
    <svg className="occasion-shelf__glass" viewBox={asset.viewBox} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <clipPath id={id}><path d={asset.path} clipRule="evenodd" /></clipPath>
        {asset.translucent && (
          <mask id={id + '-clear'} maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="960">
            <rect width="720" height="960" fill="white" />
            <path d={asset.translucent} fill="#bcbcbc" />
          </mask>
        )}
      </defs>
      <image href={asset.src} width="720" height="960" clipPath={`url(#${id})`}
        mask={asset.translucent ? `url(#${id}-clear)` : undefined} />
    </svg>
  )
}

const plaqueNames = {
  11403: 'Gin & Tonic',
  13377: 'Sea Breeze',
  17207: 'Piña Colada',
}

function ShelfDrink({ drink, favorite, onOpenRecipe, onToggleFavorite }) {
  const asset = occasionGlassAssets[drink.id]
  const name = plaqueNames[drink.id] ?? drink.name
  return (
    <li className="occasion-shelf__drink" style={{
      '--glass-height': asset ? asset.height * .69 + '%' : undefined,
      '--glass-shadow': asset ? asset.shadow + '%' : undefined,
    }}>
      {asset && <span className="occasion-shelf__shadow" aria-hidden="true" />}
      <button className="occasion-shelf__recipe" type="button"
        onClick={(event) => onOpenRecipe(drink, event.currentTarget)}>
        {asset && <span className="occasion-shelf__object"><Glass asset={asset} /></span>}
        <span className="antique-plaque occasion-shelf__name">{name}</span>
      </button>
      <button className="occasion-shelf__favorite" type="button"
        aria-label={`Favorit: ${name}`} aria-pressed={favorite}
        onClick={() => onToggleFavorite(drink)}>
        <span aria-hidden="true">{favorite ? '♥' : '♡'}</span>
      </button>
    </li>
  )
}

export default function OccasionShelf({
  navigation, occasions, selection, collection, favorites, backRef,
  onSelect, onOpenRecipe, onToggleFavorite, onReset, onExit,
}) {
  const heading = useRef(null)
  const controls = useRef(null)
  const selector = useRef(null)
  const about = useRef(null)

  function focusSelection() {
    const target = selector.current.getClientRects().length
      ? selector.current
      : controls.current.querySelector('[aria-pressed="true"]')
        ?? controls.current.firstElementChild
    target?.focus()
    target?.scrollIntoView({ block: 'center' })
  }

  function choose(id) {
    if (!id) {
      onReset()
      return
    }
    onSelect(id)
    heading.current.focus({ preventScroll: true })
    heading.current.scrollIntoView({ block: 'center' })
  }

  return (
    <div className="occasion-shelf">
      <div className="occasion-shelf__navigation">
        {navigation(() => about.current.showModal())}
      </div>
      <div className="occasion-shelf__hall">
        <h1 className="occasion-shelf__sr">Magische Anlässe – Der Saal der Einladungen</h1>
        <img src="/images/occasions/magische-anlaesse-regal.png" width="1199" height="1312" alt="" />
        <div className="occasion-shelf__hotspots" role="group" aria-label="Anlass auswählen" ref={controls}>
          {occasions.map((occasion, index) => {
            const [left, top, width, height] = positions[index]
            return (
              <button type="button" key={occasion.id} aria-label={occasion.name}
                aria-pressed={selection?.id === occasion.id}
                style={{ left: left + '%', top: top / .629573 + '%', width: width + '%', height: height / .629573 + '%' }}
                onClick={() => choose(occasion.id)} />
            )
          })}
        </div>
      </div>
      <div className="occasion-shelf__selector">
        <label htmlFor="shelf-occasion">Anlass auswählen</label>
        <select ref={selector} id="shelf-occasion" value={selection?.id ?? ''}
          onChange={(event) => choose(event.target.value)}>
          <option value="">Bitte wählen</option>
          {occasions.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
      </div>
      <section className="occasion-shelf__gallery" aria-labelledby="occasion-shelf-title"
        aria-busy={Boolean(selection && collection.status === 'loading')}>
        <div className="occasion-shelf__architecture" aria-hidden="true" />
        <header className="occasion-shelf__heading">
          <h2 id="occasion-shelf-title" ref={heading} tabIndex={-1}>
            {selection?.id === 'garden-party' ? 'Die Elixiere der Gartenparty'
              : selection ? `Die Elixiere für ${selection.name}` : 'Wähle einen Anlass'}
          </h2>
          <div className="occasion-shelf__ornament" aria-hidden="true">❧</div>
        </header>
        <ul className="occasion-shelf__drinks">
          {collection.items.map((drink) => (
            <ShelfDrink key={drink.id} drink={drink}
              favorite={favorites.some((item) => item.id === drink.id)}
              onOpenRecipe={onOpenRecipe} onToggleFavorite={onToggleFavorite} />
          ))}
        </ul>
        {selection && (
          <div className={'occasion-shelf__feedback' + (collection.items.length ? ' occasion-shelf__feedback--alongside' : '')} aria-live="polite">
            <CollectionFeedback status={collection.status} errorMessage={collection.errorMessage}
              emptyMessage="Für diesen Anlass wurden keine passenden Drinks gefunden." />
          </div>
        )}
        <div className="occasion-shelf__actions">
          <button ref={backRef} className="antique-plaque" type="button"
            onClick={selection ? focusSelection : onExit}>← Zurück</button>
          {selection && (
            <button className="antique-plaque" type="button" onClick={() => {
              focusSelection()
              onReset()
            }}>Auswahl zurücksetzen</button>
          )}
        </div>
      </section>
      <dialog className="occasion-shelf__about" ref={about} aria-labelledby="occasion-about-title">
        <form method="dialog"><button className="antique-plaque" type="submit">Schließen</button></form>
        <h2 id="occasion-about-title">Über das Projekt</h2>
        <p>MIX &amp; CHILL hilft dir, Drinks für verschiedene Anlässe zu entdecken, Rezepte zu öffnen und deine Favoriten zu speichern.</p>
      </dialog>
    </div>
  )
}
