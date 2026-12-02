import type { Coupon, Faq, Pincode } from '../schemas'

/** Real coupons from the reference storefront. */
export const coupons: Coupon[] = [
  {
    code: 'SRISHTI10',
    kind: 'percent',
    value: 10,
    maxDiscountPaise: null,
    minSubtotalPaise: 150_000,
    expiresAt: '2027-12-31',
    active: true,
    label: '10% off on orders over ₹1,500',
  },
  {
    code: 'MANDIR200',
    kind: 'flat',
    value: 20_000,
    maxDiscountPaise: null,
    minSubtotalPaise: 150_000,
    expiresAt: '2027-12-31',
    active: true,
    label: '₹200 off on orders over ₹1,500',
  },
  {
    code: 'FESTIVE15',
    kind: 'percent',
    value: 15,
    maxDiscountPaise: 150_000,
    minSubtotalPaise: 250_000,
    expiresAt: '2027-12-31',
    active: true,
    label: '15% off on orders over ₹2,500',
  },
]

export const pincodes: Pincode[] = [
  { pincode: '400001', city: 'Mumbai', state: 'Maharashtra', express: true, cod: true, etaStandardDays: 3, etaExpressDays: 2 },
  { pincode: '400050', city: 'Mumbai', state: 'Maharashtra', express: true, cod: true, etaStandardDays: 3, etaExpressDays: 2 },
  { pincode: '560001', city: 'Bengaluru', state: 'Karnataka', express: true, cod: true, etaStandardDays: 4, etaExpressDays: 2 },
  { pincode: '560034', city: 'Bengaluru', state: 'Karnataka', express: true, cod: true, etaStandardDays: 4, etaExpressDays: 2 },
  { pincode: '560041', city: 'Bengaluru', state: 'Karnataka', express: true, cod: true, etaStandardDays: 4, etaExpressDays: 2 },
  { pincode: '560095', city: 'Bengaluru', state: 'Karnataka', express: false, cod: true, etaStandardDays: 5, etaExpressDays: null },
  { pincode: '110001', city: 'New Delhi', state: 'Delhi', express: true, cod: true, etaStandardDays: 4, etaExpressDays: 2 },
  { pincode: '110016', city: 'New Delhi', state: 'Delhi', express: false, cod: true, etaStandardDays: 5, etaExpressDays: null },
  { pincode: '600001', city: 'Chennai', state: 'Tamil Nadu', express: true, cod: true, etaStandardDays: 5, etaExpressDays: 3 },
  { pincode: '500001', city: 'Hyderabad', state: 'Telangana', express: true, cod: true, etaStandardDays: 4, etaExpressDays: 2 },
  { pincode: '700001', city: 'Kolkata', state: 'West Bengal', express: false, cod: true, etaStandardDays: 6, etaExpressDays: null },
  { pincode: '411001', city: 'Pune', state: 'Maharashtra', express: true, cod: true, etaStandardDays: 4, etaExpressDays: 2 },
  { pincode: '380001', city: 'Ahmedabad', state: 'Gujarat', express: false, cod: true, etaStandardDays: 5, etaExpressDays: null },
  { pincode: '302001', city: 'Jaipur', state: 'Rajasthan', express: false, cod: true, etaStandardDays: 6, etaExpressDays: null },
  { pincode: '682001', city: 'Kochi', state: 'Kerala', express: false, cod: true, etaStandardDays: 6, etaExpressDays: null },
  { pincode: '226001', city: 'Lucknow', state: 'Uttar Pradesh', express: false, cod: false, etaStandardDays: 6, etaExpressDays: null },
  { pincode: '781001', city: 'Guwahati', state: 'Assam', express: false, cod: true, etaStandardDays: 7, etaExpressDays: null },
]

export const faqs: Faq[] = [
  {
    id: 'detail',
    q: 'How fine is the temple detail?',
    a: 'Each piece is 3D printed at fine resolution so crowns, ornaments and carved bases survive in the final sculpture. Every piece is inspected by hand before it is packed.',
  },
  {
    id: 'material',
    q: 'What is it made of?',
    a: 'Printed resin, hand-finished in a warm bronze tone. There is a small variation in tone between pieces, which is expected.',
  },
  {
    id: 'shipping',
    q: 'How does shipping work?',
    a: 'Packed in shock-proof protective foam and shipped via Delhivery with a live waybill number. Free standard delivery on orders of ₹2,000 and above.',
  },
  {
    id: 'damaged',
    q: 'What if it arrives damaged?',
    a: 'Photograph the outer carton and the piece within 48 hours and write to us. We replace damaged pieces.',
  },
  {
    id: 'dispatch',
    q: 'How long before it ships?',
    a: 'Dispatched within 2–3 business days. Delhivery Standard arrives in 5–7 days; Express Air in 2–4 days.',
  },
]
