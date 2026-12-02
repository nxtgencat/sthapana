import { Link } from 'react-router'
import { brand } from '@/data/brand'

type Page = 'faq' | 'shipping' | 'returns' | 'care' | 'contact' | 'terms' | 'privacy' | 'help'

const copy: Record<Page, { title: string; lead: string; sections: { h: string; p: string }[] }> = {
  faq: {
    title: 'Questions',
    lead: 'The short answers, kept short.',
    sections: [
      { h: 'Packing', p: 'Every order is double-boxed, cushioned and sealed by hand. See Shipping and packing for the details.' },
      { h: 'Finishes', p: 'Four finishes across the range: Antique Brass, Matte Obsidian, Ivory Stone and Rosewood. Each product page shows the finish names and how they read in low light.' },
      { h: 'Engraving', p: 'Engraving is offered on marked pieces, up to 24 characters. The plate preview shows exactly what will be cut.' },
      { h: 'Returns', p: `Unused, unengraved pieces can be returned within ${brand.returns.windowDays} days in the original packing. Damaged pieces are replaced.` },
      { h: 'Gifting', p: 'Add a message and a wrap at checkout. Choose "hide prices" and the enclosed invoice omits the amounts.' },
    ],
  },
  shipping: {
    title: 'Shipping and packing',
    lead: 'Fragile, by nature. Packed for it.',
    sections: [
      { h: 'Packing', p: 'Each object is sleeved, cushioned in a fitted insert and double-boxed. Loose parts are packed separately. This is standard on every order.' },
      { h: 'Dispatch', p: `In-stock pieces dispatch within ${brand.shipping.dispatchDays} working days. Made-to-order and engraved pieces take four to six working days.` },
      { h: 'Delivery', p: `Standard delivery is ${brand.shipping.standardDays[0]}–${brand.shipping.standardDays[1]} working days. Express is ${brand.shipping.expressDays[0]}–${brand.shipping.expressDays[1]} working days where available.` },
      { h: 'Charges', p: `Standard shipping is free over ₹2,999. Below that it is ₹99. Express is ₹249. Cash on delivery carries a ₹75 fee and is limited to ₹10,000 per order.` },
    ],
  },
  returns: {
    title: 'Returns',
    lead: 'If it arrives wrong, we replace it.',
    sections: [
      { h: 'Damaged on arrival', p: 'Photograph the outer carton and the object within 48 hours and write to care@sthapana.example. We replace damaged pieces.' },
      { h: 'Change of mind', p: `Unused pieces in the original packing can be returned within ${brand.returns.windowDays} days. Engraved and made-to-order pieces are excluded.` },
      { h: 'Refunds', p: 'Refunds return to the original payment method within five to seven working days of the piece reaching us.' },
    ],
  },
  care: {
    title: 'Care',
    lead: 'A dry cloth goes a long way.',
    sections: [
      { h: 'Placement', p: 'Keep pieces out of direct sun and away from water. A shelf at chest height, clear of a doorway swing, is kind to a lamp.' },
      { h: 'Cleaning', p: 'Dust with a dry, soft cloth. Do not use water on stone or wood finishes. Do not polish the inside of a bell.' },
      { h: 'Flame', p: 'Use a cotton wick. Let the wax cool fully before lifting a diya. Never leave a flame unattended.' },
      { h: 'Moving', p: 'Carry a lamp by its base, never by the drip plate. For a miniature shrine, lift it from the plinth, not the roof.' },
    ],
  },
  contact: {
    title: 'Contact',
    lead: 'Write to a person.',
    sections: [
      { h: 'Care', p: `${brand.email} · ${brand.support.hours}. ${brand.support.responseLine}` },
      { h: 'Orders', p: 'Have the order id ready. It begins STH- and appears in your account under Orders.' },
      { h: 'Studio', p: 'Visits are by appointment. Address to be added before launch.' },
    ],
  },
  terms: {
    title: 'Terms',
    lead: 'Placeholder terms for the demo build.',
    sections: [
      { h: 'DEMO', p: 'These terms are placeholder copy. The client must supply reviewed terms before launch, including the registered entity, jurisdiction and dispute process.' },
      { h: 'Prices', p: 'All prices are in Indian rupees and include GST. Prices may change without notice; the price at the time of order is what applies.' },
    ],
  },
  privacy: {
    title: 'Privacy',
    lead: 'Placeholder privacy copy for the demo build.',
    sections: [
      { h: 'DEMO', p: 'This is placeholder copy. The client must supply a reviewed privacy policy before launch, including data retention and the grievance officer.' },
      { h: 'What this demo stores', p: 'This build stores cart lines, a demo session, addresses and orders in your browser only. Nothing is transmitted to a server.' },
    ],
  },
  help: {
    title: 'Help',
    lead: 'Where to look first.',
    sections: [
      { h: 'An order', p: 'Open your account, then Orders. Each order has a status timeline and the packed items.' },
      { h: 'A damaged piece', p: 'See Returns for the photographs we need.' },
      { h: 'A finish question', p: 'Write to care@sthapana.example with the piece name and the finish you are considering.' },
    ],
  },
}

export default function StaticPage({ page }: { page: Page }) {
  const entry = copy[page]
  return (
    <div className="pt-[68px]">
      <div className="container-page max-w-3xl py-16 md:py-24">
        <p className="text-[12px] text-gold-500">{brand.name}</p>
        <h1 className="mt-3 font-display text-[clamp(34px,5vw,56px)] leading-[1.05] text-bone">{entry.title}</h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-bone-muted">{entry.lead}</p>
        <hr className="gold-rule my-12" />
        <div className="space-y-10">
          {entry.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-display text-[22px] text-bone">{s.h}</h2>
              <p className="mt-2 max-w-xl text-[14.5px] leading-[1.75] text-bone-muted">{s.p}</p>
            </section>
          ))}
        </div>
        <p className="mt-14 border-t border-hairline-dark pt-6 text-[12px] text-bone-muted/80">
          DEMO, placeholder copy. Confirm every business claim before launch.{' '}
          <Link to="/contact" className="text-gold-300 underline decoration-gold-500/40 underline-offset-4">
            Contact the studio
          </Link>
        </p>
      </div>
    </div>
  )
}
