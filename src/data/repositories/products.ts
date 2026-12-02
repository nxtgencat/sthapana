import type { Product } from '../schemas'
import { products } from '../db/products'
import { throughNetwork, NotFoundError } from '../network'

export interface ProductFilters {
  collection?: string
  priceBand?: string
  inStock?: boolean
}

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name'

export interface ListOptions {
  page?: number
  perPage?: number
  sort?: SortKey
}

export function stockState(product: Product): 'in-stock' | 'low-stock' | 'out-of-stock' {
  if (product.stock === 0) return 'out-of-stock'
  if (product.stock <= 3) return 'low-stock'
  return 'in-stock'
}

export const categoryLabels: Record<string, string> = {
  'lord-shiva': 'Lord Shiva',
  'devi-shakti': 'Devi Shakti',
  'vishnu-bhakti': 'Vishnu & Bhakti',
  'temple-art': 'Temple Art',
}

export const PRICE_BANDS = [
  { id: 'under-1000', label: 'Under ₹1,000', min: 0, max: 100_000 },
  { id: '1000-2000', label: '₹1,000 – ₹2,000', min: 100_000, max: 200_000 },
  { id: 'above-2000', label: 'Above ₹2,000', min: 200_000, max: Number.MAX_SAFE_INTEGER },
] as const

function matches(product: Product, filters: ProductFilters): boolean {
  if (filters.collection && product.collectionSlug !== filters.collection) return false
  if (filters.inStock && product.stock === 0) return false
  if (filters.priceBand) {
    const band = PRICE_BANDS.find((b) => b.id === filters.priceBand)
    if (band && (product.pricePaise < band.min || product.pricePaise > band.max)) return false
  }
  return true
}

function sortProducts(list: Product[], sort: SortKey): Product[] {
  const copy = [...list]
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.pricePaise - b.pricePaise)
    case 'price-desc':
      return copy.sort((a, b) => b.pricePaise - a.pricePaise)
    case 'name':
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    default:
      return copy.sort(
        (a, b) => Number(b.featured) - Number(a.featured) || a.pricePaise - b.pricePaise,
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
  const perPage = Math.min(24, options.perPage ?? 12)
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

export async function getProduct(slug: string): Promise<Product> {
  return throughNetwork(() => {
    const found = products.find((p) => p.slug === slug)
    if (!found) throw new NotFoundError('That sculpture is not in the catalogue.')
    return found
  })
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  return throughNetwork(() => products.filter((p) => ids.includes(p.id)))
}

export async function getFeatured(limit = 4): Promise<Product[]> {
  return throughNetwork(() => products.filter((p) => p.featured).slice(0, limit))
}

/** Every product, in catalogue order. Used for counts and hero rotation. */
export async function getAllProducts(): Promise<Product[]> {
  return throughNetwork(() => [...products])
}

export async function getRelated(slug: string, limit = 4): Promise<Product[]> {
  return throughNetwork(() => {
    const base = products.find((p) => p.slug === slug)
    if (!base) return []
    const sameRealm = products.filter((p) => p.slug !== slug && p.collectionSlug === base.collectionSlug)
    const rest = products.filter((p) => p.slug !== slug && p.collectionSlug !== base.collectionSlug)
    return [...sameRealm, ...rest].slice(0, limit)
  })
}

export async function getHeroProducts(): Promise<Product[]> {
  return throughNetwork(() =>
    products
      .filter((p) => p.heroOrder !== undefined)
      .sort((a, b) => (a.heroOrder ?? 99) - (b.heroOrder ?? 99)),
  )
}
