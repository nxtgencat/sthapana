import { Suspense, lazy, useState } from 'react'
import { useParams } from 'react-router'
import type { Product } from '@/data/schemas'
import { useProduct, useRelated } from '@/features/catalog/queries'
import { ProductPurchase } from '@/features/catalog/ProductPurchase'
import { ProductCard } from '@/features/catalog/ProductCard'
import { useQuickAdd } from '@/features/cart/useQuickAdd'
import { Tabs, TabsList, TabsTrigger } from '@/ui/Tabs'
import { ViewerPoster } from '@/features/viewer3d/ViewerPoster'
import { MediaPlaceholder } from '@/ui/Placeholder'
import { Skeleton } from '@/ui/Skeleton'
import { ErrorState } from '@/ui/EmptyState'
import { detectCapabilities } from '@/lib/gpu'
import { formatMoney } from '@/lib/money'
import { lowestVariant } from '@/data/repositories/products'
import { cartStore } from '@/state/cart'
import { useUi } from '@/state/ui'
import { toast } from 'sonner'
import { Button } from '@/ui/Button'
import { RouteFallback } from '@/app/RouteFallback'
import type { FinishId } from '@/data/schemas'

const Viewer3D = lazy(() =>
  import('@/features/viewer3d/Viewer3D').then((m) => ({ default: m.Viewer3D })),
)

export default function ProductPage() {
  const { slug = '' } = useParams()
  const { data: product, isLoading, isError, refetch } = useProduct(slug)
  const related = useRelated(slug)
  const quickAdd = useQuickAdd()
  const setCartOpen = useUi((s) => s.setCartOpen)
  const caps = detectCapabilities()
  const [tab, setTab] = useState('3d')

  if (isLoading) {
    return (
      <div className="container-page grid gap-10 pt-32 lg:grid-cols-[1.15fr_1fr]">
        <Skeleton className="aspect-square w-full rounded-[14px]" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="mt-8 h-36 w-full" />
        </div>
      </div>
    )
  }

  if (isError || !product) {
    return (
      <div className="container-page pt-32">
        <ErrorState
          title="That object is not in the catalogue"
          body="It may have sold out and been retired. Browse the rest of the collection instead."
          onRetry={() => void refetch()}
        />
      </div>
    )
  }

  return <ProductView product={product} related={related.data ?? []} caps={caps} tab={tab} setTab={setTab} quickAdd={quickAdd} setCartOpen={setCartOpen} />
}

function ProductView({
  product,
  related,
  caps,
  tab,
  setTab,
  quickAdd,
  setCartOpen,
}: {
  product: Product
  related: Product[]
  caps: ReturnType<typeof detectCapabilities>
  tab: string
  setTab: (v: string) => void
  quickAdd: (p: Product) => void
  setCartOpen: (v: boolean) => void
}) {
  const defaultVariant = product.variants.find((v) => v.stock > 0) ?? product.variants[0]
  const [finish] = useState<FinishId>(defaultVariant.finish)
  const model = product.model
  const can3d = caps.canRender3d && tab === '3d'

  return (
    <div className="pt-[68px]">
      <div className="container-page grid gap-8 py-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-14 lg:py-12">
        <div className="lg:sticky lg:top-[96px] lg:h-fit">
          <div className="relative overflow-hidden rounded-[14px] border border-hairline-dark bg-ink-900">
            <div className="flex items-center justify-between gap-3 px-3 py-2.5">
              <Tabs value={tab} onValueChange={setTab}>
                <TabsList>
                  <TabsTrigger value="3d">3D</TabsTrigger>
                  <TabsTrigger value="photos">Photos</TabsTrigger>
                  <TabsTrigger value="space">In your space</TabsTrigger>
                </TabsList>
              </Tabs>
              <span className="hidden text-[11px] text-bone-muted/75 sm:block">
                {product.procedural}
              </span>
            </div>

            <div className="relative aspect-square w-full overflow-hidden bg-ink-950">
              {can3d && !caps.reducedMotion ? (
                <Suspense fallback={<ViewerPoster kind={product.procedural} name={product.name} sizeInches={defaultVariant.sizeInches} />}>
                  <Viewer3D
                    name={product.name}
                    model={model}
                    procedural={product.procedural}
                    finish={finish}
                    sizeInches={defaultVariant.sizeInches}
                    dimensions={defaultVariant.dimensions}
                    className="absolute inset-0"
                  />
                </Suspense>
              ) : tab === 'photos' ? (
                <div className="grid h-full grid-cols-2 gap-px bg-hairline-dark">
                  {[0, 1, 2, 3].map((i) => (
                    <MediaPlaceholder key={i} kind={product.procedural} aspect="square" className="h-full" />
                  ))}
                </div>
              ) : tab === 'space' ? (
                <div className="relative flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
                  <div className="ember-glow absolute inset-0 opacity-50" aria-hidden="true" />
                  <div className="relative h-[54%] w-[40%]">
                    <MediaPlaceholder kind={product.procedural} aspect="square" className="h-full rounded-[10px]" />
                  </div>
                  <p className="relative max-w-[36ch] text-[13px] leading-relaxed text-bone-muted">
                    Photographs on a shelf and a puja table are being shot. The client’s real photos
                    replace this panel.
                  </p>
                </div>
              ) : (
                <ViewerPoster kind={product.procedural} name={product.name} sizeInches={defaultVariant.sizeInches} />
              )}
            </div>

            {!caps.canRender3d && tab === '3d' ? (
              <p className="border-t border-hairline-dark px-4 py-3 text-[11.5px] leading-snug text-bone-muted">
                3D is off on this device to save power. Photos and the full specification are below.
              </p>
            ) : null}
          </div>

          <p className="mt-3 text-[12px] leading-relaxed text-bone-muted/75">
            {product.model
              ? `Rendering the studio model at /models/${product.model.split('/').pop()}`
              : 'Rendering a procedural stand-in. Drop a GLB at public/models/' + product.slug + '.glb and set the fixture to use it.'}
          </p>
        </div>

        <div className="pb-24 lg:pb-0">
          <ProductPurchase product={product} />
        </div>
      </div>

      <MobileBar product={product} setCartOpen={setCartOpen} />

      {related.length > 0 ? (
        <section className="container-page border-t border-hairline-dark py-14 md:py-20" aria-labelledby="related-heading">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="related-heading" className="font-display text-[clamp(22px,2.6vw,30px)] text-bone">
              Often placed together
            </h2>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} onQuickAdd={quickAdd} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="border-t border-hairline-dark py-10">
        <div className="container-page">
          <p className="text-[11px] text-gold-500/70">Reviews</p>
          <p className="mt-2 text-[13px] text-bone-muted">
            {product.rating.average.toFixed(1)} average from {product.rating.count} reviews, DEMO data for layout only.
          </p>
          {product.reviews.length > 0 ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {product.reviews.map((review) => (
                <div key={review.id} className="rounded-[10px] border border-hairline-dark bg-ink-900/50 p-5">
                  <p className="text-[12px] text-gold-300">{'★'.repeat(review.rating)}</p>
                  <p className="mt-2 font-display text-[16px] text-bone">{review.title}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-bone-muted">{review.body}</p>
                  <p className="mt-3 text-[12px] text-bone-muted/80">{review.author} · DEMO</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-[13px] text-bone-muted/80">No written reviews on this piece yet.</p>
          )}
        </div>
      </section>
    </div>
  )
}

function MobileBar({ product, setCartOpen }: { product: Product; setCartOpen: (v: boolean) => void }) {
  const base = lowestVariant(product)
  const stock = product.variants.reduce((sum, v) => sum + v.stock, 0)
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline-dark bg-ink-950/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 lg:hidden">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-[12.5px] text-bone">{product.name}</p>
          <p className="num text-[13px] text-bone-muted">{formatMoney(base.pricePaise)}</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-10 px-3.5"
            onClick={() => {
              const variant = product.variants.find((v) => v.stock > 0) ?? base
              cartStore.add({
                productId: product.id,
                variantId: variant.id,
                qty: 1,
                productName: product.name,
                productSlug: product.slug,
                sizeLabel: variant.sizeLabel,
                finish: variant.finish,
                unitPaise: variant.pricePaise,
                imageHint: product.procedural,
              })
              setCartOpen(true)
              toast(`${product.name} added`)
            }}
            disabled={stock === 0}
          >
            {stock === 0 ? 'Sold out' : 'Add'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export { RouteFallback }
