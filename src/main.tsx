import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { AppRouter } from './app/router'
import './styles/index.css'

function Root() {
  useEffect(() => {
    const onUnhandled = (e: PromiseRejectionEvent) => {
      if (import.meta.env.DEV) console.warn('Unhandled rejection', e.reason)
    }
    window.addEventListener('unhandledrejection', onUnhandled)
    return () => window.removeEventListener('unhandledrejection', onUnhandled)
  }, [])
  return <AppRouter />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
