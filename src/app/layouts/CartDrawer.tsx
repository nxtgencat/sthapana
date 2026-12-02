import { Link, useNavigate } from 'react-router'
import { ShoppingBag } from 'lucide-react'
import { brand } from '@/data/brand'
import { useCart } from '@/state/useCart'
import { cartStore } from '@/state/cart'
import { useCartTotals } from '@/features/cart/useCartTotals'
import { useUi } from '@/state/ui'
import { Sheet } from '@/ui/Sheet'
import { Button } from '@/ui/Button'
import { QuantityStepper } from '@/ui/QuantityStepper'
import { MediaPlaceholder } from '@/ui/Placeholder'
import { formatMoney } from '@/lib/money'
import { finishLabel } from '@/three/materials'
import type { FinishId } from '@/data/schemas'

export function CartDrawer() {
  const open = useUi((s) => s.cartOpen)
  const setOpen = useUi((s) => s.setCartOpen)
  const cart = useCart()
  const totals = useCartTotals()
  const navigate = useNavigate()
  const remaining = totals.freeShippingRemainingPaise
  const progress = Math.min(100, ((brand.shipping.freeThresholdPaise - remaining) / brand.shipping.freeThresholdPaise) * 100)

  return (
    <Sheet open={open} onOpenChange={setOpen} title="Your cart" description={cart.lines.length ? `${cart.lines.length} ${cart.lines.length === 1 ? 'line' : 'lines'}` : 'Empty for now'} side="right">
      {cart.lines.length === 0 ? (
        <div className="flex flex-col items-start gap-5 py-6">
          <ShoppingBag size={26} strokeWidth={1.2} className="text-gold-500" />
          <p className="text-[14px] leading-relaxed text-bone-muted">
            Nothing here yet. Begin with a diya, or a set for a new home.
          </p>
          <div className="flex flex-col gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setOpen(false)
                navigate('/collections/diyas-and-lamps')
              }}
            >
              Diyas and lamps
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setOpen(false)
                navigate('/shop')
              }}
            >
              Browse everything
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex min-h-full flex-col">
          <div className="border-b border-hairline-dark pb-4">
            <div className="flex items-center justify-between text-[12px] text-bone-muted">
              <span>
                {remaining === 0 ? 'Free shipping unlocked' : `${formatMoney(remaining)} to free shipping`}
              </span>
              <span className="num">{Math.round(progress)}%</span>
            </div>
            <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-ink-700">
              <div
                className="h-full rounded-full bg-gradient-to-r from-gold-700 to-gold-300 transition-[inline-size] duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <ul className="flex flex-col divide-y divide-hairline-dark">
            {cart.lines.map((line, index) => {
              const product = totals.products.find((p) => p.id === line.productId)
              const variant = product?.variants.find((v) => v.id === line.variantId)
              return (
                <li key={`${line.variantId}-${index}`} className="flex gap-3 py-4">
                  <div className="w-[74px] shrink-0 overflow-hidden rounded-[8px] border border-hairline-dark">
                    <MediaPlaceholder
                      kind={line.imageHint ?? product?.procedural ?? 'diya'}
                      aspect="square"
                      className="rounded-[8px]"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-medium text-bone">{line.productName ?? product?.name}</p>
                        <p className="mt-0.5 text-[11.5px] text-bone-muted">
                          {line.sizeLabel ?? variant?.sizeLabel}
                          {line.finish ? ` · ${finishLabel(line.finish as FinishId)}` : variant ? ` · ${finishLabel(variant.finish)}` : ''}
                        </p>
                        {line.engraving ? (
                          <p className="mt-1 text-[11px] text-gold-300/80">Engraved: “{line.engraving}”</p>
                        ) : null}
                        {line.giftWrap ? (
                          <p className="mt-0.5 text-[12px] text-bone-muted">Gift wrapped</p>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        onClick={() => cartStore.remove(index)}
                        className="shrink-0 text-[12px] text-bone-muted underline decoration-hairline-dark underline-offset-2 hover:text-bone"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <QuantityStepper
                        compact
                        value={line.qty}
                        onChange={(v) => cartStore.setQty(index, v)}
                        label={`quantity of ${line.productName ?? product?.name ?? 'item'}`}
                      />
                      <span className="num text-[13px] text-bone">
                        {formatMoney((variant?.pricePaise ?? 0) * line.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-auto border-t border-hairline-dark pt-5">
            <div className="flex items-baseline justify-between">
              <span className="text-[13px] text-bone-muted">Subtotal</span>
              <span className="num text-[18px] text-bone">{formatMoney(totals.subtotalPaise)}</span>
            </div>
            <p className="mt-1 text-[12px] text-bone-muted">Inclusive of GST. Shipping calculated at checkout.</p>
            <Button
              className="mt-4"
              block
              size="md"
              onClick={() => {
                setOpen(false)
                navigate('/cart')
              }}
            >
              View cart
            </Button>
            <Button
              className="mt-2"
              block
              variant="outline"
              size="md"
              onClick={() => {
                setOpen(false)
                navigate('/checkout')
              }}
            >
              Checkout
            </Button>
            <Link
              to="/shop"
              onClick={() => setOpen(false)}
              className="mt-4 block text-center text-[12px] text-bone-muted underline decoration-hairline-dark underline-offset-4 hover:text-bone"
            >
              Continue looking
            </Link>
          </div>
        </div>
      )}
    </Sheet>
  )
}
