import { useQuery } from '@tanstack/react-query'
import { getProductsByIds } from '../../data/repositories/products'
import { useCart } from '../../state/useCart'

export function useProductCatalog() {
  const cart = useCart()
  const ids = [...new Set(cart.lines.map((l) => l.productId))]
  const query = useQuery({
    queryKey: ['catalog', ids.join(',')],
    queryFn: () => getProductsByIds(ids),
    enabled: ids.length > 0,
    staleTime: 60_000,
  })
  return { products: query.data ?? [], isLoading: query.isLoading }
}
