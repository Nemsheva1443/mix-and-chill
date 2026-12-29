import { normalizeCocktail } from '../../src/api/cocktailDb.js'
import { recipes } from '../../src/data/ingredientRecipes.json'

const get = id => document.getElementById(id)
const book = get('book')
const toggle = get('toggle-book')
const sectionMenu = get('section-menu')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const images = {
  '11007': '11007-margarita.webp',
  '11003': '11003-negroni.webp',
  '11001': '11001-old-fashioned.webp',
}
const ingredientLabels = {
  'Triple sec': 'Orangenlikör (Triple Sec)',
  'Lime juice': 'Limettensaft',
  Salt: 'Salz',
  'Sweet Vermouth': 'Süßer Wermut',
  Bourbon: 'Bourbon-Whiskey',
  'Angostura bitters': 'Angosturabitter',
  Sugar: 'Zucker',
  Water: 'Wasser',
}
const measureLabels = {
  '1 1/2 oz': '45 ml',
  '1/2 oz': '15 ml',
  '1 oz': '30 ml',
  '4.5 cL': '45 ml',
  '2 dashes': '2 Spritzer',
  '1 cube': '1 Würfel',
  dash: '1 Spritzer',
}
// Translate the complete source instructions where its German field omits steps.
const completeGermanInstructions = {
  '11003': 'Die Zutaten in einem Glas über Eis verrühren, garnieren und servieren.',
  '11001': 'Den Zuckerwürfel in einen Tumbler geben, mit Angosturabitter tränken und einen Spritzer Wasser hinzufügen. Den Zucker zerdrücken, bis er sich auflöst. Das Glas mit Eiswürfeln füllen und den Whiskey hinzufügen. Mit einer gedrehten Orangenzeste und einer Cocktailkirsche garnieren.',
}
const drinks = ['11007', '11003', '11001'].map(id =>
  normalizeCocktail(recipes.find(drink => drink.idDrink === id)),
)
const storagePrefix = 'mix-and-chill.grimoire-pilot.favorites:'
let storageKey
let favorites = new Set()
let selected
let timers = []

function readFavorites(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (Array.isArray(saved)) return new Set(saved.filter(id => Object.hasOwn(images, id)))
  } catch {
    // The pilot also works without storage.
  }
  return new Set(drinks.map(drink => drink.id))
}

export function showCabinet(userId, firstName) {
  const key = storagePrefix + userId
  if (storageKey !== key) {
    clearOpening()
    storageKey = key
    favorites = readFavorites(key)
    selected = drinks.find(drink => favorites.has(drink.id))
    book.classList.remove('arriving')
    book.hidden = false
    document.body.dataset.stage = 'reading'
    toggle.setAttribute('aria-expanded', 'true')
    get('status').textContent = ''
    get('session-error').hidden = true
    render()
  }
  const owner = get('book-owner')
  owner.hidden = !firstName
  owner.textContent = firstName ? 'Aus der Sammlung von ' + firstName : ''
  const monogram = get('account-monogram')
  monogram.hidden = !firstName
  monogram.textContent = firstName ? Array.from(firstName)[0].toLocaleUpperCase('de') : ''
  monogram.setAttribute('aria-label', firstName)
  get('pilot-header').hidden = false
  get('pilot-cabinet').hidden = false
}

export function hideCabinet() {
  get('pilot-header').hidden = true
  get('pilot-cabinet').hidden = true
  sectionMenu.open = false
  clearOpening()
  storageKey = undefined
  selected = undefined
  favorites.clear()
}

function render() {
  const entries = drinks.filter(drink => favorites.has(drink.id))
  get('empty').hidden = entries.length > 0
  get('recipes').replaceChildren(...entries.map(drink => {
    const item = document.createElement('li')
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = drink.name
    if (drink === selected) button.setAttribute('aria-current', 'true')
    button.addEventListener('click', () => {
      selected = drink
      render()
      get('recipe-title').focus()
    })
    item.append(button)
    return item
  }))
  get('recipe').hidden = !selected
  get('select-hint').hidden = Boolean(selected) || entries.length === 0
  if (!selected) return

  get('recipe-title').textContent = selected.name
  const image = get('recipe-image')
  image.src = '/images/elixirs/' + images[selected.id]
  image.alt = selected.name
  get('botanical').hidden = selected.id !== '11007'
  get('ingredients').replaceChildren(...selected.ingredients.map(({ name, measure }) => {
    const item = document.createElement('li')
    item.textContent = [measureLabels[measure] ?? measure, ingredientLabels[name] ?? name]
      .filter(Boolean).join(' ')
    return item
  }))
  get('preparation').textContent = completeGermanInstructions[selected.id] ?? selected.instructions
}

function revealBook(animate) {
  document.body.dataset.stage = animate ? 'archive' : 'reading'
  book.classList.remove('arriving')
  book.hidden = false
  if (!animate) {
    get('book-title').focus()
    return
  }
  const mirror = document.querySelector('.scene-art').getBoundingClientRect()
  const landing = book.getBoundingClientRect()
  book.style.setProperty('--mirror-x', (mirror.left + mirror.width * .635 - landing.left - landing.width / 2) + 'px')
  book.style.setProperty('--mirror-y', (mirror.top + mirror.height * .49 - landing.top - landing.height / 2) + 'px')
  book.classList.add('arriving')
}

function clearOpening() {
  timers.forEach(clearTimeout)
  timers = []
}

function closeBook() {
  clearOpening()
  book.hidden = true
  document.body.dataset.stage = 'closed'
  toggle.setAttribute('aria-expanded', 'false')
  toggle.focus()
}

toggle.addEventListener('click', () => {
  if (toggle.getAttribute('aria-expanded') === 'true') {
    closeBook()
    return
  }
  toggle.setAttribute('aria-expanded', 'true')
  if (motion.matches) {
    revealBook(false)
    return
  }
  document.body.dataset.stage = 'trigger'
  timers = [
    setTimeout(() => { document.body.dataset.stage = 'archive' }, 1800),
    setTimeout(() => revealBook(true), 2800),
  ]
})

motion.addEventListener('change', () => {
  if (!motion.matches || toggle.getAttribute('aria-expanded') !== 'true') return
  clearOpening()
  if (book.hidden || book.classList.contains('arriving')) revealBook(false)
})

book.addEventListener('animationend', event => {
  if (event.animationName !== 'open-pages') return
  book.classList.remove('arriving')
  if (book.hidden) return
  document.body.dataset.stage = 'reading'
  if (document.activeElement === toggle) get('book-title').focus({ preventScroll: true })
})
get('close-book').addEventListener('click', closeBook)
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  if (sectionMenu.open) {
    sectionMenu.open = false
    sectionMenu.querySelector('summary').focus()
  } else if (toggle.getAttribute('aria-expanded') === 'true') {
    closeBook()
  }
})
document.addEventListener('click', event => {
  if (sectionMenu.open && !sectionMenu.contains(event.target)) sectionMenu.open = false
})
get('bookmark').addEventListener('click', () => {
  if (!selected || !storageKey) return
  const { id, name } = selected
  favorites.delete(id)
  selected = drinks.find(drink => favorites.has(drink.id))
  try {
    localStorage.setItem(storageKey, JSON.stringify([...favorites]))
  } catch {
    // The updated favorites stay available for this visit.
  }
  render()
  get('status').textContent = name + ' wurde aus den Favoriten entfernt.'
  get(selected ? 'recipe-title' : 'book-title').focus()
})

