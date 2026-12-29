import { useEffect, useState } from 'react'
import { ingredientCatalog } from './ingredientCatalog.js'

const storageKey = 'mix-and-chill:ingredients:v1'
const ingredientsById = new Map(ingredientCatalog.map((ingredient) => [ingredient.id, ingredient]))

function readSelection() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey))
    return Array.isArray(stored)
      ? [...new Set(stored.filter((id) => ingredientsById.has(id)))]
      : []
  } catch {
    return []
  }
}

export function useIngredientSelection() {
  const [selectedIds, setSelectedIds] = useState(readSelection)

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(selectedIds))
    } catch {
      // The current selection remains usable when storage is unavailable.
    }
  }, [selectedIds])

  return {
    selectedIds,
    ingredients: selectedIds.map((id) => ingredientsById.get(id)),
    toggle: (id) => setSelectedIds((ids) => ids.includes(id)
      ? ids.filter((selectedId) => selectedId !== id)
      : [...ids, id]),
    remove: (id) => setSelectedIds((ids) => ids.filter((selectedId) => selectedId !== id)),
    reset: () => setSelectedIds([]),
  }
}
