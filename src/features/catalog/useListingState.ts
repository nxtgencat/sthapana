import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import type { SortKey } from '@/data/repositories/products'

export interface ListingState {
  collection?: string
  tier: string[]
  priceBand?: string
  engravable: boolean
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
      tier: (params.get('size') ?? '').split(',').filter(Boolean),
      priceBand: params.get('price') ?? undefined,
      engravable: params.get('engraving') === '1',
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

  const toggleList = useCallback(
    (key: string, value: string) => {
      const current = (params.get(key) ?? '').split(',').filter(Boolean)
      const nextValue = current.includes(value) ? current.filter((v) => v !== value) : [...current, value]
      setParam(key, nextValue.join(','))
    },
    [params, setParam],
  )

  const clearAll = useCallback(() => {
    const next = new URLSearchParams()
    if (params.get('sort')) next.set('sort', params.get('sort')!)
    setParams(next)
  }, [params, setParams])

  const activeCount =
    state.tier.length + (state.priceBand ? 1 : 0) + (state.engravable ? 1 : 0) + (state.inStock ? 1 : 0)

  const chips = useMemo(() => {
    const list: { key: string; label: string; onRemove: () => void }[] = []
    state.tier.forEach((t) =>
      list.push({ key: `tier-${t}`, label: `Size ${t}`, onRemove: () => toggleList('size', t) }),
    )
    return list
  }, [state, toggleList])

  return { state, setParam, toggleList, clearAll, activeCount, chips }
}
