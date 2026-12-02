import { useState } from 'react'
import { useParams, Link } from 'react-router'
import { ShoppingBag } from 'lucide-react'
import { toast } from 'sonner'
import type { Product } from '@/data/schemas'
import { useProduct, useRelated } from '@/features/catalog/queries'
import { ProductPurchase } from '@/features/catalog/ProductPurchase'
import { ProductCard } from '@/features/catalog/ProductCard'
import { useQuickAdd } from '@/features/cart/useQuickAdd'
import { Skeleton } from '@/ui/Skeleton'
import { ErrorState } from '@/ui/EmptyState'
import { formatMoney } from '@/lib/money'
import { tierLabels } from '@/data/repositories/products'
import { cartStore } from '@/state/cart'
import { useUi } from '@/state/ui'
import { Button } from '@/ui/Button'
import { cn } from '@/lib/cn'

export default function ProductPage() {
  const { slug = '' } = useParams()
  const { data: product, isLoading, isError, refetch } = useProduct(slug)
  const related = useRelated(slug)
  const quickAdd = useQuickAdd()
  const setCartOpen = useUi((s) => s.setCartOpen)

  if (isLoading) {
    return (
      <div className="container-page grid gap-10 py-10 lg:grid-cols-2">
        <Skeleton className="aspect-square w-full rounded-[14px]" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    )
  }

  if (isError || !product) {
    return (
      <div className="container-page py-16">
        <ErrorState
          tone="light"
          title="That sculpture is not in the catalogue"
          body="It may have been retired. Browse the rest of the collection instead."
          onRetry={() => void refetch()}
        />
      </div>
    )
  }

  return (
    <ProductView
      product={product}
      related={related.data ?? []}
      quickAdd={quickAdd}
      setCartOpen={setCartOpen}
    />
  )
}

function ProductView({
  product,
  related,
  quickAdd,
  setCartOpen,
}: {
  product: Product
  related: Product[]
  quickAdd: (p: Product) => void
  setCartOpen: (v: boolean) => void
}) {
  const [view, setView] = useState<'cutout' | 'photo'>('cutout')
  const hasBoth = Boolean(product.cutout && product.image)

  return (
    <div className="container-page grid gap-8 py-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:py-12">
      <div className="lg:sticky lg:top-28 lg:h-fit">
        <div className="overflow-hidden rounded-[14px] border border-hairline-light bg-white shadow-lit">
          <div className={view === 'cutout' ? 'crimson-velvet' : 'bg-sandal-100'}>
            <div className="relative aspect-square overflow-hidden">
              {view === 'cutout' && product.cutout ? (
                <>
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(56%_46%_at_50%_58%,color-mix(in_srgb,var(--color-velvet-glow)_26%,transparent),transparent_72%)]"
                    aria-hidden="true"
                  />
                  <img
                    src={product.cutout}
                    alt={product.name}
                    className="relative h-full w-full object-contain p-[7%] drop-shadow-[0_20px_28px_var(--color-velvet-ink)]"
                  />
                </>
              ) : product.image ? (
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              ) : product.cutout ? (
                <img src={product.cutout} alt={product.name} className="h-full w-full object-contain p-[7%]" />
              ) : null}
            </div>
          </div>

          {hasBoth ? (
            <div className="flex gap-2 border-t border-hairline-light bg-white p-3">
              {[
                { id: 'cutout' as const, label: 'Studio' },
                { id: 'photo' as const, label: 'Photograph' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  aria-pressed={view === tab.id}
                  className={cn(
                    'h-8 rounded-full px-3.5 text-[12px] transition-colors',
                    view === tab.id
                      ? 'bg-clay-800 text-white'
                      : 'border border-hairline-light text-clay-600 hover:text-clay-800',
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <p className="mt-2.5 text-[12.5px] leading-relaxed text-clay-600">
          Photographed piece. Every order is inspected by hand before packing.
        </p>
      </div>

      <div className="pb-24 lg:pb-0">
        <ProductPurchase product={product} />
      </div>

      <MobileBar product={product} setCartOpen={setCartOpen} />

      {related.length > 0 ? (
        <section className="col-span-full border-t border-hairline-light pt-10" aria-labelledby="related-heading">
          <h2 id="related-heading" className="font-display text-[clamp(22px,2.6vw,28px)] text-clay-800">
            Often placed together
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} onQuickAdd={quickAdd} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}

function MobileBar({ product, setCartOpen }: { product: Product; setCartOpen: (v: boolean) => void }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline-light bg-white/97 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 lg:hidden">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-[12.5px] text-clay-800">{product.name}</p>
          <p className="num text-[13px] text-clay-600">{formatMoney(product.pricePaise)}</p>
        </div>
        <Button
          variant="light"
          size="sm"
          className="h-10 px-4"
          disabled={product.stock === 0}
          onClick={() => {
            if (product.stock === 0) return
            cartStore.add({
              productId: product.id,
              qty: 1,
              productName: product.name,
              productSlug: product.slug,
              tier: tierLabels[product.tier],
              unitPaise: product.pricePaise,
              image: product.image,
            })
            setCartOpen(true)
            toast(`${product.name} added`)
          }}
        >
          <ShoppingBag size={14} strokeWidth={1.9} />
          {product.stock === 0 ? 'Sold out' : 'Add'}
        </Button>
      </div>
    </div>
  )
}

export { Link }
