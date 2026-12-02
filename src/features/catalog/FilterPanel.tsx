import { PRICE_BANDS } from '@/data/repositories/products'
import { cn } from '@/lib/cn'

/**
 * Filters only appear when there is something to filter. A collection of two pieces
 * offers one price band and an availability check that cannot change the result, so the
 * panel would be a heading over empty choices.
 */
export function FilterPanel({
  state,
  onSet,
  onClear,
  activeCount,
}: {
  state: { priceBand?: string; inStock: boolean }
  onSet: (key: string, value: string | null) => void
  onClear: () => void
  activeCount: number
}) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-medium text-clay-800">
          Filters {activeCount > 0 ? `(${activeCount})` : ''}
        </p>
        {activeCount > 0 ? (
          <button
            type="button"
            onClick={onClear}
            className="text-[12px] text-clay-600 underline decoration-hairline-light underline-offset-4 hover:text-clay-800"
          >
            Clear
          </button>
        ) : null}
      </div>

      <Group title="Price">
        <div className="flex flex-col gap-1">
          {PRICE_BANDS.map((band) => {
            const active = state.priceBand === band.id
            return (
              <button
                key={band.id}
                type="button"
                onClick={() => onSet('price', active ? null : band.id)}
                aria-pressed={active}
                className={cn(
                  'flex items-center gap-2.5 rounded-[6px] py-1.5 text-left text-[13px] transition-colors',
                  active ? 'text-clay-800' : 'text-clay-600 hover:text-clay-800',
                )}
              >
                <span
                  className={cn(
                    'grid size-[15px] shrink-0 place-items-center rounded-full border transition-colors',
                    active ? 'border-kumkum-500' : 'border-hairline-light',
                  )}
                  aria-hidden="true"
                >
                  {active ? <span className="size-[7px] rounded-full bg-kumkum-500" /> : null}
                </span>
                {band.label}
              </button>
            )
          })}
        </div>
      </Group>

      {state.inStock || activeCount > 0 ? (
        <Group title="Availability">
          <CheckRow
            label="In stock only"
            checked={state.inStock}
            onChange={() => onSet('stock', state.inStock ? null : '1')}
          />
        </Group>
      ) : null}
    </div>
  )
}

/**
 * Filters only appear when there is something to filter. With two or three pieces, one
 * price band and an availability check cannot change the result, so the panel would be a
 * heading over choices that do nothing.
 */
export function hasUsefulFilters(total: number): boolean {
  return total >= 4
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-hairline-light pt-5 first:border-0 first:pt-0">
      <legend className="mb-2.5 text-[12px] font-medium text-clay-800">{title}</legend>
      {children}
    </fieldset>
  )
}

function CheckRow({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-clay-600">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={cn(
          'grid size-4 shrink-0 place-items-center rounded-[4px] border transition-colors',
          'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-kumkum-500',
          checked ? 'border-kumkum-500 bg-kumkum-500' : 'border-hairline-light bg-white',
        )}
        aria-hidden="true"
      >
        {checked ? (
          <svg viewBox="0 0 10 10" className="size-2.5 text-white" aria-hidden="true">
            <path d="M1.6 5.2l2.2 2.1 4.6-4.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        ) : null}
      </span>
      <span className={checked ? 'text-clay-800' : undefined}>{label}</span>
    </label>
  )
}
