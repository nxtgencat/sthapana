import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { Heart, Plus } from 'lucide-react'
import type { Product } from '@/data/schemas'
import { formatMoney } from '@/lib/money'
import { finishLabel, finishSwatch } from '@/three/materials'
import { lowestVariant, stockState } from '@/data/repositories/products'
import { Silhouette } from '@/ui/Placeholder'
import { useFinePointer } from '@/motion/useReducedMotion'
import { useWishlist, useWishlistToggle } from '@/features/account/useWishlist'
import { cn } from '@/lib/cn'

export function ProductCard({
  product,
  onQuickAdd,
  priority,
}: {
  product: Product
  onQuickAdd?: (product: Product) => void
  priority?: boolean
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)
  const fine = useFinePointer()
  const base = lowestVariant(product)
  const stock = stockState(product)
  const wishlist = useWishlist()
  const toggle = useWishlistToggle()
  const saved = (wishlist.data ?? []).includes(product.id)
  const finishes = [...new Set(product.variants.map((v) => v.finish))]

  function onMove(e: React.PointerEvent) {
    if (!fine || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    cardRef.current.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`)
    cardRef.current.style.setProperty('--tilt-y', `${(x * 5).toFixed(2)}deg`)
  }

  function onLeave() {
    setHover(false)
    if (!cardRef.current) return
    cardRef.current.style.setProperty('--tilt-x', '0deg')
    cardRef.current.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <article
      ref={cardRef}
      className="group relative"
      style={{ perspective: '900px' }}
      onPointerMove={onMove}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={onLeave}
    >
      <div
        className={cn(
          'relative overflow-hidden rounded-[14px] border border-hairline-dark bg-ink-800 transition-[box-shadow,border-color] duration-500',
          hover ? 'border-gold-500/30 shadow-lit-hover' : 'shadow-lit',
        )}
        style={{
          transform: 'rotateX(var(--tilt-x,0deg)) rotateY(var(--tilt-y,0deg))',
          transition: 'transform 400ms cubic-bezier(0.2,0,0,1), box-shadow 500ms, border-color 500ms',
          transformStyle: 'preserve-3d',
        }}
      >
        <Link to={`/product/${product.slug}`} className="block">
          <div className="relative aspect-[4/5] overflow-hidden">
            <div className="ember-glow absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
            <div className="absolute inset-0 grid place-items-center">
              <div
                className="relative h-[78%] w-[66%] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.02]"
                style={{ transform: 'translateZ(18px)' }}
              >
                <Silhouette kind={product.procedural} />
              </div>
            </div>

            <div
              className={cn(
                'absolute inset-x-0 top-0 flex items-start justify-between p-3.5',
                'transition-opacity duration-300',
              )}
            >
              <div className="flex flex-col items-start gap-1.5">
                {stock === 'out-of-stock' ? (
                  <span className="rounded-full bg-ink-950/85 px-2.5 py-1 text-[11px] text-bone-muted">
                    Out of stock
                  </span>
                ) : stock === 'low-stock' ? (
                  <span className="rounded-full bg-ink-950/85 px-2.5 py-1 text-[11px] text-gold-300">
                    Few left
                  </span>
                ) : null}
                {product.tags.includes('new') ? (
                  <span className="rounded-full border border-gold-500/40 px-2.5 py-1 text-[11px] text-gold-300">
                    New
                  </span>
                ) : null}
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  void toggle(product.id)
                }}
                aria-label={saved ? `Remove ${product.name} from your Mandir list` : `Add ${product.name} to your Mandir list`}
                aria-pressed={saved}
                className={cn(
                  'grid size-9 place-items-center rounded-full border bg-ink-950/60 transition-colors duration-200',
                  saved
                    ? 'border-gold-500/50 text-gold-300'
                    : 'border-hairline-dark text-bone-muted hover:text-bone',
                )}
              >
                <Heart size={14} strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </Link>

        {onQuickAdd && stock !== 'out-of-stock' ? (
          <div
            className={cn(
              'pointer-events-none absolute inset-x-2.5 bottom-[6.5rem] z-10 hidden transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] md:block',
              hover ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
            )}
          >
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              className="pointer-events-auto flex h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-hairline-dark bg-ink-950/92 text-[12.5px] font-medium text-bone backdrop-blur-[1px] transition-colors hover:border-gold-500/40"
              tabIndex={hover ? 0 : -1}
            >
              <Plus size={13} strokeWidth={1.8} />
              Quick add
            </button>
          </div>
        ) : null}
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-[17px] leading-tight text-bone">
            <Link to={`/product/${product.slug}`} className="transition-colors hover:text-gold-300">
              {product.name}
            </Link>
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="flex items-center gap-1.5" aria-label="Available finishes">
              {finishes.map((f) => (
                <span
                  key={f}
                  title={finishLabel(f)}
                  className="size-[7px] rounded-full ring-1 ring-bone/15"
                  style={{ background: finishSwatch[f] }}
                />
              ))}
            </span>
            <span className="text-[12px] text-bone-muted/80">·</span>
            <span className="text-[11.5px] text-bone-muted">{base.sizeLabel}</span>
          </div>
        </div>
        <div className="shrink-0 text-right">
          <p className="num text-[14px] leading-tight text-bone">{formatMoney(base.pricePaise)}</p>
          <p className="text-[12px] text-bone-muted/80">incl. GST</p>
        </div>
      </div>
      {priority ? <link rel="preload" as="image" /> : null}
    </article>
  )
}
