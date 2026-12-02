import { Link } from 'react-router'
import { Accordion, AccordionItem } from '@/ui/Accordion'
import { useFaqs } from '@/features/content/useFaqs'
import { Reveal } from '@/motion/Reveal'

export function FaqSection() {
  const faqs = useFaqs()
  const shown = (faqs.data ?? []).slice(0, 6)

  return (
    <section className="border-t border-hairline-light bg-white py-16 md:py-20" aria-labelledby="faq-heading">
      <div className="container-page grid gap-8 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-16">
        <Reveal>
          <h2 id="faq-heading" className="font-display text-[clamp(24px,3vw,34px)] leading-[1.1] text-clay-800">
            The short answers.
          </h2>
          <Link
            to="/faq"
            className="mt-4 inline-block text-[13px] text-clay-600 underline decoration-hairline-light underline-offset-4 transition-colors hover:text-clay-800"
          >
            All questions
          </Link>
        </Reveal>
        <Reveal delay={0.05}>
          <Accordion type="single" collapsible className="border-t border-hairline-light">
            {shown.map((faq) => (
              <AccordionItem key={faq.id} tone="light" value={faq.id} trigger={faq.q}>
                {faq.a}
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
