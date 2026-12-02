import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { EmberField } from '@/features/home/EmberField'
import { Reveal, SplitHeading } from '@/motion/Reveal'
import { Silhouette } from '@/ui/Placeholder'
import { cn } from '@/lib/cn'

const stages = [
  {
    n: '01',
    name: 'Sculpt',
    body: 'The form is drawn in three dimensions and checked from every angle before anything is printed. Weight, balance and where the light will sit are decided here.',
  },
  {
    n: '02',
    name: 'Print',
    body: 'Printed in sections with a wall thickness that can be sanded without losing the edge. The seams are planned, not hidden with filler.',
  },
  {
    n: '03',
    name: 'Hand-finish',
    body: 'Sanding, sealing and the finish itself. Brass is polished and darkened at the recesses; stone is sanded and left matte; wood is rubbed.',
  },
  {
    n: '04',
    name: 'Pack',
    body: 'Sleeved, cushioned in a fitted insert, and double-boxed. Loose parts travel separately. The insert is kept so the piece can be moved again.',
  },
]

export default function CraftPage() {
  const [reveal, setReveal] = useState(50)
  const compareRef = useRef<HTMLDivElement>(null)

  return (
    <>
      <header className="grain relative isolate overflow-hidden bg-ink-950">
        <div className="ember-glow absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="vignette absolute inset-0" aria-hidden="true" />
        <EmberField className="absolute inset-0" count={24} intensity={0.7} />
        <div className="container-page relative z-10 pb-20 pt-32 md:pb-28 md:pt-44">
          <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(38px,6vw,78px)] leading-[0.98] text-bone">
            Printed, then touched.
          </h1>
          <p className="mt-6 max-w-[44ch] text-[15px] leading-[1.75] text-bone-muted">
            These are not cast in one piece. Each stage is a decision that the next stage has to live
            with: how thick a wall can be, how far a highlight travels, how much a piece should weigh
            in the hand.
          </p>
          <p className="mt-8 text-[11.5px] text-bone-muted/75">DEMO, process copy is a placeholder pending the studio’s own account.</p>
        </div>
      </header>

      <section className="border-y border-hairline-dark bg-ink-900 py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="mt-3 font-display text-[clamp(26px,3.4vw,40px)] leading-[1.08] text-bone">
              Four surfaces, one language.
            </h2>
            <div className="mt-6 space-y-5">
              {[
                ['Antique Brass', 'A brass-toned alloy, hand-polished, then sealed. Slight variation in tone is expected and is the point.'],
                ['Matte Obsidian', 'A low-sheen near-black. It reads as weight rather than shine. Fingerprints show; they buff out.'],
                ['Ivory Stone', 'A stone composite, hand-sanded and left matte. Keep it away from standing water.'],
                ['Rosewood', 'A warm closed-grain composite, hand-rubbed. Best out of direct sun.'],
              ].map(([name, body]) => (
                <div key={name} className="border-t border-hairline-dark pt-4">
                  <h3 className="font-display text-[18px] text-bone">{name}</h3>
                  <p className="mt-1.5 max-w-[48ch] text-[13px] leading-relaxed text-bone-muted">{body}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="mt-3 font-display text-[clamp(26px,3.4vw,40px)] leading-[1.08] text-bone">
              Drag to see the surface change.
            </h2>
            <div ref={compareRef} className="relative mt-6 aspect-[4/3] overflow-hidden rounded-[14px] border border-hairline-dark bg-ink-950 select-none">
              <div className="absolute inset-0">
                <div className="ember-glow absolute inset-0 opacity-60" />
                <div className="relative grid h-full place-items-center">
                  <div className="h-[70%] w-[46%]">
                    <Silhouette kind="kalash" />
                  </div>
                </div>
                <span className="absolute bottom-3 left-3 rounded-full border border-hairline-dark px-2.5 py-1 text-[11px] text-bone-muted">
                  Printed
                </span>
              </div>
              <div
                className="absolute inset-0 overflow-hidden border-l border-gold-500/50"
                style={{ clipPath: `inset(0 0 0 ${reveal}%)` }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_58%,rgba(232,135,30,0.34),rgba(163,32,31,0.14)_45%,transparent_72%)]" />
                <div className="relative grid h-full place-items-center">
                  <div className="h-[70%] w-[46%] text-gold-300">
                    <Silhouette kind="kalash" />
                  </div>
                </div>
                <span className="absolute bottom-3 right-3 rounded-full border border-gold-500/40 px-2.5 py-1 text-[11px] text-gold-300">
                  Finished
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={reveal}
                onChange={(e) => setReveal(Number(e.target.value))}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                aria-label="Compare printed and finished surface"
              />
              <div
                className="pointer-events-none absolute inset-y-0 w-px bg-gold-300/70"
                style={{ left: `${reveal}%` }}
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 text-[12px] text-bone-muted/80">
              Placeholder media. The client’s before-and-after photographs drop in here.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink-950 py-16 md:py-28">
        <div className="container-page">
          <SplitHeading as="h2" className="max-w-[18ch] font-display text-[clamp(28px,4vw,48px)] leading-[1.06] text-bone">
            Four stages, in order.
          </SplitHeading>
          <ol className="mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
            {stages.map((stage) => (
              <li key={stage.n} className="border-t border-hairline-dark pt-5">
                <span className="num text-[12px] text-gold-500">{stage.n}</span>
                <h3 className="mt-2 font-display text-[clamp(20px,2.2vw,26px)] text-bone">{stage.name}</h3>
                <p className="mt-2 text-[13px] leading-[1.7] text-bone-muted">{stage.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="on-sandal bg-sandal-50 py-16 text-clay-800 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(26px,3.4vw,40px)] leading-[1.08] text-clay-800">
              Fragile is a design constraint.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[14px] leading-[1.75] text-clay-600">
              Every object is sleeved, cushioned in a fitted insert and double-boxed. The outer carton
              is sealed by hand. Loose parts are packed separately. This is standard on every order,
              not an add-on.
            </p>
            <Link to="/shipping" className="mt-5 inline-block text-[13px] text-gold-700 underline decoration-hairline-light underline-offset-4">
              How we pack
            </Link>
          </Reveal>
          <Reveal delay={0.08} className={cn('grid grid-cols-2 gap-3')}>
            {['Sleeve', 'Fitted insert', 'Inner box', 'Outer carton'].map((label, i) => (
              <div key={label} className="rounded-[10px] border border-hairline-light bg-sandal-100 p-4">
                <span className="num text-[12px] text-gold-700">0{i + 1}</span>
                <p className="mt-1 font-display text-[16px] text-clay-800">{label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
