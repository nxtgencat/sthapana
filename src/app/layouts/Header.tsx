import { Menu, Search, Heart, ShoppingBag, User, MessageCircle } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router'
import { useEffect, useState } from 'react'
import { brand } from '@/data/brand'
import { useCartCount } from '@/state/useCart'
import { useUi } from '@/state/ui'
import { useAuth } from '@/state/auth'
import { Wordmark } from '@/ui/Wordmark'
import { cn } from '@/lib/cn'
import { MegaPanel } from './MegaPanel'

const nav = [
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/shop', mega: true },
  { label: 'Our story', to: '/craft' },
]

export function Header(_props: { solid?: boolean } = {}) {
  const location = useLocation()
  const [megaOpen, setMegaOpen] = useState(false)
  const cartCount = useCartCount()
  const setCartOpen = useUi((s) => s.setCartOpen)
  const setSearchOpen = useUi((s) => s.setSearchOpen)
  const setMenuOpen = useUi((s) => s.setMenuOpen)
  const user = useAuth((s) => s.user)

  useEffect(() => {
    setMegaOpen(false)
  }, [location.pathname])

  return (
    <header
      className="relative z-40 border-b border-hairline-light bg-white"
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="container-page">
        <div className="flex h-[72px] items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Wordmark />
            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
              {nav.map((item) =>
                item.mega ? (
                  <button
                    key={item.label}
                    className={cn(
                      'relative py-2 text-[13.5px] font-medium transition-colors',
                      megaOpen ? 'text-kumkum-500' : 'text-clay-600 hover:text-clay-800',
                    )}
                    onMouseEnter={() => setMegaOpen(true)}
                    onFocus={() => setMegaOpen(true)}
                    aria-expanded={megaOpen}
                    aria-controls="mega-panel"
                  >
                    {item.label}
                  </button>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'relative py-2 text-[13.5px] font-medium transition-colors',
                        isActive ? 'text-kumkum-500' : 'text-clay-600 hover:text-clay-800',
                      )
                    }
                    onMouseEnter={() => setMegaOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                ),
              )}
            </nav>
          </div>

          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="grid size-10 place-items-center rounded-full text-clay-600 transition-colors hover:bg-sandal-100 hover:text-clay-800"
              aria-label="Search"
            >
              <Search size={17} strokeWidth={1.8} />
            </button>
            <a
              href={brand.socials[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden size-10 place-items-center rounded-full text-clay-600 transition-colors hover:bg-sandal-100 hover:text-clay-800 sm:grid"
              aria-label="Srishti Artlier on Instagram"
            >
              <MessageCircle size={17} strokeWidth={1.8} />
            </a>
            <Link
              to="/account/mandir-list"
              className="hidden size-10 place-items-center rounded-full text-clay-600 transition-colors hover:bg-sandal-100 hover:text-clay-800 sm:grid"
              aria-label="Saved items"
            >
              <Heart size={17} strokeWidth={1.8} />
            </Link>
            <Link
              to={user ? '/account' : '/login'}
              className="hidden size-10 place-items-center rounded-full text-clay-600 transition-colors hover:bg-sandal-100 hover:text-clay-800 sm:grid"
              aria-label={user ? 'Account' : 'Sign in'}
            >
              <User size={17} strokeWidth={1.8} />
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative grid size-10 place-items-center rounded-full text-clay-600 transition-colors hover:bg-sandal-100 hover:text-clay-800"
              aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            >
              <ShoppingBag size={17} strokeWidth={1.8} />
              {cartCount > 0 ? (
                <span
                  className="num absolute -right-0.5 -top-0.5 grid min-w-[18px] place-items-center rounded-full bg-kumkum-500 px-1 text-[10.5px] font-semibold leading-[18px] text-white"
                  aria-hidden="true"
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid size-10 place-items-center rounded-full text-clay-600 transition-colors hover:bg-sandal-100 hover:text-clay-800 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={19} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>
      <MegaPanel open={megaOpen} onClose={() => setMegaOpen(false)} />
      <div className="sr-only" aria-live="polite">
        {cartCount > 0 ? `${cartCount} items in cart` : ''}
      </div>
    </header>
  )
}
