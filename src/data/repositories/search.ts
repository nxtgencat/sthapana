import type { SearchResult } from '../schemas'
import { products } from '../db/products'
import { collections } from '../db/collections'
import { throughNetwork } from '../network'

function terms(query: string): string[] {
  return query
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/\s+/)
    .filter(Boolean)
}

export async function search(query: string, limit = 20): Promise<SearchResult> {
  return throughNetwork(() => {
    const q = query.trim()
    if (!q) return { products: [], collections: [], total: 0 }
    const words = terms(q)
    const scored = products
      .map((product) => {
        const haystack = [
          product.name,
          product.line,
          product.story,
          product.collectionSlug,
          product.tags.join(' '),
          product.occasionSlugs.join(' '),
          product.variants.map((v) => `${v.finish} ${v.sizeLabel}`).join(' '),
        ]
          .join(' ')
          .toLowerCase()
        let score = 0
        for (const word of words) {
          if (product.name.toLowerCase().includes(word)) score += 8
          if (haystack.includes(word)) score += 2
        }
        return { product, score }
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((r) => r.product)
    const matchedCollections = collections.filter((c) =>
      words.some((w) => c.name.toLowerCase().includes(w) || c.slug.includes(w)),
    )
    return { products: scored, collections: matchedCollections, total: scored.length }
  })
}

export async function popularSearches(): Promise<string[]> {
  return throughNetwork(() => ['diya', 'standing lamp', 'brass', 'gift set', 'housewarming', 'kalash'])
}