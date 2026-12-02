import { describe, expect, it } from 'vitest'
import {
  addLine,
  applyCoupon,
  cartSubtotalPaise,
  cartUnits,
  codEligibility,
  engravingError,
  freeShippingRemainingPaise,
  giftWrapTotalPaise,
  gstFromInclusivePaise,
  lineTotalPaise,
  pruneLines,
  removeLine,
  shippingFor,
  updateQty,
  validateCoupon,
  type PricingCoupon,
  type PricingLine,
  type PricingProduct,
} from './pricing'

const product = (over: Partial<PricingProduct> = {}): PricingProduct => ({
  id: 'p1',
  name: 'Nataraja',
  slug: 'nataraja',
  pricePaise: 200_000,
  engravable: true,
  ...over,
})

const line = (over: Partial<PricingLine> = {}): PricingLine => ({
  productId: 'p1',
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
  it('sums resolved lines and ignores orphaned products', () => {
    const products = [product()]
    const lines = [line({ qty: 2 }), line({ productId: 'gone', qty: 4 })]
    expect(cartSubtotalPaise(lines, products)).toBe(400_000)
  })
  it('returns zero for an empty cart', () => {
    expect(cartSubtotalPaise([], [product()])).toBe(0)
  })
})

describe('cartUnits', () => {
  it('counts units for live products only', () => {
    expect(cartUnits([line({ qty: 3 }), line({ productId: 'gone', qty: 9 })], [product()], )).toBe(3)
  })
})

describe('giftWrapTotalPaise', () => {
  it('charges the fee once per wrapped unit', () => {
    const lines = [line({ qty: 2, giftWrap: true }), line({ giftWrap: false })]
    expect(giftWrapTotalPaise(lines, [product()], 15_000)).toBe(30_000)
  })
  it('ignores wrap on orphaned products', () => {
    expect(giftWrapTotalPaise([line({ productId: 'gone', giftWrap: true })], [product()], 15_000)).toBe(0)
  })
})

describe('applyCoupon', () => {
  const coupon: PricingCoupon = {
    code: 'SRISHTI10',
    kind: 'percent',
    value: 10,
    maxDiscountPaise: 50_000,
    minSubtotalPaise: 150_000,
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
    expect(applyCoupon(coupon, 100_000, '2026-01-01')).toBe(0)
  })
  it('never discounts past the subtotal', () => {
    const flat: PricingCoupon = {
      ...coupon,
      kind: 'flat',
      value: 500_000,
      maxDiscountPaise: null,
      minSubtotalPaise: 0,
    }
    expect(applyCoupon(flat, 100_000, '2026-01-01')).toBe(100_000)
  })
  it('honours a flat coupon value', () => {
    const flat: PricingCoupon = { ...coupon, kind: 'flat', value: 20_000 }
    expect(applyCoupon(flat, 250_000, '2026-01-01')).toBe(20_000)
  })
})

describe('validateCoupon', () => {
  const base: PricingCoupon = {
    code: 'SRISHTI10',
    kind: 'percent',
    value: 10,
    maxDiscountPaise: 50_000,
    minSubtotalPaise: 150_000,
    expiresAt: '2026-06-30',
    active: true,
    label: 'Festival',
  }
  it('accepts a valid coupon', () => {
    expect(validateCoupon(base, 250_000, '2026-01-01')).toEqual({ ok: true, code: 'SRISHTI10' })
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
    const result = validateCoupon(base, 100_000, '2026-01-01')
    expect(result).toMatchObject({ ok: false, reason: 'minimum', minSubtotalPaise: 150_000 })
    if (!result.ok) expect(result.message).toContain('more to use')
  })
})

describe('shippingFor', () => {
  const base = {
    thresholdPaise: 200_000,
    standardPaise: 9_900,
    expressPaise: 24_900,
  }
  it('is free at or above the threshold', () => {
    expect(shippingFor({ ...base, subtotalAfterDiscountPaise: 200_000, method: 'standard' })).toBe(0)
  })
  it('charges standard below the threshold', () => {
    expect(shippingFor({ ...base, subtotalAfterDiscountPaise: 100_000, method: 'standard' })).toBe(9_900)
  })
  it('charges express even above the threshold', () => {
    expect(shippingFor({ ...base, subtotalAfterDiscountPaise: 500_000, method: 'express' })).toBe(24_900)
  })
  it('never charges an empty cart', () => {
    expect(shippingFor({ ...base, subtotalAfterDiscountPaise: 0, method: 'standard' })).toBe(0)
  })
})

describe('freeShippingRemainingPaise', () => {
  it('returns the gap to free shipping', () => {
    expect(freeShippingRemainingPaise(99_900, 200_000)).toBe(100_100)
  })
  it('returns zero once reached', () => {
    expect(freeShippingRemainingPaise(400_000, 200_000)).toBe(0)
  })
})

describe('codEligibility', () => {
  it('allows COD under the limit for a serviceable pincode', () => {
    expect(codEligibility({ totalPaise: 500_000, limitPaise: 1_000_000, pincodeCod: true })).toEqual({
      ok: true,
    })
  })
  it('blocks COD over the limit', () => {
    expect(codEligibility({ totalPaise: 1_500_000, limitPaise: 1_000_000, pincodeCod: true })).toMatchObject({
      ok: false,
      reason: 'limit',
    })
  })
  it('blocks COD where the pincode is not cash-serviceable', () => {
    expect(codEligibility({ totalPaise: 500_000, limitPaise: 1_000_000, pincodeCod: false })).toMatchObject({
      ok: false,
      reason: 'pincode',
    })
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

describe('removed products and price changes', () => {
  it('reports lines whose product no longer exists', () => {
    const lines = [line(), line({ productId: 'gone', qty: 2 })]
    const pruned = pruneLines(lines, [product()])
    expect(pruned.removed).toHaveLength(1)
    expect(pruned.lines).toHaveLength(1)
  })

  it('reports a price change against the remembered price', () => {
    const pruned = pruneLines([line()], [product()], { p1: 180_000 })
    expect(pruned.changed).toHaveLength(1)
    expect(pruned.changed[0].unitPaise).toBe(200_000)
  })

  it('ignores a removed product entirely', () => {
    const pruned = pruneLines([{ productId: 'nope', qty: 1 }], [product()])
    expect(pruned.lines).toHaveLength(0)
    expect(pruned.removed).toHaveLength(1)
  })

  it('handles a very large price without rounding drift', () => {
    const expensive = product({ pricePaise: 9_999_900 })
    expect(cartSubtotalPaise([line({ qty: 3 })], [expensive])).toBe(29_999_700)
  })
})
