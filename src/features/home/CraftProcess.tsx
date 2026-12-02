import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/motion/gsap'
import { useReducedMotion } from '@/motion/useReducedMotion'
import { Reveal, SplitHeading } from '@/motion/Reveal'

const stages = [
  {
    n: '01',
    name: 'Sculpt',
    body: 'A form is drawn in three dimensions first, then checked for balance, weight and how the light will sit on it.',
  },
  {
    n: '02',
    name: 'Print',
    body: 'The form is printed in sections. Wall thickness is set so the piece can be sanded without losing its edge.',
  },
  {
    n: '03',
    name: 'Hand-finish',
    body: 'Sanding, sealing and the finish itself, done by hand. This is where a surface becomes brass, stone or wood.',
  },
  {
    n: '04',
    name: 'Pack',
    body: 'Sleeved, cushioned in a fitted insert and double-boxed. Loose parts are packed separately.',
  },
]

export function CraftProcess() {
  const scope = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      const rule = scope.current?.querySelector('[data-craft-rule]')
      if (!rule) return
      gsap.fromTo(
        rule,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: scope.current,
            start: 'top 72%',
            end: 'bottom 62%',
            scrub: 0.6,
          },
        },
      )
    },
    { scope, dependencies: [reduced] },
  )

  return (
    <section ref={scope} className="relative border-y border-hairline-dark bg-ink-900 py-20 md:py-28" aria-labelledby="craft-heading">
      <div className="container-page">
        <SplitHeading as="h2" className="max-w-[22ch] font-display text-[clamp(28px,4vw,48px)] leading-[1.06] text-bone">
          <span id="craft-heading">Made in four movements.</span>
        </SplitHeading>
        <p className="mt-4 max-w-[42ch] text-[14px] leading-relaxed text-bone-muted">
          Nothing here is cast in one piece. Each stage is a decision that the next stage has to live with.
        </p>

        <div className="relative mt-14">
          <div className="absolute inset-x-0 top-[7px] hidden h-px bg-hairline-dark md:block" />
          <div
            data-craft-rule
            className="absolute inset-x-0 top-[7px] hidden h-px origin-left bg-gradient-to-r from-gold-700 via-gold-300 to-gold-700 md:block"
          />
          <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
            {stages.map((stage) => (
              <li key={stage.n} className="relative">
                <span className="mb-5 block size-[15px] rounded-full border border-gold-500/50 bg-ink-900 md:mb-6">
                  <span className="mx-auto mt-[3px] block size-[7px] rounded-full bg-gold-500/60" />
                </span>
                <span className="num text-[12px] text-gold-500">{stage.n}</span>
                <h3 className="mt-2 font-display text-[clamp(21px,2.2vw,27px)] leading-tight text-bone">{stage.name}</h3>
                <p className="mt-2 max-w-[26ch] text-[13px] leading-relaxed text-bone-muted">{stage.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-14 flex items-center gap-4 border-t border-hairline-dark pt-6" delay={0.1}>
          <p className="max-w-[52ch] text-[12px] leading-relaxed text-bone-muted/80">
            DEMO, process copy is a placeholder. The client will replace it with the studio’s own
            account and photography.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
