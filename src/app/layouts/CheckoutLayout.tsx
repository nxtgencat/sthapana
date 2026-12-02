import { Link, Outlet, useLocation } from 'react-router'
import { brand } from '@/data/brand'
import { BackLink } from '@/ui/BackLink'

export function CheckoutLayout() {
  const { pathname } = useLocation()
  // The confirmation page is a destination, not a step; it has its own way onward.
  const isConfirmation = pathname.startsWith('/order/')

  return (
    <div className="flex min-h-[100svh] flex-col bg-sandal-50 text-clay-800">
      <header className="border-b border-hairline-light bg-white">
        <div className="container-page flex h-[68px] items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <Link to="/" aria-label="Srishti Artlier home" className="inline-flex items-center">
              <img src="/media/brand/wordmark.png" alt={brand.name} className="h-8 w-auto" width={280} height={96} />
            </Link>
            {isConfirmation ? null : (
              <>
                <span className="hidden h-5 w-px bg-hairline-light sm:block" aria-hidden="true" />
                <BackLink to="/cart" label="Back to cart" className="hidden sm:inline-flex" />
              </>
            )}
          </div>
          <p className="hidden text-[12px] text-clay-600 sm:block">
            Secure checkout · {brand.shipping.promise}
          </p>
        </div>
        {isConfirmation ? null : (
          <div className="container-page pb-3 sm:hidden">
            <BackLink to="/cart" label="Back to cart" />
          </div>
        )}
      </header>
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-hairline-light bg-white py-5">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 text-[12px] text-clay-600">
          <p>Prices include GST. Insured pan-India delivery on every order.</p>
          <div className="flex gap-4">
            <Link to="/returns" className="hover:text-clay-800">Returns</Link>
            <Link to="/privacy" className="hover:text-clay-800">Privacy</Link>
            <Link to="/contact" className="hover:text-clay-800">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
