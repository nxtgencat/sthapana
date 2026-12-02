import { useState } from 'react'
import { Link } from 'react-router'
import { Heart, ShoppingBag, ChevronRight, PackageCheck, Truck } from 'lucide-react'
import { toast } from 'sonner'
import type { Product } from '@/data/schemas'
import { brand } from '@/data/brand'
import { formatMoney, deliveryWindow } from '@/lib/money'
import { tierLabels, categoryLabels } from '@/data/repositories/products'
import { cartStore } from '@/state/cart'
import { useUi } from '@/state/ui'
import { useWishlist, useWishlistToggle } from '@/features/account/useWishlist'
import { usePincode } from '@/features/checkout/usePincode'
import { Button } from '@/ui/Button'
import { QuantityStepper } from '@/ui/QuantityStepper'
import { Accordion, AccordionItem } from '@/ui/Accordion'
import { Badge } from '@/ui/Badge'
import { Input } from '@/ui/Field'
import { cn } from '@/lib/cn'

export function ProductPurchase({ product }: { product: Product }) {
  const [qty, setQty] = useState(1)
  const [pin, setPin] = useState('')
  const setCartOpen = useUi((s) => s.setCartOpen)
  const wishlist = useWishlist()
  const toggleWish = useWishlistToggle()
  const saved = (wishlist.data ?? []).includes(product.id)
  const pincodeQuery = usePincode(pin)
  const serviceable = pincodeQuery.data
  const stock = product.stock

  function addToCart() {
    if (stock === 0) return
    cartStore.add({
      productId: product.id,
      qty,
      productName: product.name,
      productSlug: product.slug,
      tier: tierLabels[product.tier],
      unitPaise: product.pricePaise,
      image: product.image,
    })
    setCartOpen(true)
    toast(`${product.name} added`, {
      description: `${tierLabels[product.tier]} · ${formatMoney(product.pricePaise)}`,
    })
  }

  return (
    <div>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-clay-600">
        <Link to="/shop" className="transition-colors hover:text-clay-800">Shop</Link>
        <ChevronRight size={11} strokeWidth={1.8} className="text-clay-600/50" />
        <Link to={`/collections/${product.collectionSlug}`} className="transition-colors hover:text-clay-800">
          {categoryLabels[product.collectionSlug] ?? product.collectionSlug}
        </Link>
        <ChevronRight size={11} strokeWidth={1.8} className="text-clay-600/50" />
        <span className="truncate text-clay-800">{product.name}</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          {product.devaName ? (
            <p lang="hi" className="font-deva text-[13px] text-gold-700">{product.devaName}</p>
          ) : null}
          <h1 className="mt-1 font-display text-[clamp(26px,3.2vw,38px)] leading-[1.1] text-clay-800">
            {product.name}
          </h1>
          {product.subtitle ? (
            <p className="mt-1 text-[13.5px] text-clay-600">{product.subtitle}</p>
          ) : null}
          <p className="mt-2 max-w-[46ch] text-[14px] leading-relaxed text-clay-600">{product.line}</p>
        </div>
        <button
          type="button"
          onClick={() => void toggleWish(product.id)}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from saved items' : 'Save this piece'}
          className={cn(
            'grid size-10 shrink-0 place-items-center rounded-full border transition-colors',
            saved
              ? 'border-kumkum-500/40 bg-kumkum-500/5 text-kumkum-500'
              : 'border-hairline-light text-clay-600 hover:text-clay-800',
          )}
        >
          <Heart size={16} strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <p className="num font-display text-[clamp(24px,2.6vw,30px)] text-clay-800">
          {formatMoney(product.pricePaise)}
        </p>
        <p className="text-[12px] text-clay-600">Inclusive of GST</p>
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-3">
        {stock === 0 ? (
          <Badge tone="muted">Out of stock</Badge>
        ) : stock <= 3 ? (
          <Badge tone="warning">Only {stock} left</Badge>
        ) : (
          <Badge tone="success">In stock</Badge>
        )}
        <span className="text-[12px] text-clay-600">
          {product.rating.average.toFixed(1)} · {product.rating.count} reviews (demo)
        </span>
      </div>

      <div className="my-6 h-px bg-hairline-light" />

      <div className="flex flex-wrap items-center gap-3">
        <QuantityStepper
          tone="light"
          value={qty}
          onChange={setQty}
          max={Math.max(1, stock)}
          label={`quantity of ${product.name}`}
        />
        {stock === 0 ? (
          <Button
            variant="light-outline"
            className="flex-1"
            onClick={() => toast('We will let you know', { description: 'Notify-me is a demo action in this build.' })}
          >
            Notify me when it returns
          </Button>
        ) : (
          <Button variant="light" className="min-w-[190px] flex-1" onClick={addToCart}>
            <ShoppingBag size={15} strokeWidth={1.9} />
            Add to cart
          </Button>
        )}
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-[12px] text-clay-600">
        <PackageCheck size={13} strokeWidth={1.7} />
        {brand.shipping.promise}. {brand.shipping.note}
      </p>

      <div className="mt-6 rounded-[10px] border border-hairline-light p-4">
        <label htmlFor="pincode" className="flex items-center gap-1.5 text-[12.5px] font-medium text-clay-800">
          <Truck size={13} strokeWidth={1.7} />
          Check delivery
        </label>
        <div className="mt-2 flex gap-2">
          <Input
            id="pincode"
            tone="light"
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="6-digit pincode"
            inputMode="numeric"
            className="h-10 text-[14px]"
            aria-describedby="pincode-note"
          />
          <Button
            variant="light-outline"
            size="sm"
            className="h-10 shrink-0 px-4"
            onClick={() => void pincodeQuery.refetch()}
            disabled={pin.length !== 6 || pincodeQuery.isFetching}
          >
            {pincodeQuery.isFetching ? 'Checking' : 'Check'}
          </Button>
        </div>
        <p id="pincode-note" className="mt-2 text-[12px] leading-snug" aria-live="polite">
          {pin.length === 6 && pincodeQuery.isSuccess && !serviceable ? (
            <span className="text-kumkum-500">
              We do not deliver to {pin} yet. Write to us and we will look at it.
            </span>
          ) : serviceable ? (
            <span className="text-tulsi-700">
              Delivers to {serviceable.city} in {serviceable.etaStandardDays}–{serviceable.etaStandardDays + 1}{' '}
              days{serviceable.express ? ' · express available' : ''}
              {serviceable.cod ? ' · COD available' : ''}.
            </span>
          ) : (
            <span className="text-clay-600">
              Dispatched in {brand.shipping.dispatchDays}–3 business days. Standard delivery{' '}
              {deliveryWindow(brand.shipping.standardDays)}.
            </span>
          )}
        </p>
      </div>

      <Accordion type="multiple" className="mt-6 border-t border-hairline-light">
        <AccordionItem tone="light" value="material" trigger="Material and finish">
          <p>{product.materialNotes}</p>
        </AccordionItem>
        <AccordionItem tone="light" value="care" trigger="Care">
          <p>{product.careNotes}</p>
        </AccordionItem>
        <AccordionItem tone="light" value="shipping" trigger="Shipping and packaging">
          <p>
            {brand.shipping.note} Dispatched in {brand.shipping.dispatchDays}–3 business days. Standard
            delivery {brand.shipping.standardDays[0]}–{brand.shipping.standardDays[1]} days.
          </p>
        </AccordionItem>
        <AccordionItem tone="light" value="returns" trigger="Returns">
          <p>{brand.returns.note}</p>
        </AccordionItem>
      </Accordion>

      <div className="mt-6 border-t border-hairline-light pt-5">
        <h2 className="font-display text-[17px] text-clay-800">About this piece</h2>
        <p className="mt-2 max-w-[58ch] text-[13.5px] leading-[1.75] text-clay-600">{product.story}</p>
      </div>
    </div>
  )
}
