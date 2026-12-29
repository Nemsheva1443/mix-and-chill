import { useState } from 'react'
import { AlchemyOrnament, DrinkCard } from './HomeSections.jsx'
import { hasIncompleteRecipeData } from './ingredientMatching.js'
import './IngredientResults.css'

const pageSize = 7
const filters = [
  { value: 'all', label: 'Alle Elixiere' },
  { value: 'Alcoholic', label: 'Mit Alkohol' },
  { value: 'Non alcoholic', label: 'Ohne Alkohol' },
]
const groups = ['Sofort verzaubern', 'Fast magisch', 'Weitere Möglichkeiten', 'Entdecke weitere Elixiere']

function IngredientNote({ missing }) {
  if (!missing.length) {
    return <p className="ingredient-results__note ingredient-results__note--ready">Alle Zutaten vorhanden</p>
  }

  return (
    <p className="ingredient-results__note">
      {missing.length === 1 ? 'Fehlt: ' : 'Fehlen: '}
      {missing.map(({ name }) => name).join(', ')}
    </p>
  )
}

function ResultList({ matches, favorites, onToggleFavorite, onOpenRecipe }) {
  const [limit, setLimit] = useState(pageSize)
  const visible = matches.slice(0, limit)
  const hasMore = visible.length < matches.length

  return (
    <>
      {groups.map((title, index) => {
        const group = visible.filter(({ missing }) => Math.min(missing.length, 3) === index)
        if (!group.length) return null

        return (
          <section className="ingredient-results__group" key={title}
            aria-labelledby={`ingredient-result-group-${index}`}>
            <h3 id={`ingredient-result-group-${index}`}>{title}</h3>
            <div className="cocktail-grid">
              {group.map(({ drink, missing, status }) => (
                <DrinkCard key={drink.id} drink={drink} variant="elixir" nameHeading="h4"
                  alcoholStatusFallback={status === 'optional' ? 'Alkohol optional' : null}
                  isFavorite={favorites.some((favorite) => favorite.id === drink.id)}
                  onToggleFavorite={onToggleFavorite}
                  onOpenRecipe={(item, trigger) => onOpenRecipe(item, trigger, { localRecipe: drink })}
                  recipeNote={<IngredientNote missing={missing} />} />
              ))}
            </div>
          </section>
        )
      })}
      {(hasMore || limit > pageSize) && (
        <button type="button" className="section-heading__action ingredient-results__more"
          aria-disabled={!hasMore}
          onClick={() => { if (hasMore) setLimit((previous) => previous + pageSize) }}>
          {hasMore ? 'Weitere Elixiere anzeigen' : 'Alle Elixiere angezeigt'}
        </button>
      )}
      <p className="ingredient-preview__title" role="status" aria-atomic="true">
        {visible.length} von {matches.length} Elixieren angezeigt
      </p>
    </>
  )
}

export default function IngredientResults({
  selectedIds, matches, filter, onFilterChange, favorites, onToggleFavorite, onOpenRecipe,
}) {
  if (!selectedIds.length) return null

  return (
    <section className="ingredient-results elixir-collection" aria-labelledby="ingredient-results-title">
      <div className="section-heading">
        <p className="section-heading__overline">AUS ZUTATEN WIRD MAGIE</p>
        <h2 id="ingredient-results-title">Die Alchemie deiner Zutaten</h2>
        <AlchemyOrnament />
      </div>
      <div className="ingredient-results__filters" role="group" aria-label="Alkoholgehalt">
        {filters.map(({ value, label }) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => onFilterChange(value)}>
            {label}
          </button>
        ))}
      </div>
      {hasIncompleteRecipeData && (
        <p className="ingredient-results__feedback" role="status">
          Die Rezeptbasis ist unvollständig. Es werden nur gültige Rezepte berücksichtigt.
        </p>
      )}
      {matches.length > 0 ? (
        <ResultList key={`${filter}:${selectedIds.join(',')}`} matches={matches} favorites={favorites}
          onToggleFavorite={onToggleFavorite} onOpenRecipe={onOpenRecipe} />
      ) : (
        <p className="ingredient-results__feedback" role="status">
          Wähle weitere Zutaten, um passende Elixiere für diesen Filter zu entdecken.
        </p>
      )}
    </section>
  )
}
