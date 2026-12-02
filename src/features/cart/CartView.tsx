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
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.9fr)] lg:gap-16">
      <div>
        <div className="rounded-[10px] border border-hairline-dark p-4">
          <div className="flex items-center justify-between text-[12.5px] text-bone-muted">
            <span>
              {totals.freeShippingRemainingPaise === 0
                ? 'Free standard shipping unlocked'
                : `Add ${formatMoney(totals.freeShippingRemainingPaise)} for free shipping`}
            </span>
            <span className="num">{Math.round(progress)}%</span>
          </div>
          <div
            className="mt-2.5 h-1 overflow-hidden rounded-full bg-ink-700"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progress to free shipping"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-700 via-gold-500 to-gold-300 transition-[inline-size] duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <ul className="mt-2 divide-y divide-hairline-dark">
          {cart.lines.map((line, index) => (
            <CartLineRow
              key={`${line.variantId}-${index}`}
              line={line}
              index={index}
              product={totals.products.find((p) => p.id === line.productId)}
            />
          ))}
        </ul>

        <div className="mt-6">
          <label htmlFor="order-note" className="text-[12px] font-medium text-bone">
            Order note <span className="font-normal text-bone-muted/80">optional</span>
          </label>
          <textarea
            id="order-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onBlur={() => cartStore.setNote(note)}
            rows={2}
            maxLength={240}
            placeholder="A delivery instruction, or something we should know"
            className="mt-2 w-full resize-y rounded-[10px] border border-hairline-dark bg-ink-900 px-3.5 py-2.5 text-[16px] text-bone outline-none transition-colors placeholder:text-bone-muted/60 focus:border-gold-500/50"
          />
        </div>
      </div>

      <aside className="lg:sticky lg:top-24 lg:h-fit">
        <div className="on-sandal rounded-[14px] bg-sandal-50 p-6 text-clay-800 shadow-sandal md:p-7">
          <p className="text-[12px] text-gold-700">Summary</p>
          <dl className="mt-5 space-y-2.5 text-[13.5px]">
            <SummaryRow label="Subtotal" value={formatMoney(totals.subtotalPaise)} />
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
              label="Shipping"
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
              Includes {formatMoney(totals.gstIncludedPaise)} GST. Shipping is calculated at checkout.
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
                placeholder="SHUBH10"
                className="h-10 w-full rounded-[8px] border border-hairline-light bg-white px-3 text-[16px] tracking-[0.04em] text-clay-800 uppercase outline-none focus:border-clay-800/40"
                aria-describedby="coupon-message"
                aria-invalid={state === 'invalid' || state === 'expired' || state === 'minimum'}
              />
              <Button
                variant="light"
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
            <p className="mt-2 text-[12px] leading-relaxed text-clay-600">
              Demo codes: SHUBH10 (10% up to ₹500 over ₹1,999), FIRST250 (₹250 off over ₹1,499).
            </p>
          </div>

          <Button variant="light" block size="lg" className="mt-6" onClick={() => navigate('/checkout')}>
            Checkout
            <ArrowRight size={15} strokeWidth={1.8} />
          </Button>
          <Link
            to="/shop"
            className="mt-3 block text-center text-[12px] text-clay-600 underline decoration-hairline-light underline-offset-4 hover:text-clay-800"
          >
            Continue looking
          </Link>
        </div>
        <p className="mt-3 text-center text-[12px] text-bone-muted/80">
          {brand.shipping.promise}. {brand.shipping.note}
        </p>
      </aside>
    </div>
  )
}
