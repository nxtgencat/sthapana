import { useState } from 'react'
import { Link } from 'react-router'
import { brand } from '@/data/brand'
import { formatMoney } from '@/lib/money'
import { Reveal } from '@/motion/Reveal'
import { cn } from '@/lib/cn'

const wraps = [
  { id: 'none', label: 'None' },
  { id: 'ivory', label: 'Ivory paper' },
  { id: 'ink', label: 'Ink cloth' },
]

export function GiftingPreview() {
  const [message, setMessage] = useState('For the new home. May it always be lit.')
  const [wrap, setWrap] = useState('ivory')

  return (
    <section className="border-y border-hairline-light bg-white py-16 md:py-20" aria-labelledby="gifting-heading">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
        <Reveal>
          <h2 id="gifting-heading" className="max-w-[20ch] font-display text-[clamp(26px,3.4vw,40px)] leading-[1.1] text-clay-800">
            The card is the part people keep.
          </h2>
          <p className="mt-3 max-w-[44ch] text-[14px] leading-relaxed text-clay-600">
            Write a line while you choose. The card is printed on sandal stock and tucked under the
            lid, not taped to the outside.
          </p>

          <div className="mt-6 max-w-md">
            <label htmlFor="gift-preview-message" className="text-[12px] font-medium text-clay-800">
              Message
            </label>
            <textarea
              id="gift-preview-message"
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, 180))}
              maxLength={180}
              rows={3}
              className="mt-2 w-full resize-y rounded-[10px] border border-hairline-light bg-white px-3.5 py-2.5 text-[16px] text-clay-800 outline-none focus:border-kumkum-500/60"
            />
            <div className="mt-1.5 flex justify-between text-[12px] text-clay-600">
              <span>Printed exactly as written.</span>
              <span className="num">{180 - message.length} left</span>
            </div>

            <fieldset className="mt-6">
              <legend className="text-[12px] font-medium text-clay-800">Wrap</legend>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {wraps.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWrap(w.id)}
                    aria-pressed={wrap === w.id}
                    className={cn(
                      'flex flex-col gap-2 rounded-[10px] border p-2.5 text-left transition-colors',
                      wrap === w.id ? 'border-kumkum-500/50 bg-sandal-50' : 'border-hairline-light hover:border-kumkum-500/25',
                    )}
                  >
                    <span
                      className={cn(
                        'block h-11 w-full rounded-[5px] border',
                        w.id === 'ivory'
                          ? 'border-sandal-300 bg-sandal-100'
                          : w.id === 'ink'
                            ? 'border-clay-800/20 bg-clay-800'
                            : 'border-hairline-light bg-white',
                      )}
                      aria-hidden="true"
                    />
                    <span className={cn('text-[12px]', wrap === w.id ? 'text-clay-800' : 'text-clay-600')}>
                      {w.label}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/gifting"
              className="inline-flex h-11 items-center rounded-full bg-kumkum-500 px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-kumkum-700"
            >
              Build a gift
            </Link>
            <p className="text-[12px] text-clay-600">
              Wrap adds {formatMoney(brand.giftWrapFeePaise)} · prices can be hidden on the invoice
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[380px]">
            <div className="rounded-[12px] border border-hairline-light bg-sandal-100 p-3 shadow-lit">
              <div className="bg-white p-6">
                <p className="font-display text-[12px] text-clay-600">Srishti Artlier</p>
                <p className="mt-5 min-h-[90px] font-display text-[19px] leading-[1.45] text-clay-800">
                  {message || 'Your message appears here.'}
                </p>
                <div className="mt-6 flex items-end justify-between border-t border-hairline-light pt-3">
                  <span lang="hi" className="font-deva text-[11px] text-gold-700">सृष्टि</span>
                  <span className="text-[11px] text-clay-600">
                    {wraps.find((w) => w.id === wrap)?.label}
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-[12px] text-clay-600">
              Live preview · the printed card uses the same proportions
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
