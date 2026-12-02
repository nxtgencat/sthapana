import type { Collection } from '../schemas'
import { collections } from '../db/collections'
import { products } from '../db/products'
import { throughNetwork, NotFoundError } from '../network'

export async function listCollections(): Promise<Collection[]> {
  return throughNetwork(() => [...collections].sort((a, b) => a.order - b.order))
}

export async function getCollection(slug: string): Promise<Collection> {
  return throughNetwork(() => {
    const match = collections.find((c) => c.slug === slug)
    if (!match) throw new NotFoundError('That collection does not exist.')
    return match
  })
}

export async function collectionCounts(): Promise<Record<string, number>> {
  return throughNetwork(() =>
    products.reduce<Record<string, number>>((acc, product) => {
      acc[product.collectionSlug] = (acc[product.collectionSlug] ?? 0) + 1
      return acc
    }, {}),
  )
}
