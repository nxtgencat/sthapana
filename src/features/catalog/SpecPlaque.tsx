import { formatWeight } from '@/lib/money'

/** A museum-label block: dimensions, weight and material as hairlines. */
export function SpecPlaque({
  rows,
  tone = 'dark',
  className,
}: {
  rows: { label: string; value: string }[]
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-0 ${className ?? ''}`}>
      {rows.map((row) => (
        <div
          key={row.label}
          className={
            tone === 'dark'
              ? 'flex items-baseline justify-between gap-3 border-b border-hairline-dark py-2.5'
              : 'flex items-baseline justify-between gap-3 border-b border-hairline-light py-2.5'
          }
        >
          <dt
            className={`text-[11px] ${
              tone === 'dark' ? 'text-bone-muted/80' : 'text-clay-600'
            }`}
          >
            {row.label}
          </dt>
          <dd
            className={`num text-right font-display text-[14px] ${
              tone === 'dark' ? 'text-bone' : 'text-clay-800'
            }`}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function specRows(variant: {
  sizeLabel: string
  sizeInches: number
  dimensions: string
  weightGrams: number
  sku: string
}) {
  return [
    { label: 'Size', value: variant.sizeLabel },
    { label: 'Height', value: `${variant.sizeInches} in` },
    { label: 'Dimensions', value: variant.dimensions },
    { label: 'Weight', value: formatWeight(variant.weightGrams) },
    { label: 'SKU', value: variant.sku },
    { label: 'Finish', value: 'See swatches' },
  ]
}
