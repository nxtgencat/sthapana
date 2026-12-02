import { Link } from 'react-router'
import { Accordion, AccordionItem } from '@/ui/Accordion'
import { useFaqs } from '@/features/content/useFaqs'
import { Reveal } from '@/motion/Reveal'

export function FaqSection() {
  const faqs = useFaqs()
  const shown = (faqs.data ?? []).slice(0, 5)
  return (
    <section className="border-t border-hairline-dark bg-ink-950 py-20 md:py-28" aria-labelledby="faq-heading">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-20">
        <Reveal>
          <h2 id="faq-heading" className="font-display text-[clamp(26px,3.4vw,40px)] leading-[1.07] text-bone">
            The short answers.
          </h2>
          <Link
            to="/faq"
            className="mt-5 inline-block text-[13px] text-bone-muted underline decoration-hairline-dark underline-offset-4 transition-colors hover:text-bone"
          >
            All questions
          </Link>
        </Reveal>
        <Reveal delay={0.05}>
          <Accordion type="single" collapsible className="border-t border-hairline-dark">
            {shown.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id} trigger={faq.q}>
                {faq.a}
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
