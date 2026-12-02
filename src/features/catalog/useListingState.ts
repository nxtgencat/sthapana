import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import type { SortKey } from '@/data/repositories/products'

export interface ListingState {
  collection?: string
  priceBand?: string
  inStock: boolean
  sort: SortKey
  page: number
}

export const SORT_OPTIONS: { id: SortKey; label: string }[] = [
  { id: 'featured', label: 'Curated order' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name', label: 'Name: A to Z' },
]

export function useListingState(collection?: string) {
  const [params, setParams] = useSearchParams()

  const state: ListingState = useMemo(
    () => ({
      collection,
      priceBand: params.get('price') ?? undefined,
      inStock: params.get('stock') === '1',
      sort: (params.get('sort') as SortKey | null) ?? 'featured',
      page: Math.max(1, Number(params.get('page') ?? '1') || 1),
    }),
    [params, collection],
  )

  const setParam = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(params)
      if (value === null || value === '') next.delete(key)
      else next.set(key, value)
      // Changing anything except the page returns to page 1, so results never start mid-list.
      if (key !== 'page') next.delete('page')
      setParams(next)
    },
    [params, setParams],
  )

  const clearAll = useCallback(() => {
    const next = new URLSearchParams()
    if (params.get('sort')) next.set('sort', params.get('sort')!)
    setParams(next)
  }, [params, setParams])

  const activeCount = (state.priceBand ? 1 : 0) + (state.inStock ? 1 : 0)

  const chips = useMemo(() => {
    const list: { key: string; label: string; onRemove: () => void }[] = []
    if (state.priceBand) {
      const label =
        state.priceBand === 'under-1000'
          ? 'Under ₹1,000'
          : state.priceBand === '1000-2000'
            ? '₹1,000 – ₹2,000'
            : 'Above ₹2,000'
      list.push({ key: 'price', label, onRemove: () => setParam('price', null) })
    }
    if (state.inStock) {
      list.push({ key: 'stock', label: 'In stock', onRemove: () => setParam('stock', null) })
    }
    return list
  }, [state, setParam])

  return { state, setParam, clearAll, activeCount, chips }
}
