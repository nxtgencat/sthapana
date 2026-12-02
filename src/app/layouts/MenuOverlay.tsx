import { Link } from 'react-router'
import { useEffect } from 'react'
import { X } from 'lucide-react'
import { useCollections } from '@/features/catalog/useCollections'
import { useUi } from '@/state/ui'
import { useAuth } from '@/state/auth'
import { brand } from '@/data/brand'
import { cn } from '@/lib/cn'

const links = [
  { label: 'Shop all', to: '/shop' },
  { label: 'Our story', to: '/craft' },
  { label: 'Contact', to: '/contact' },
  { label: 'Your account', to: '/account' },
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
        'fixed inset-0 z-50 bg-white transition-[opacity,visibility] duration-250 lg:hidden',
        open ? 'visible opacity-100' : 'invisible opacity-0',
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div className="container-page relative flex h-full flex-col">
        <div className="flex h-[72px] items-center justify-between">
          <img src="/media/brand/wordmark.png" alt="Srishti Artlier" className="h-9 w-auto" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-11 place-items-center rounded-full border border-hairline-light text-clay-600"
            aria-label="Close menu"
          >
            <X size={17} strokeWidth={1.8} />
          </button>
        </div>

        <nav className="flex flex-col gap-0.5 pt-5" aria-label="Mobile">
          {links.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="font-display text-[clamp(26px,6.4vw,36px)] leading-[1.3] text-clay-800 transition-colors hover:text-kumkum-500"
              style={{
                transitionDelay: open ? `${i * 50}ms` : '0ms',
                opacity: open ? 1 : 0,
                transform: open ? 'translateY(0)' : 'translateY(8px)',
                transitionProperty: 'opacity, transform, color',
                transitionDuration: '350ms',
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 border-t border-hairline-light pt-5">
          <p className="text-[12px] font-medium text-clay-600">Collections</p>
          <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2">
            {(data ?? []).map((c) => (
              <Link
                key={c.slug}
                to={`/collections/${c.slug}`}
                onClick={() => setOpen(false)}
                className="py-1.5 text-[14px] text-clay-600 transition-colors hover:text-clay-800"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-auto pb-8 pt-5">
          <a
            href={brand.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] font-medium text-kumkum-500"
          >
            Message the studio
          </a>
          <Link
            to={user ? '/account' : '/login'}
            onClick={() => setOpen(false)}
            className="mt-3 block text-[14px] text-clay-600"
          >
            {user ? 'Your account' : 'Sign in with your phone'}
          </Link>
        </div>
      </div>
    </div>
  )
}
