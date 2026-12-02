import { describe, expect, it } from 'vitest'
import {
  addLine,
  applyCoupon,
  cartSubtotalPaise,
  cartWeightGrams,
  codEligibility,
  engravingError,
  freeShippingRemainingPaise,
  giftWrapTotalPaise,
  gstFromInclusivePaise,
  lineTotalPaise,
  removeLine,
  pruneLines,
  shippingFor,
  updateQty,
  validateCoupon,
  type PricingLine,
  type PricingProduct,
} from './pricing'

const product = (over: Partial<PricingProduct> = {}): PricingProduct => ({
  id: 'p1',
  name: 'Brass Diya',
  slug: 'brass-diya',
  variants: [
    {
      id: 'v1',
      finish: 'antique-brass',
      sizeLabel: '4 in',
      pricePaise: 129_900,
      stock: 5,
      weightGrams: 320,
    },
    {
      id: 'v2',
      finish: 'matte-obsidian',
      sizeLabel: '6 in',
      pricePaise: 249_900,
      stock: 0,
      weightGrams: 640,
    },
  ],
  engravable: true,
  ...over,
})

const line = (over: Partial<PricingLine> = {}): PricingLine => ({
  productId: 'p1',
  variantId: 'v1',
  qty: 1,
  ...over,
})

describe('lineTotalPaise', () => {
  it('multiplies unit price by quantity in integer paise', () => {
    expect(lineTotalPaise(129_900, 3)).toBe(389_700)
  })
  it('returns zero for non-positive quantity', () => {
    expect(lineTotalPaise(129_900, 0)).toBe(0)
    expect(lineTotalPaise(129_900, -2)).toBe(0)
  })
})

describe('cartSubtotalPaise', () => {
  it('sums resolved lines and ignores orphaned variants', () => {
    const products = [product()]
    const lines = [line({ qty: 2 }), line({ variantId: 'gone', qty: 4 })]
    expect(cartSubtotalPaise(lines, products)).toBe(259_800)
  })
  it('returns zero for an empty cart', () => {
    expect(cartSubtotalPaise([], [product()])).toBe(0)
  })
})

describe('giftWrapTotalPaise', () => {
  it('charges the fee once per wrapped unit', () => {
    const lines = [line({ qty: 2, giftWrap: true }), line({ giftWrap: false })]
    expect(giftWrapTotalPaise(lines, [product()], 15_000)).toBe(30_000)
  })
  it('ignores wrap on orphaned variants', () => {
    expect(giftWrapTotalPaise([line({ variantId: 'gone', giftWrap: true })], [product()], 15_000)).toBe(0)
  })
})

describe('applyCoupon', () => {
  const coupon = {
    code: 'SHUBH10',
    kind: 'percent' as const,
    value: 10,
    maxDiscountPaise: 50_000,
    minSubtotalPaise: 199_900,
    expiresAt: null,
    active: true,
    label: 'Festival',
  }
  it('applies percentage under the cap', () => {
    expect(applyCoupon(coupon, 250_000, '2026-01-01')).toBe(25_000)
  })
  it('caps the discount', () => {
    expect(applyCoupon(coupon, 900_000, '2026-01-01')).toBe(50_000)
  })
  it('returns zero under the minimum', () => {
    expect(applyCoupon(coupon, 150_000, '2026-01-01')).toBe(0)
  })
  it('never discounts past the subtotal', () => {
    const flat = {
      ...coupon,
      kind: 'flat' as const,
      value: 500_000,
      maxDiscountPaise: null,
      minSubtotalPaise: 0,
    }
    expect(applyCoupon(flat, 100_000, '2026-01-01')).toBe(100_000)
  })
  it('honours a flat coupon value', () => {
    const flat = { ...coupon, kind: 'flat' as const, value: 25_000 }
    expect(applyCoupon(flat, 250_000, '2026-01-01')).toBe(25_000)
  })
})

describe('validateCoupon', () => {
  const base = {
    code: 'SHUBH10',
    kind: 'percent' as const,
    value: 10,
    maxDiscountPaise: 50_000,
    minSubtotalPaise: 199_900,
    expiresAt: '2026-06-30',
    active: true,
    label: 'Festival',
  }
  it('accepts a valid coupon', () => {
    expect(validateCoupon(base, 250_000, '2026-01-01')).toEqual({ ok: true, code: 'SHUBH10' })
  })
  it('rejects an inactive coupon', () => {
    expect(validateCoupon({ ...base, active: false }, 250_000, '2026-01-01')).toMatchObject({
      ok: false,
      reason: 'invalid',
    })
  })
  it('rejects an expired coupon', () => {
    expect(validateCoupon(base, 250_000, '2026-09-01')).toMatchObject({
      ok: false,
      reason: 'expired',
    })
  })
  it('rejects below the minimum with a message naming the gap', () => {
    const result = validateCoupon(base, 120_000, '2026-01-01')
    expect(result).toMatchObject({ ok: false, reason: 'minimum', minSubtotalPaise: 199_900 })
    if (!result.ok) expect(result.message).toContain('more to use')
  })
})

describe('shippingFor', () => {
  it('is free at or above the threshold', () => {
    expect(
      shippingFor({ subtotalAfterDiscountPaise: 299_900, method: 'standard', thresholdPaise: 299_900, standardPaise: 9_900, expressPaise: 24_900 }),
    ).toBe(0)
  })
  it('charges standard below the threshold', () => {
    expect(
      shippingFor({ subtotalAfterDiscountPaise: 100_000, method: 'standard', thresholdPaise: 299_900, standardPaise: 9_900, expressPaise: 24_900 }),
    ).toBe(9_900)
  })
  it('charges express even above the threshold', () => {
    expect(
      shippingFor({ subtotalAfterDiscountPaise: 500_000, method: 'express', thresholdPaise: 299_900, standardPaise: 9_900, expressPaise: 24_900 }),
    ).toBe(24_900)
  })
  it('never charges an empty cart', () => {
    expect(
      shippingFor({ subtotalAfterDiscountPaise: 0, method: 'standard', thresholdPaise: 299_900, standardPaise: 9_900, expressPaise: 24_900 }),
    ).toBe(0)
  })
})

describe('freeShippingRemainingPaise', () => {
  it('returns the gap to free shipping', () => {
    expect(freeShippingRemainingPaise(199_900, 299_900)).toBe(100_000)
  })
  it('returns zero once reached', () => {
    expect(freeShippingRemainingPaise(400_000, 299_900)).toBe(0)
  })
})

describe('codEligibility', () => {
  it('allows COD under the limit for a serviceable pincode', () => {
    expect(codEligibility({ totalPaise: 500_000, limitPaise: 1_000_000, pincodeCod: true })).toEqual({ ok: true })
  })
  it('blocks COD over the limit', () => {
    expect(codEligibility({ totalPaise: 1_500_000, limitPaise: 1_000_000, pincodeCod: true })).toMatchObject({ ok: false, reason: 'limit' })
  })
  it('blocks COD where the pincode is not cash-serviceable', () => {
    expect(codEligibility({ totalPaise: 500_000, limitPaise: 1_000_000, pincodeCod: false })).toMatchObject({ ok: false, reason: 'pincode' })
  })
})

describe('gstFromInclusivePaise', () => {
  it('extracts 5% GST from a GST-inclusive total', () => {
    expect(gstFromInclusivePaise(105_000, 0.05)).toBe(5_000)
  })
  it('extracts 18% GST from an inclusive total', () => {
    expect(gstFromInclusivePaise(118_000, 0.18)).toBe(18_000)
  })
  it('returns zero for zero', () => {
    expect(gstFromInclusivePaise(0, 0.05)).toBe(0)
  })
})

describe('engravingError', () => {
  it('accepts empty', () => {
    expect(engravingError('')).toBeNull()
  })
  it('accepts 24 characters', () => {
    expect(engravingError('A'.repeat(24))).toBeNull()
  })
  it('rejects 25 characters', () => {
    expect(engravingError('A'.repeat(25))).toContain('24')
  })
})

describe('cart line operations', () => {
  it('adds a new line and merges an identical one', () => {
    const once = addLine([], line({ qty: 1 }))
    expect(once).toHaveLength(1)
    const twice = addLine(once, line({ qty: 2 }))
    expect(twice).toHaveLength(1)
    expect(twice[0].qty).toBe(3)
  })
  it('keeps lines with different engravings apart', () => {
    const a = addLine([], line({ engraving: 'Om' }))
    const b = addLine(a, line({ engraving: 'Shanti' }))
    expect(b).toHaveLength(2)
  })
  it('clamps quantity to 99', () => {
    const a = addLine([], line({ qty: 98 }))
    expect(addLine(a, line({ qty: 5 }))[0].qty).toBe(99)
  })
  it('updates quantity and drops at zero', () => {
    const a = addLine([], line({ qty: 2 }))
    expect(updateQty(a, 0, 5)[0].qty).toBe(5)
    expect(updateQty(a, 0, 0)).toHaveLength(0)
  })
  it('removes a line by index', () => {
    const lines = [line({ engraving: 'One' }), line({ engraving: 'Two' })]
    expect(removeLine(lines, 0)).toHaveLength(1)
    expect(removeLine(lines, 0)[0].engraving).toBe('Two')
  })
})

describe('cartWeightGrams', () => {
  it('sums resolved weights', () => {
    expect(cartWeightGrams([line({ qty: 3 })], [product()])).toBe(960)
  })
  it('ignores orphaned variants', () => {
    expect(cartWeightGrams([line({ variantId: 'gone', qty: 3 })], [product()])).toBe(0)
  })
})

describe('removed variants and price changes', () => {
  it('reports lines whose variant no longer exists', () => {
    const lines = [line(), line({ variantId: 'gone' })]
    const { removed } = pruneLines(lines, [product()])
    expect(removed).toHaveLength(1)
  })
})
