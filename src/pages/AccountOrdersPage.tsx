import { useState } from 'react'
import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { useOrders } from '@/features/orders/queries'
import { useCart } from '@/state/useCart'
import { cartStore } from '@/state/cart'
import { useUi } from '@/state/ui'
import { formatDate, formatMoney } from '@/lib/money'
import { getStatusTimeline } from '@/data/repositories/orders'
import { StatusTimelineCompact } from '@/features/orders/StatusTimeline'
import { Skeleton } from '@/ui/Skeleton'
import { EmptyState } from '@/ui/EmptyState'
import { cn } from '@/lib/cn'
import { toast } from 'sonner'

const filters = ['all', 'active', 'delivered', 'cancelled'] as const
type Filter = (typeof filters)[number]

export default function AccountOrdersPage() {
  const orders = useOrders()
  const cart = useCart()
  const setCartOpen = useUi((s) => s.setCartOpen)
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = (orders.data ?? []).filter((order) => {
    if (filter === 'all') return true
    if (filter === 'delivered') return order.status === 'delivered'
    if (filter === 'cancelled') return order.status === 'cancelled'
    return order.status !== 'delivered' && order.status !== 'cancelled'
  })

  function reorder(order: (typeof filtered)[number]) {
    order.items.forEach((item) => {
      cartStore.add({
        productId: item.productId,
        variantId: item.variantId,
        qty: item.qty,
        engraving: item.engraving,
        giftWrap: item.giftWrap,
        productName: item.name,
        sizeLabel: item.sizeLabel,
        finish: item.finishLabel,
        unitPaise: item.unitPricePaise,
      })
    })
    void cart
    setCartOpen(true)
    toast('Added to cart', { description: `${order.items.length} lines from ${order.id}` })
  }

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-[24px] text-clay-800">Orders</h2>
        <div className="flex gap-1">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                'rounded-full px-3 py-1.5 text-[12px] capitalize transition-colors',
                filter === f ? 'bg-ink-900 text-bone' : 'text-clay-600 hover:bg-sandal-100',
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {orders.isLoading ? (
          Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-32 w-full bg-sandal-200" />)
        ) : filtered.length === 0 ? (
          <EmptyState
            tone="light"
            title={filter === 'all' ? 'No orders yet' : `No ${filter} orders`}
            body="Orders placed in this demo are stored in this browser only."
            action={{ label: 'Browse the shop', onClick: () => window.location.assign('/shop') }}
          />
        ) : (
          filtered.map((order) => {
            const steps = ['placed', 'finishing', 'packed', 'dispatched', 'delivered'].map((status, i) => ({
              status,
              label: status,
              done: i <= 0,
              at: null,
            }))
            void steps
            return (
              <div key={order.id} className="rounded-[12px] border border-hairline-light bg-white p-5 shadow-sandal">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="num font-display text-[17px] text-clay-800">{order.id}</p>
                    <p className="mt-0.5 text-[12px] text-clay-600">
                      {formatDate(order.createdAt)} · {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="num text-[14px] text-clay-800">{formatMoney(order.amounts.totalPaise)}</p>
                    <p className="text-[11px] capitalize text-clay-600">{order.status}</p>
                  </div>
                </div>

                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-clay-600">
                  {order.items.slice(0, 3).map((item, i) => (
                    <li key={`${item.variantId}-${i}`}>
                      {item.name} <span className="text-clay-600">×{item.qty}</span>
                    </li>
                  ))}
                  {order.items.length > 3 ? <li>+{order.items.length - 3} more</li> : null}
                </ul>

                <div className="mt-4">
                  <StatusTimelineCompact steps={steps} />
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-hairline-light pt-3">
                  <Link
                    to={`/account/orders/${order.id}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline-light px-3.5 text-[12px] text-clay-800 hover:bg-sandal-100"
                  >
                    Details
                    <ChevronRight size={12} strokeWidth={1.6} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => reorder(order)}
                    className="inline-flex h-9 items-center rounded-full border border-hairline-light px-3.5 text-[12px] text-clay-800 hover:bg-sandal-100"
                  >
                    Reorder
                  </button>
                  <Link
                    to={`/order/${order.id}`}
                    className="inline-flex h-9 items-center rounded-full px-3.5 text-[12px] text-clay-600 hover:text-clay-800"
                  >
                    Receipt
                  </Link>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export { getStatusTimeline }
