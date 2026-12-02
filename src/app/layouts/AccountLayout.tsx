import { NavLink, Outlet, Link, useLocation } from 'react-router'
import { useAuth } from '@/state/auth'
import { BackLink } from '@/ui/BackLink'
import { Header } from './Header'
import { cn } from '@/lib/cn'

const links = [
  { to: '/account', label: 'Overview', end: true },
  { to: '/account/orders', label: 'Orders' },
  { to: '/account/mandir-list', label: 'Saved items' },
  { to: '/account/addresses', label: 'Addresses' },
  { to: '/account/reminders', label: 'Reminders' },
  { to: '/account/payments', label: 'Payment methods' },
  { to: '/account/profile', label: 'Profile' },
  { to: '/account/help', label: 'Help' },
]

export function AccountLayout() {
  const user = useAuth((s) => s.user)
  const { pathname } = useLocation()
  const section = pathname.split('/')[2]
  const sectionTitles: Record<string, string> = {
    orders: 'Orders',
    'mandir-list': 'Saved items',
    addresses: 'Addresses',
    reminders: 'Reminders',
    payments: 'Payment methods',
    profile: 'Profile',
    help: 'Help',
  }
  const isOverview = pathname === '/account'
  const backLabel = sectionTitles[section] ?? 'Your account'
  return (
    <div className="relative min-h-[100svh] bg-white">
      <div className="relative z-40">
        <Header />
      </div>
      <div className="container-page py-8 md:py-10">
        {isOverview ? (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-clay-600">
            <Link to="/" className="hover:text-clay-800">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-clay-800">Account</span>
          </nav>
        ) : (
          <BackLink to="/account" label={backLabel} />
        )}

        {isOverview ? (
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
            <h1 className="font-display text-[clamp(28px,3.6vw,42px)] leading-tight text-clay-800">
              {user ? `Namaste${user.name ? `, ${user.name.split(' ')[0]}` : ''}` : 'Your account'}
            </h1>
            {user ? (
              <p className="text-[12.5px] text-clay-600">Signed in with {user.phone}</p>
            ) : (
              <p className="text-[12.5px] text-clay-600">
                <Link to="/login" className="underline decoration-hairline-light underline-offset-4">Sign in</Link>{' '}
                to keep orders together.
              </p>
            )}
          </div>
        ) : !user ? (
          <p className="mt-3 text-[12.5px] text-clay-600">
            <Link to="/login" className="underline decoration-hairline-light underline-offset-4">Sign in</Link>{' '}
            to keep orders together.
          </p>
        ) : null}

        <div className="mt-7 grid gap-7 lg:grid-cols-[200px_1fr] lg:gap-12">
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
                      ? 'bg-sandal-100 font-medium text-clay-800'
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
  )
}
