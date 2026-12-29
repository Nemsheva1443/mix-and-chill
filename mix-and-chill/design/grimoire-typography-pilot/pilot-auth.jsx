import { useEffect, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { useRouter } from '@tanstack/react-router'
import { createSiteRouter } from '../../src/navigation.js'
import { AccountProvider, AccountRouter, SessionNotice, useSessionState } from '../../src/auth/session.jsx'
import { hideCabinet, showCabinet } from './book.js'

function PilotSession() {
  const router = useRouter()
  const { status, userId, firstName, isSigningOut, signOut } = useSessionState()

  useLayoutEffect(() => {
    if (status === 'signedIn' && userId) showCabinet(userId, firstName)
    else hideCabinet()
  }, [status, userId, firstName])

  useEffect(() => {
    if (status !== 'signedIn' || !userId) return
    const menu = document.getElementById('section-menu')
    const button = document.getElementById('session-toggle')
    const error = document.getElementById('session-error')

    function openSection(event) {
      const link = event.target.closest('a')
      if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      menu.open = false
      router.navigate({ to: link.pathname, reloadDocument: true })
    }

    async function leave() {
      button.disabled = true
      error.hidden = true
      try {
        await signOut()
      } catch {
        error.hidden = false
      } finally {
        button.disabled = false
      }
    }

    menu.addEventListener('click', openSection)
    button.addEventListener('click', leave)
    return () => {
      menu.removeEventListener('click', openSection)
      button.removeEventListener('click', leave)
    }
  }, [router, signOut, status, userId])

  useEffect(() => {
    function refreshRestoredPage(event) {
      if (event.persisted) window.location.reload()
    }
    window.addEventListener('pagehide', hideCabinet)
    window.addEventListener('pageshow', refreshRestoredPage)
    return () => {
      window.removeEventListener('pagehide', hideCabinet)
      window.removeEventListener('pageshow', refreshRestoredPage)
      hideCabinet()
    }
  }, [])

  return status === 'signedIn' && userId
    ? null
    : <SessionNotice status={isSigningOut ? 'signingOut' : status} />
}

const router = createSiteRouter(PilotSession)
createRoot(document.getElementById('pilot-session')).render(
  <AccountProvider><AccountRouter router={router} /></AccountProvider>,
)
