import { Link, Outlet } from 'react-router'
import { brand } from '@/data/brand'

export function CheckoutLayout() {
  return (
    <div className="on-sandal flex min-h-[100svh] flex-col bg-sandal-50 text-clay-800">
      <header className="border-b border-hairline-light bg-sandal-50">
        <div className="container-page flex h-[68px] items-center justify-between">
          <Link to="/" aria-label="Sthapana home" className="inline-flex items-baseline gap-2.5">
            <span className="font-display text-[22px] leading-none text-clay-800">Sthapana</span>
            <span lang="hi" className="font-deva text-[12px] leading-none text-gold-700">
              स्थापना
            </span>
          </Link>
          <p className="hidden text-[12px] text-clay-600 sm:block">Secure checkout · {brand.shipping.promise}</p>
        </div>
      </header>
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-hairline-light py-6">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 text-[11.5px] text-clay-600">
          <p>Prices include GST. Fragile-safe packing on every order.</p>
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
