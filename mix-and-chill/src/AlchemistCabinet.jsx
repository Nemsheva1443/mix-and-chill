import { useState } from 'react'
import { ingredientCatalog } from './ingredientCatalog.js'
import crown from './assets/ingredients/cabinet-crown.png'
import './AlchemistCabinet.css'

// Labels from the approved furniture pilot, independent of the recipe catalog.
const decorativeLabels = ['Himbeeren', 'Brombeeren', 'Heidelbeeren', 'Pfirsich', 'Weintrauben']
const columnCounts = [2, 3, 4, 5, 6]

function searchKey(value) {
  return value.trim().toLocaleLowerCase('de').normalize('NFD').replace(/\p{M}/gu, '')
}

export function TableExtension({ children }) {
  return <div className="alchemist-worktop">{children}</div>
}

function CabinetFrame({ children }) {
  return (
    <section className="alchemist-cabinet" id="ingredient-preview-panel"
      aria-labelledby="ingredient-preview-category">
      <img className="alchemist-cabinet__crown" src={crown} alt="" />
      <div className="alchemist-cabinet__case">{children}</div>
    </section>
  )
}

function CabinetHeader({ category, headingRef, query, onSearch, children }) {
  return (
    <>
      <h2 id="ingredient-preview-category" ref={headingRef} tabIndex={-1}>
        {category ?? 'Zutaten'}
      </h2>
      {children}
      <label className="alchemist-cabinet__search">
        Zutaten suchen
        <input type="search" value={query} onChange={(event) => onSearch(event.target.value)} />
      </label>
    </>
  )
}

function IngredientDrawer({ ingredient, selected, onToggle }) {
  const faceClass = ingredient.name.length > 15
    ? 'alchemist-drawer__face alchemist-drawer__face--long'
    : 'alchemist-drawer__face'

  return (
    <li>
      <button className="alchemist-drawer" type="button" aria-pressed={selected}
        onClick={() => onToggle(ingredient.id)}>
        <span className={faceClass}>
          <span>{ingredient.name}</span>
          <span className="alchemist-drawer__check" aria-hidden="true">✓</span>
        </span>
      </button>
    </li>
  )
}

function DrawerGrid({ ingredients, selectedIds, onToggle }) {
  return (
    <ul className="alchemist-cabinet__drawers">
      {ingredients.map((ingredient) => (
        <IngredientDrawer key={ingredient.id} ingredient={ingredient}
          selected={selectedIds.includes(ingredient.id)} onToggle={onToggle} />
      ))}
      {decorativeLabels.map((label, index) => {
        const visibility = Object.fromEntries(columnCounts.map((columns) => {
          const missing = (columns - ingredients.length % columns) % columns
          return [`--filler-${columns}`, index < missing ? 'block' : 'none']
        }))

        return (
          <li key={label} aria-hidden="true" className="alchemist-drawer-filler" style={visibility}>
            <span className="alchemist-drawer__face">{label}</span>
          </li>
        )
      })}
    </ul>
  )
}

export default function AlchemistCabinet({ category, categories, selectedIds, onToggle, headingRef, children }) {
  const [query, setQuery] = useState('')
  const term = searchKey(query)
  const matches = term
    ? ingredientCatalog.filter(({ name, apiName }) =>
      searchKey(name).includes(term) || searchKey(apiName).includes(term))
    : ingredientCatalog.filter((ingredient) => ingredient.category === category)
  const groups = term ? categories : [category]
  const count = matches.length
  const countText = `${count} ${count === 1 ? 'Zutat' : 'Zutaten'}`

  return (
    <CabinetFrame>
      <CabinetHeader category={category} headingRef={headingRef} query={query} onSearch={setQuery}>
        {children}
      </CabinetHeader>
      <p className="alchemist-cabinet__status" role="status">
        {term && (count ? `${countText} gefunden` : 'Keine Zutaten gefunden.')}
        {!term && (category ? countText : 'Wähle ein Tablett oder suche nach einer Zutat.')}
      </p>
      {groups.map((group) => {
        const ingredients = matches.filter((ingredient) => ingredient.category === group)
        if (!ingredients.length) return null

        return (
          <div key={group} className="alchemist-cabinet__group">
            {term && <h3>{group}</h3>}
            <DrawerGrid ingredients={ingredients} selectedIds={selectedIds} onToggle={onToggle} />
          </div>
        )
      })}
    </CabinetFrame>
  )
}
