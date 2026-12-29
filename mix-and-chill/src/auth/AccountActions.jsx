import { useState } from 'react'
import { paths } from '../navigation.js'
import { useSessionState } from './session.jsx'

export function SignOutAction() {
  const { signOut } = useSessionState()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState(false)

  async function handleSignOut() {
    setPending(true)
    setError(false)
    try {
      await signOut()
    } catch {
      setError(true)
      setPending(false)
    }
  }

  return (
    <>
      <button type="button" disabled={pending} onClick={handleSignOut}>
        {pending ? 'Abmeldung läuft …' : 'Abmelden'}
      </button>
      {error && <span role="alert">Abmeldung fehlgeschlagen. Bitte versuche es erneut.</span>}
    </>
  )
}

export function AccountActions() {
  const { status } = useSessionState()
  if (status === 'loading') return null
  if (status === 'signedIn') {
    return (
      <>
        {import.meta.env.DEV && <a href={paths.pilot}>Mein Rezeptbuch</a>}
        <SignOutAction />
      </>
    )
  }
  return <a href={paths.signIn}>Anmelden</a>
}
