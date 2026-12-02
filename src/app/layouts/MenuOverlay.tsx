import { Link } from 'react-router'
import { useEffect } from 'react'
import { useCollections } from '@/features/catalog/useCollections'
import { useUi } from '@/state/ui'
import { useAuth } from '@/state/auth'
import { cn } from '@/lib/cn'

const links = [
  { label: 'Shop all', to: '/shop' },
  { label: 'Gifting', to: '/gifting' },
  { label: 'Craft', to: '/craft' },
  { label: 'Festivals', to: '/festivals' },
  { label: 'Your account', to: '/account' },
  { label: 'Help', to: '/help' },
]

export function MenuOverlay() {
  const open = useUi((s) => s.menuOpen)
  const setOpen = useUi((s) => s.setMenuOpen)
  const { data } = useCollections()
  const user = useAuth((s) => s.user)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open, setOpen])

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 bg-ink-950 transition-[opacity,visibility] duration-300 lg:hidden',
        open ? 'visible opacity-100' : 'invisible opacity-0',
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="container-page relative flex h-full flex-col">
        <div className="flex h-[68px] items-center justify-between">
          <span className="font-display text-[22px] text-bone">Sthapana</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-11 place-items-center rounded-full border border-hairline-dark text-bone-muted"
            aria-label="Close menu"
          >
            <svg viewBox="0 0 14 14" className="size-3.5" aria-hidden="true">
              <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col gap-1 pt-6" aria-label="Mobile">
          {links.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="font-display text-[clamp(28px,7vw,40px)] leading-[1.25] text-bone transition-colors hover:text-gold-300"
              style={{
                transitionDelay: open ? `${i * 60}ms` : '0ms',
                opacity: open ? 1 : 0,
                transform: open ? 'translateY(0)' : 'translateY(8px)',
                transitionProperty: 'opacity, transform, color',
                transitionDuration: '400ms',
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-10 border-t border-hairline-dark pt-6">
          <p className="text-[11px] text-bone-muted">Collections</p>
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
            {(data ?? []).map((c) => (
              <Link
                key={c.slug}
                to={`/collections/${c.slug}`}
                onClick={() => setOpen(false)}
                className="py-1.5 text-[14px] text-bone-muted transition-colors hover:text-bone"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-auto pb-8 pt-6">
          <Link
            to={user ? '/account' : '/login'}
            onClick={() => setOpen(false)}
            className="text-[14px] text-gold-300"
          >
            {user ? 'Your account' : 'Sign in with your phone'}
          </Link>
        </div>
      </div>
    </div>
  )
}
