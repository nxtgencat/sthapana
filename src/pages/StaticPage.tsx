import { Link } from 'react-router'
import { brand } from '@/data/brand'

type Page = 'faq' | 'shipping' | 'returns' | 'care' | 'terms' | 'privacy' | 'help'

const copy: Record<Page, { title: string; lead: string; sections: { h: string; p: string }[] }> = {
  faq: {
    title: 'Questions',
    lead: 'The short answers, kept short.',
    sections: [
      {
        h: 'How is each piece made?',
        p: 'Modelled in three dimensions, printed at 0.2 mm resolution so the crown and ornament survive, then sanded, sealed and hand-finished in a warm bronze tone.',
      },
      {
        h: 'What does it feel like in the hand?',
        p: 'A printed resin body with a bronze finish. Warm to the touch, lighter than cast metal, and with a slight variation in tone between pieces.',
      },
      {
        h: 'How is it packed?',
        p: 'Sleeved, cushioned in a fitted insert and double-boxed. Loose parts travel separately. This is standard on every order, not an add-on.',
      },
      {
        h: 'Returns',
        p: `Unused pieces can be returned within ${brand.returns.windowDays} days in the original packing. Damaged pieces are replaced.`,
      },
      {
        h: 'Looking after it',
        p: 'Dust with a dry, soft cloth. Keep away from direct sun and standing water. Do not polish the recesses, they are darkened on purpose.',
      },
    ],
  },
  shipping: {
    title: 'Shipping and packing',
    lead: 'Fragile, by nature. Packed for it.',
    sections: [
      {
        h: 'Packing',
        p: 'Each object is sleeved, cushioned in a fitted insert and double-boxed. Loose parts are packed separately. This is standard on every order.',
      },
      {
        h: 'Dispatch',
        p: `In-stock pieces dispatch within ${brand.shipping.dispatchDays} working days. Made-to-order pieces take four to six working days.`,
      },
      {
        h: 'Delivery',
        p: `Standard delivery is ${brand.shipping.standardDays[0]}–${brand.shipping.standardDays[1]} working days. Express is ${brand.shipping.expressDays[0]}–${brand.shipping.expressDays[1]} working days where available.`,
      },
      {
        h: 'Charges',
        p: `Standard shipping is free over ₹2,000. Below that it is ₹99. Express is ₹249. Cash on delivery carries a ₹75 fee and is limited to ₹10,000 per order.`,
      },
    ],
  },
  returns: {
    title: 'Returns',
    lead: 'If it arrives wrong, we replace it.',
    sections: [
      {
        h: 'Damaged on arrival',
        p: `Photograph the outer carton and the object within 48 hours and write to ${brand.email}. We replace damaged pieces.`,
      },
      {
        h: 'Change of mind',
        p: `Unused pieces in the original packing can be returned within ${brand.returns.windowDays} days. Made-to-order pieces are excluded.`,
      },
      {
        h: 'Refunds',
        p: 'Refunds return to the original payment method within five to seven working days of the piece reaching us.',
      },
    ],
  },
  care: {
    title: 'Care',
    lead: 'A dry cloth goes a long way.',
    sections: [
      {
        h: 'Placement',
        p: 'Keep pieces out of direct sun and away from water. A shelf at chest height, clear of a doorway swing, is kind to a lamp.',
      },
      {
        h: 'Cleaning',
        p: 'Dust with a dry, soft cloth. Do not use water on the finish. Do not polish the recesses, they are darkened on purpose.',
      },
      {
        h: 'Moving',
        p: 'Carry a piece by its base, never by a crown or a raised arm. Lift a temple miniature from the plinth, not the roof.',
      },
    ],
  },
  terms: {
    title: 'Terms',
    lead: 'The terms this store runs on.',
    sections: [
      {
        h: 'Prices',
        p: 'All prices are in Indian rupees and include GST. Prices may change without notice; the price at the time of order is what applies.',
      },
      {
        h: 'Orders',
        p: 'An order is confirmed when payment is authorised. We may cancel and refund an order if a piece is out of stock or a delivery address is not serviceable.',
      },
      {
        h: 'Contact',
        p: `Questions about these terms go to ${brand.email}.`,
      },
    ],
  },
  privacy: {
    title: 'Privacy',
    lead: 'What this store keeps, and where.',
    sections: [
      {
        h: 'What is stored',
        p: 'Cart lines, addresses and orders are stored in this browser only. Nothing is transmitted to a server in this build.',
      },
      {
        h: 'Payment details',
        p: 'No card number or UPI handle is stored after an order is placed.',
      },
      {
        h: 'Contact',
        p: `For anything about your data, write to ${brand.email}.`,
      },
    ],
  },
  help: {
    title: 'Help',
    lead: 'Where to look first.',
    sections: [
      {
        h: 'An order',
        p: 'Open your account, then Orders. Each order has a status timeline and the packed items.',
      },
      {
        h: 'A damaged piece',
        p: 'See Returns for the photographs we need.',
      },
      {
        h: 'A question about a finish',
        p: `Write to ${brand.email} with the piece name and what you are considering.`,
      },
    ],
  },
}

export default function StaticPage({ page }: { page: Page }) {
  const entry = copy[page]
  return (
    <div className="bg-white">
      <div className="container-page max-w-3xl py-14 md:py-20">
        <p className="text-[12px] font-medium text-kumkum-500">{brand.name}</p>
        <h1 className="mt-2 font-display text-[clamp(32px,4.6vw,52px)] leading-[1.05] text-clay-800">
          {entry.title}
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-clay-600">{entry.lead}</p>
        <hr className="gold-rule my-10" />
        <div className="space-y-9">
          {entry.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-display text-[21px] text-clay-800">{s.h}</h2>
              <p className="mt-2 max-w-xl text-[14px] leading-[1.75] text-clay-600">{s.p}</p>
            </section>
          ))}
        </div>
        <p className="mt-12 border-t border-hairline-light pt-6 text-[12.5px] text-clay-600">
          Something not answered here?{' '}
          <Link to="/contact" className="font-medium text-kumkum-500 underline decoration-kumkum-500/30 underline-offset-2 hover:decoration-kumkum-500">
            Contact the studio
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
