import { ClerkDegraded, ClerkFailed, ClerkProvider, useAuth, useUser } from '@clerk/react'
import { deDE } from '@clerk/localizations'
import { RouterProvider } from '@tanstack/react-router'
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import './auth.css'

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY?.trim()
const configured = /^pk_(?:test|live)_[A-Za-z0-9+/_=-]+$/.test(publishableKey ?? '')
const unconfigured = { status: 'unconfigured', userId: null, firstName: '', isSigningOut: false }
const SessionContext = createContext(unconfigured)

export function useSessionState() {
  return useContext(SessionContext)
}

function Unavailable({ onChange }) {
  useEffect(() => {
    onChange(true)
    return () => onChange(false)
  }, [onChange])
  return null
}

function ClerkSession({ children }) {
  const { isLoaded, isSignedIn, userId, signOut } = useAuth()
  const { user } = useUser()
  const [unavailable, setUnavailable] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const endSession = useCallback(async () => {
    setIsSigningOut(true)
    try {
      await signOut({ redirectUrl: '/' })
      if (window.location.pathname !== '/') window.location.replace('/')
      else setIsSigningOut(false)
    } catch (error) {
      setIsSigningOut(false)
      throw error
    }
  }, [signOut])
  const status = unavailable ? 'error' : !isLoaded ? 'loading' : isSignedIn ? 'signedIn' : 'signedOut'
  const activeUserId = status === 'signedIn' ? userId : null
  const session = {
    status,
    userId: activeUserId,
    firstName: user?.id === activeUserId ? user.firstName?.trim() ?? '' : '',
    isSigningOut,
    signOut: endSession,
  }
  return (
    <SessionContext.Provider value={session}>
      <ClerkFailed><Unavailable onChange={setUnavailable} /></ClerkFailed>
      <ClerkDegraded><Unavailable onChange={setUnavailable} /></ClerkDegraded>
      {children}
    </SessionContext.Provider>
  )
}

export function AccountProvider({ children }) {
  if (!configured) return children

  return (
    <ClerkProvider
      publishableKey={publishableKey}
      localization={deDE}
      allowedRedirectOrigins={[window.location.origin]}
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      afterSignOutUrl="/"
    >
      <ClerkSession>{children}</ClerkSession>
    </ClerkProvider>
  )
}

// Keep the outlet alive while Clerk initializes so public routes remain usable.
export function AccountRouter({ router }) {
  const { status, userId, isSigningOut } = useSessionState()
  useEffect(() => {
    void router.invalidate()
  }, [router, status, userId, isSigningOut])
  return <RouterProvider router={router} context={{ auth: { status, userId, isSigningOut } }} />
}

export function SessionNotice({ status }) {
  const message = {
    loading: 'Deine Sitzung wird geprüft …',
    unconfigured: 'Die Anmeldung ist in dieser Umgebung noch nicht eingerichtet.',
    error: 'Die Anmeldung ist gerade nicht erreichbar. Bitte lade die Seite erneut.',
    signedOut: 'Du wirst zur Anmeldung weitergeleitet …',
    signingOut: 'Du wirst zur Startseite weitergeleitet …',
  }[status]
  return (
    <div className="account-notice">
      <p role={status === 'error' ? 'alert' : 'status'}>{message}</p>
      {status !== 'loading' && <a href="/">Zur Startseite</a>}
    </div>
  )
}
