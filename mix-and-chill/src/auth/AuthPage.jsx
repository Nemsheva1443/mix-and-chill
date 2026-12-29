import { SignIn, SignUp } from '@clerk/react'
import { Link, Navigate, useRouterState } from '@tanstack/react-router'
import study from '../../design/bild-1/alchemist-study.png'
import { paths } from '../navigation.js'
import { safeReturnPath } from './returnPath.js'
import { SessionNotice, useSessionState } from './session.jsx'

const appearance = {
  variables: {
    colorPrimary: '#7d1030',
    colorBackground: '#f7efe2',
    colorPrimaryForeground: '#fffaf1',
    colorInput: '#fffaf1',
    colorInputForeground: '#38261f',
    colorForeground: '#38261f',
    colorBorder: '#b28a50',
    colorDanger: '#9a2435',
    fontFamily: 'Georgia, serif',
    borderRadius: '6px',
  },
  elements: {
    cardBox: 'account-clerk-card',
  },
}

export default function AuthPage({ registering }) {
  const returnTo = useRouterState({ select: state => state.location.search.returnTo })
  const destination = safeReturnPath(returnTo)
  const { status } = useSessionState()
  const query = '?' + new URLSearchParams({ returnTo: destination })
  const formProps = {
    appearance,
    routing: 'hash',
    forceRedirectUrl: destination,
    signInForceRedirectUrl: destination,
    signUpForceRedirectUrl: destination,
  }

  if (status === 'signedIn') return <Navigate to={destination} replace reloadDocument={destination === paths.pilot} />

  return (
    <main className="account-page">
      <img className="account-study" src={study} alt="" />
      <div className="account-panel">
        <div className="account-shell">
          <a className="account-home" href={paths.home}>Mix &amp; Chill</a>
          <nav className="account-tabs" aria-label="Konto">
            <Link to={paths.signIn} search={{ returnTo: destination }} aria-current={registering ? undefined : 'page'}>Anmelden</Link>
            <Link to={paths.signUp} search={{ returnTo: destination }} aria-current={registering ? 'page' : undefined}>Registrieren</Link>
          </nav>
          {status !== 'signedOut'
            ? <SessionNotice status={status} />
            : registering
              ? <SignUp {...formProps} signInUrl={paths.signIn + query} />
              : <SignIn {...formProps} signUpUrl={paths.signUp + query} />}
        </div>
      </div>
    </main>
  )
}
