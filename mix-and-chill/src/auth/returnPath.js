const publicPaths = ['/', '/occasions', '/non-alcoholic', '/quiz']
const pilotPath = '/design/grimoire-typography-pilot/'
const allowedPaths = new Set([
  ...publicPaths,
  ...(import.meta.env.DEV ? [pilotPath, '/ingredients'] : []),
])

export function safeReturnPath(value) {
  return typeof value === 'string' && allowedPaths.has(value)
    ? value
    : import.meta.env.DEV ? pilotPath : '/'
}
