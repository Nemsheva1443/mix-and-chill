import { CollectionFeedback } from './HomeSections.jsx'
import './ElixirGallery.css'

// Each base marks the glass foot, independently of lower fruit and garnish.
const glassPlacement = {
  13036: { height: 225, base: 2 },
  12710: { height: 252, base: 17 },
  12722: { height: 244, base: 5, center: '49%' },
  12656: { height: 219, base: 23 },
  12670: { height: 257, base: 24 },
  12560: { height: 223, base: 3, center: '45%' },
  12562: { height: 196, base: 3 },
  12564: { height: 237, base: 3 },
  12572: { height: 216, base: 3, center: '46%' },
  12618: { height: 224, base: 3 },
  12630: { height: 245, base: 3 },
  12688: { height: 240, base: 3 },
  12702: { height: 232, base: 3 },
  12704: { height: 238, base: 3, center: '43%' },
  12712: { height: 230, base: 6, center: '60%' },
  12718: { height: 246, base: 3 },
  12862: { height: 214, base: 3, center: '45%' },
  13032: { height: 191, base: 3, center: '43%' },
  15106: { height: 249, base: 3 },
  17176: { height: 248, base: 3, center: '42%' },
}

function Elixir({ drink, favorite, onOpenRecipe, onToggleFavorite }) {
  const { height, base, center = '50%' } = glassPlacement[drink.id]

  return (
    <li className="elixir-gallery__item" style={{
      '--glass-height': height,
      '--glass-base-offset': base,
      '--glass-shadow-center': center,
    }}>
      <button
        className="elixir-gallery__recipe"
        type="button"
        onClick={(event) => onOpenRecipe(drink, event.currentTarget)}
      >
        <span className="elixir-gallery__glass">
          <img
            src={`/images/elixirs/cutouts/${drink.id}.webp`}
            alt=""
            decoding="async"
            onError={(event) => { event.currentTarget.hidden = true }}
          />
        </span>
        <span className={`antique-plaque elixir-gallery__plaque${drink.name.length > 24 ? ' elixir-gallery__plaque--long' : ''}`}>
          {drink.name}
        </span>
      </button>
      <button
        className="elixir-gallery__favorite"
        type="button"
        aria-label={`Favorit: ${drink.name}`}
        aria-pressed={favorite}
        onClick={() => onToggleFavorite(drink)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20 4.5 13a4.5 4.5 0 0 1 6.3-6.4L12 7.8l1.2-1.2a4.5 4.5 0 0 1 6.3 6.4Z" />
        </svg>
      </button>
    </li>
  )
}

export default function ElixirGallery({ collection, favorites, onBack, onOpenRecipe, onToggleFavorite, onReset }) {
  return (
    <section className="elixir-gallery" aria-labelledby="elixir-gallery-title">
      <h2 className="orangerie-visually-hidden" id="elixir-gallery-title">Die Sammlung der reinen Elixiere</h2>
      <div className="elixir-gallery__navigation">
        <button className="section-heading__action antique-plaque orangerie-back-plaque" type="button" onClick={onBack}>
          <span className="orangerie-back-plaque__arrow" aria-hidden="true" />
          Zurück
        </button>
      </div>
      <div className="elixir-gallery__scene" aria-busy={collection?.status === 'loading'}>
        {collection && (
          <div className="elixir-gallery__feedback">
            <CollectionFeedback
              status={collection.status}
              errorMessage={collection.errorMessage}
              emptyMessage="Für diese Auswahl wurden keine passenden alkoholfreien Drinks gefunden."
            />
          </div>
        )}
        <ul className="elixir-gallery__drinks">
          {collection?.items.map((drink) => (
            <Elixir
              key={drink.id}
              drink={drink}
              favorite={favorites.some((item) => item.id === drink.id)}
              onOpenRecipe={onOpenRecipe}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </ul>
      </div>
      <div className="elixir-gallery__base">
        {collection && (
          <button className="elixir-gallery__reset section-heading__action antique-plaque" type="button" onClick={onReset}>
            Auswahl zurücksetzen
          </button>
        )}
      </div>
    </section>
  )
}
