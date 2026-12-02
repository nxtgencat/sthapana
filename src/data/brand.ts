/**
 * Brand and business constants.
 * Values taken from the reference storefront (admin/app.js). Business claims that the
 * reference presents as fact are kept; anything still unverified is marked DEMO.
 */
export const brand = {
  name: 'Srishti Artlier',
  devaName: 'सृष्टि',
  tagline: 'Where divinity meets art',
  introLine: 'Divine temple art, sculpted for your home.',
  description:
    '3D-printed temple sculptures and sacred art, inspired by Indian mythology and temple architecture.',
  currency: 'INR',
  locale: 'en-IN',
  phone: '+91 00000 00000',
  email: 'care@srishtiartlier.example',
  legal: {
    entity: 'Srishti Artlier',
    gstin: 'GSTIN to be added before launch',
    licence: 'Trade licence to be added before launch',
    address: 'Address to be added before launch',
  },
  /** Real shipping rules from the reference. */
  shipping: {
    freeThresholdPaise: 200_000,
    standardPaise: 9_900,
    expressPaise: 24_900,
    codFeePaise: 7_500,
    codLimitPaise: 1_000_000,
    dispatchDays: 2,
    standardDays: [5, 7] as [number, number],
    expressDays: [2, 4] as [number, number],
    promise: 'Shock-proof foam packing on every order',
    note: 'Insured pan-India delivery via Delhivery.',
    courier: 'Delhivery',
  },
  returns: {
    windowDays: 7,
    note: 'Unused pieces in original packing. Made-to-order and engraved pieces are excluded.',
  },
  support: {
    hours: 'Mon–Sat, 10am–6pm IST',
    responseLine: 'Typically replies in minutes.',
  },
  engraving: { maxChars: 24, feePaise: 0 },
  giftWrapFeePaise: 15_000,
  socials: [{ label: 'Instagram', href: 'https://www.instagram.com/srishtiartlier/' }],
  announcement: {
    text: 'Free standard delivery on orders ₹2,000+. Insured pan-India shipping.',
    linkLabel: 'How we ship',
    linkHref: '/shipping',
  },
  promos: ['Delhivery tracking on every order', '3D printed with fine temple detail'],
} as const

export const DEMO_NOTE = 'DEMO — placeholder copy, replace before launch.'
