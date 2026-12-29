import { classifyAlcoholStatus } from './alcoholStatus.js'

// IDs, glassware, images and alcohol status verified via TheCocktailDB lookup.php.
// The fruit selection uses API recipes with glassware and a photo URL.
// Mood/taste tags are editorial choices, not TheCocktailDB properties.
const catalog = [
  { id: '17195', mood: 'Romantisch', taste: 'Süß & fruchtig', alcohol: 'Alcoholic' },
  { id: '11000', mood: 'Feierlaune', taste: 'Frisch & spritzig', alcohol: 'Alcoholic' },
  { id: '11007', mood: 'Abenteuerlustig', taste: 'Sauer', alcohol: 'Alcoholic' },
  { id: '11003', mood: 'Entspannt', taste: 'Herb & würzig', alcohol: 'Alcoholic' },
  { id: '12572', mood: 'Feierlaune', taste: 'Süß & fruchtig', alcohol: 'Non alcoholic' },
  { id: '13036', mood: 'Romantisch', taste: 'Süß & fruchtig', alcohol: 'Non alcoholic' },
  { id: '17210', mood: 'Entspannt', taste: 'Süß & fruchtig', alcohol: 'Alcoholic' },
  { id: '17205', mood: 'Feierlaune', taste: 'Süß & fruchtig', alcohol: 'Alcoholic' },
  { id: '12402', mood: 'Entspannt', taste: 'Frisch & spritzig', alcohol: 'Alcoholic' },
  { id: '11410', mood: 'Feierlaune', taste: 'Frisch & spritzig', alcohol: 'Alcoholic' },
  { id: '11403', mood: 'Abenteuerlustig', taste: 'Frisch & spritzig', alcohol: 'Alcoholic' },
  { id: '13377', mood: 'Romantisch', taste: 'Frisch & spritzig', alcohol: 'Alcoholic' },
  { id: '11006', mood: 'Feierlaune', taste: 'Sauer', alcohol: 'Alcoholic' },
  { id: '13731', mood: 'Romantisch', taste: 'Sauer', alcohol: 'Alcoholic' },
  { id: '11004', mood: 'Entspannt', taste: 'Sauer', alcohol: 'Alcoholic' },
  { id: '17186', mood: 'Romantisch', taste: 'Sauer', alcohol: 'Alcoholic' },
  { id: '11001', mood: 'Entspannt', taste: 'Herb & würzig', alcohol: 'Alcoholic' },
  { id: '11728', mood: 'Abenteuerlustig', taste: 'Herb & würzig', alcohol: 'Alcoholic' },
  { id: '11008', mood: 'Romantisch', taste: 'Herb & würzig', alcohol: 'Alcoholic' },
  { id: '17212', mood: 'Feierlaune', taste: 'Herb & würzig', alcohol: 'Alcoholic' },
  { id: '178325', mood: 'Feierlaune', taste: 'Frisch & spritzig', alcohol: 'Alcoholic' },
  { id: '13621', mood: 'Feierlaune', taste: 'Süß & fruchtig', alcohol: 'Alcoholic' },
  { id: '17211', mood: 'Abenteuerlustig', taste: 'Herb & würzig', alcohol: 'Alcoholic' },
  { id: '11202', mood: 'Abenteuerlustig', taste: 'Sauer', alcohol: 'Alcoholic' },
  { id: '17197', mood: 'Romantisch', taste: 'Frisch & spritzig', alcohol: 'Alcoholic' },
  { id: '17196', mood: 'Romantisch', taste: 'Sauer', alcohol: 'Alcoholic' },
  { id: '178345', mood: 'Entspannt', taste: 'Herb & würzig', alcohol: 'Alcoholic' },
  { id: '12710', mood: 'Entspannt', taste: 'Süß & fruchtig', alcohol: 'Non alcoholic' },
]

export function acceptsEssence(value, essence) {
  const status = classifyAlcoholStatus(value)
  if (essence === 'Ohne Alkohol') return status === 'Non alcoholic'
  if (essence === 'Mit Alkohol') return status === 'Alcoholic'
  return status === 'Alcoholic' || status === 'Non alcoholic'
}

export function quizCandidates([mood, taste, essence]) {
  const score = (item) => (item.taste === taste ? 2 : 0) + (item.mood === mood ? 1 : 0)
  return [...new Set(catalog.filter((item) => item.taste === taste && acceptsEssence(item.alcohol, essence))
    .sort((a, b) => score(b) - score(a)).map((item) => item.id))]
}
