import { useState } from 'react'
import { SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Product } from '@/data/schemas'
import type { Collection } from '@/data/schemas'
import { useProducts } from './queries'
import { useListingState, SORT_OPTIONS } from './useListingState'
import { FilterPanel } from './FilterPanel'
import { ProductCard } from './ProductCard'
import { Sheet } from '@/ui/Sheet'
import { Chip } from '@/ui/Badge'
import { Button } from '@/ui/Button'
import { SkeletonGrid } from '@/ui/Skeleton'
import { EmptyState, ErrorState } from '@/ui/EmptyState'
import { cn } from '@/lib/cn'

const PER_PAGE = 12

export function ListingView({ collection }: { collection?: Collection }) {
  const listing = useListingState(collection?.slug)
  const [sheetOpen, setSheetOpen] = useState(false)
  const { data, isLoading, isError, refetch } = useProducts(
    {
      collection: collection?.slug,
      tier: listing.state.tier.length ? listing.state.tier : undefined,
      priceBand: listing.state.priceBand,
      engravable: listing.state.engravable || undefined,
      inStock: listing.state.inStock || undefined,
    },
    listing.state.sort,
    listing.state.page,
    PER_PAGE,
  )

  const shown = data?.items ?? []
  const total = data?.total ?? 0
  const pageCount = Math.max(1, Math.ceil(total / PER_PAGE))
  const page = listing.state.page

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline-light pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-hairline-light px-3.5 text-[12.5px] text-clay-600 transition-colors hover:border-clay-800/30 hover:text-clay-800 lg:hidden"
          >
            <SlidersHorizontal size={14} strokeWidth={1.8} />
            Filters{listing.activeCount > 0 ? ` (${listing.activeCount})` : ''}
          </button>
          <p className="text-[12.5px] text-clay-600" aria-live="polite">
            {isLoading ? 'Loading…' : `${total} ${total === 1 ? 'sculpture' : 'sculptures'}`}
          </p>
        </div>

        <div className="relative">
          <label htmlFor="sort" className="sr-only">Sort</label>
          <select
            id="sort"
            value={listing.state.sort}
            onChange={(e) => listing.setParam('sort', e.target.value)}
            className="h-9 appearance-none rounded-full border border-hairline-light bg-white pl-3.5 pr-9 text-[12.5px] text-clay-800 outline-none transition-colors hover:border-clay-800/30 focus:border-kumkum-500"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronRight
            size={13}
            strokeWidth={1.8}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-clay-600"
            aria-hidden="true"
          />
        </div>
      </div>

      {listing.chips.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2 pt-4">
          {listing.chips.map((chip) => (
            <Chip key={chip.key} removable onRemove={chip.onRemove}>
              {chip.label}
            </Chip>
          ))}
          <button
            type="button"
            onClick={listing.clearAll}
            className="ml-1 text-[12px] text-clay-600 underline decoration-hairline-light underline-offset-4 hover:text-clay-800"
          >
            Clear all
          </button>
        </div>
      ) : null}

      <div className="mt-6 grid gap-8 lg:grid-cols-[200px_1fr] lg:gap-10">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-28">
            <FilterPanel
              state={listing.state}
              onToggle={listing.toggleList}
              onSet={listing.setParam}
              onClear={listing.clearAll}
              activeCount={listing.activeCount}
            />
          </div>
        </aside>

        <div>
          {isError ? (
            <ErrorState
              tone="light"
              body="The catalogue did not load. Check your connection and try again."
              onRetry={() => void refetch()}
            />
          ) : isLoading ? (
            <SkeletonGrid count={8} />
          ) : shown.length === 0 ? (
            <EmptyState
              tone="light"
              title="Nothing matches these filters"
              body="Try removing a filter, or start from the full catalogue."
              action={{ label: 'Clear filters', onClick: listing.clearAll }}
            />
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-5 xl:grid-cols-4">
                {shown.map((product: Product) => (
                  <ProductCard key={product.id} product={product} onQuickAdd={() => {}} />
                ))}
              </div>

              {pageCount > 1 ? (
                <nav className="mt-10 flex items-center justify-center gap-1.5" aria-label="Pagination">
                  <button
                    type="button"
                    onClick={() => listing.setParam('page', String(page - 1))}
                    disabled={page <= 1}
                    className="grid size-9 place-items-center rounded-full border border-hairline-light text-clay-600 transition-colors hover:text-clay-800 disabled:opacity-35"
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={15} strokeWidth={1.8} />
                  </button>
                  {Array.from({ length: pageCount }).map((_, i) => {
                    const n = i + 1
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => listing.setParam('page', String(n))}
                        aria-current={n === page ? 'page' : undefined}
                        className={cn(
                          'num grid size-9 place-items-center rounded-full text-[13px] transition-colors',
                          n === page
                            ? 'bg-kumkum-500 text-white'
                            : 'border border-hairline-light text-clay-600 hover:text-clay-800',
                        )}
                      >
                        {n}
                      </button>
                    )
                  })}
                  <button
                    type="button"
                    onClick={() => listing.setParam('page', String(page + 1))}
                    disabled={page >= pageCount}
                    className="grid size-9 place-items-center rounded-full border border-hairline-light text-clay-600 transition-colors hover:text-clay-800 disabled:opacity-35"
                    aria-label="Next page"
                  >
                    <ChevronRight size={15} strokeWidth={1.8} />
                  </button>
                </nav>
              ) : null}
            </>
          )}
        </div>
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen} title="Filters" side="bottom" tone="light">
        <FilterPanel
          state={listing.state}
          onToggle={listing.toggleList}
          onSet={listing.setParam}
          onClear={listing.clearAll}
          activeCount={listing.activeCount}
        />
        <div className="sticky bottom-0 -mx-6 mt-6 border-t border-hairline-light bg-white px-6 pb-2 pt-4">
          <Button variant="light" block onClick={() => setSheetOpen(false)}>
            Show {total} {total === 1 ? 'sculpture' : 'sculptures'}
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
  meta,
}: {
  title: string
  line: string
  eyebrow?: string
  meta?: string
}) {
  return (
    <header className="border-b border-hairline-light bg-white">
      <div className="container-page pb-9 pt-10 md:pb-12 md:pt-14">
        {eyebrow ? <p className="text-[12px] font-medium text-kumkum-500">{eyebrow}</p> : null}
        <h1 className="mt-2 max-w-[24ch] font-display text-[clamp(30px,4vw,46px)] leading-[1.08] text-clay-800">
          {title}
        </h1>
        <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-2">
          <p className="max-w-[52ch] text-[14px] leading-relaxed text-clay-600">{line}</p>
          {meta ? <p className="num text-[12.5px] text-clay-600">{meta}</p> : null}
        </div>
      </div>
    </header>
  )
}
