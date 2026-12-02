import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, Check, Copy, Printer } from 'lucide-react'
import { toast } from 'sonner'
import { getStatusTimeline } from '@/data/repositories/orders'
import { useOrder } from '@/features/orders/queries'
import { formatDate, formatMoney } from '@/lib/money'
import { finishLabel } from '@/three/materials'
import type { FinishId } from '@/data/schemas'
import { DiyaMoment } from '@/features/orders/DiyaMoment'
import { PetalFall } from '@/features/orders/PetalFall'
import { StatusTimeline } from '@/features/orders/StatusTimeline'
import { Button } from '@/ui/Button'
import { cn } from '@/lib/cn'
import { RouteFallback } from '@/app/RouteFallback'
import { ErrorState } from '@/ui/EmptyState'

export default function OrderConfirmationPage() {
  const { id = '' } = useParams()
  const { data: order, isLoading, isError } = useOrder(id)
  const timeline = useQuery({
    queryKey: ['order-timeline', id],
    queryFn: () => getStatusTimeline(order!),
    enabled: Boolean(order),
  })
  const [momentDone, setMomentDone] = useState(false)

  if (isLoading) return <RouteFallback />
  if (isError || !order) {
    return (
      <div className="container-page py-20">
        <ErrorState
          title="That order is not on this device"
          body="Orders are stored in this browser for the demo. If you cleared site data, the order is gone."
        />
        <div className="mt-6">
          <Link to="/shop" className="text-[13px] text-gold-700 underline decoration-hairline-light underline-offset-4">
            Back to the shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="on-sandal relative min-h-[100svh] overflow-hidden bg-sandal-50 pb-20 text-clay-800">
      {momentDone ? <PetalFall /> : null}
      <div className="container-page relative max-w-3xl pt-10">
        <div className={cn('transition-opacity duration-700', momentDone ? 'opacity-100' : 'opacity-0')}>
          <p className="text-[12px] text-gold-700">Order placed · {formatDate(order.createdAt)}</p>
          <h1 className="mt-3 font-display text-[clamp(30px,4.4vw,48px)] leading-[1.05] text-clay-800">
            One flame, lit.
          </h1>
          <p className="mt-3 max-w-[46ch] text-[14px] leading-relaxed text-clay-600">
            Thank you. We will write when the piece leaves the studio, and again when it is out for delivery.
          </p>
        </div>

        {!momentDone ? (
          <div className="mt-8">
            <DiyaMoment onDone={() => setMomentDone(true)} />
          </div>
        ) : null}

        <div className={cn('mt-8 transition-opacity duration-700', momentDone ? 'opacity-100' : 'opacity-0')}>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-hairline-light bg-white p-4">
            <div>
              <p className="text-[11px] text-clay-600">Order</p>
              <p className="num mt-0.5 font-display text-[20px] text-clay-800">{order.id}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard.writeText(order.id)
                toast('Order id copied')
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline-light px-3.5 text-[12px] text-clay-600 hover:bg-sandal-100"
            >
              <Copy size={12} strokeWidth={1.6} />
              Copy
            </button>
          </div>

          <div className="mt-8">
            <p className="text-[11px] text-clay-600">Status</p>
            <div className="mt-3">
              <StatusTimeline steps={timeline.data ?? []} tone="light" />
            </div>
          </div>

          <div className="mt-8 rounded-[12px] border border-hairline-light bg-white p-5">
            <p className="text-[11px] text-clay-600">Items</p>
            <ul className="mt-3 divide-y divide-hairline-light">
              {order.items.map((item, i) => (
                <li key={`${item.variantId}-${i}`} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="text-[13.5px] text-clay-800">{item.name}</p>
                    <p className="text-[11.5px] text-clay-600">
                      {item.sizeLabel} · {finishLabel(item.finishLabel as FinishId)} · ×{item.qty}
                    </p>
                    {item.engraving ? (
                      <p className="mt-0.5 text-[11px] text-gold-700">Engraved: “{item.engraving}”</p>
                    ) : null}
                    {item.giftWrap ? <p className="text-[11px] text-clay-600">Gift wrapped</p> : null}
                  </div>
                  <p className="num shrink-0 text-[13px] text-clay-800">{formatMoney(item.lineTotalPaise)}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-1.5 border-t border-hairline-light pt-3 text-[12.5px]">
              <SummaryRow label="Subtotal" value={formatMoney(order.amounts.subtotalPaise)} />
              {order.amounts.discountPaise > 0 ? (
                <SummaryRow label={`Discount ${order.couponCode ?? ''}`} value={`−${formatMoney(order.amounts.discountPaise)}`} />
              ) : null}
              {order.amounts.giftWrapPaise > 0 ? <SummaryRow label="Gift wrap" value={formatMoney(order.amounts.giftWrapPaise)} /> : null}
              <SummaryRow label={`${order.delivery.label} shipping`} value={order.amounts.shippingPaise === 0 ? 'Free' : formatMoney(order.amounts.shippingPaise)} />
              {order.amounts.codFeePaise > 0 ? <SummaryRow label="COD fee" value={formatMoney(order.amounts.codFeePaise)} /> : null}
              <div className="flex items-baseline justify-between border-t border-hairline-light pt-2.5">
                <dt className="font-display text-[15px] text-clay-800">Total paid</dt>
                <dd className="num font-display text-[19px] text-clay-800">{formatMoney(order.amounts.totalPaise)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-[11px] text-clay-600">Includes {formatMoney(order.amounts.gstIncludedPaise)} GST. {order.payment.label}.</p>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[12px] border border-hairline-light bg-white p-5">
              <p className="text-[11px] text-clay-600">Delivery address</p>
              <p className="mt-2 text-[13px] leading-relaxed text-clay-800">
                {order.address.name}
                <br />
                {order.address.line1}
                {order.address.line2 ? <><br />{order.address.line2}</> : null}
                <br />
                {order.address.city}, {order.address.state} {order.address.pincode}
                <br />
                {order.address.phone}
              </p>
            </div>
            <div className="rounded-[12px] border border-hairline-light bg-white p-5">
              <p className="text-[11px] text-clay-600">Dispatch</p>
              <p className="mt-2 text-[13px] leading-relaxed text-clay-800">{order.delivery.windowLabel}</p>
              <p className="mt-1 text-[11.5px] text-clay-600">{order.delivery.label} · processed within two working days.</p>
              {order.gift.message ? (
                <p className="mt-3 border-t border-hairline-light pt-2 text-[12px] italic text-clay-600">“{order.gift.message}”</p>
              ) : null}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/account/orders" className={cn('inline-flex h-11 items-center gap-2 rounded-[10px] bg-ink-900 px-5 text-[14px] font-medium text-bone transition-colors hover:bg-ink-700')}>
              <Check size={15} strokeWidth={1.8} />
              See it under Orders
            </Link>
            <Link
              to="/shop"
              className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-hairline-light px-5 text-[14px] text-clay-800 transition-colors hover:bg-sandal-100"
            >
              Keep looking
              <ArrowRight size={14} strokeWidth={1.8} />
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-hairline-light px-5 text-[14px] text-clay-800 transition-colors hover:bg-sandal-100"
            >
              <Printer size={14} strokeWidth={1.6} />
              Invoice stub
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-clay-600">{label}</dt>
      <dd className="num text-clay-800">{value}</dd>
    </div>
  )
}

export { Button }
