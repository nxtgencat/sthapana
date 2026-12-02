import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { AppRouter } from './app/router'
import './styles/index.css'

/**
 * The boot screen lives in index.html so it paints before this bundle arrives.
 * Hold it for a short beat so it reads as a deliberate opening rather than a flash,
 * then fade it out. Reduced motion gets a shorter, quieter hand-off.
 */
function dismissBootScreen() {
  const boot = document.getElementById('boot')
  if (!boot) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const minimum = reduced ? 250 : 700
  const elapsed = performance.now()
  const wait = Math.max(0, minimum - elapsed)

  window.setTimeout(() => {
    boot.dataset.done = 'true'
    window.setTimeout(() => boot.remove(), 500)
  }, wait)
}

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

// Wait for the first React paint, then hand over from the boot screen.
requestAnimationFrame(() => requestAnimationFrame(dismissBootScreen))
