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
import { formatMoney } from '@/lib/money'
import { tierLabels } from '@/data/repositories/products'

export function CartDrawer() {
  const open = useUi((s) => s.cartOpen)
  const setOpen = useUi((s) => s.setCartOpen)
  const cart = useCart()
  const totals = useCartTotals()
  const navigate = useNavigate()
  const remaining = totals.freeShippingRemainingPaise
  const progress = Math.min(
    100,
    ((brand.shipping.freeThresholdPaise - remaining) / brand.shipping.freeThresholdPaise) * 100,
  )

  return (
    <Sheet
      open={open}
      onOpenChange={setOpen}
      title="Your cart"
      description={
        cart.lines.length
          ? `${cart.lines.length} ${cart.lines.length === 1 ? 'line' : 'lines'}`
          : 'Empty for now'
      }
      side="right"
      tone="light"
    >
      {cart.lines.length === 0 ? (
        <div className="flex flex-col items-start gap-5 py-6">
          <ShoppingBag size={26} strokeWidth={1.5} className="text-kumkum-500" />
          <p className="text-[14px] leading-relaxed text-clay-600">
            Nothing here yet. Begin with a sculpture for the mandir.
          </p>
          <div className="flex flex-col gap-2">
            <Button
              variant="light"
              size="sm"
              onClick={() => {
                setOpen(false)
                navigate('/collections/lord-shiva')
              }}
            >
              Lord Shiva
            </Button>
            <Button
              variant="light-outline"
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
          <div className="border-b border-hairline-light pb-4">
            <div className="flex items-center justify-between text-[12px] text-clay-600">
              <span>
                {remaining === 0 ? 'Free delivery unlocked' : `${formatMoney(remaining)} to free delivery`}
              </span>
              <span className="num">{Math.round(progress)}%</span>
            </div>
            <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-sandal-200">
              <div
                className="h-full rounded-full bg-kumkum-500 transition-[inline-size] duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <ul className="flex flex-col divide-y divide-hairline-light">
            {cart.lines.map((line, index) => {
              const product = totals.products.find((p) => p.id === line.productId)
              const unit = product?.pricePaise ?? line.unitPaise ?? 0
              const image = product?.image ?? line.image ?? null
              return (
                <li key={`${line.productId}-${index}`} className="flex gap-3 py-4">
                  <div className="crimson-velvet w-[68px] shrink-0 overflow-hidden rounded-[8px] border border-hairline-light">
                    {image ? <img src={image} alt="" className="aspect-square h-full w-full object-cover" /> : <div className="aspect-square" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-medium text-clay-800">
                          {line.productName ?? product?.name}
                        </p>
                        <p className="mt-0.5 text-[12px] text-clay-600">
                          {product ? tierLabels[product.tier] : line.tier}
                        </p>
                        {line.engraving ? (
                          <p className="mt-1 text-[11px] text-gold-700">Engraved: “{line.engraving}”</p>
                        ) : null}
                        {line.giftWrap ? <p className="mt-0.5 text-[11px] text-clay-600">Gift wrapped</p> : null}
                      </div>
                      <button
                        type="button"
                        onClick={() => cartStore.remove(index)}
                        className="shrink-0 text-[12px] text-clay-600 underline decoration-hairline-light underline-offset-2 hover:text-clay-800"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <QuantityStepper
                        tone="light"
                        compact
                        value={line.qty}
                        onChange={(v) => cartStore.setQty(index, v)}
                        label={`quantity of ${line.productName ?? 'item'}`}
                      />
                      <span className="num text-[13px] text-clay-800">{formatMoney(unit * line.qty)}</span>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-auto border-t border-hairline-light pt-5">
            <div className="flex items-baseline justify-between">
              <span className="text-[13px] text-clay-600">Subtotal</span>
              <span className="num text-[18px] text-clay-800">{formatMoney(totals.subtotalPaise)}</span>
            </div>
            <p className="mt-1 text-[12px] text-clay-600">Inclusive of GST. Delivery at checkout.</p>
            <Button
              className="mt-4"
              variant="light"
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
              variant="light-outline"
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
              className="mt-4 block text-center text-[12px] text-clay-600 underline decoration-hairline-light underline-offset-4 hover:text-clay-800"
            >
              Continue looking
            </Link>
          </div>
        </div>
      )}
    </Sheet>
  )
}
