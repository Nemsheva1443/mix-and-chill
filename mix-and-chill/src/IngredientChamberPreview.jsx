import { useEffect, useRef, useState } from 'react'
import AlchemistCabinet, { TableExtension } from './AlchemistCabinet.jsx'
import { AlchemyOrnament, DrinkCard } from './HomeSections.jsx'
import { getIngredientMatches } from './ingredientMatching.js'
import { useIngredientSelection } from './useIngredientSelection.js'
import alchemistTable from './assets/ingredients/alchemist-final-title-v3.png'
import './IngredientChamberPreview.css'

const sceneWidth = 1670
const sceneHeight = 942

// Measured in the original PNG. Each contour includes the attached nameplate.
const trays = [
  { name: "Spirituosen & Wein", bounds: [204, 654, 302, 95], gem: [351, 695, 16],
    contour: [[0, 21], [14, 11], [39, 4], [51, 23], [112, 29], [145, 18], [168, 28], [244, 21], [279, 2], [301, 14], [299, 26], [279, 42], [255, 49], [267, 69], [252, 94], [48, 95], [28, 78], [35, 54], [18, 44], [5, 33]] },
  { name: 'Früchte & Beeren', bounds: [685, 655, 305, 96], gem: [837, 696, 16],
    contour: [[0, 22], [16, 10], [34, 4], [54, 25], [121, 31], [151, 18], [177, 29], [247, 23], [281, 3], [302, 13], [305, 26], [290, 41], [260, 50], [267, 69], [252, 94], [51, 96], [38, 77], [48, 54], [28, 45], [8, 35]] },
  { name: 'Kräuter & Gewürze', bounds: [1175, 654, 303, 97], gem: [1329, 696, 16],
    contour: [[0, 22], [15, 11], [38, 4], [52, 25], [124, 31], [153, 19], [178, 29], [252, 23], [282, 4], [301, 15], [303, 26], [290, 42], [262, 52], [272, 71], [258, 95], [49, 97], [33, 77], [41, 56], [17, 45], [5, 34]] },
  { name: 'Säfte & Mixer', bounds: [139, 793, 381, 134], gem: [324, 863, 20],
    contour: [[0, 29], [14, 17], [43, 6], [59, 32], [114, 48], [157, 47], [185, 42], [211, 48], [293, 40], [331, 25], [355, 6], [374, 15], [381, 30], [371, 47], [349, 62], [300, 76], [286, 83], [304, 106], [285, 132], [85, 134], [67, 114], [79, 89], [106, 82], [58, 72], [23, 57], [6, 42]] },
  { name: 'Sirupe & Süße', bounds: [616, 793, 415, 135], gem: [822, 863, 20],
    contour: [[0, 30], [15, 16], [47, 7], [64, 29], [119, 46], [178, 49], [206, 42], [233, 49], [313, 41], [350, 29], [380, 7], [404, 16], [415, 29], [405, 48], [379, 62], [320, 77], [317, 84], [335, 106], [317, 133], [101, 135], [83, 111], [101, 87], [116, 81], [63, 73], [27, 59], [7, 44]] },
  { name: "Besondere Zutaten", bounds: [1123, 793, 393, 135], gem: [1319, 864, 20],
    contour: [[0, 28], [14, 16], [39, 6], [59, 29], [122, 47], [169, 49], [195, 42], [218, 49], [303, 41], [341, 25], [365, 9], [385, 17], [393, 29], [384, 47], [352, 64], [310, 76], [307, 84], [326, 111], [309, 132], [91, 135], [72, 111], [88, 88], [109, 82], [61, 72], [22, 57], [5, 42]] },
]

const percent = (position, span) => `${position / span * 100}%`

function IngredientHotspot({ tray, selected, onSelect }) {
  const [left, top, width, height] = tray.bounds
  const positioning = {
    left: percent(left, sceneWidth),
    top: percent(top, sceneHeight),
    width: percent(width, sceneWidth),
    height: percent(height, sceneHeight),
    '--gem-x': percent(tray.gem[0] - left, width),
    '--gem-y': percent(tray.gem[1] - top, height),
    '--gem-size': percent(tray.gem[2] * 2, width),
    '--tray-contour': `polygon(${tray.contour.map(([x, y]) => `${percent(x, width)} ${percent(y, height)}`).join(', ')})`,
  }

  return (
    <div className="ingredient-preview__hotspot" style={positioning}>
      <button
        className="ingredient-preview__tray"
        type="button"
        aria-label={tray.name}
        aria-pressed={selected}
        aria-controls="ingredient-preview-panel"
        onClick={onSelect}
      />
      <svg className="ingredient-preview__tray-outline" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
        <polygon points={tray.contour.map((point) => point.join(',')).join(' ')} vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="ingredient-preview__gem" aria-hidden="true" />
    </div>
  )
}

const categories = trays.map(({ name }) => name)

function AlchemyTable({ ingredients, onRemove, onReset, returnFocus, onDiscover }) {
  function removeIngredient(event, id) {
    const item = event.currentTarget.closest('li')
    const neighbor = item.nextElementSibling ?? item.previousElementSibling
    if (neighbor) {
      neighbor.querySelector('button').focus()
    } else {
      returnFocus()
    }
    onRemove(id)
  }

  return (
    <section className="alchemist-selection" aria-labelledby="ingredient-preview-table">
      <span className="alchemist-selection__tray" aria-hidden="true" />
      <h2 id="ingredient-preview-table">Dein Alchemistentisch</h2>
      <p>{ingredients.length} {ingredients.length === 1 ? 'Zutat ausgewählt' : 'Zutaten ausgewählt'}</p>
      <ul>
        {ingredients.map(({ id, name }) => (
          <li key={id}>
            <button type="button" className="alchemist-selection__remove"
              aria-label={`${name} entfernen`} onClick={(event) => removeIngredient(event, id)}>
              {name}<span aria-hidden="true">×</span>
            </button>
          </li>
        ))}
      </ul>
      <button className="section-heading__action" type="button"
        onClick={() => { returnFocus(); onReset() }}>
        Auswahl zurücksetzen
      </button>
      <button className="alchemist-selection__elixir" type="button"
        aria-haspopup="dialog" onClick={onDiscover}>
        Entdecke dein Elixier
        <span className="alchemist-selection__emerald" aria-hidden="true" />
      </button>
    </section>
  )
}

export default function IngredientChamberPreview({ onBack, favorites, onToggleFavorite, onOpenRecipe }) {
  const [category, setCategory] = useState(null)
  const [discovered, setDiscovered] = useState(null)
  const heading = useRef(null)
  const panelHeading = useRef(null)
  const dialog = useRef(null)
  const discoverButton = useRef(null)
  const selection = useIngredientSelection()
  const count = selection.ingredients.length

  function discoverElixirs(event) {
    discoverButton.current = event.currentTarget
    const matches = getIngredientMatches(selection.selectedIds, 'all', { includeDistant: true })
    setDiscovered(matches.slice(0, count))
    dialog.current.showModal()
  }

  useEffect(() => {
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [])

  return (
    <section className="ingredient-preview elixir-collection" aria-labelledby="ingredient-preview-title"
      style={{ '--scene-image': `url("${alchemistTable}")` }}>
      <h1 className="ingredient-preview__title" id="ingredient-preview-title" ref={heading} tabIndex={-1}>Die Kammer der Zutaten</h1>
      <div className="ingredient-preview__scene">
        <img
          src={alchemistTable}
          alt="Ein Alchemist steht an einem historischen Arbeitstisch mit sechs bronzenen Zutatentabletts."
          width={sceneWidth}
          height={sceneHeight}
        />
        <div className="ingredient-preview__hotspots" role="group" aria-label="Zutatentabletts">
          {trays.map((tray) => (
            <IngredientHotspot
              key={tray.name}
              tray={tray}
              selected={category === tray.name}
              onSelect={() => setCategory(tray.name)}
            />
          ))}
        </div>
      </div>
      <TableExtension>
        <AlchemistCabinet category={category} categories={categories}
          selectedIds={selection.selectedIds} onToggle={selection.toggle} headingRef={panelHeading}>
          <div className="ingredient-preview__categories" role="group" aria-label="Zutatenkategorien">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                aria-controls="ingredient-preview-panel"
                onClick={() => setCategory(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="ingredient-preview__panel-link">
            <button className="section-heading__action" type="button"
              onClick={() => panelHeading.current?.focus()}>
              Zu den Zutaten
            </button>
          </div>
        </AlchemistCabinet>
        <p role="status" className="ingredient-preview__title">
          {count} {count === 1 ? 'Zutat ausgewählt' : 'Zutaten ausgewählt'}
        </p>
        {count > 0 && (
          <AlchemyTable ingredients={selection.ingredients} onRemove={selection.remove}
            onReset={selection.reset} returnFocus={() => panelHeading.current?.focus()}
            onDiscover={discoverElixirs} />
        )}
        <div className="ingredient-preview__navigation">
          <button className="section-heading__action" type="button" onClick={onBack}>Zurück</button>
        </div>
      </TableExtension>
      <dialog ref={dialog} className="ingredient-preview__elixir-dialog"
        aria-labelledby="ingredient-preview-elixirs-title" onClose={() => {
          if (!dialog.current.open) setDiscovered(null)
        }}>
        <AlchemyOrnament />
        <h2 id="ingredient-preview-elixirs-title">Deine Elixiere</h2>
        <form method="dialog">
          <button className="dialog-close" type="submit" aria-label="Schließen" autoFocus>
            <span aria-hidden="true">×</span>
          </button>
        </form>
        {discovered?.length === 0 && <p>Für diese Auswahl gibt es keine passenden Elixiere.</p>}
        {discovered?.length > 0 && (
          <div className="cocktail-grid">
            {discovered.map(({ drink, status }) => (
              <DrinkCard key={drink.id} drink={drink} variant="elixir" nameHeading="h3"
                alcoholStatusFallback={status === 'optional' ? 'Alkohol optional' : null}
                isFavorite={favorites.some((favorite) => favorite.id === drink.id)}
                onToggleFavorite={onToggleFavorite}
                onOpenRecipe={() => {
                  dialog.current.close()
                  onOpenRecipe(drink, discoverButton.current, { localRecipe: drink })
                }} />
            ))}
          </div>
        )}
      </dialog>
    </section>
  )
}
