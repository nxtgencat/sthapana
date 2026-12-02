import { Link } from 'react-router'
import { toast } from 'sonner'
import { Trash2 } from 'lucide-react'
import type { Product } from '@/data/schemas'
import { formatMoney } from '@/lib/money'
import type { CartLineState } from '@/state/cart'
import { cartStore } from '@/state/cart'
import { QuantityStepper } from '@/ui/QuantityStepper'
import { EmptyState } from '@/ui/EmptyState'
import { tierLabels } from '@/data/repositories/products'
import { cn } from '@/lib/cn'

export function SummaryRow({
  label,
  value,
  muted,
}: {
  label: React.ReactNode
  value: React.ReactNode
  muted?: boolean
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className={muted ? 'text-clay-600/80' : 'text-clay-600'}>{label}</dt>
      <dd className={cn('num', muted ? 'text-clay-600/80' : 'text-clay-800')}>{value}</dd>
    </div>
  )
}

export function CartLineRow({
  line,
  index,
  product,
}: {
  line: CartLineState
  index: number
  product?: Product
}) {
  const unit = product?.pricePaise ?? line.unitPaise ?? 0
  const image = product?.image ?? line.image ?? null
  return (
    <li className="flex gap-4 py-5">
      <Link
        to={`/product/${line.productSlug ?? product?.slug ?? ''}`}
        className="crimson-velvet w-[76px] shrink-0 overflow-hidden rounded-[8px] border border-hairline-light md:w-[88px]"
      >
        {image ? (
          <img src={image} alt={product?.name ?? line.productName ?? ''} className="aspect-square h-full w-full object-cover" />
        ) : (
          <div className="aspect-square" />
        )}
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-display text-[16px] text-clay-800">
              <Link to={`/product/${line.productSlug ?? ''}`} className="transition-colors hover:text-kumkum-500">
                {line.productName ?? product?.name}
              </Link>
            </h3>
            <p className="mt-0.5 text-[12px] text-clay-600">
              {product ? tierLabels[product.tier] : line.tier}
              {product ? ` · ${product.dimensions}` : ''}
            </p>
            {line.engraving ? (
              <p className="mt-1 text-[12px] text-gold-700">Engraved: “{line.engraving}”</p>
            ) : null}
            {line.giftWrap ? <p className="mt-0.5 text-[12px] text-clay-600">Gift wrapped</p> : null}
            {!product ? (
              <p className="mt-1 text-[12px] text-kumkum-500">
                This piece is no longer available. Remove it to continue.
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => {
              cartStore.remove(index)
              toast('Removed from cart', {
                action: { label: 'Undo', onClick: () => cartStore.restore(index, line) },
              })
            }}
            className="grid size-8 shrink-0 place-items-center rounded-full text-clay-600 transition-colors hover:text-clay-800"
            aria-label={`Remove ${line.productName ?? 'item'} from cart`}
          >
            <Trash2 size={14} strokeWidth={1.7} />
          </button>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <QuantityStepper
            tone="light"
            compact
            value={line.qty}
            onChange={(v) => cartStore.setQty(index, v)}
            label={`quantity of ${line.productName ?? 'item'}`}
          />
          <div className="text-right">
            <p className="num text-[14px] text-clay-800">{formatMoney(unit * line.qty)}</p>
            {line.qty > 1 ? (
              <p className="num text-[12px] text-clay-600">{formatMoney(unit)} each</p>
            ) : null}
          </div>
        </div>
      </div>
    </li>
  )
}

export function CartEmpty() {
  return (
    <EmptyState
      tone="light"
      title="Your cart is empty"
      body="Begin with a sculpture for the mandir. Every order ships insured in shock-proof foam."
      action={{ label: 'Browse the catalogue', onClick: () => window.location.assign('/shop') }}
      secondary={{ label: 'Lord Shiva', onClick: () => window.location.assign('/collections/lord-shiva') }}
    />
  )
}
