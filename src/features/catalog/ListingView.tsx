import { useState } from 'react'
import { Link } from 'react-router'
import { SlidersHorizontal, ChevronDown } from 'lucide-react'
import type { Collection } from '@/data/schemas'
import { useProducts, useFacets } from './queries'
import { useListingState, SORT_OPTIONS } from './useListingState'
import { FilterPanel } from './FilterPanel'
import { ProductCard } from './ProductCard'
import { Sheet } from '@/ui/Sheet'
import { Chip } from '@/ui/Badge'
import { Button } from '@/ui/Button'
import { SkeletonGrid } from '@/ui/Skeleton'
import { EmptyState, ErrorState } from '@/ui/EmptyState'
import { EmberField } from '@/features/home/EmberField'

export function ListingView({
  collection,
  onQuickAdd,
}: {
  collection?: Collection
  onQuickAdd: (product: import('@/data/schemas').Product) => void
}) {
  const listing = useListingState(collection?.slug)
  const [sheetOpen, setSheetOpen] = useState(false)
  const facets = useFacets(collection?.slug)
  const band = listing.priceBand

  const { data, isLoading, isError, refetch, isFetching } = useProducts(
    {
      collection: collection?.slug,
      finish: listing.state.finishes.length ? listing.state.finishes : undefined,
      size: listing.state.sizes.length ? listing.state.sizes : undefined,
      occasion: listing.state.occasions.length === 1 ? listing.state.occasions[0] : undefined,
      minPaise: band?.min,
      maxPaise: band?.max,
      engravable: listing.state.engravable || undefined,
      inStock: listing.state.inStock || undefined,
    },
    listing.state.sort,
    listing.state.page,
  )

  const shown = data?.items ?? []
  const total = data?.total ?? 0

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline-dark pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-hairline-dark px-3.5 text-[12.5px] text-bone-muted transition-colors hover:border-gold-500/35 hover:text-bone lg:hidden"
          >
            <SlidersHorizontal size={13} strokeWidth={1.6} />
            Filters{listing.activeCount > 0 ? ` (${listing.activeCount})` : ''}
          </button>
          <p className="text-[12.5px] text-bone-muted" aria-live="polite">
            {isLoading ? 'Loading…' : `${total} ${total === 1 ? 'object' : 'objects'}`}
          </p>
        </div>

        <div className="relative">
          <label htmlFor="sort" className="sr-only">
            Sort
          </label>
          <select
            id="sort"
            value={listing.state.sort}
            onChange={(e) => listing.setParam('sort', e.target.value)}
            className="h-9 appearance-none rounded-full border border-hairline-dark bg-ink-950 pl-3.5 pr-9 text-[12.5px] text-bone-muted outline-none transition-colors hover:border-gold-500/35 focus:border-gold-500/50"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.id} value={option.id} className="bg-ink-900">
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={13}
            strokeWidth={1.6}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-bone-muted"
            aria-hidden="true"
          />
        </div>
      </div>

      {listing.chips.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2 py-4">
          {listing.chips.map((chip) => (
            <Chip key={chip.key} removable onRemove={chip.onRemove}>
              {chip.label}
            </Chip>
          ))}
          <button
            type="button"
            onClick={listing.clearAll}
            className="ml-1 text-[12px] text-bone-muted underline decoration-hairline-dark underline-offset-4 hover:text-bone"
          >
            Clear all
          </button>
        </div>
      ) : null}

      <div className="mt-6 grid gap-8 lg:grid-cols-[212px_1fr] lg:gap-10">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-32">
            <FilterPanel
              state={listing.state}
              facets={facets.data}
              onToggle={listing.toggleList}
              onSet={listing.setParam}
              onClear={listing.clearAll}
              activeCount={listing.activeCount}
            />
          </div>
        </aside>

        <div>
          {isError ? (
            <ErrorState body="The catalogue did not load. Check your connection and try again." onRetry={() => void refetch()} />
          ) : isLoading ? (
            <SkeletonGrid count={8} />
          ) : shown.length === 0 ? (
            <EmptyState
              title="Nothing matches these filters"
              body="Try removing a filter, or start from the full collection."
              action={{ label: 'Clear filters', onClick: listing.clearAll }}
              secondary={{ label: 'All objects', onClick: () => listing.setParam('q', null) }}
            />
          ) : (
            <>
              <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-5 lg:grid-cols-3 lg:gap-x-6 xl:grid-cols-4">
                {shown.map((product) => (
                  <ProductCard key={product.id} product={product} onQuickAdd={onQuickAdd} />
                ))}
              </div>

              {data?.hasMore ? (
                <div className="mt-12 flex justify-center">
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => listing.setParam('page', String(listing.state.page + 1))}
                    disabled={isFetching}
                  >
                    {isFetching ? 'Loading…' : 'Load more'}
                  </Button>
                </div>
              ) : (
                <p className="mt-12 text-center text-[12px] text-bone-muted/75">
                  That is the full collection.
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen} title="Filters" side="bottom">
        <FilterPanel
          state={listing.state}
          facets={facets.data}
          onToggle={listing.toggleList}
          onSet={listing.setParam}
          onClear={listing.clearAll}
          activeCount={listing.activeCount}
        />
        <div className="sticky bottom-0 -mx-6 mt-6 border-t border-hairline-dark bg-ink-950 px-6 pb-2 pt-4">
          <Button block onClick={() => setSheetOpen(false)}>
            Show {total} {total === 1 ? 'object' : 'objects'}
          </Button>
        </div>
      </Sheet>
    </div>
  )
}

export function ListingHeader({
  title,
  line,
  eyebrow,
  count,
}: {
  title: string
  line: string
  eyebrow?: string
  count?: number
}) {
  return (
    <header className="relative isolate overflow-hidden border-b border-hairline-dark bg-ink-950">
      <div className="ember-glow absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="vignette absolute inset-0" aria-hidden="true" />
      <EmberField className="absolute inset-0" count={18} intensity={0.7} />
      <div className="container-page relative z-10 pb-12 pt-32 md:pb-16 md:pt-40">
        {eyebrow ? (
          <p className="flex items-center gap-2.5 text-[11.5px] text-gold-500">
            <span className="inline-block h-px w-6 bg-gold-500/50" aria-hidden="true" />
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-[24ch] font-display text-[clamp(32px,4.2vw,54px)] leading-[1.04] text-bone">{title}</h1>
        <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-2">
          <p className="max-w-[46ch] text-[14px] leading-relaxed text-bone-muted">{line}</p>
          {count !== undefined ? (
            <p className="num text-[12px] text-bone-muted/80">{count} objects</p>
          ) : null}
        </div>
        <Link
          to="/craft"
          className="mt-6 inline-block text-[12.5px] text-gold-300/90 underline decoration-gold-500/30 underline-offset-4 hover:text-gold-300"
        >
          How these are made
        </Link>
      </div>
    </header>
  )
}
