import { classifyAlcoholStatus } from './alcoholStatus.js'
import { normalizeCocktail } from './api/cocktailDb.js'
import { ingredientCatalog } from './ingredientCatalog.js'
import { localizeIngredientName } from './recipeLocalization.js'
import snapshot from './data/ingredientRecipes.json'

const ingredientKey = (name) => name.trim().replace(/\s+/g, ' ').toLowerCase()
const ingredientsByName = new Map(ingredientCatalog.map((ingredient) => [
  ingredientKey(ingredient.apiName), ingredient,
]))
const recipesById = new Map()
const names = new Intl.Collator('de')

for (const raw of snapshot.recipes) {
  try {
    const drink = normalizeCocktail(raw)
    const status = classifyAlcoholStatus(drink.alcoholicStatus)
      ?? (drink.alcoholicStatus?.trim().toLowerCase() === 'optional alcohol' ? 'optional' : null)
    if (!drink.ingredients.length || !drink.instructions || !status) {
      continue
    }

    const required = new Map()
    for (const { name } of drink.ingredients) {
      const key = ingredientKey(name)
      const ingredient = ingredientsByName.get(key)
      required.set(ingredient?.id ?? `api:${key}`, {
        id: ingredient?.id,
        name: ingredient?.name ?? localizeIngredientName(name),
      })
    }
    recipesById.set(drink.id, { drink, status, required: [...required.values()] })
  } catch {
    // The results section reports incomplete coverage if a recipe cannot be used.
  }
}

export const hasIncompleteRecipeData = recipesById.size !== snapshot.recipeCount

export function getIngredientMatches(selectedIds, alcoholFilter, { includeDistant = false } = {}) {
  const selected = new Set(selectedIds)
  const closeMatches = []
  const otherMatches = []

  for (const { drink, status, required } of recipesById.values()) {
    if (alcoholFilter !== 'all' && status !== alcoholFilter) continue

    const missing = required.filter(({ id }) => !selected.has(id))
    const presentCount = required.length - missing.length
    if (!presentCount) continue

    const match = { drink, missing, presentCount, status }
    if (missing.length <= 2) {
      closeMatches.push(match)
    } else {
      otherMatches.push(match)
    }
  }

  const matches = includeDistant
    ? [...closeMatches, ...otherMatches]
    : closeMatches.length ? closeMatches : otherMatches
  return matches.sort((a, b) =>
    a.missing.length - b.missing.length ||
    b.presentCount - a.presentCount ||
    names.compare(a.drink.name, b.drink.name) ||
    a.drink.id.localeCompare(b.drink.id))
}
