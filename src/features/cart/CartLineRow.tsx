import { Link } from 'react-router'
import { toast } from 'sonner'
import { Trash2 } from 'lucide-react'
import type { FinishId, Product } from '@/data/schemas'
import { formatMoney } from '@/lib/money'
import type { CartLineState } from '@/state/cart'
import { cartStore } from '@/state/cart'
import { QuantityStepper } from '@/ui/QuantityStepper'
import { MediaPlaceholder } from '@/ui/Placeholder'
import { EmptyState } from '@/ui/EmptyState'
import { finishLabel } from '@/three/materials'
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
  const variant = product?.variants.find((v) => v.id === line.variantId)
  const unit = variant?.pricePaise ?? line.unitPaise ?? 0
  return (
    <li className="flex gap-4 py-5">
      <Link to={`/product/${line.productSlug ?? product?.slug ?? ''}`} className="w-20 shrink-0 md:w-24">
        <MediaPlaceholder
          kind={line.imageHint ?? product?.procedural ?? 'diya'}
          aspect="square"
          className="rounded-[8px] border border-hairline-dark"
        />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-display text-[16px] text-bone">
              <Link to={`/product/${line.productSlug ?? ''}`} className="hover:text-gold-300">
                {line.productName ?? product?.name}
              </Link>
            </h3>
            <p className="mt-0.5 text-[12px] text-bone-muted">
              {line.sizeLabel ?? variant?.sizeLabel} ·{' '}
              {finishLabel((line.finish as FinishId) ?? variant?.finish ?? 'antique-brass')}
            </p>
            {line.engraving ? (
              <p className="mt-1 text-[12px] text-gold-300/90">Engraved: “{line.engraving}”</p>
            ) : null}
            {line.giftWrap ? <p className="mt-0.5 text-[12px] text-bone-muted">Gift wrapped</p> : null}
            {product && !variant ? (
              <p className="mt-1 text-[12px] text-kumkum-300">
                This size is no longer available. Remove it to continue.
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
            className="grid size-8 shrink-0 place-items-center rounded-full text-bone-muted/80 transition-colors hover:text-bone"
            aria-label={`Remove ${line.productName ?? 'item'} from cart`}
          >
            <Trash2 size={14} strokeWidth={1.5} />
          </button>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <QuantityStepper
            compact
            value={line.qty}
            onChange={(v) => cartStore.setQty(index, v)}
            label={`quantity of ${line.productName ?? 'item'}`}
          />
          <div className="text-right">
            <p className="num text-[14px] text-bone">{formatMoney(unit * line.qty)}</p>
            {line.qty > 1 ? (
              <p className="num text-[12px] text-bone-muted/80">{formatMoney(unit)} each</p>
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
      title="Your cart is empty"
      body="Begin with a diya for a first light, or a set for a new home. Everything ships in fragile-safe packing."
      action={{ label: 'Browse all objects', onClick: () => window.location.assign('/shop') }}
      secondary={{ label: 'Diyas and lamps', onClick: () => window.location.assign('/collections/diyas-and-lamps') }}
      icon={
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.1">
          <path d="M12 3c-3 5-4.5 7.5-4.5 10a4.5 4.5 0 0 0 9 0c0-2.5-1.5-5-4.5-10Z" />
          <path
            d="M12 9.5c-1.2 2-1.8 3-1.8 4.1a1.8 1.8 0 0 0 3.6 0c0-1.1-.6-2.1-1.8-4.1Z"
            fill="currentColor"
            fillOpacity="0.25"
          />
        </svg>
      }
    />
  )
}
