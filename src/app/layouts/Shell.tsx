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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  return (
    <div className="flex min-h-[100svh] flex-col bg-white">
      <SkipLink />
      <div className="relative z-40">
        {!dismissed ? (
          <div className="bg-clay-800">
            <div className="container-page relative flex min-h-8 items-center justify-center gap-3 py-1.5 pr-8 text-center">
              <p className="text-[12px] leading-snug text-white/85">
                <span className="hidden sm:inline">{brand.announcement.text} </span>
                <span className="sm:hidden">Free delivery over ₹2,000. </span>
                <Link
                  to={brand.announcement.linkHref}
                  className="whitespace-nowrap text-gold-300 underline decoration-gold-300/40 underline-offset-2 hover:text-gold-300/85"
                >
                  {brand.announcement.linkLabel}
                </Link>
              </p>
              <button
                type="button"
                onClick={dismiss}
                className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center text-white/60 hover:text-white"
                aria-label="Dismiss announcement"
              >
                <X size={13} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        ) : null}
        <Header />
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
