import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { search } from '@/data/repositories/search'
import { ProductCard } from '@/features/catalog/ProductCard'
import { useQuickAdd } from '@/features/cart/useQuickAdd'
import { SkeletonGrid } from '@/ui/Skeleton'
import { EmptyState, ErrorState } from '@/ui/EmptyState'
import { CollectionCard } from '@/features/catalog/CollectionCard'

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const initial = params.get('q') ?? ''
  const [input, setInput] = useState(initial)
  const [query, setQuery] = useState(initial)
  const quickAdd = useQuickAdd()

  useEffect(() => {
    const t = setTimeout(() => {
      setQuery(input)
      const next = new URLSearchParams(params)
      if (input.trim()) next.set('q', input.trim())
      else next.delete('q')
      setParams(next, { replace: true })
    }, 220)
    return () => clearTimeout(t)
  }, [input, params, setParams])

  const results = useQuery({
    queryKey: ['search-page', query],
    queryFn: () => search(query, 24),
    enabled: query.trim().length > 0,
  })

  return (
    <div className="bg-white">
      <div className="container-page py-10 md:py-14">
        <p className="text-[12px] font-medium text-kumkum-500">Search</p>
        <h1 className="mt-2 font-display text-[clamp(28px,4vw,44px)] leading-tight text-clay-800">
          {query ? `Results for “${query}”` : 'Look for an object.'}
        </h1>

        <div className="mt-6 max-w-xl">
          <label htmlFor="search-page-input" className="sr-only">Search</label>
          <input
            id="search-page-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="nataraja, shiva, lakshmi, gopuram…"
            className="h-12 w-full rounded-[10px] border border-hairline-light bg-white px-4 text-[16px] text-clay-800 outline-none placeholder:text-clay-600/60 focus:border-kumkum-500/60"
            autoComplete="off"
          />
        </div>

        <div className="mt-10">
          {!query ? (
            <EmptyState
              tone="light"
              title="Type a name, a realm, or a piece"
              body="Search covers the catalogue, the collections and the copy on each product."
            />
          ) : results.isLoading ? (
            <SkeletonGrid count={4} />
          ) : results.isError ? (
            <ErrorState tone="light" onRetry={() => void results.refetch()} />
          ) : results.data && results.data.products.length === 0 ? (
            <EmptyState
              tone="light"
              title={`Nothing matches “${query}”`}
              body="Try a shorter word, or browse the catalogue."
              action={{ label: 'Browse all', onClick: () => window.location.assign('/shop') }}
            />
          ) : (
            <>
              {results.data && results.data.collections.length > 0 ? (
                <div className="mb-8">
                  <p className="text-[11px] text-clay-600">Collections</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {results.data.collections.map((c) => (
                      <CollectionCard key={c.slug} collection={c} compact />
                    ))}
                  </div>
                </div>
              ) : null}
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
                {(results.data?.products ?? []).map((product) => (
                  <ProductCard key={product.id} product={product} onQuickAdd={quickAdd} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
