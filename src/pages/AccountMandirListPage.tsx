import { useQuery } from '@tanstack/react-query'
import { getProductsByIds } from '@/data/repositories/products'
import { useWishlist } from '@/features/account/useWishlist'
import { useWishlistToggle } from '@/features/account/useWishlist'
import { ProductCard } from '@/features/catalog/ProductCard'
import { useQuickAdd } from '@/features/cart/useQuickAdd'
import { Skeleton } from '@/ui/Skeleton'
import { EmptyState } from '@/ui/EmptyState'

export default function AccountMandirListPage() {
  const wishlist = useWishlist()
  const toggle = useWishlistToggle()
  const quickAdd = useQuickAdd()
  const ids = wishlist.data ?? []
  const products = useQuery({
    queryKey: ['wishlist-products', ids.join(',')],
    queryFn: () => getProductsByIds(ids),
    enabled: ids.length > 0,
  })

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-[24px] text-clay-800">Mandir list</h2>
        <p className="text-[12px] text-clay-600">{ids.length} saved</p>
      </div>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-clay-600">
        Pieces you are considering. Saved to this browser, not to an account.
      </p>

      <div className="mt-6">
        {wishlist.isLoading ? (
          <Skeleton className="h-40 w-full bg-sandal-200" />
        ) : ids.length === 0 ? (
          <EmptyState
            tone="light"
            title="Nothing saved yet"
            body="Use the heart on any object to keep it here while you decide."
            action={{ label: 'Browse objects', onClick: () => window.location.assign('/shop') }}
          />
        ) : products.isLoading ? (
          <Skeleton className="h-52 w-full bg-sandal-200" />
        ) : (
          <div className="rounded-[12px] bg-ink-950 p-4 md:p-6">
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:gap-x-5">
              {(products.data ?? []).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickAdd={quickAdd}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                void Promise.all(ids.map((id) => toggle(id)))
              }}
              className="mt-6 text-[11.5px] text-bone-muted/80 underline decoration-hairline-dark underline-offset-4 hover:text-bone"
            >
              Clear the list
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
