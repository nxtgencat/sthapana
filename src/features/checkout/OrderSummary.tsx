import { useState } from 'react'
import { Loader2, ShieldCheck } from 'lucide-react'
import { brand } from '@/data/brand'
import { formatMoney } from '@/lib/money'
import { useCart, useCartCount } from '@/state/useCart'
import { useCheckoutTotals } from './useCheckoutTotals'
import { useCheckout } from '@/state/checkout'
import { Button } from '@/ui/Button'
import { cn } from '@/lib/cn'
import { tierLabels } from '@/data/repositories/products'

export function OrderSummary({
  onPlaceOrder,
  processing,
  disabled,
  error,
  sticky,
}: {
  onPlaceOrder: () => void
  processing: boolean
  disabled?: boolean
  error?: string | null
  sticky?: boolean
}) {
  const cart = useCart()
  const draft = useCheckout()
  const totals = useCheckoutTotals({
    delivery: draft.delivery,
    payment: draft.payment,
    pincodeCod: true,
  })
  const count = useCartCount()
  const [openItems, setOpenItems] = useState(false)

  return (
    <div className={cn(sticky && 'lg:sticky lg:top-6')}>
      <div className="rounded-[14px] border border-hairline-light bg-white p-5 shadow-lit md:p-6">
        <div className="flex items-baseline justify-between">
          <p className="font-display text-[17px] text-clay-800">Order summary</p>
          <button
            type="button"
            onClick={() => setOpenItems((v) => !v)}
            className="text-[12px] text-clay-600 underline decoration-hairline-light underline-offset-2 lg:hidden"
            aria-expanded={openItems}
          >
            {count} {count === 1 ? 'item' : 'items'}
          </button>
        </div>

        <ul className={cn('mt-4 flex-col divide-y divide-hairline-light', openItems ? 'flex' : 'hidden lg:flex')}>
          {cart.lines.map((line, i) => {
            const product = totals.products.find((p) => p.id === line.productId)
            const unit = product?.pricePaise ?? line.unitPaise ?? 0
            return (
              <li key={`${line.productId}-${i}`} className="flex gap-3 py-3 first:pt-0">
                <div className="crimson-velvet w-12 shrink-0 overflow-hidden rounded-[6px] border border-hairline-light">
                  {product?.image ?? line.image ? (
                    <img src={product?.image ?? line.image ?? ''} alt="" className="aspect-square h-full w-full object-cover" />
                  ) : (
                    <div className="aspect-square" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] text-clay-800">{line.productName ?? product?.name}</p>
                  <p className="text-[12px] text-clay-600">
                    {product ? tierLabels[product.tier] : line.tier} · ×{line.qty}
                  </p>
                  {line.engraving ? <p className="text-[11px] text-gold-700">“{line.engraving}”</p> : null}
                </div>
                <p className="num shrink-0 text-[12.5px] text-clay-800">{formatMoney(unit * line.qty)}</p>
              </li>
            )
          })}
        </ul>

        <dl className="mt-4 space-y-2 border-t border-hairline-light pt-4 text-[13px]">
          <div className="flex justify-between">
            <dt className="text-clay-600">Subtotal</dt>
            <dd className="num text-clay-800">{formatMoney(totals.subtotalPaise)}</dd>
          </div>
          {totals.discountPaise > 0 ? (
            <div className="flex justify-between">
              <dt className="text-kumkum-500">Discount</dt>
              <dd className="num text-kumkum-500">−{formatMoney(totals.discountPaise)}</dd>
            </div>
          ) : null}
          {totals.giftWrapPaise > 0 ? (
            <div className="flex justify-between">
              <dt className="text-clay-600">Gift wrap</dt>
              <dd className="num text-clay-800">{formatMoney(totals.giftWrapPaise)}</dd>
            </div>
          ) : null}
          <div className="flex justify-between">
            <dt className="text-clay-600">{draft.delivery === 'express' ? 'Express delivery' : 'Delivery'}</dt>
            <dd className="num text-clay-800">
              {totals.shippingPaise === 0 ? 'Free' : formatMoney(totals.shippingPaise)}
            </dd>
          </div>
          {totals.codFeePaise > 0 ? (
            <div className="flex justify-between">
              <dt className="text-clay-600">COD fee</dt>
              <dd className="num text-clay-800">{formatMoney(totals.codFeePaise)}</dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-4 flex items-baseline justify-between border-t border-hairline-light pt-4">
          <span className="font-display text-[16px] text-clay-800">Total</span>
          <span className="num font-display text-[26px] leading-none text-clay-800">
            {formatMoney(totals.totalPaise)}
          </span>
        </div>
        <p className="mt-1.5 text-[12px] text-clay-600">
          Includes {formatMoney(totals.gstIncludedPaise)} GST.
        </p>

        {error ? (
          <p
            className="mt-3 rounded-[8px] border border-kumkum-500/30 bg-kumkum-500/5 p-2.5 text-[12px] text-kumkum-500"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        <Button variant="light" block size="lg" className="mt-5" onClick={onPlaceOrder} disabled={processing || disabled}>
          {processing ? (
            <>
              <Loader2 size={15} className="motion-safe:animate-spin" />
              Placing order
            </>
          ) : (
            `Place order · ${formatMoney(totals.totalPaise)}`
          )}
        </Button>

        <p className="mt-3 flex items-start gap-1.5 text-[12px] leading-snug text-clay-600">
          <ShieldCheck size={13} strokeWidth={1.7} className="mt-0.5 shrink-0" />
          Demo checkout. No real payment is taken and no card details leave this page.
        </p>
        <p className="mt-1.5 text-[12px] leading-snug text-clay-600">
          {brand.shipping.promise}. {brand.shipping.note}
        </p>
      </div>
    </div>
  )
}
