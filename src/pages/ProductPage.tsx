import { useParams } from 'react-router'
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

export default function ProductPage() {
  const { slug = '' } = useParams()
  const { data: product, isLoading, isError, refetch } = useProduct(slug)
  const relatedQuery = useRelated(slug)
  const related = relatedQuery.data ?? []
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
    <div className="container-page py-8 lg:py-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <div className="crimson-velvet overflow-hidden rounded-[14px] border border-hairline-light">
            <div className="relative aspect-square max-h-[62svh] w-full">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(56%_46%_at_50%_58%,color-mix(in_srgb,var(--color-velvet-glow)_26%,transparent),transparent_72%)]"
                aria-hidden="true"
              />
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="relative h-full w-full object-contain p-[6%]"
                />
              ) : null}
            </div>
          </div>
        </div>

        <div className="pb-24 lg:pb-0">
          <ProductPurchase product={product} />
        </div>
      </div>

      <MobileBar product={product} setCartOpen={setCartOpen} />

      {related.length > 0 ? (
        <section className="mt-14 border-t border-hairline-light pt-10" aria-labelledby="related-heading">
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
