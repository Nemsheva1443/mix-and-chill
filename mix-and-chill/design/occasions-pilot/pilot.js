import { occasions } from '../../src/occasions.js'
import { getCocktailDetailsById } from '../../src/api/cocktailDb.js'
import { localizeIngredientMeasure, localizeIngredientName } from '../../src/recipeLocalization.js'
import images from './images.json'

const cutouts = new Set(['12560', '12562', '12572', '12618', '12704', '12862', '13032', '13036'])
const positions = [
  [11, 43, 14, 25], [25.5, 43, 17, 25], [43, 43, 14, 25], [58, 43, 15, 25], [75, 43, 16, 25],
  [11, 70, 16, 27], [28, 70, 15, 27], [45, 70, 13, 27], [60, 70, 16, 27], [76, 70, 15, 27],
]
const labels = {
  12402: 'Tom Collins',
  12562: 'Alice Cocktail',
  12910: 'Egg Nog #4',
  12954: 'Holloween Punch',
  17195: 'Bellini',
  17207: 'Piña Colada',
}
const favoriteKey = 'magische-anlaesse-design-pilot-favorites'
const occasionGroup = document.querySelector('.occasions')
const drinks = document.querySelector('.drinks')
const status = document.querySelector('#selection-status')
const reset = document.querySelector('#reset')
const dialog = document.querySelector('dialog')
const recipeTitle = document.querySelector('#recipe-title')
const recipeBody = document.querySelector('#recipe')
let selection = null
let recipeRequest
let favorites = new Set()

try {
  const saved = JSON.parse(localStorage.getItem(favoriteKey))
  if (Array.isArray(saved)) favorites = new Set(saved)
} catch {
  // The pilot remains usable when browser storage is unavailable.
}

function create(tag, className, text) {
  const element = document.createElement(tag)
  if (className) element.className = className
  if (text) element.textContent = text
  if (tag === 'button') element.type = 'button'
  return element
}

function cocktailName(id) {
  return labels[id] ?? images[id].slice(id.length + 1, -5)
    .split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
}

async function openRecipe(id, name) {
  recipeRequest?.abort()
  const request = new AbortController()
  recipeRequest = request
  recipeTitle.textContent = name
  recipeBody.textContent = 'Rezept wird geladen …'
  dialog.showModal()

  try {
    const cocktail = await getCocktailDetailsById(id, { signal: request.signal })
    if (request.signal.aborted) return
    if (!cocktail) {
      recipeBody.textContent = 'Für diesen Cocktail ist gerade kein Rezept verfügbar.'
      return
    }
    recipeTitle.textContent = cocktail.name
    const ingredients = create('ul')
    for (const { name: ingredient, measure } of cocktail.ingredients ?? []) {
      const quantity = measure ? localizeIngredientMeasure(measure, ingredient) : ''
      ingredients.append(create('li', '', [quantity, localizeIngredientName(ingredient)].filter(Boolean).join(' ')))
    }
    recipeBody.replaceChildren(ingredients)
    if (cocktail.instructions) recipeBody.append(create('p', '', cocktail.instructions))
  } catch {
    if (!request.signal.aborted) {
      recipeBody.textContent = 'Das Rezept konnte nicht geladen werden.'
    }
  }
}

function buildDrink(id) {
  const name = cocktailName(id)
  const item = create('li', 'drink')
  const controls = create('div', 'drink-controls')
  const recipe = create('button', 'recipe-button')
  const image = create('img', 'drink-image')
  const favorite = create('button', 'favorite')
  image.alt = ''
  image.src = cutouts.has(id) ? `/images/elixirs/cutouts/${id}.webp` : `/images/elixirs/${images[id]}`
  if (!cutouts.has(id)) image.classList.add('drink-image--photo')
  recipe.append(image, create('span', 'plaque drink-name', name))
  recipe.addEventListener('click', () => openRecipe(id, name))
  favorite.setAttribute('aria-label', `Favorit: ${name}`)

  function showFavorite() {
    favorite.setAttribute('aria-pressed', String(favorites.has(id)))
    favorite.textContent = favorites.has(id) ? '♥' : '♡'
  }

  favorite.addEventListener('click', () => {
    if (favorites.has(id)) favorites.delete(id)
    else favorites.add(id)
    try {
      localStorage.setItem(favoriteKey, JSON.stringify([...favorites]))
    } catch {
      // Session state still reflects the selection.
    }
    showFavorite()
  })

  showFavorite()
  controls.append(recipe, favorite)
  item.append(controls)
  return item
}

function select(occasion) {
  selection = occasion
  for (const button of occasionGroup.children) {
    button.setAttribute('aria-pressed', String(button.dataset.id === occasion?.id))
  }
  drinks.replaceChildren(...(occasion?.cocktailIds ?? []).map(buildDrink))
  status.textContent = occasion
    ? `${occasion.cocktailIds.length} Cocktails für ${occasion.name}.`
    : 'Wähle einen Anlass für die Cocktailauswahl.'
  reset.hidden = !occasion
}

occasions.forEach((occasion, index) => {
  const button = create('button', 'plaque occasion')
  const [left, top, width, height] = positions[index]
  button.dataset.id = occasion.id
  button.style.setProperty('--left', `${left}%`)
  button.style.setProperty('--top', `${top}%`)
  button.style.setProperty('--width', `${width}%`)
  button.style.setProperty('--height', `${height}%`)
  button.append(create('span', '', occasion.name))
  button.addEventListener('click', () => select(occasion))
  occasionGroup.append(button)
})

dialog.addEventListener('close', () => recipeRequest?.abort())
document.querySelector('#back').addEventListener('click', () => {
  const target = occasionGroup.querySelector('[aria-pressed="true"]') ?? occasionGroup.firstElementChild
  target?.focus()
})
reset.addEventListener('click', () => {
  const previous = [...occasionGroup.children].find((button) => button.dataset.id === selection?.id)
  select(null)
  previous?.focus({ preventScroll: true })
})
select(occasions.find(({ id }) => id === 'summer-party'))
