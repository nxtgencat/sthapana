import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { useOrder } from '@/features/orders/queries'
import { getStatusTimeline } from '@/data/repositories/orders'
import { formatDate, formatMoney } from '@/lib/money'
import { finishLabel } from '@/three/materials'
import type { FinishId } from '@/data/schemas'
import { StatusTimeline } from '@/features/orders/StatusTimeline'
import { Skeleton } from '@/ui/Skeleton'
import { ErrorState } from '@/ui/EmptyState'
import { useQuery } from '@tanstack/react-query'

export default function AccountOrderDetailPage() {
  const { id = '' } = useParams()
  const { data: order, isLoading, isError } = useOrder(id)
  const timeline = useQuery({
    queryKey: ['order-timeline', id],
    queryFn: () => getStatusTimeline(order!),
    enabled: Boolean(order),
  })

  if (isLoading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-8 w-48 bg-sandal-200" />
        <Skeleton className="h-32 w-full bg-sandal-200" />
      </div>
    )
  }
  if (isError || !order) return <ErrorState tone="light" title="Order not found" body="This order is not stored in this browser." />

  return (
    <div>
      <nav className="flex items-center gap-1.5 text-[11.5px] text-clay-600">
        <Link to="/account/orders" className="hover:text-clay-800">Orders</Link>
        <ChevronRight size={11} className="text-clay-600" />
        <span className="num text-clay-800">{order.id}</span>
      </nav>

      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="num font-display text-[24px] text-clay-800">{order.id}</h2>
        <p className="text-[12px] text-clay-600">Placed {formatDate(order.createdAt)}</p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-[12px] border border-hairline-light bg-white p-5">
          <p className="text-[11px] text-clay-600">Status</p>
          <div className="mt-3">
            <StatusTimeline steps={timeline.data ?? []} tone="light" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-[12px] border border-hairline-light bg-white p-5">
            <p className="text-[11px] text-clay-600">Items and bill</p>
            <ul className="mt-3 divide-y divide-hairline-light">
              {order.items.map((item, i) => (
                <li key={`${item.variantId}-${i}`} className="flex justify-between gap-4 py-3 first:pt-0">
                  <div className="min-w-0">
                    <p className="text-[13px] text-clay-800">{item.name}</p>
                    <p className="text-[11.5px] text-clay-600">
                      {item.sizeLabel} · {finishLabel(item.finishLabel as FinishId)} · ×{item.qty}
                    </p>
                    {item.engraving ? <p className="text-[12px] text-gold-700">“{item.engraving}”</p> : null}
                    {item.giftWrap ? <p className="text-[11px] text-clay-600">Gift wrapped</p> : null}
                  </div>
                  <p className="num shrink-0 text-[12.5px] text-clay-800">{formatMoney(item.lineTotalPaise)}</p>
                </li>
              ))}
            </ul>
            <div className="mt-2 space-y-1.5 border-t border-hairline-light pt-3 text-[12.5px]">
              <Row label="Subtotal" value={formatMoney(order.amounts.subtotalPaise)} />
              {order.amounts.discountPaise > 0 ? <Row label={`Discount ${order.couponCode ?? ''}`} value={`−${formatMoney(order.amounts.discountPaise)}`} /> : null}
              {order.amounts.giftWrapPaise > 0 ? <Row label="Gift wrap" value={formatMoney(order.amounts.giftWrapPaise)} /> : null}
              <Row label="Shipping" value={order.amounts.shippingPaise === 0 ? 'Free' : formatMoney(order.amounts.shippingPaise)} />
              {order.amounts.codFeePaise > 0 ? <Row label="COD fee" value={formatMoney(order.amounts.codFeePaise)} /> : null}
              <div className="flex justify-between border-t border-hairline-light pt-2">
                <span className="font-display text-[15px] text-clay-800">Total</span>
                <span className="num font-display text-[17px] text-clay-800">{formatMoney(order.amounts.totalPaise)}</span>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-clay-600">
              Includes {formatMoney(order.amounts.gstIncludedPaise)} GST · {order.payment.label} · {order.payment.reference}
            </p>
          </div>

          <div className="rounded-[12px] border border-hairline-light bg-white p-5">
            <p className="text-[11px] text-clay-600">Delivering to</p>
            <p className="mt-2 text-[13px] leading-relaxed text-clay-800">
              {order.address.name}
              <br />
              {order.address.line1}
              {order.address.line2 ? <><br />{order.address.line2}</> : null}
              <br />
              {order.address.city}, {order.address.state} {order.address.pincode}
            </p>
            <p className="mt-3 text-[11.5px] text-clay-600">{order.delivery.label} · {order.delivery.windowLabel}</p>
            {order.note ? <p className="mt-3 border-t border-hairline-light pt-2 text-[12px] text-clay-600">Note: {order.note}</p> : null}
          </div>

          <InvoiceStub />
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-clay-600">{label}</span>
      <span className="num text-clay-800">{value}</span>
    </div>
  )
}

function InvoiceStub() {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-[12px] border border-dashed border-hairline-light p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[12.5px] text-clay-800">Invoice</p>
          <p className="text-[11px] text-clay-600">A tax invoice is generated after dispatch.</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-[11.5px] text-clay-600 underline decoration-hairline-light underline-offset-4"
          aria-expanded={open}
        >
          {open ? 'Hide' : 'Preview stub'}
        </button>
      </div>
      {open ? (
        <p className="mt-3 rounded-[6px] bg-sandal-100 p-3 text-[12px] leading-relaxed text-clay-600">
          DEMO invoice stub. GSTIN, registered address, HSN codes and the tax breakup must be added by the client’s
          accountant before launch.
        </p>
      ) : null}
    </div>
  )
}
