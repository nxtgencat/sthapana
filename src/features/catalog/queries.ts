import { useQuery } from '@tanstack/react-query'
import type { ProductFilters, SortKey } from '../../data/repositories/products'
import { getHeroProducts, getProduct, getRelated, listProducts } from '../../data/repositories/products'

export const productKeys = {
  list: (filters: ProductFilters, sort: SortKey, page: number, perPage: number) =>
    ['products', filters, sort, page, perPage] as const,
  detail: (slug: string) => ['product', slug] as const,
  related: (slug: string) => ['related', slug] as const,
  hero: ['hero-products'] as const,
}

export function useProducts(filters: ProductFilters, sort: SortKey, page: number, perPage = 12) {
  return useQuery({
    queryKey: productKeys.list(filters, sort, page, perPage),
    queryFn: () => listProducts(filters, { sort, page, perPage }),
    placeholderData: (prev) => prev,
  })
}

export function useProduct(slug: string) {
  return useQuery({ queryKey: productKeys.detail(slug), queryFn: () => getProduct(slug), retry: false })
}

export function useRelated(slug: string) {
  return useQuery({ queryKey: productKeys.related(slug), queryFn: () => getRelated(slug, 4) })
}

export function useHeroProducts() {
  return useQuery({ queryKey: productKeys.hero, queryFn: getHeroProducts, staleTime: 5 * 60_000 })
}
