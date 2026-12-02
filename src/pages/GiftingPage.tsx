import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { brand } from '@/data/brand'
import { listOccasions } from '@/data/repositories/occasions'
import { getHomepool } from '@/data/repositories/products'
import { ProductCard } from '@/features/catalog/ProductCard'
import { useQuickAdd } from '@/features/cart/useQuickAdd'
import { EmberField } from '@/features/home/EmberField'
import { formatMoney } from '@/lib/money'
import { Input } from '@/ui/Field'
import { cn } from '@/lib/cn'

const budgets = [
  { id: 'all', label: 'Any budget', min: 0, max: Infinity },
  { id: 'under-3000', label: 'Under ₹3,000', min: 0, max: 300_000 },
  { id: '3000-6000', label: '₹3,000 – ₹6,000', min: 300_000, max: 600_000 },
  { id: 'above-6000', label: 'Above ₹6,000', min: 600_000, max: Infinity },
]

const wraps = [
  { id: 'ivory', label: 'Ivory paper', tone: 'bg-sandal-100' },
  { id: 'ink', label: 'Ink cloth', tone: 'bg-ink-700' },
  { id: 'none', label: 'No wrap', tone: 'bg-ink-900' },
]

export default function GiftingPage() {
  const quickAdd = useQuickAdd()
  const occasions = useQuery({ queryKey: ['occasions'], queryFn: listOccasions, staleTime: 10 * 60_000 })
  const pool = useQuery({ queryKey: ['gift-pool'], queryFn: getHomepool })
  const [occasion, setOccasion] = useState<string>('all')
  const [budget, setBudget] = useState('all')
  const [message, setMessage] = useState('For the new home. May it always be lit.')
  const [wrap, setWrap] = useState('ivory')
  const [hidePrices, setHidePrices] = useState(true)

  const filtered = useMemo(() => {
    const band = budgets.find((b) => b.id === budget)!
    return (pool.data ?? []).filter((product) => {
      const matchesOccasion =
        occasion === 'all' || product.occasionSlugs.includes(occasion)
      const price = Math.min(...product.variants.map((v) => v.pricePaise))
      return matchesOccasion && price >= band.min && price <= band.max
    })
  }, [pool.data, occasion, budget])

  return (
    <>
      <header className="grain relative isolate overflow-hidden border-b border-hairline-dark bg-ink-950">
        <div className="ember-glow absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="vignette absolute inset-0" aria-hidden="true" />
        <EmberField className="absolute inset-0" count={22} intensity={0.8} />
        <div className="container-page relative z-10 grid gap-10 pb-16 pt-32 md:pt-40 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-[12px] text-gold-500">Gifting</p>
            <h1 className="mt-3 max-w-[18ch] font-display text-[clamp(34px,5.4vw,64px)] leading-[1.01] text-bone">
              Send one thing that stays put.
            </h1>
            <p className="mt-5 max-w-[42ch] text-[14.5px] leading-relaxed text-bone-muted">
              Choose an occasion and a budget. Add a card. We pack it so it arrives as it left, and we
              can hide the prices on the invoice.
            </p>
          </div>
          <div className="rounded-[14px] border border-hairline-dark bg-ink-900/70 p-5">
            <p className="text-[11px] text-gold-500/70">Card preview</p>
            <div className={cn('mt-3 rounded-[10px] p-3', wrap === 'ivory' ? 'bg-sandal-200' : wrap === 'ink' ? 'bg-ink-700' : 'bg-ink-800')}>
              <div className="rounded-[6px] bg-white p-5">
                <p className="font-display text-[11px] text-clay-600">Sthapana</p>
                <p className="mt-4 min-h-[70px] font-display text-[17px] leading-[1.45] text-clay-800">
                  {message || 'Your message appears here.'}
                </p>
                <div className="mt-5 flex items-baseline justify-between border-t border-hairline-light pt-3">
                  <span lang="hi" className="font-deva text-[11px] text-gold-700">स्थापना</span>
                  <span className="text-[9px] text-clay-600">
                    {hidePrices ? 'Prices hidden' : 'Invoice enclosed'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-ink-950 py-12 md:py-16">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
            <aside>
              <div className="sticky top-28 space-y-6">
                <div>
                  <p className="text-[11px] text-bone-muted">Occasion</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setOccasion('all')}
                      aria-pressed={occasion === 'all'}
                      className={cn(
                        'h-8 rounded-full border px-3 text-[12px] transition-colors',
                        occasion === 'all' ? 'border-gold-500/60 bg-gold-500/10 text-gold-300' : 'border-hairline-dark text-bone-muted hover:text-bone',
                      )}
                    >
                      Any
                    </button>
                    {(occasions.data ?? []).map((o) => (
                      <button
                        key={o.slug}
                        type="button"
                        onClick={() => setOccasion(o.slug)}
                        aria-pressed={occasion === o.slug}
                        className={cn(
                          'h-8 rounded-full border px-3 text-[12px] transition-colors',
                          occasion === o.slug ? 'border-gold-500/60 bg-gold-500/10 text-gold-300' : 'border-hairline-dark text-bone-muted hover:text-bone',
                        )}
                      >
                        {o.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] text-bone-muted">Budget</p>
                  <div className="mt-2.5 flex flex-col gap-1">
                    {budgets.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBudget(b.id)}
                        aria-pressed={budget === b.id}
                        className={cn(
                          'rounded-[6px] px-2 py-1.5 text-left text-[12.5px] transition-colors',
                          budget === b.id ? 'bg-ink-800 text-bone' : 'text-bone-muted hover:text-bone',
                        )}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] text-bone-muted">Wrap</p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {wraps.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setWrap(w.id)}
                        aria-pressed={wrap === w.id}
                        className={cn(
                          'rounded-[8px] border p-2 text-left transition-colors',
                          wrap === w.id ? 'border-gold-500/50 bg-ink-800' : 'border-hairline-dark',
                        )}
                      >
                        <span className={cn('block h-8 rounded-[4px]', w.tone)} aria-hidden="true" />
                        <span className="mt-1.5 block text-[12px] text-bone-muted">{w.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="gift-message" className="text-[11px] text-bone-muted">
                    Card message
                  </label>
                  <textarea
                    id="gift-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value.slice(0, 180))}
                    rows={3}
                    className="mt-2 w-full resize-y rounded-[8px] border border-hairline-dark bg-ink-900 px-3 py-2 text-[14px] text-bone outline-none focus:border-gold-500/50"
                  />
                  <p className="num mt-1 text-right text-[12px] text-bone-muted/80">{180 - message.length} left</p>
                </div>

                <label className="flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={hidePrices}
                    onChange={(e) => setHidePrices(e.target.checked)}
                    className="mt-0.5 accent-[#E8871E]"
                  />
                  <span className="text-[12px] text-bone-muted">
                    Hide prices on the invoice
                    <span className="mt-0.5 block text-[12px] text-bone-muted/80">The recipient sees the piece, not the amount.</span>
                  </span>
                </label>

                <p className="border-t border-hairline-dark pt-3 text-[12px] leading-relaxed text-bone-muted/80">
                  Wrap adds {formatMoney(brand.giftWrapFeePaise)} at checkout. Engraving is available on marked pieces.
                </p>
              </div>
            </aside>

            <div>
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[12.5px] text-bone-muted" aria-live="polite">
                  {filtered.length} {filtered.length === 1 ? 'set or object' : 'sets and objects'}
                </p>
                <Link to="/shop" className="text-[12px] text-bone-muted underline decoration-hairline-dark underline-offset-4 hover:text-bone">
                  Browse all
                </Link>
              </div>
              {filtered.length === 0 ? (
                <p className="mt-8 rounded-[12px] border border-hairline-dark bg-ink-900 p-6 text-[13px] text-bone-muted">
                  Nothing in that combination. Widen the budget, or choose another occasion.
                </p>
              ) : (
                <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:gap-x-5">
                  {filtered.slice(0, 12).map((product) => (
                    <ProductCard key={product.id} product={product} onQuickAdd={quickAdd} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export { Input }
