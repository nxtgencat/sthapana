import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { Heart, Plus } from 'lucide-react'
import type { Product } from '@/data/schemas'
import { formatMoney } from '@/lib/money'
import { stockState } from '@/data/repositories/products'
import { tierLabels } from '@/data/repositories/products'
import { useWishlist, useWishlistToggle } from '@/features/account/useWishlist'
import { cn } from '@/lib/cn'

/**
 * Product card. The sculpture sits on the reference's crimson ground; the card body is a
 * white raised surface so prices and names stay legible on the light page.
 */
export function ProductCard({
  product,
  onQuickAdd,
}: {
  product: Product
  onQuickAdd?: (product: Product) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)
  const stock = stockState(product)
  const wishlist = useWishlist()
  const toggle = useWishlistToggle()
  const saved = (wishlist.data ?? []).includes(product.id)

  return (
    <article
      ref={cardRef}
      className="group relative flex h-full flex-col"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <div
        className={cn(
          'flex h-full flex-col overflow-hidden rounded-[14px] border bg-white transition-[box-shadow,border-color,transform] duration-300',
          hover
            ? '-translate-y-1 border-kumkum-500/25 shadow-lit-hover'
            : 'border-hairline-light shadow-lit',
        )}
      >
        <Link to={`/product/${product.slug}`} className="block">
          <div className="crimson-velvet relative aspect-square overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_46%_at_50%_60%,color-mix(in_srgb,var(--color-velvet-glow)_26%,transparent),transparent_72%)]"
              aria-hidden="true"
            />
            {product.badge ? (
              <span className="absolute left-3 top-3 z-10 rounded-full border border-gold-300/50 bg-velvet-ink/55 px-2.5 py-1 text-[11px] font-medium text-gold-300">
                {product.badge}
              </span>
            ) : null}
            {product.cutout ? (
              <img
                src={product.cutout}
                alt={product.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-contain p-[7%] pb-[10%] drop-shadow-[0_14px_18px_var(--color-velvet-ink)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            ) : product.image ? (
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : null}

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                void toggle(product.id)
              }}
              aria-label={saved ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
              aria-pressed={saved}
              className={cn(
                'absolute right-2.5 top-2.5 z-10 grid size-9 place-items-center rounded-full border transition-colors',
                saved
                  ? 'border-gold-300 bg-velvet-ink/60 text-gold-300'
                  : 'border-white/25 bg-velvet-ink/35 text-white/85 hover:bg-velvet-ink/55',
              )}
            >
              <Heart size={15} strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </Link>

        <div className="flex flex-1 flex-col p-3.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-display text-[16.5px] leading-tight text-clay-800">
                <Link to={`/product/${product.slug}`} className="transition-colors hover:text-kumkum-500">
                  {product.name}
                </Link>
              </h3>
              <p className="mt-0.5 text-[12px] text-clay-600">
                {tierLabels[product.tier]} · {product.dimensions}
              </p>
            </div>
            <p className="num shrink-0 text-[14.5px] font-semibold text-clay-800">
              {formatMoney(product.pricePaise)}
            </p>
          </div>

          <div className="mt-auto flex items-center justify-between gap-2 pt-3">
            {stock === 'out-of-stock' ? (
              <span className="text-[12px] text-clay-600">Out of stock</span>
            ) : (
              <button
                type="button"
                onClick={() => onQuickAdd?.(product)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-kumkum-500/30 px-3.5 text-[12.5px] font-medium text-kumkum-500 transition-colors hover:bg-kumkum-500 hover:text-white"
              >
                <Plus size={13} strokeWidth={2} />
                Add to cart
              </button>
            )}
            <Link
              to={`/product/${product.slug}`}
              className="text-[12px] text-clay-600 underline decoration-hairline-light underline-offset-2 transition-colors hover:text-clay-800"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
