import { useQuery } from '@tanstack/react-query'
import type { FinishId } from '../../data/schemas'
import type { ProductFilters, SortKey } from '../../data/repositories/products'
import { getFacets, getProduct, getRelated, listProducts } from '../../data/repositories/products'

export const productKeys = {
  list: (filters: ProductFilters, sort: SortKey, page: number) => ['products', filters, sort, page] as const,
  detail: (slug: string) => ['product', slug] as const,
  related: (slug: string) => ['related', slug] as const,
  facets: (collection?: string) => ['facets', collection ?? 'all'] as const,
}

export function useProducts(filters: ProductFilters, sort: SortKey, page: number) {
  return useQuery({
    queryKey: productKeys.list(filters, sort, page),
    queryFn: () => listProducts(filters, { sort, page, perPage: 12 }),
    placeholderData: (prev) => prev,
  })
}

export function useProduct(slug: string) {
  return useQuery({ queryKey: productKeys.detail(slug), queryFn: () => getProduct(slug), retry: false })
}

export function useRelated(slug: string) {
  return useQuery({ queryKey: productKeys.related(slug), queryFn: () => getRelated(slug, 4) })
}

export function useFacets(collection?: string) {
  return useQuery({ queryKey: productKeys.facets(collection), queryFn: () => getFacets(collection) })
}

export type { FinishId }
