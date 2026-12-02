import { useState } from 'react'
import { SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Product } from '@/data/schemas'
import type { Collection } from '@/data/schemas'
import { useProducts } from './queries'
import { useListingState, SORT_OPTIONS } from './useListingState'
import { FilterPanel, hasUsefulFilters } from './FilterPanel'
import { ProductCard } from './ProductCard'
import { useQuickAdd } from '@/features/cart/useQuickAdd'
import { Sheet } from '@/ui/Sheet'
import { Select } from '@/ui/Select'
import { Chip } from '@/ui/Badge'
import { Button } from '@/ui/Button'
import { SkeletonGrid } from '@/ui/Skeleton'
import { EmptyState, ErrorState } from '@/ui/EmptyState'
import { cn } from '@/lib/cn'

const PER_PAGE = 12

export function ListingView({ collection }: { collection?: Collection }) {
  const listing = useListingState(collection?.slug)
  const [sheetOpen, setSheetOpen] = useState(false)
  const quickAdd = useQuickAdd()
  const { data, isLoading, isError, refetch } = useProducts(
    {
      collection: collection?.slug,
      priceBand: listing.state.priceBand,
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
  // Nothing to narrow down in a realm of two pieces; do not show a filter column.
  const filtersUseful = hasUsefulFilters(total) || listing.activeCount > 0
  // A fixed 4-up grid leaves empty tracks when a realm has two pieces, so the column
  // count follows what is actually on the page. With the filter column open there is less
  // width, so the fourth column waits until xl.
  const columns =
    shown.length <= 2
      ? 'grid-cols-2'
      : shown.length === 3
        ? 'grid-cols-2 md:grid-cols-3'
        : filtersUseful
          ? 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4'
          : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline-light pb-4">
        <div className="flex items-center gap-3">
          {filtersUseful ? (
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-hairline-light px-3.5 text-[12.5px] text-clay-600 transition-colors hover:border-clay-800/30 hover:text-clay-800 lg:hidden"
            >
              <SlidersHorizontal size={14} strokeWidth={1.8} />
              Filters{listing.activeCount > 0 ? ` (${listing.activeCount})` : ''}
            </button>
          ) : null}
          <p className="text-[12.5px] text-clay-600" aria-live="polite">
            {isLoading ? 'Loading…' : `${total} ${total === 1 ? 'sculpture' : 'sculptures'}`}
          </p>
        </div>

        <Select
          value={listing.state.sort}
          onValueChange={(value) => listing.setParam('sort', value)}
          options={SORT_OPTIONS.map((option) => ({ value: option.id, label: option.label }))}
          aria-label="Sort sculptures"
        />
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

      <div
        className={cn(
          'mt-6 grid gap-8',
          filtersUseful ? 'lg:grid-cols-[200px_1fr] lg:gap-10' : 'grid-cols-1',
        )}
      >
        {filtersUseful ? (
          <aside className="hidden lg:block" aria-label="Filters">
            <div className="sticky top-28">
              <FilterPanel
                state={listing.state}
                onSet={listing.setParam}
                onClear={listing.clearAll}
                activeCount={listing.activeCount}
              />
            </div>
          </aside>
        ) : null}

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
              <div className={cn('grid gap-4 md:gap-5', columns)}>
                {shown.map((product: Product) => (
                  <ProductCard key={product.id} product={product} onQuickAdd={quickAdd} />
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

      {filtersUseful ? (
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen} title="Filters" side="bottom" tone="light">
          <FilterPanel
            state={listing.state}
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
      ) : null}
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
