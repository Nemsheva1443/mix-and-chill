import { createRootRoute, createRoute, createRouter, redirect } from '@tanstack/react-router'

export const paths = {
  home: '/',
  occasions: '/occasions',
  ingredients: '/ingredients',
  'non-alcoholic': '/non-alcoholic',
  quiz: '/quiz',
  signIn: '/sign-in',
  signUp: '/sign-up',
  pilot: '/design/grimoire-typography-pilot/',
}

function guardPilot({ context }) {
  if (context.auth.status === 'signedOut' && !context.auth.isSigningOut) {
    throw redirect({ to: paths.signIn, search: { returnTo: paths.pilot }, replace: true, reloadDocument: true })
  }
}

export function createSiteRouter(component) {
  const root = createRootRoute({ component })
  const routes = Object.entries(paths).map(([view, path]) => createRoute({
    getParentRoute: () => root,
    path,
    staticData: { view },
    beforeLoad: view === 'pilot' ? guardPilot : view === 'ingredients' && !import.meta.env.DEV
      ? () => { throw redirect({ to: paths.home, replace: true }) }
      : undefined,
  }))

  return createRouter({
    routeTree: root.addChildren(routes),
    context: { auth: { status: 'loading', userId: null } },
  })
}
