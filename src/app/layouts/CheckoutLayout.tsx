import { Link, Outlet } from 'react-router'
import { brand } from '@/data/brand'

export function CheckoutLayout() {
  return (
    <div className="flex min-h-[100svh] flex-col bg-sandal-50 text-clay-800">
      <header className="border-b border-hairline-light bg-white">
        <div className="container-page flex h-[68px] items-center justify-between">
          <Link to="/" aria-label="Srishti Artlier home" className="inline-flex items-center">
            <img src="/media/brand/wordmark.png" alt={brand.name} className="h-8 w-auto" width={280} height={96} />
          </Link>
          <p className="hidden text-[12px] text-clay-600 sm:block">
            Secure checkout · {brand.shipping.promise}
          </p>
        </div>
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
