import { useQuery } from '@tanstack/react-query'
import { listCollections } from '../../data/repositories/collections'

export const collectionsKey = ['collections'] as const

export function useCollections() {
  return useQuery({ queryKey: collectionsKey, queryFn: listCollections, staleTime: 10 * 60_000 })
}
