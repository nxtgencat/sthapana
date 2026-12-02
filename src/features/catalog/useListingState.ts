import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import type { FinishId } from '@/data/schemas'
import type { SortKey } from '@/data/repositories/products'
import { finishLabel } from '@/three/materials'

export interface ListingState {
  collection?: string
  finishes: FinishId[]
  sizes: string[]
  occasions: string[]
  maxPaise?: number
  priceBand?: string
  engravable: boolean
  inStock: boolean
  sort: SortKey
  page: number
  q: string
}

export const PRICE_BANDS = [
  { id: 'under-1500', label: 'Under ₹1,500', min: 0, max: 150_000 },
  { id: '1500-3000', label: '₹1,500 – ₹3,000', min: 150_000, max: 300_000 },
  { id: '3000-6000', label: '₹3,000 – ₹6,000', min: 300_000, max: 600_000 },
  { id: 'above-6000', label: 'Above ₹6,000', min: 600_000, max: undefined },
] as const

export const SORT_OPTIONS: { id: SortKey; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price, low to high' },
  { id: 'price-desc', label: 'Price, high to low' },
  { id: 'newest', label: 'Newest' },
  { id: 'rating', label: 'Best rated' },
]

export function useListingState(collection?: string) {
  const [params, setParams] = useSearchParams()

  const state: ListingState = useMemo(() => {
    const band = params.get('band') ?? undefined
    const priceBand = PRICE_BANDS.find((b) => b.id === band)
    return {
      collection,
      finishes: (params.get('finish') ?? '')
        .split(',')
        .filter(Boolean) as FinishId[],
      sizes: (params.get('size') ?? '').split(',').filter(Boolean),
      occasions: (params.get('occasion') ?? '').split(',').filter(Boolean),
      maxPaise: priceBand?.max,
      priceBand: priceBand?.id,
      engravable: params.get('engraving') === '1',
      inStock: params.get('stock') === '1',
      sort: (params.get('sort') as SortKey | null) ?? 'featured',
      page: Number(params.get('page') ?? '1') || 1,
      q: params.get('q') ?? '',
    }
  }, [params, collection])

  const priceBand = PRICE_BANDS.find((b) => b.id === state.priceBand)

  const setParam = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(params)
      if (value === null || value === '') next.delete(key)
      else next.set(key, value)
      if (key !== 'page') next.delete('page')
      setParams(next, { replace: true })
    },
    [params, setParams],
  )

  const toggleList = useCallback(
    (key: string, value: string) => {
      const current = (params.get(key) ?? '').split(',').filter(Boolean)
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
      setParam(key, next.join(','))
    },
    [params, setParam],
  )

  const clearAll = useCallback(() => {
    const next = new URLSearchParams()
    if (params.get('q')) next.set('q', params.get('q')!)
    if (params.get('sort')) next.set('sort', params.get('sort')!)
    setParams(next, { replace: true })
  }, [params, setParams])

  const activeCount =
    state.finishes.length +
    state.sizes.length +
    state.occasions.length +
    (state.priceBand ? 1 : 0) +
    (state.engravable ? 1 : 0) +
    (state.inStock ? 1 : 0)

  const chips = useMemo(() => {
    const list: { key: string; label: string; onRemove: () => void }[] = []
    state.finishes.forEach((f) =>
      list.push({ key: `finish-${f}`, label: finishLabel(f), onRemove: () => toggleList('finish', f) }),
    )
    state.sizes.forEach((s) =>
      list.push({ key: `size-${s}`, label: s, onRemove: () => toggleList('size', s) }),
    )
    state.occasions.forEach((o) =>
      list.push({ key: `occasion-${o}`, label: o.replace(/-/g, ' '), onRemove: () => toggleList('occasion', o) }),
    )
    if (state.priceBand) {
      list.push({
        key: 'band',
        label: PRICE_BANDS.find((b) => b.id === state.priceBand)?.label ?? '',
        onRemove: () => setParam('band', null),
      })
    }
    if (state.engravable) {
      list.push({ key: 'engraving', label: 'Engravable', onRemove: () => setParam('engraving', null) })
    }
    if (state.inStock) {
      list.push({ key: 'stock', label: 'In stock', onRemove: () => setParam('stock', null) })
    }
    return list
  }, [state, toggleList, setParam])

  return {
    state,
    priceBand,
    setParam,
    toggleList,
    clearAll,
    activeCount,
    chips,
  }
}
