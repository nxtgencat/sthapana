import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { X } from 'lucide-react'
import { brand } from '@/data/brand'
import { useUi } from '@/state/ui'
import { Header } from './Header'
import { Footer } from './Footer'
import { MenuOverlay } from './MenuOverlay'
import { SearchOverlay } from './SearchOverlay'
import { CartDrawer } from './CartDrawer'
import { SkipLink } from './SkipLink'

export function Shell() {
  const location = useLocation()
  const dismissed = useUi((s) => s.announcementDismissed)
  const dismiss = useUi((s) => s.dismissAnnouncement)
  const transparentRoute =
    location.pathname === '/' ||
    location.pathname === '/craft' ||
    location.pathname === '/festivals' ||
    location.pathname === '/gifting' ||
    location.pathname.startsWith('/collections/') ||
    location.pathname.startsWith('/product/') ||
    location.pathname === '/shop'

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  return (
    <div className="flex min-h-[100svh] flex-col bg-ink-950">
      <SkipLink />
      <div className="fixed inset-x-0 top-0 z-40">
        {!dismissed ? (
          <div className="border-b border-hairline-dark bg-ink-900/95">
            <div className="container-page relative flex min-h-8 items-center justify-center gap-3 py-1.5 pr-8 text-center">
              <p className="text-[12px] leading-snug tracking-[0.01em] text-bone-muted">
                <span className="hidden sm:inline">{brand.announcement.text} </span>
                <span className="sm:hidden">Free shipping over ₹2,999. </span>
                <Link
                  to={brand.announcement.linkHref}
                  className="text-gold-300 underline decoration-gold-500/40 underline-offset-2"
                >
                  {brand.announcement.linkLabel}
                </Link>
              </p>
              <button
                type="button"
                onClick={dismiss}
                className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center text-bone-muted/80 hover:text-bone"
                aria-label="Dismiss announcement"
              >
                <X size={12} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        ) : null}
        <Header solid={!transparentRoute} />
      </div>
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MenuOverlay />
      <SearchOverlay />
      <CartDrawer />
    </div>
  )
}
