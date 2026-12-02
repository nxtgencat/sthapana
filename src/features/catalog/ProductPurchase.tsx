import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Heart, Info, ShoppingBag, ChevronRight, PackageCheck } from 'lucide-react'
import { toast } from 'sonner'
import type { Product } from '@/data/schemas'
import { brand } from '@/data/brand'
import { formatMoney, formatWeight, deliveryWindow } from '@/lib/money'
import { finishIds, finishLabel } from '@/three/materials'
import { cartStore } from '@/state/cart'
import { useUi } from '@/state/ui'
import { useWishlist, useWishlistToggle } from '@/features/account/useWishlist'
import { usePincode } from '@/features/checkout/usePincode'
import { Button } from '@/ui/Button'
import { QuantityStepper } from '@/ui/QuantityStepper'
import { Swatch } from '@/ui/Swatch'
import { Accordion, AccordionItem } from '@/ui/Accordion'
import { Badge } from '@/ui/Badge'
import { Input } from '@/ui/Field'
import { SpecPlaque, specRows } from './SpecPlaque'
import { cn } from '@/lib/cn'

export function ProductPurchase({ product }: { product: Product }) {
  const [params, setParams] = useSearchParams()
  const [qty, setQty] = useState(1)
  const [engraving, setEngraving] = useState('')
  const [giftWrap, setGiftWrap] = useState(false)
  const [pin, setPin] = useState('')
  const [added, setAdded] = useState(false)
  const setCartOpen = useUi((s) => s.setCartOpen)
  const wishlist = useWishlist()
  const toggleWish = useWishlistToggle()
  const saved = (wishlist.data ?? []).includes(product.id)

  const availableFinishes = useMemo(
    () => finishIds.filter((f) => product.variants.some((v) => v.finish === f)),
    [product],
  )

  const finishParam = params.get('finish') as (typeof finishIds)[number] | null
  const activeFinish = availableFinishes.includes(finishParam as never)
    ? (finishParam as (typeof finishIds)[number])
    : availableFinishes[0]

  const sizesForFinish = product.variants.filter((v) => v.finish === activeFinish)
  const sizeParam = params.get('size')
  const activeVariant =
    sizesForFinish.find((v) => v.sizeLabel === sizeParam) ??
    sizesForFinish.find((v) => v.stock > 0) ??
    sizesForFinish[0]

  const pincodeQuery = usePincode(pin)
  const serviceable = pincodeQuery.data

  useEffect(() => {
    setAdded(false)
  }, [activeVariant.id])

  function chooseFinish(finish: string) {
    const next = new URLSearchParams(params)
    next.set('finish', finish)
    const matching = product.variants.filter((v) => v.finish === finish)
    if (!matching.some((v) => v.sizeLabel === next.get('size'))) {
      next.set('size', matching[0].sizeLabel)
    }
    setParams(next, { replace: true })
  }

  function chooseSize(size: string) {
    const next = new URLSearchParams(params)
    next.set('size', size)
    setParams(next, { replace: true })
  }

  function addToCart() {
    if (!activeVariant || activeVariant.stock === 0) return
    cartStore.add({
      productId: product.id,
      variantId: activeVariant.id,
      qty,
      engraving: engraving.trim() ? engraving.trim() : undefined,
      giftWrap,
      productName: product.name,
      productSlug: product.slug,
      sizeLabel: activeVariant.sizeLabel,
      finish: activeVariant.finish,
      unitPaise: activeVariant.pricePaise,
      imageHint: product.procedural,
    })
    setAdded(true)
    setCartOpen(true)
    toast(`${product.name} added`, {
      description: `${activeVariant.sizeLabel} Â· ${finishLabel(activeVariant.finish)}${engraving.trim() ? ' Â· engraved' : ''}`,
    })
  }

  const engravingLeft = brand.engraving.maxChars - engraving.length
  const stock = activeVariant?.stock ?? 0

  return (
    <div>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11.5px] text-bone-muted/80">
        <Link to="/shop" className="transition-colors hover:text-bone">Shop</Link>
        <ChevronRight size={11} strokeWidth={1.6} className="text-bone-muted/80" />
        <Link to={`/collections/${product.collectionSlug}`} className="capitalize transition-colors hover:text-bone">
          {product.collectionSlug.replace(/-/g, ' ')}
        </Link>
        <ChevronRight size={11} strokeWidth={1.6} className="text-bone-muted/80" />
        <span className="truncate text-bone-muted">{product.name}</span>
      </nav>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-[clamp(28px,3.4vw,42px)] leading-[1.06] text-bone">{product.name}</h1>
          <p className="mt-2 max-w-[46ch] text-[14px] leading-relaxed text-bone-muted">{product.line}</p>
        </div>
        <button
          type="button"
          onClick={() => void toggleWish(product.id)}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from Mandir list' : 'Add to Mandir list'}
          className={cn(
            'grid size-10 shrink-0 place-items-center rounded-full border transition-colors',
            saved ? 'border-gold-500/50 text-gold-300' : 'border-hairline-dark text-bone-muted hover:text-bone',
          )}
        >
          <Heart size={16} strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <p className="num font-display text-[clamp(24px,2.6vw,30px)] text-bone">
          {formatMoney(activeVariant.pricePaise)}
        </p>
        {activeVariant.compareAtPaise && activeVariant.compareAtPaise > activeVariant.pricePaise ? (
          <p className="num text-[14px] text-bone-muted/75 line-through">
            {formatMoney(activeVariant.compareAtPaise)}
          </p>
        ) : null}
        <p className="text-[11.5px] text-bone-muted/80">Inclusive of GST</p>
      </div>
      <div className="mt-2 flex items-center gap-3">
        {stock === 0 ? (
          <Badge tone="muted">Out of stock</Badge>
        ) : stock <= 4 ? (
          <Badge tone="warning">Only {stock} left</Badge>
        ) : (
          <Badge tone="success">In stock</Badge>
        )}
        <span className="text-[11.5px] text-bone-muted/80">
          {product.rating.average.toFixed(1)} Â· {product.rating.count} demo reviews
        </span>
      </div>

      <div className="my-7 h-px bg-hairline-dark" />

      <fieldset>
        <legend className="flex items-baseline gap-2 text-[12px] font-medium text-bone">
          Finish
          <span className="font-normal text-bone-muted/80">{finishLabel(activeFinish)}</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-4">
          {availableFinishes.map((finish) => (
            <Swatch key={finish} finish={finish} active={finish === activeFinish} onClick={() => chooseFinish(finish)} />
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="flex items-baseline gap-2 text-[12px] font-medium text-bone">
          Size
          <span className="font-normal text-bone-muted/80">{activeVariant.dimensions}</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {sizesForFinish.map((variant) => {
            const active = variant.id === activeVariant.id
            const out = variant.stock === 0
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => chooseSize(variant.sizeLabel)}
                disabled={out}
                aria-pressed={active}
                className={cn(
                  'num flex h-10 items-center gap-2 rounded-[8px] border px-3.5 text-[13px] transition-colors',
                  active
                    ? 'border-gold-500/60 bg-gold-500/10 text-bone'
                    : 'border-hairline-dark text-bone-muted hover:border-gold-500/30 hover:text-bone',
                  out && 'cursor-not-allowed opacity-40 line-through',
                )}
              >
                {variant.sizeLabel}
                <span className="text-[12px] text-bone-muted/80">{formatMoney(variant.pricePaise)}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      {product.engravable ? (
        <div className="mt-6 rounded-[10px] border border-hairline-dark bg-ink-900/50 p-4">
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor="engraving" className="text-[12px] font-medium text-bone">
              Engraving <span className="font-normal text-bone-muted/80">optional</span>
            </label>
            <span className="num text-[12px] text-bone-muted/80">{engravingLeft} left</span>
          </div>
          <Input
            id="engraving"
            value={engraving}
            onChange={(e) => setEngraving(e.target.value.slice(0, brand.engraving.maxChars))}
            maxLength={brand.engraving.maxChars}
            placeholder="A name or a short line"
            className="mt-2.5 h-10 text-[14px]"
            aria-describedby="engraving-note"
          />
          <p id="engraving-note" className="mt-2 flex items-start gap-1.5 text-[12px] leading-snug text-bone-muted/80">
            <Info size={11} strokeWidth={1.6} className="mt-0.5 shrink-0" />
            Cut as written. Engraved pieces cannot be returned unless damaged.
          </p>
          {engraving.trim() ? (
            <div className="mt-3 rounded-[6px] border border-gold-500/25 bg-ink-950 px-3 py-2.5">
              <p className="text-[12px] text-gold-500">Plate preview</p>
              <p className="mt-1 truncate font-display text-[15px] tracking-[0.03em] text-gold-300" lang="hi">
                {engraving}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      <label className="mt-6 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={giftWrap}
          onChange={(e) => setGiftWrap(e.target.checked)}
          className="peer sr-only"
        />
        <span
          className={cn(
            'mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-[4px] border transition-colors',
            giftWrap ? 'border-gold-500/70 bg-gold-500/15' : 'border-hairline-dark',
          )}
          aria-hidden="true"
        >
          {giftWrap ? (
            <svg viewBox="0 0 10 10" className="size-2.5 text-gold-300">
              <path d="M1.5 5.2l2.2 2.2 4.8-4.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          ) : null}
        </span>
        <span className="text-[13px] text-bone-muted">
          Gift wrap this piece
          <span className="block text-[11.5px] text-bone-muted/80">
            Sandal paper, gold thread and a card, {formatMoney(brand.giftWrapFeePaise)}
          </span>
        </span>
      </label>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <QuantityStepper
          value={qty}
          onChange={setQty}
          max={Math.max(1, stock)}
          label={`quantity of ${product.name}`}
        />
        {stock === 0 ? (
          <Button
            className="flex-1"
            variant="outline"
            onClick={() =>
              toast('We will let you know', {
                description: 'Notify-me is a demo action in this build.',
              })
            }
          >
            Notify me when it returns
          </Button>
        ) : (
          <Button className="min-w-[190px] flex-1" onClick={addToCart}>
            <ShoppingBag size={15} strokeWidth={1.8} />
            {added ? 'Added' : 'Add to cart'}
          </Button>
        )}
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-[11.5px] text-bone-muted/80">
        <PackageCheck size={12} strokeWidth={1.6} />
        {brand.shipping.promise}. {brand.shipping.note}
      </p>

      <div className="mt-7 rounded-[10px] border border-hairline-dark p-4">
        <label htmlFor="pincode" className="text-[12px] font-medium text-bone">
          Check delivery
        </label>
        <div className="mt-2 flex gap-2">
          <Input
            id="pincode"
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="6-digit pincode"
            inputMode="numeric"
            className="h-10 text-[14px]"
            aria-describedby="pincode-note"
          />
          <Button
            variant="outline"
            size="sm"
            className="h-10 shrink-0 px-4"
            onClick={() => void pincodeQuery.refetch()}
            disabled={pin.length !== 6 || pincodeQuery.isFetching}
          >
            {pincodeQuery.isFetching ? 'Checking' : 'Check'}
          </Button>
        </div>
        <p id="pincode-note" className="mt-2 text-[11.5px] leading-snug" aria-live="polite">
          {pin.length === 6 && pincodeQuery.isSuccess && !serviceable ? (
            <span className="text-kumkum-300">
              We do not deliver to {pin} yet. Write to us and we will look at it.
            </span>
          ) : serviceable ? (
            <span className="text-bone-muted">
              Delivers to {serviceable.city} in {serviceable.etaStandardDays}â€“{serviceable.etaStandardDays + 1}{' '}
              working days{serviceable.express ? ' Â· Express available' : ''}
              {serviceable.cod ? ' Â· COD available' : ''}.
            </span>
          ) : (
            <span className="text-bone-muted/80">
              Dispatch in {brand.shipping.dispatchDays} working days. Standard delivery {deliveryWindow(brand.shipping.standardDays)}.
            </span>
          )}
        </p>
      </div>

      <div className="mt-8">
        <SpecPlaque rows={specRows(activeVariant)} />
      </div>

      <Accordion type="multiple" className="mt-8 border-t border-hairline-dark">
        <AccordionItem value="material" trigger="Material and finish">
          <p>{product.materialNotes}</p>
          <p className="mt-2">
            {finishLabel(activeVariant.finish)}: {finishNotes[activeVariant.finish]}
          </p>
        </AccordionItem>
        <AccordionItem value="dimensions" trigger="Dimensions and weight">
          <p>
            {activeVariant.dimensions}. Shipped weight {formatWeight(activeVariant.weightGrams + 680)} including
            the fitted insert and outer carton.
          </p>
        </AccordionItem>
        <AccordionItem value="care" trigger="Care">{product.careNotes}</AccordionItem>
        <AccordionItem value="shipping" trigger="Shipping and packaging">
          <p>
            {brand.shipping.note} In-stock pieces dispatch in {brand.shipping.dispatchDays} working days.
            Standard delivery {brand.shipping.standardDays[0]}â€“{brand.shipping.standardDays[1]} working days.
          </p>
        </AccordionItem>
        <AccordionItem value="returns" trigger="Returns">
          <p>{brand.returns.note}</p>
        </AccordionItem>
      </Accordion>

      <div className="mt-8 border-t border-hairline-dark pt-6">
        <p className="text-[11px] text-gold-500/70">The story</p>
        <p className="mt-2 max-w-[58ch] text-[13.5px] leading-[1.75] text-bone-muted">{product.story}</p>
      </div>
    </div>
  )
}

const finishNotes = {
  'antique-brass': 'metalness 1, hand-polished then sealed, slight tone variation expected',
  'matte-obsidian': 'low-sheen near-black, fingerprints show and buff out with a dry cloth',
  'ivory-stone': 'matte mineral surface, hand-sanded, keep away from water',
  rosewood: 'closed-grain warm composite, hand-rubbed, best out of direct sun',
}
