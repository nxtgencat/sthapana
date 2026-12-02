import { PRICE_BANDS } from '@/data/repositories/products'
import { cn } from '@/lib/cn'

export function FilterPanel({
  state,
  onToggle,
  onSet,
  onClear,
  activeCount,
}: {
  state: { tier: string[]; priceBand?: string; engravable: boolean; inStock: boolean }
  onToggle: (key: string, value: string) => void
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

      <Group title="Size">
        <div className="flex flex-wrap gap-1.5">
          {(['S', 'M', 'L'] as const).map((tier) => {
            const active = state.tier.includes(tier)
            return (
              <button
                key={tier}
                type="button"
                onClick={() => onToggle('size', tier)}
                aria-pressed={active}
                className={cn(
                  'h-9 min-w-11 rounded-[8px] border px-3 text-[12.5px] transition-colors',
                  active
                    ? 'border-kumkum-500 bg-kumkum-500 text-white'
                    : 'border-hairline-light text-clay-600 hover:border-clay-800/30 hover:text-clay-800',
                )}
              >
                {tier}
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

      <Group title="Availability">
        <div className="flex flex-col gap-2.5">
          <CheckRow
            label="In stock only"
            checked={state.inStock}
            onChange={() => onSet('stock', state.inStock ? null : '1')}
          />
          <CheckRow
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
    <fieldset className="border-t border-hairline-light pt-5 first:border-0 first:pt-0">
      <legend className="mb-2.5 text-[12px] font-medium text-clay-800">{title}</legend>
      {children}
    </fieldset>
  )
}

/** A checkbox, not a switch: two-state filters read as checks, and it cannot overflow. */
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
