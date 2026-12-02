/**
 * Brand and business constants.
 * DEMO — every figure here is a placeholder the client must confirm before launch.
 */
export const brand = {
  name: 'Sthapana',
  devaName: 'स्थापना',
  tagline: 'Objects for the quiet hour',
  introLine: 'Made in three dimensions. Finished by hand.',
  description:
    'Devotional objects designed in 3D, printed, and finished by hand for the home mandir.',
  currency: 'INR',
  locale: 'en-IN',
  phone: '+91 00000 00000',
  email: 'care@sthapana.example',
  /**
   * DEMO — replace with the client's registered entity and licence details.
   */
  legal: {
    entity: 'Sthapana Studio (demo entity)',
    gstin: 'GSTIN to be added before launch',
    licence: 'Trade licence to be added before launch',
    address: 'Address to be added before launch',
  },
  /** DEMO — confirm with the client. */
  shipping: {
    freeThresholdPaise: 299_900,
    standardPaise: 9_900,
    expressPaise: 24_900,
    codFeePaise: 7_500,
    codLimitPaise: 1_000_000,
    dispatchDays: 2,
    standardDays: [4, 7] as [number, number],
    expressDays: [2, 3] as [number, number],
    promise: 'Fragile-safe packing on every order',
    note: 'Double-boxed, cushioned and sealed by hand.',
  },
  /** DEMO — confirm with the client. */
  returns: {
    windowDays: 7,
    note: 'Unused pieces in original packing. Made-to-order and engraved pieces are excluded.',
  },
  /** DEMO — confirm with the client. */
  support: {
    hours: 'Mon–Sat, 10am–6pm IST',
    responseLine: 'We reply within one working day.',
  },
  engraving: {
    maxChars: 24,
    feePaise: 0,
  },
  giftWrapFeePaise: 15_000,
  socials: [
    { label: 'Instagram', href: '#' },
    { label: 'Pinterest', href: '#' },
  ],
  announcement: {
    text: 'Fragile-safe packing on every order. Free shipping over ₹2,999.',
    linkLabel: 'How we pack',
    linkHref: '/shipping',
  },
  promos: ['UPI and COD available', 'Engraving available on marked pieces'],
} as const

export const DEMO_NOTE = 'DEMO — placeholder copy, replace before launch.'
