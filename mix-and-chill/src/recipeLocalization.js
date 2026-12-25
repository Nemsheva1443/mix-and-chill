import { liquidIngredients, solidIngredients } from './recipeIngredientTranslations.js'

const liquidNames = new Set([
  'absinthe', 'amaretto', 'angostura bitters', 'aperol', 'baileys irish cream',
  'bourbon', 'brandy', 'campari', 'champagne', 'cointreau', 'cognac',
  'cola', 'coca-cola', 'drambuie', 'espresso', 'gin', 'grenadine',
  'guinness', 'kahlua', 'kahlúa', 'kirschwasser', 'lillet blanc',
  'malibu rum', 'midori melon liqueur', 'prosecco', 'rum', 'scotch',
  'sherry', 'sprite', 'tequila', 'triple sec', 'vermouth', 'whiskey', 'whisky',
])

const fractions = {
  '¼': 1 / 4, '½': 1 / 2, '¾': 3 / 4,
  '⅐': 1 / 7, '⅑': 1 / 9, '⅒': 1 / 10,
  '⅓': 1 / 3, '⅔': 2 / 3, '⅕': 1 / 5,
  '⅖': 2 / 5, '⅗': 3 / 5, '⅘': 4 / 5,
  '⅙': 1 / 6, '⅚': 5 / 6, '⅛': 1 / 8,
  '⅜': 3 / 8, '⅝': 5 / 8, '⅞': 7 / 8,
}

const decimal = '(?:\\d+(?:[.,]\\d+)?|[.,]\\d+)'
const asciiFraction = '\\d+\\s*[/⁄]\\s*\\d+'
const unicodeFraction = `[${Object.keys(fractions).join('')}]`
const quantity = `(?:\\d+\\s+${asciiFraction}|\\d*\\s*${unicodeFraction}|${asciiFraction}|${decimal})`
const liquidOunce = '(?:(?:US|U\\.S\\.)\\s+)?(?:fl\\.?\\s*oz\\.?|fluid\\s+ounces?)'
const bareOunce = 'oz\\.?|ounces?'
const ounceMeasure = new RegExp(`^(\\s*)(${quantity})\\s*(${liquidOunce}|${bareOunce})(\\s*)$`, 'i')
const explicitLiquidOunce = new RegExp(`^(?:${liquidOunce})$`, 'i')
const millilitres = new Intl.NumberFormat('de-DE', {
  useGrouping: false,
  maximumSignificantDigits: 4,
})

const unitGroups = [
  ['tsp|tsps|teaspoons?', 'TL'],
  ['tbsp|tbsps|tblsp|tblsps|tbs|tablespoons?', 'EL'],
  ['cups?', 'Tasse', 'Tassen', 'eine'],
  ['dashes|dash|splashes|splash', 'Spritzer', 'Spritzer', 'ein'],
  ['drops?', 'Tropfen', 'Tropfen', 'ein'],
  ['slices?', 'Scheibe', 'Scheiben', 'eine'],
  ['pinches|pinch', 'Prise', 'Prisen', 'eine'],
  ['handfuls?', 'Handvoll', 'Handvoll', 'eine'],
  ['parts?', 'Teil', 'Teile', 'ein'],
  ['sprigs?', 'Zweig', 'Zweige', 'ein'],
  ['pieces?', 'Stück', 'Stück', 'ein'],
  ['ml', 'ml'],
  ['cl', 'cl'],
  ['dl', 'dl'],
  ['liters?|litres?|l', 'l'],
  ['grams?|g', 'g'],
  ['kilograms?|kg', 'kg'],
]
const unitPattern = unitGroups.map(([pattern]) => pattern).join('|')
const countedUnit = new RegExp(
  `(?<![\\p{L}\\p{N}/⁄.,])(${quantity}|an?)\\s*(${unitPattern})(?![\\p{L}\\p{N}])\\.?(?!\\d)`,
  'giu',
)
const standaloneUnit = new RegExp(`^(?:${unitPattern})\\.?$`, 'i')

function ingredientKey(value) {
  return value.trim().replace(/\s+/g, ' ').toLowerCase()
}

export function localizeIngredientName(name) {
  const key = ingredientKey(name)
  if (Object.hasOwn(liquidIngredients, key)) return liquidIngredients[key]
  if (Object.hasOwn(solidIngredients, key)) return solidIngredients[key]
  return name
}

function parseQuantity(text) {
  const value = text.trim()
  const fraction = value.at(-1)
  if (Object.hasOwn(fractions, fraction)) {
    return Number(value.slice(0, -1)) + fractions[fraction]
  }

  const ascii = /^(?:(\d+)\s+)?(\d+)\s*[/⁄]\s*(\d+)$/.exec(value)
  if (ascii) return Number(ascii[1] ?? 0) + Number(ascii[2]) / Number(ascii[3])
  return Number(value.replace(',', '.'))
}

function formatLiquidOunces(value) {
  const exact = value * 29.5735
  if (!Number.isFinite(exact) || exact < 0) return null
  if (exact === 0) return '0 ml'

  for (const step of [5, 2.5, 1, 0.1]) {
    const rounded = Math.round(exact / step) * step
    const displayed = millilitres.format(rounded)
    if (Math.abs(Number(displayed.replace(',', '.')) - exact) / exact <= 0.02) {
      return `ca. ${displayed} ml`
    }
  }

  return `ca. ${millilitres.format(exact)} ml`
}

function replaceOunceSegment(segment, isLiquid) {
  const match = ounceMeasure.exec(segment)
  if (!match) return segment

  const [, leading, amount, unit, trailing] = match
  if (!isLiquid && !explicitLiquidOunce.test(unit)) return segment

  const converted = formatLiquidOunces(parseQuantity(amount))
  return converted ? `${leading}${converted}${trailing}` : segment
}

function unitTranslation(unit, amount) {
  const [, singular, plural = singular, article] = unitGroups.find(([pattern]) =>
    new RegExp(`^(?:${pattern})$`, 'i').test(unit),
  )
  if (!amount) return unit.toLowerCase().endsWith('s') ? plural : singular
  if (/^an?$/i.test(amount)) return article ? `${article} ${singular}` : `1 ${singular}`

  return `${amount.trim().replace(/(\d)\.(?=\d)/g, '$1,').replace(/^\.(?=\d)/, '0,')} ${parseQuantity(amount) <= 1 ? singular : plural}`
}

export function localizeIngredientMeasure(measure, ingredient) {
  if (typeof measure !== 'string' || !measure.trim()) return measure

  const key = ingredientKey(ingredient ?? '')
  const isLiquid = Object.hasOwn(liquidIngredients, key) || liquidNames.has(key)
  const localized = measure
    .split('+')
    .map((segment) => replaceOunceSegment(segment, isLiquid))
    .join('+')
    .replace(/\bto\s+taste\b/gi, 'nach Geschmack')
    .replace(countedUnit, (_match, amount, unit) => unitTranslation(unit, amount))

  if (!standaloneUnit.test(localized.trim())) return localized
  return localized.replace(/[a-z]+\.?/i, (unit) => unitTranslation(unit.replace(/\.$/, '')))
}
