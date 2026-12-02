import { NavLink, Outlet, Link } from 'react-router'
import { useAuth } from '@/state/auth'
import { Header } from './Header'
import { cn } from '@/lib/cn'

const links = [
  { to: '/account', label: 'Overview', end: true },
  { to: '/account/orders', label: 'Orders' },
  { to: '/account/mandir-list', label: 'Mandir list' },
  { to: '/account/addresses', label: 'Addresses' },
  { to: '/account/reminders', label: 'Occasion reminders' },
  { to: '/account/payments', label: 'Payment methods' },
  { to: '/account/profile', label: 'Profile' },
  { to: '/account/help', label: 'Help' },
]

export function AccountLayout() {
  const user = useAuth((s) => s.user)
  return (
    <div className="relative min-h-[100svh] bg-ink-950">
      <div className="fixed inset-x-0 top-0 z-40">
        <Header solid />
      </div>
      <div className="on-sandal min-h-[100svh] bg-sandal-50 pt-[68px] text-clay-800">
        <div className="container-page py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-clay-600">
            <Link to="/" className="hover:text-clay-800">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-clay-800">Account</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4">
            <h1 className="font-display text-[clamp(30px,4vw,46px)] leading-tight text-clay-800">
              {user ? `Namaste${user.name ? `, ${user.name.split(' ')[0]}` : ''}` : 'Your account'}
            </h1>
            {user ? (
              <p className="text-[12.5px] text-clay-600">
                Signed in with {user.phone}
              </p>
            ) : (
              <p className="text-[12.5px] text-clay-600">
                <Link to="/login" className="underline decoration-hairline-light underline-offset-4">
                  Sign in
                </Link>{' '}
                to keep orders together.
              </p>
            )}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-14">
            <nav
              aria-label="Account"
              className="-mx-1 flex gap-1 overflow-x-auto pb-2 lg:sticky lg:top-24 lg:mx-0 lg:h-fit lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    cn(
                      'shrink-0 rounded-[8px] px-3 py-2 text-[13.5px] transition-colors',
                      isActive
                        ? 'bg-white text-clay-800 shadow-[0_0_0_1px_var(--color-hairline-light)]'
                        : 'text-clay-600 hover:bg-sandal-100 hover:text-clay-800',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="min-w-0">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
