export function classifyAlcoholStatus(value) {
  if (typeof value !== 'string') return null

  switch (value.trim().replace(/\s+/g, ' ').toLowerCase()) {
    case 'non alcoholic':
      return 'Non alcoholic'
    case 'alcoholic':
      return 'Alcoholic'
    default:
      return null
  }
}
