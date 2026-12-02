import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { brand } from '@/data/brand'
import { formatMoney } from '@/lib/money'
import { useCart } from '@/state/useCart'
import { cartStore } from '@/state/cart'
import { useCartTotals } from '@/features/cart/useCartTotals'
import { useCouponApply } from '@/features/cart/useCouponApply'
import { CartEmpty, CartLineRow, SummaryRow } from '@/features/cart/CartLineRow'
import { Button } from '@/ui/Button'
import { cn } from '@/lib/cn'

export function CartView() {
  const cart = useCart()
  const totals = useCartTotals()
  const navigate = useNavigate()
  const { code, setCode, apply, remove, state, message } = useCouponApply()
  const [note, setNote] = useState(cart.note)

  if (cart.lines.length === 0) return <CartEmpty />

  const progress = Math.min(
    100,
    ((brand.shipping.freeThresholdPaise - totals.freeShippingRemainingPaise) /
      brand.shipping.freeThresholdPaise) *
      100,
  )

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.9fr)] lg:gap-14">
      <div>
        <div className="rounded-[10px] border border-hairline-light bg-white p-4">
          <div className="flex items-center justify-between text-[12.5px] text-clay-600">
            <span>
              {totals.freeShippingRemainingPaise === 0
                ? 'Free standard delivery unlocked'
                : `Add ${formatMoney(totals.freeShippingRemainingPaise)} for free delivery`}
            </span>
            <span className="num">{Math.round(progress)}%</span>
          </div>
          <div
            className="mt-2.5 h-1 overflow-hidden rounded-full bg-sandal-200"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progress to free delivery"
          >
            <div
              className="h-full rounded-full bg-kumkum-500 transition-[inline-size] duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <ul className="mt-2 divide-y divide-hairline-light">
          {cart.lines.map((line, index) => (
            <CartLineRow
              key={`${line.productId}-${index}`}
              line={line}
              index={index}
              product={totals.products.find((p) => p.id === line.productId)}
            />
          ))}
        </ul>

        <div className="mt-6">
          <label htmlFor="order-note" className="text-[12.5px] font-medium text-clay-800">
            Order note <span className="font-normal text-clay-600">optional</span>
          </label>
          <textarea
            id="order-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onBlur={() => cartStore.setNote(note)}
            rows={2}
            maxLength={240}
            placeholder="A delivery instruction, or something we should know"
            className="mt-2 w-full resize-y rounded-[10px] border border-hairline-light bg-white px-3.5 py-2.5 text-[16px] text-clay-800 outline-none transition-colors placeholder:text-clay-600/60 focus:border-kumkum-500/60"
          />
        </div>
      </div>

      <aside className="lg:sticky lg:top-28 lg:h-fit">
        <div className="rounded-[14px] border border-hairline-light bg-white p-6 shadow-lit md:p-7">
          <p className="font-display text-[18px] text-clay-800">Order summary</p>
          <dl className="mt-5 space-y-2.5 text-[13.5px]">
            <SummaryRow label={`Subtotal (${totals.units} ${totals.units === 1 ? 'piece' : 'pieces'})`} value={formatMoney(totals.subtotalPaise)} />
            {totals.discountPaise > 0 ? (
              <SummaryRow
                label={<span className="text-kumkum-500">Discount ({cart.couponCode})</span>}
                value={<span className="text-kumkum-500">−{formatMoney(totals.discountPaise)}</span>}
              />
            ) : null}
            {totals.giftWrapPaise > 0 ? (
              <SummaryRow label="Gift wrap" value={formatMoney(totals.giftWrapPaise)} />
            ) : null}
            <SummaryRow
              label="Delivery"
              value={totals.freeShippingRemainingPaise === 0 ? 'Free' : 'At checkout'}
              muted
            />
          </dl>

          <div className="mt-5 border-t border-hairline-light pt-4">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-[16px] text-clay-800">Total</span>
              <span className="num font-display text-[26px] leading-none text-clay-800">
                {formatMoney(totals.subtotalPaise - totals.discountPaise + totals.giftWrapPaise)}
              </span>
            </div>
            <p className="mt-1.5 text-[12px] text-clay-600">
              Includes {formatMoney(totals.gstIncludedPaise)} GST. Delivery is calculated at checkout.
            </p>
          </div>

          <div className="mt-5 border-t border-hairline-light pt-4">
            <label htmlFor="coupon" className="text-[12px] font-medium text-clay-800">
              Coupon
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="coupon"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    void apply()
                  }
                }}
                placeholder="SRISHTI10"
                className="h-10 w-full rounded-[8px] border border-hairline-light bg-white px-3 text-[16px] tracking-[0.03em] text-clay-800 uppercase outline-none focus:border-kumkum-500/60"
                aria-describedby="coupon-message"
                aria-invalid={state === 'invalid' || state === 'expired' || state === 'minimum'}
              />
              <Button
                variant="light-outline"
                size="sm"
                className="h-10 shrink-0 px-4"
                onClick={() => void apply()}
                disabled={state === 'applying' || code.trim() === ''}
              >
                {state === 'applying' ? 'Applying' : cart.couponCode ? 'Change' : 'Apply'}
              </Button>
            </div>
            <p
              id="coupon-message"
              aria-live="polite"
              className={cn(
                'mt-2 text-[12px] leading-snug',
                state === 'invalid' || state === 'expired' || state === 'minimum'
                  ? 'text-kumkum-500'
                  : 'text-tulsi-700',
              )}
            >
              {message}
            </p>
            {cart.couponCode ? (
              <button
                type="button"
                onClick={() => {
                  remove()
                  setCode('')
                }}
                className="mt-1 text-[12px] text-clay-600 underline decoration-hairline-light underline-offset-2 hover:text-clay-800"
              >
                Remove coupon
              </button>
            ) : null}
            <p className="mt-2 text-[12.5px] leading-relaxed text-clay-600">
              Try SRISHTI10, MANDIR200 or FESTIVE15.
            </p>
          </div>

          <Button variant="light" block size="lg" className="mt-6" onClick={() => navigate('/checkout')}>
            Checkout
            <ArrowRight size={15} strokeWidth={2} />
          </Button>
          <Link
            to="/shop"
            className="mt-3 block text-center text-[12px] text-clay-600 underline decoration-hairline-light underline-offset-4 hover:text-clay-800"
          >
            Continue looking
          </Link>
        </div>
        <p className="mt-3 text-center text-[12px] text-clay-600">
          {brand.shipping.promise}. {brand.shipping.note}
        </p>
      </aside>
    </div>
  )
}
