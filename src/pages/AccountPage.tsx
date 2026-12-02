import { Link } from 'react-router'
import { useOrders } from '@/features/orders/queries'
import { useWishlist } from '@/features/account/useWishlist'
import { useAuth } from '@/state/auth'
import { useCartCount } from '@/state/useCart'
import { formatMoney } from '@/lib/money'
import { StatusTimelineCompact } from '@/features/orders/StatusTimeline'
import { Skeleton } from '@/ui/Skeleton'
import { EmptyState } from '@/ui/EmptyState'

export default function AccountPage() {
  const user = useAuth((s) => s.user)
  const orders = useOrders()
  const wishlist = useWishlist()
  const count = useCartCount()
  const last = orders.data?.[0]

  return (
    <div className="space-y-8">
      {!user ? (
        <div className="rounded-[14px] border border-hairline-light bg-white p-6 shadow-sandal">
          <p className="font-display text-[20px] text-clay-800">Sign in to keep orders together.</p>
          <p className="mt-2 text-[13px] text-clay-600">
            A phone number and a one-time code. No password.
          </p>
          <Link
            to="/login"
            className="mt-4 inline-flex h-10 items-center rounded-[8px] bg-ink-900 px-4 text-[13.5px] font-medium text-bone"
          >
            Sign in
          </Link>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Orders" value={String(orders.data?.length ?? 0)} to="/account/orders" />
        <Stat label="Mandir list" value={String(wishlist.data?.length ?? 0)} to="/account/mandir-list" />
        <Stat label="In cart" value={String(count)} to="/cart" />
      </div>

      <section>
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-[22px] text-clay-800">Recent order</h2>
          <Link to="/account/orders" className="text-[12px] text-clay-600 underline decoration-hairline-light underline-offset-4">
            All orders
          </Link>
        </div>
        <div className="mt-4">
          {orders.isLoading ? (
            <Skeleton className="h-28 w-full bg-sandal-200" />
          ) : !last ? (
            <EmptyState
              tone="light"
              title="No orders yet"
              body="When you place one, its status and packing details appear here."
              action={{ label: 'Browse objects', onClick: () => window.location.assign('/shop') }}
            />
          ) : (
            <Link
              to={`/account/orders/${last.id}`}
              className="block rounded-[12px] border border-hairline-light bg-white p-5 shadow-sandal transition-colors hover:border-clay-800/25"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="num font-display text-[17px] text-clay-800">{last.id}</p>
                <p className="num text-[13px] text-clay-800">{formatMoney(last.amounts.totalPaise)}</p>
              </div>
              <p className="mt-1 text-[12px] text-clay-600">
                {last.items.length} {last.items.length === 1 ? 'item' : 'items'} · {new Date(last.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
              </p>
              <div className="mt-4 max-w-sm">
                <StatusTimelineCompact
                  steps={['placed', 'finishing', 'packed', 'dispatched', 'delivered'].map((status, i) => ({
                    status,
                    label: status,
                    done: i <= 0,
                    at: null,
                  }))}
                />
              </div>
            </Link>
          )}
        </div>
      </section>

      <section className="rounded-[12px] border border-hairline-light bg-white p-5">
        <h2 className="font-display text-[19px] text-clay-800">Where to next</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            { to: '/account/addresses', label: 'Save a delivery address' },
            { to: '/account/reminders', label: 'Add an occasion reminder' },
            { to: '/account/payments', label: 'Save a UPI handle' },
            { to: '/account/help', label: 'Get help with an order' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-[8px] border border-hairline-light px-3.5 py-2.5 text-[13px] text-clay-600 transition-colors hover:bg-sandal-100 hover:text-clay-800"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

function Stat({ label, value, to }: { label: string; value: string; to: string }) {
  return (
    <Link
      to={to}
      className="rounded-[12px] border border-hairline-light bg-white p-5 shadow-sandal transition-colors hover:border-clay-800/25"
    >
      <p className="text-[11px] text-clay-600">{label}</p>
      <p className="num mt-1.5 text-[30px] leading-none font-semibold text-clay-800">{value}</p>
    </Link>
  )
}
