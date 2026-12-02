import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { brand } from '@/data/brand'
import { formatMoney } from '@/lib/money'
import { Textarea } from '@/ui/Field'
import { Reveal } from '@/motion/Reveal'
import { cn } from '@/lib/cn'

const wraps = [
  { id: 'none', label: 'None', detail: 'Arrives in the standard box.' },
  { id: 'ivory', label: 'Ivory paper', detail: 'Sandal-coloured stock, gold thread.' },
  { id: 'ink', label: 'Ink cloth', detail: 'Dark waxed cloth, tied with jute.' },
]

export function GiftingPreview() {
  const [message, setMessage] = useState('For the new home. May it always be lit.')
  const [wrap, setWrap] = useState('ivory')
  const fee = wrap === 'none' ? 0 : brand.giftWrapFeePaise
  const remaining = 180 - message.length

  const wrapClass = useMemo(() => {
    if (wrap === 'ink') return 'bg-ink-800'
    if (wrap === 'ivory') return 'bg-sandal-100'
    return 'bg-ink-900'
  }, [wrap])

  return (
    <section className="border-y border-hairline-dark bg-ink-950 py-20 md:py-28" aria-labelledby="gifting-heading">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-20">
        <Reveal>
          <h2
            id="gifting-heading"
            className="max-w-[20ch] font-display text-[clamp(28px,4vw,48px)] leading-[1.06] text-bone"
          >
            The card is the part people keep.
          </h2>
          <p className="mt-4 max-w-[40ch] text-[14px] leading-relaxed text-bone-muted">
            Write a line while you choose. The card is printed on sandal stock and tucked under the
            lid, not taped to the outside.
          </p>

          <div className="mt-8 max-w-md">
            <label htmlFor="gift-preview-message" className="text-[12px] font-medium text-bone-muted">
              Message
            </label>
            <Textarea
              id="gift-preview-message"
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, 180))}
              maxLength={180}
              className="mt-2 min-h-20"
            />
            <div className="mt-1.5 flex justify-between text-[12px] text-bone-muted/80">
              <span>Printed exactly as written.</span>
              <span className="num">{remaining} left</span>
            </div>

            <fieldset className="mt-7">
              <legend className="text-[12px] font-medium text-bone-muted">Wrap</legend>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {wraps.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWrap(w.id)}
                    aria-pressed={wrap === w.id}
                    className={cn(
                      'group flex flex-col gap-2 rounded-[10px] border p-2.5 text-left transition-colors duration-200',
                      wrap === w.id
                        ? 'border-gold-500/50 bg-ink-800'
                        : 'border-hairline-dark hover:border-gold-500/25',
                    )}
                  >
                    <span
                      className={cn(
                        'block h-12 w-full rounded-[6px] border',
                        w.id === 'ivory'
                          ? 'border-sandal-200/40 bg-sandal-100'
                          : w.id === 'ink'
                            ? 'border-white/10 bg-ink-700'
                            : 'border-hairline-dark bg-ink-900',
                      )}
                      aria-hidden="true"
                    />
                    <span className="flex items-baseline justify-between gap-1">
                      <span className={cn('text-[12px]', wrap === w.id ? 'text-bone' : 'text-bone-muted')}>
                        {w.label}
                      </span>
                      <span className="num text-[12px] text-bone-muted/80">
                        {w.id === 'none' ? '—' : formatMoney(brand.giftWrapFeePaise)}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/gifting"
              className="inline-flex h-11 items-center rounded-[10px] bg-saffron-500 px-5 text-[14px] font-medium text-ink-950 transition-colors hover:bg-ember-400"
            >
              Build a gift
            </Link>
            <p className="text-[12px] text-bone-muted/80">
              Wrap {fee === 0 ? 'not added' : `adds ${formatMoney(fee)}`} · prices can be hidden on the invoice
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[392px]">
            <div className={cn('relative rounded-[12px] p-3 shadow-deep', wrapClass)}>
              <div className="border border-white/10 bg-white p-7">
                <p className="font-display text-[13px] text-clay-600">Sthapana</p>
                <p className="mt-6 min-h-[96px] font-display text-[20px] leading-[1.45] text-clay-800">
                  {message || 'Your message appears here.'}
                </p>
                <div className="mt-7 flex items-end justify-between border-t border-hairline-light pt-4">
                  <span lang="hi" className="font-deva text-[11px] text-gold-700">
                    स्थापना
                  </span>
                  <span className="text-[11px] text-clay-600">
                    {wrap === 'none' ? 'No wrap' : wraps.find((w) => w.id === wrap)?.label}
                  </span>
                </div>
              </div>
              <div
                className={cn(
                  'pointer-events-none absolute inset-0 rounded-[12px]',
                  wrap === 'ink' && 'bg-gradient-to-br from-white/5 to-transparent',
                )}
                aria-hidden="true"
              />
            </div>
            <p className="mt-3 text-center text-[12px] text-bone-muted/80">
              Live preview · the printed card uses the same proportions
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
