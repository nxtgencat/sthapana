import type { FinishId } from '@/data/schemas'
import { useQuery } from '@tanstack/react-query'
import { listOccasions } from '@/data/repositories/occasions'
import { finishLabel, finishSwatch } from '@/three/materials'
import { PRICE_BANDS, type ListingState } from './useListingState'
import { cn } from '@/lib/cn'

export function FilterPanel({
  state,
  facets,
  onToggle,
  onSet,
  onClear,
  activeCount,
}: {
  state: ListingState
  facets?: { finishes: FinishId[]; sizes: string[]; occasions: string[]; total: number }
  onToggle: (key: string, value: string) => void
  onSet: (key: string, value: string | null) => void
  onClear: () => void
  activeCount: number
}) {
  const occasions = useQuery({ queryKey: ['occasions'], queryFn: listOccasions, staleTime: 10 * 60_000 })
  const occasionNames = new Map((occasions.data ?? []).map((o) => [o.slug, o.name]))

  return (
    <div className="flex flex-col gap-7">
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-gold-500">
          Filters {activeCount > 0 ? `(${activeCount})` : ''}
        </p>
        {activeCount > 0 ? (
          <button type="button" onClick={onClear} className="text-[12px] text-bone-muted underline decoration-hairline-dark underline-offset-4 hover:text-bone">
            Clear
          </button>
        ) : null}
      </div>

      <Group title="Finish">
        <div className="flex flex-col gap-1">
          {(facets?.finishes ?? []).map((finish) => {
            const active = state.finishes.includes(finish)
            return (
              <label
                key={finish}
                className="group flex cursor-pointer items-center gap-2.5 rounded-[6px] py-1.5 text-[13px] transition-colors"
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => onToggle('finish', finish)}
                  className="sr-only"
                />
                <span
                  className={cn(
                    'grid size-4 place-items-center rounded-[3px] border transition-colors',
                    active ? 'border-gold-500/70 bg-gold-500/15' : 'border-hairline-dark group-hover:border-gold-500/40',
                  )}
                  aria-hidden="true"
                >
                  {active ? (
                    <svg viewBox="0 0 10 10" className="size-2.5 text-gold-300">
                      <path d="M1.5 5.2l2.2 2.2 4.8-4.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  ) : null}
                </span>
                <span
                  className="size-2.5 rounded-full ring-1 ring-bone/15"
                  style={{ background: finishSwatch[finish] }}
                  aria-hidden="true"
                />
                <span className={active ? 'text-bone' : 'text-bone-muted group-hover:text-bone'}>
                  {finishLabel(finish)}
                </span>
              </label>
            )
          })}
        </div>
      </Group>

      <Group title="Size">
        <div className="flex flex-wrap gap-1.5">
          {(facets?.sizes ?? []).map((size) => {
            const active = state.sizes.includes(size)
            return (
              <button
                key={size}
                type="button"
                onClick={() => onToggle('size', size)}
                aria-pressed={active}
                className={cn(
                  'num h-8 rounded-full border px-3 text-[12px] transition-colors',
                  active
                    ? 'border-gold-500/60 bg-gold-500/10 text-gold-300'
                    : 'border-hairline-dark text-bone-muted hover:border-gold-500/30 hover:text-bone',
                )}
              >
                {size}
              </button>
            )
          })}
        </div>
      </Group>

      <Group title="Price">
        <div className="flex flex-col gap-1">
          {PRICE_BANDS.map((band) => {
            const active = state.priceBand === band.id
            return (
              <button
                key={band.id}
                type="button"
                onClick={() => onSet('band', active ? null : band.id)}
                aria-pressed={active}
                className={cn(
                  'flex items-center justify-between rounded-[6px] py-1.5 text-left text-[13px] transition-colors',
                  active ? 'text-bone' : 'text-bone-muted hover:text-bone',
                )}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      'grid size-4 place-items-center rounded-full border transition-colors',
                      active ? 'border-gold-500/70' : 'border-hairline-dark',
                    )}
                    aria-hidden="true"
                  >
                    {active ? <span className="size-2 rounded-full bg-gold-400 bg-gold-300" /> : null}
                  </span>
                  {band.label}
                </span>
              </button>
            )
          })}
        </div>
      </Group>

      {(facets?.occasions.length ?? 0) > 0 ? (
        <Group title="Occasion">
          <div className="flex flex-wrap gap-1.5">
            {(facets?.occasions ?? []).slice(0, 8).map((occasion) => {
              const active = state.occasions.includes(occasion)
              return (
                <button
                  key={occasion}
                  type="button"
                  onClick={() => onToggle('occasion', occasion)}
                  aria-pressed={active}
                  className={cn(
                    'h-8 rounded-full border px-3 text-[12px] transition-colors',
                    active
                      ? 'border-gold-500/60 bg-gold-500/10 text-gold-300'
                      : 'border-hairline-dark text-bone-muted hover:border-gold-500/30 hover:text-bone',
                  )}
                >
                  {occasionNames.get(occasion) ?? occasion.replace(/-/g, ' ')}
                </button>
              )
            })}
          </div>
        </Group>
      ) : null}

      <Group title="Availability">
        <div className="flex flex-col gap-2">
          <Toggle label="In stock only" checked={state.inStock} onChange={() => onSet('stock', state.inStock ? null : '1')} />
          <Toggle
            label="Engravable"
            checked={state.engravable}
            onChange={() => onSet('engraving', state.engravable ? null : '1')}
          />
        </div>
      </Group>
    </div>
  )
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-hairline-dark pt-5 first:border-0 first:pt-0">
      <legend className="mb-2.5 text-[11.5px] font-medium text-bone">{title}</legend>
      {children}
    </fieldset>
  )
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 text-[13px] text-bone-muted">
      <span>{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={cn(
          'relative h-[22px] w-[38px] shrink-0 rounded-full border transition-colors duration-200',
          checked ? 'border-gold-500/60 bg-gold-500/25' : 'border-hairline-dark bg-ink-900',
        )}
      >
        <span
          className={cn(
            'absolute top-[3px] size-[14px] rounded-full transition-transform duration-200',
            checked ? 'translate-x-[19px] bg-gold-300' : 'translate-x-[3px] bg-bone-muted/60',
          )}
        />
      </button>
    </label>
  )
}
