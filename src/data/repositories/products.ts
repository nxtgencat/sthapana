import type { FinishId, Product } from '../schemas'
import { products } from '../db/products'
import { throughNetwork, NotFoundError } from '../network'

export interface ProductFilters {
  collection?: string
  finish?: FinishId[]
  size?: string[]
  occasion?: string
  maxPaise?: number
  minPaise?: number
  engravable?: boolean
  inStock?: boolean
}

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'rating'

export interface ListOptions {
  page?: number
  perPage?: number
  sort?: SortKey
}

export function lowestVariant(product: Product) {
  return product.variants.reduce((min, v) => (v.pricePaise < min.pricePaise ? v : min), product.variants[0])
}

export function highestVariant(product: Product) {
  return product.variants.reduce((max, v) => (v.pricePaise > max.pricePaise ? v : max), product.variants[0])
}

export function priceRange(product: Product): [number, number] {
  return [lowestVariant(product).pricePaise, highestVariant(product).pricePaise]
}

export function stockState(product: Product): 'in-stock' | 'low-stock' | 'out-of-stock' {
  const total = product.variants.reduce((sum, v) => sum + v.stock, 0)
  if (total === 0) return 'out-of-stock'
  if (total <= 6) return 'low-stock'
  return 'in-stock'
}

function matches(product: Product, filters: ProductFilters): boolean {
  if (filters.collection && product.collectionSlug !== filters.collection) return false
  if (filters.occasion && !product.occasionSlugs.includes(filters.occasion)) return false
  if (filters.engravable && !product.engravable) return false
  if (filters.inStock && product.variants.every((v) => v.stock === 0)) return false
  if (filters.finish?.length) {
    const has = product.variants.some((v) => filters.finish!.includes(v.finish))
    if (!has) return false
  }
  if (filters.size?.length) {
    const has = product.variants.some((v) => filters.size!.includes(v.sizeLabel))
    if (!has) return false
  }
  if (filters.maxPaise !== undefined || filters.minPaise !== undefined) {
    const [lo, hi] = priceRange(product)
    if (filters.minPaise !== undefined && hi < filters.minPaise) return false
    if (filters.maxPaise !== undefined && lo > filters.maxPaise) return false
  }
  return true
}

function sortProducts(list: Product[], sort: SortKey): Product[] {
  const copy = [...list]
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => priceRange(a)[0] - priceRange(b)[0])
    case 'price-desc':
      return copy.sort((a, b) => priceRange(b)[0] - priceRange(a)[0])
    case 'rating':
      return copy.sort((a, b) => b.rating.average - a.rating.average)
    case 'newest':
      return copy.sort((a, b) => Number(b.tags.includes('new')) - Number(a.tags.includes('new')))
    default:
      return copy.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          b.rating.average - a.rating.average ||
          a.name.localeCompare(b.name),
      )
  }
}

export interface ProductPage {
  items: Product[]
  total: number
  page: number
  perPage: number
  hasMore: boolean
}

export async function listProducts(
  filters: ProductFilters = {},
  options: ListOptions = {},
): Promise<ProductPage> {
  const page = Math.max(1, options.page ?? 1)
  const perPage = Math.min(48, options.perPage ?? 12)
  return throughNetwork(() => {
    const filtered = sortProducts(products.filter((p) => matches(p, filters)), options.sort ?? 'featured')
    const start = (page - 1) * perPage
    return {
      items: filtered.slice(start, start + perPage),
      total: filtered.length,
      page,
      perPage,
      hasMore: start + perPage < filtered.length,
    }
  })
}

export async function getFacets(collection?: string) {
  return throughNetwork(() => {
    const scoped = products.filter((p) => (collection ? p.collectionSlug === collection : true))
    const finishes = new Set<FinishId>()
    const sizes = new Set<string>()
    const occasions = new Set<string>()
    let min = Infinity
    let max = 0
    for (const p of scoped) {
      for (const v of p.variants) {
        finishes.add(v.finish)
        sizes.add(v.sizeLabel)
        min = Math.min(min, v.pricePaise)
        max = Math.max(max, v.pricePaise)
      }
      p.occasionSlugs.forEach((o) => occasions.add(o))
    }
    return {
      finishes: [...finishes],
      sizes: [...sizes].sort((a, b) => parseInt(a) - parseInt(b)),
      occasions: [...occasions],
      minPaise: min === Infinity ? 0 : min,
      maxPaise: max,
      total: scoped.length,
    }
  })
}

export async function getProduct(slug: string): Promise<Product> {
  return throughNetwork(() => {
    const found = products.find((p) => p.slug === slug)
    if (!found) throw new NotFoundError('That object is not in the catalogue.')
    return found
  })
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  return throughNetwork(() => products.filter((p) => ids.includes(p.id)))
}

export async function getFeatured(limit = 4): Promise<Product[]> {
  return throughNetwork(() =>
    products
      .filter((p) => p.featured)
      .sort((a, b) => b.rating.average - a.rating.average)
      .slice(0, limit),
  )
}

export async function getFeaturedByCollection(collection: string, limit = 4): Promise<Product[]> {
  return throughNetwork(() =>
    products
      .filter((p) => p.collectionSlug === collection)
      .sort((a, b) => b.rating.average - a.rating.average)
      .slice(0, limit),
  )
}

export async function getRelated(slug: string, limit = 4): Promise<Product[]> {
  return throughNetwork(() => {
    const base = products.find((p) => p.slug === slug)
    if (!base) return []
    const sameOccasion = products.filter(
      (p) => p.slug !== slug && p.occasionSlugs.some((o) => base.occasionSlugs.includes(o)),
    )
    const sameCollection = products.filter(
      (p) => p.slug !== slug && p.collectionSlug === base.collectionSlug,
    )
    const merged = [...sameOccasion, ...sameCollection].filter(
      (p, i, arr) => arr.findIndex((x) => x.id === p.id) === i,
    )
    return merged.slice(0, limit)
  })
}

export async function getHomepool(): Promise<Product[]> {
  return throughNetwork(() => sortProducts(products, 'featured'))
}
