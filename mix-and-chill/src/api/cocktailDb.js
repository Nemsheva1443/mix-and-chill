const API_BASE_URL = new URL('https://www.thecocktaildb.com/api/json/v1/1/')

function createApiUrl(endpoint, parameters) {
  const url = new URL(endpoint, API_BASE_URL)

  for (const [key, value] of Object.entries(parameters)) {
    url.searchParams.set(key, value)
  }

  return url
}

function normalizeOptionalString(value) {
  if (typeof value !== 'string') {
    return null
  }

  const trimmedValue = value.trim()
  return trimmedValue || null
}

export function normalizeCocktail(drink) {
  if (
    !drink ||
    typeof drink !== 'object' ||
    Array.isArray(drink) ||
    typeof drink.idDrink !== 'string' ||
    !drink.idDrink.trim() ||
    typeof drink.strDrink !== 'string' ||
    !drink.strDrink.trim()
  ) {
    throw new TypeError('TheCocktailDB returned an invalid drink.')
  }

  let imageUrl = null

  if (drink.strDrinkThumb != null && drink.strDrinkThumb !== '') {
    if (typeof drink.strDrinkThumb !== 'string') {
      throw new TypeError('TheCocktailDB returned an invalid image URL.')
    }

    const parsedImageUrl = new URL(drink.strDrinkThumb)

    if (!['http:', 'https:'].includes(parsedImageUrl.protocol)) {
      throw new TypeError('TheCocktailDB returned an unsupported image URL.')
    }

    imageUrl = parsedImageUrl.href
  }

  const cocktail = {
    id: drink.idDrink,
    name: drink.strDrink.trim(),
    imageUrl,
  }
  const alcoholicStatus = drink.strAlcoholic
  const category = normalizeOptionalString(drink.strCategory)
  const glass = normalizeOptionalString(drink.strGlass)
  const instructions =
    normalizeOptionalString(drink.strInstructionsDE) ??
    normalizeOptionalString(drink.strInstructions)
  const ingredients = []

  if (typeof alcoholicStatus === 'string') {
    cocktail.alcoholicStatus = alcoholicStatus
  }

  if (category) {
    cocktail.category = category
  }

  if (glass) {
    cocktail.glass = glass
  }

  if (instructions) {
    cocktail.instructions = instructions
  }

  for (let index = 1; index <= 15; index += 1) {
    const name = normalizeOptionalString(drink[`strIngredient${index}`])

    if (!name) {
      continue
    }

    ingredients.push({
      name,
      measure: normalizeOptionalString(drink[`strMeasure${index}`]),
    })
  }

  cocktail.ingredients = ingredients

  return cocktail
}

async function requestDrinks(url, signal) {
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error(`TheCocktailDB request failed with status ${response.status}.`)
  }

  const payload = await response.json()

  if (
    !payload ||
    typeof payload !== 'object' ||
    Array.isArray(payload) ||
    !Object.hasOwn(payload, 'drinks')
  ) {
    throw new TypeError('TheCocktailDB returned an invalid response.')
  }

  if (payload.drinks === null || typeof payload.drinks === 'string') {
    return []
  }

  if (!Array.isArray(payload.drinks)) {
    throw new TypeError('TheCocktailDB returned an invalid drinks list.')
  }

  return payload.drinks.map(normalizeCocktail)
}

export async function searchCocktailsByName(name, { signal } = {}) {
  if (typeof name !== 'string') {
    throw new TypeError('The cocktail name must be a string.')
  }

  const query = name.trim()

  if (!query) {
    return []
  }

  return requestDrinks(createApiUrl('search.php', { s: query }), signal)
}

export function getCocktailsByCategory(category, { signal } = {}) {
  if (typeof category !== 'string' || !category.trim()) {
    throw new TypeError('The cocktail category must be a non-empty string.')
  }

  return requestDrinks(
    createApiUrl('filter.php', { c: category.trim() }),
    signal,
  )
}

export function getNonAlcoholicCocktails({ signal } = {}) {
  return requestDrinks(
    createApiUrl('filter.php', { a: 'Non_Alcoholic' }),
    signal,
  )
}

export async function getCocktailDetailsById(id, { signal } = {}) {
  if (typeof id !== 'string' || !/^\d+$/.test(id.trim())) {
    throw new TypeError('The cocktail ID must be a numeric string.')
  }

  const [drink] = await requestDrinks(
    createApiUrl('lookup.php', { i: id.trim() }),
    signal,
  )

  return drink ?? null
}

export async function getRandomCocktail({ signal } = {}) {
  const [drink] = await requestDrinks(
    createApiUrl('random.php', {}),
    signal,
  )

  if (!drink) {
    throw new TypeError('TheCocktailDB returned no random drink.')
  }

  return drink
}
