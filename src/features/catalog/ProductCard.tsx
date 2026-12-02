import { useState } from 'react'
import { Link } from 'react-router'
import { Heart, Plus } from 'lucide-react'
import type { Product } from '@/data/schemas'
import { formatMoney } from '@/lib/money'
import { stockState } from '@/data/repositories/products'
import { categoryLabels } from '@/data/repositories/products'
import { useWishlist, useWishlistToggle } from '@/features/account/useWishlist'
import { cn } from '@/lib/cn'

/**
 * Product card. The photograph fills a square well so every card in a row is the same
 * height; the body is a white surface for the name and price.
 */
export function ProductCard({
  product,
  onQuickAdd,
}: {
  product: Product
  onQuickAdd?: (product: Product) => void
}) {
  const [hover, setHover] = useState(false)
  const stock = stockState(product)
  const wishlist = useWishlist()
  const toggle = useWishlistToggle()
  const saved = (wishlist.data ?? []).includes(product.id)

  return (
    <article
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
          <div className="relative aspect-square overflow-hidden bg-sandal-100">
            {product.badge ? (
              <span className="absolute left-3 top-3 z-10 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-medium text-kumkum-500 shadow-[0_1px_2px_rgb(42_17_19/0.12)] backdrop-blur-sm">
                {product.badge}
              </span>
            ) : null}
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
            />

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
                'absolute right-2.5 top-2.5 z-10 grid size-9 place-items-center rounded-full border bg-white/90 backdrop-blur-sm transition-colors',
                saved
                  ? 'border-kumkum-500/40 text-kumkum-500'
                  : 'border-white/60 text-clay-600 hover:text-kumkum-500',
              )}
            >
              <Heart size={15} strokeWidth={1.7} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </Link>

        <div className="flex flex-1 flex-col p-3.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="line-clamp-2 font-display text-[16.5px] leading-tight text-clay-800">
                <Link to={`/product/${product.slug}`} className="transition-colors hover:text-kumkum-500">
                  {product.name}
                </Link>
              </h3>
              <p className="mt-0.5 truncate text-[12px] text-clay-600">
                {categoryLabels[product.collectionSlug] ?? product.collectionSlug}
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
                Add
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
