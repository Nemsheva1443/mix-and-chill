import { occasions } from '../../src/occasions.js'
import { getCocktailDetailsById, normalizeCocktail } from '../../src/api/cocktailDb.js'
import { recipes } from '../../src/data/ingredientRecipes.json'
import { localizeIngredientMeasure, localizeIngredientName } from '../../src/recipeLocalization.js'
import images from '../occasions-pilot/images.json'
import { getGlass, getSummerGlass, getEveningOrBrunchGlass } from './glaeser.js'

const additionalGlassOccasions = new Set(['cocktail-evening', 'romantic-evening', 'brunch'])
const cutouts = new Set(['12560', '12562', '12572', '12618', '12704', '12862', '13032', '13036'])
const positions = [
  [12.4, 28, 12.3, 14.2], [28.2, 28, 12.2, 14.2], [44, 28, 12.2, 14.2], [59.5, 28, 12.3, 14.2], [76, 28, 12.4, 14.2],
  [11.2, 45, 14.8, 16.2], [29.5, 45, 12.4, 16.2], [45, 45, 12.2, 16.2], [60, 45, 15.6, 16.2], [78.2, 45, 11.6, 16.2],
]
const labels = {
  11403: 'Gin & Tonic',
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
const galleryTitle = document.querySelector('#gallery-title')
const dialog = document.querySelector('#recipe-dialog')
const favoritesDialog = document.querySelector('#favorites-dialog')
const favoritesList = document.querySelector('#favorites-list')
const favoritesEmpty = document.querySelector('#favorites-empty')
const recipeTitle = document.querySelector('#recipe-title')
const recipeBody = document.querySelector('#recipe')
let selection = null
let recipeRequest
let favorites = new Set()

try {
  const saved = JSON.parse(localStorage.getItem(favoriteKey))
  if (Array.isArray(saved)) favorites = new Set(saved.filter((id) => typeof id === 'string' && Object.hasOwn(images, id)))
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
    const localRecipe = recipes.find((recipe) => recipe.idDrink === id)
    const cocktail = localRecipe
      ? normalizeCocktail(localRecipe)
      : await getCocktailDetailsById(id, { signal: request.signal })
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
  const controls = create('div', 'controls')
  const recipe = create('button', 'antique-plaque name', name)
  const favorite = create('button', 'favorite')
  const object = create('button', 'drink-object')
  const glass = getGlass(id)
    ?? (selection?.id === 'summer-party' ? getSummerGlass(id) : null)
    ?? (additionalGlassOccasions.has(selection?.id) ? getEveningOrBrunchGlass(id) : null)
  const isCutout = cutouts.has(id)
  object.setAttribute('aria-label', 'Rezept: ' + name)
  object.tabIndex = -1

  if (glass) {
    const { file, viewBox, height, shadow, path, translucent } = glass
    item.style.setProperty('--height', height + '%')
    item.style.setProperty('--shadow', shadow + '%')
    object.innerHTML = `
      <svg class="glass" viewBox="${viewBox}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <clipPath id="glass-${id}"><path d="${path}" clip-rule="evenodd"/></clipPath>
          ${translucent ? `
            <mask id="translucency-${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="960">
              <rect width="720" height="960" fill="white"/>
              <path d="${translucent}" fill="#bcbcbc"/>
            </mask>` : ''}
        </defs>
        <image href="/images/elixirs/${file}.webp" width="720" height="960"
          clip-path="url(#glass-${id})" ${translucent ? `mask="url(#translucency-${id})"` : ''}/>
      </svg>`
  } else {
    const image = create('img', isCutout ? 'glass fallback' : 'glass fallback photo')
    image.alt = ''
    image.src = isCutout ? '/images/elixirs/cutouts/' + id + '.webp' : '/images/elixirs/' + images[id]
    object.append(image)
  }

  if (glass || isCutout) item.append(create('div', 'shadow'))
  object.addEventListener('click', () => openRecipe(id, name))
  recipe.addEventListener('click', () => openRecipe(id, name))
  favorite.setAttribute('aria-label', `Favorit: ${name}`)

  favorite.dataset.favoriteId = id
  favorite.addEventListener('click', () => toggleFavorite(id))
  showFavorite(favorite, id)
  controls.append(recipe, favorite)
  item.append(object, controls)
  return item
}

function showFavorite(button, id) {
  button.setAttribute('aria-pressed', String(favorites.has(id)))
  button.textContent = favorites.has(id) ? '♥' : '♡'
}

function toggleFavorite(id) {
  if (favorites.has(id)) favorites.delete(id)
  else favorites.add(id)
  try {
    localStorage.setItem(favoriteKey, JSON.stringify([...favorites]))
  } catch {
    // Session state still reflects the selection.
  }
  for (const button of drinks.querySelectorAll('[data-favorite-id]')) {
    if (button.dataset.favoriteId === id) showFavorite(button, id)
  }
}

function renderFavorites() {
  favoritesEmpty.hidden = favorites.size > 0
  favoritesList.replaceChildren(...[...favorites].map((id) => {
    const name = cocktailName(id)
    const item = create('li')
    const recipe = create('button', 'antique-plaque action', name)
    const remove = create('button', 'antique-plaque action', 'Entfernen')
    recipe.addEventListener('click', () => openRecipe(id, name))
    remove.setAttribute('aria-label', name + ' aus Favoriten entfernen')
    remove.addEventListener('click', () => {
      const index = [...favoritesList.children].indexOf(item)
      toggleFavorite(id)
      renderFavorites()
      const next = favoritesList.children[index] ?? favoritesList.lastElementChild
      const nextFocus = next?.querySelector('button') ?? favoritesDialog.querySelector('form button')
      nextFocus.focus()
    })
    item.append(recipe, remove)
    return item
  }))
}

document.querySelector('#open-favorites').addEventListener('click', () => {
  renderFavorites()
  favoritesDialog.showModal()
})
document.querySelector('#open-about').addEventListener('click', () => {
  document.querySelector('#about-dialog').showModal()
})
function select(occasion) {
  selection = occasion
  for (const button of occasionGroup.children) {
    button.setAttribute('aria-pressed', String(button.dataset.id === occasion?.id))
  }
  drinks.replaceChildren(...(occasion?.cocktailIds ?? []).map(buildDrink))
  status.textContent = occasion
    ? `${occasion.cocktailIds.length} Cocktails für ${occasion.name}.`
    : 'Wähle einen Anlass für die Cocktailauswahl.'
  galleryTitle.textContent = occasion
    ? 'Die Elixiere ' + (occasion.id === 'garden-party' ? 'der Gartenparty' : 'für ' + occasion.name)
    : 'Wähle einen Anlass'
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
  button.append(create('span', 'visually-hidden', occasion.name))
  button.addEventListener('click', () => {
    select(occasion)
    galleryTitle.focus({ preventScroll: true })
    galleryTitle.scrollIntoView({ block: 'center' })
  })
  occasionGroup.append(button)
})

dialog.addEventListener('close', () => recipeRequest?.abort())
document.querySelector('#back').addEventListener('click', () => {
  const target = occasionGroup.querySelector('[aria-pressed="true"]') ?? occasionGroup.firstElementChild
  target?.focus()
  target?.scrollIntoView({ block: 'center' })
})
reset.addEventListener('click', () => {
  const previous = [...occasionGroup.children].find((button) => button.dataset.id === selection?.id)
  select(null)
  previous?.focus()
  previous?.scrollIntoView({ block: 'center' })
})
const requestedOccasion = new URLSearchParams(location.search).get('anlass')
select(occasions.find(({ id }) => id === requestedOccasion)
  ?? occasions.find(({ id }) => id === 'garden-party'))
