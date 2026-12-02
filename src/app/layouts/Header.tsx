import { Menu, Search, Heart, ShoppingBag, User } from 'lucide-react'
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
  { label: 'Gifting', to: '/gifting' },
  { label: 'Craft', to: '/craft' },
  { label: 'Festivals', to: '/festivals' },
]

export function Header({ solid = false }: { solid?: boolean }) {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const cartCount = useCartCount()
  const setCartOpen = useUi((s) => s.setCartOpen)
  const setSearchOpen = useUi((s) => s.setSearchOpen)
  const setMenuOpen = useUi((s) => s.setMenuOpen)
  const user = useAuth((s) => s.user)
  const transparent = solid ? false : !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMegaOpen(false)
  }, [location.pathname])

  return (
    <header
      className={cn(
        'relative z-40 transition-[background-color,border-color,opacity] duration-500',
        transparent
          ? 'border-b border-transparent bg-transparent'
          : 'border-b border-hairline-dark bg-ink-950/92',
      )}
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="container-page">
        <div className="flex h-[68px] items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Wordmark />
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
              {nav.map((item) =>
                item.mega ? (
                  <button
                    key={item.label}
                    className="relative py-2 text-[13.5px] font-medium text-bone-muted transition-colors duration-200 hover:text-bone"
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
                        'relative py-2 text-[13.5px] font-medium transition-colors duration-200',
                        isActive ? 'text-bone' : 'text-bone-muted hover:text-bone',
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

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="grid size-10 place-items-center rounded-full text-bone-muted transition-colors hover:text-bone"
              aria-label="Search"
            >
              <Search size={17} strokeWidth={1.5} />
            </button>
            <Link
              to="/account/mandir-list"
              className="hidden size-10 place-items-center rounded-full text-bone-muted transition-colors hover:text-bone sm:grid"
              aria-label="Mandir list"
            >
              <Heart size={17} strokeWidth={1.5} />
            </Link>
            <Link
              to={user ? '/account' : '/login'}
              className="hidden size-10 place-items-center rounded-full text-bone-muted transition-colors hover:text-bone sm:grid"
              aria-label={user ? 'Account' : 'Sign in'}
            >
              <User size={17} strokeWidth={1.5} />
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative grid size-10 place-items-center rounded-full text-bone-muted transition-colors hover:text-bone"
              aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            >
              <ShoppingBag size={17} strokeWidth={1.5} />
              {cartCount > 0 ? (
                <span
                  className="num absolute -right-0.5 -top-0.5 grid min-w-[18px] place-items-center rounded-full bg-saffron-500 px-1 text-[11px] font-semibold leading-[18px] text-ink-950"
                  aria-hidden="true"
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid size-10 place-items-center rounded-full text-bone-muted transition-colors hover:text-bone lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={19} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
      <MegaPanel open={megaOpen} onClose={() => setMegaOpen(false)} />
      <div className="sr-only" aria-live="polite">
        {cartCount > 0 ? `${cartCount} items in cart` : ''}
      </div>
      <span className="sr-only">{brand.name}</span>
    </header>
  )
}
