import { Reveal } from '@/motion/Reveal'

const voices = [
  {
    quote:
      'The 4-inch is genuinely small. Measure first, but the weight in the hand is right, and the flame stays low.',
    attribution: 'Demo review, Ayana Diya',
  },
  {
    quote:
      'Packed better than anything else I have bought online. The inner insert is worth keeping for the next move.',
    attribution: 'Demo review, Stambha Lamp',
  },
]

export function VoicesSection() {
  return (
    <section className="bg-ink-950 py-20 md:py-28" aria-labelledby="voices-heading">
      <div className="container-page">
        <Reveal>
          <h2
            id="voices-heading"
            className="max-w-[22ch] font-display text-[clamp(28px,4vw,46px)] leading-[1.06] text-bone"
          >
            What people notice first.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-[14px] border border-hairline-dark bg-hairline-dark md:grid-cols-2">
          {voices.map((voice, i) => (
            <Reveal key={voice.attribution} delay={i * 0.08} className="bg-ink-950 p-7 md:p-10">
              <svg viewBox="0 0 40 40" className="size-7 text-gold-500" aria-hidden="true" fill="currentColor">
                <path d="M11 28c-4.4 0-7-3.2-7-8.2C4 9.6 10.4 4.4 18.6 3.4l1.2 3.2C13.6 8.4 10.2 12 9.8 16.6c.6-.2 1.4-.4 2.2-.4 3.4 0 5.8 2.2 5.8 5.6 0 3.6-2.8 6.2-6.8 6.2Zm18 0c-4.4 0-7-3.2-7-8.2 0-10.2 6.4-15.4 14.6-16.4l1.2 3.2c-6.2 1.8-9.6 5.4-10 10 .6-.2 1.4-.4 2.2-.4 3.4 0 5.8 2.2 5.8 5.6 0 3.6-2.8 6.2-6.8 6.2Z" />
              </svg>
              <blockquote className="mt-5">
                <p className="max-w-[34ch] font-display text-[clamp(19px,2.2vw,26px)] leading-[1.45] text-bone">
                  {voice.quote}
                </p>
                <footer className="mt-5 flex items-center gap-2 text-[11.5px] text-bone-muted/80">
                  <span className="h-px w-6 bg-gold-500/40" aria-hidden="true" />
                  {voice.attribution}
                  <span className="rounded-full border border-hairline-dark px-1.5 py-0.5 text-[11px]">
                    Demo
                  </span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-[12px] text-bone-muted/80">
          DEMO, these are placeholder review lines written for the layout. They are not real customers.
        </p>
      </div>
    </section>
  )
}
