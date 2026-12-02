/**
 * Money math. Everything is integer paise. No floats touch a total.
 * These functions are pure so the UI, cart and checkout cannot disagree.
 */

export interface PricingVariant {
  id: string
  finish: string
  sizeLabel: string
  pricePaise: number
  stock: number
  weightGrams: number
}

export interface PricingProduct {
  id: string
  name: string
  slug: string
  variants: PricingVariant[]
  engravable: boolean
}

export interface PricingLine {
  productId: string
  variantId: string
  qty: number
  engraving?: string
  giftWrap?: boolean
}

export interface PricingCoupon {
  code: string
  kind: 'percent' | 'flat'
  value: number
  maxDiscountPaise: number | null
  minSubtotalPaise: number
  expiresAt: string | null
  active: boolean
  label: string
}

export const MAX_QTY = 99

export function lineTotalPaise(unitPricePaise: number, qty: number): number {
  if (qty <= 0) return 0
  return Math.round(unitPricePaise) * Math.floor(qty)
}

function resolve(line: PricingLine, products: PricingProduct[]) {
  const product = products.find((p) => p.id === line.productId)
  if (!product) return null
  const variant = product.variants.find((v) => v.id === line.variantId)
  if (!variant) return null
  return { product, variant }
}

export function cartSubtotalPaise(lines: PricingLine[], products: PricingProduct[]): number {
  return lines.reduce((sum, line) => {
    const hit = resolve(line, products)
    if (!hit) return sum
    return sum + lineTotalPaise(hit.variant.pricePaise, Math.min(line.qty, MAX_QTY))
  }, 0)
}

export function cartWeightGrams(lines: PricingLine[], products: PricingProduct[]): number {
  return lines.reduce((sum, line) => {
    const hit = resolve(line, products)
    if (!hit) return sum
    return sum + hit.variant.weightGrams * Math.min(line.qty, MAX_QTY)
  }, 0)
}

/** Wrap is charged per wrapped unit, and only for lines that still resolve. */
export function giftWrapTotalPaise(
  lines: PricingLine[],
  products: PricingProduct[],
  feePaise: number,
): number {
  return lines.reduce((sum, line) => {
    if (!line.giftWrap) return sum
    if (!resolve(line, products)) return sum
    const qty = Math.max(0, Math.min(Math.floor(line.qty), MAX_QTY))
    return sum + qty * feePaise
  }, 0)
}

export function applyCoupon(coupon: PricingCoupon, subtotalPaise: number, nowIso: string): number {
  if (!coupon.active) return 0
  if (coupon.expiresAt && new Date(nowIso) > new Date(coupon.expiresAt)) return 0
  if (subtotalPaise < coupon.minSubtotalPaise) return 0
  let discount: number
  if (coupon.kind === 'percent') {
    discount = Math.round((subtotalPaise * coupon.value) / 100)
  } else {
    discount = coupon.value
  }
  if (coupon.maxDiscountPaise !== null) {
    discount = Math.min(discount, coupon.maxDiscountPaise)
  }
  return Math.max(0, Math.min(discount, subtotalPaise))
}

export type CouponResult =
  | { ok: true; code: string }
  | { ok: false; reason: 'invalid' | 'expired' | 'minimum' | 'inactive'; message: string; minSubtotalPaise?: number }

export function validateCoupon(
  coupon: PricingCoupon,
  subtotalPaise: number,
  nowIso: string,
  formatMoney: (paise: number) => string = (p) => `₹${(p / 100).toLocaleString('en-IN')}`,
): CouponResult {
  if (!coupon.active) {
    return { ok: false, reason: 'invalid', message: 'This code is not valid.' }
  }
  if (coupon.expiresAt && new Date(nowIso) > new Date(coupon.expiresAt)) {
    return { ok: false, reason: 'expired', message: 'This code has expired.' }
  }
  if (subtotalPaise < coupon.minSubtotalPaise) {
    const gap = coupon.minSubtotalPaise - subtotalPaise
    return {
      ok: false,
      reason: 'minimum',
      message: `Add ${formatMoney(gap)} more to use ${coupon.code}.`,
      minSubtotalPaise: coupon.minSubtotalPaise,
    }
  }
  return { ok: true, code: coupon.code }
}

export function shippingFor(input: {
  subtotalAfterDiscountPaise: number
  method: 'standard' | 'express'
  thresholdPaise: number
  standardPaise: number
  expressPaise: number
}): number {
  const { subtotalAfterDiscountPaise, method, thresholdPaise, standardPaise, expressPaise } = input
  if (subtotalAfterDiscountPaise <= 0) return 0
  if (method === 'express') return expressPaise
  return subtotalAfterDiscountPaise >= thresholdPaise ? 0 : standardPaise
}

export function freeShippingRemainingPaise(subtotalPaise: number, thresholdPaise: number): number {
  return Math.max(0, thresholdPaise - subtotalPaise)
}

export function gstFromInclusivePaise(totalPaise: number, rate: number): number {
  if (totalPaise <= 0) return 0
  return Math.round((totalPaise * rate) / (1 + rate))
}

export type CodResult = { ok: true } | { ok: false; reason: 'limit' | 'pincode'; message: string }

export function codEligibility(input: {
  totalPaise: number
  limitPaise: number
  pincodeCod: boolean
}): CodResult {
  if (!input.pincodeCod) {
    return { ok: false, reason: 'pincode', message: 'Cash on delivery is not available at this pincode.' }
  }
  if (input.totalPaise > input.limitPaise) {
    return { ok: false, reason: 'limit', message: 'Cash on delivery is limited to ₹10,000 per order.' }
  }
  return { ok: true }
}

export function engravingError(value: string, max = 24): string | null {
  if (!value) return null
  if (value.length > max) return `Up to ${max} characters`
  return null
}

function sameLine(a: PricingLine, b: PricingLine): boolean {
  return (
    a.productId === b.productId &&
    a.variantId === b.variantId &&
    (a.engraving ?? '') === (b.engraving ?? '') &&
    Boolean(a.giftWrap) === Boolean(b.giftWrap)
  )
}

export function addLine(lines: PricingLine[], next: PricingLine): PricingLine[] {
  const index = lines.findIndex((l) => sameLine(l, next))
  if (index === -1) {
    return [...lines, { ...next, qty: Math.min(Math.max(next.qty, 1), MAX_QTY) }]
  }
  const copy = [...lines]
  copy[index] = { ...copy[index], qty: Math.min(copy[index].qty + next.qty, MAX_QTY) }
  return copy
}

export function updateQty(lines: PricingLine[], index: number, qty: number): PricingLine[] {
  if (qty <= 0) return lines.filter((_, i) => i !== index)
  return lines.map((l, i) => (i === index ? { ...l, qty: Math.min(qty, MAX_QTY) } : l))
}

export function removeLine(lines: PricingLine[], index: number): PricingLine[] {
  return lines.filter((_, i) => i !== index)
}

export interface PrunedCart {
  lines: PricingLine[]
  removed: PricingLine[]
  changed: { line: PricingLine; previousUnitPaise: number; unitPaise: number }[]
}

/**
 * Drops lines whose product or variant disappeared and reports price drift
 * so checkout can warn before taking money.
 */
export function pruneLines(
  lines: PricingLine[],
  products: PricingProduct[],
  previousPrices?: Record<string, number>,
): PrunedCart {
  const kept: PricingLine[] = []
  const removed: PricingLine[] = []
  const changed: PrunedCart['changed'] = []
  for (const line of lines) {
    const hit = resolve(line, products)
    if (!hit) {
      removed.push(line)
      continue
    }
    kept.push(line)
    const before = previousPrices?.[line.variantId]
    if (before !== undefined && before !== hit.variant.pricePaise) {
      changed.push({ line, previousUnitPaise: before, unitPaise: hit.variant.pricePaise })
    }
  }
  return { lines: kept, removed, changed }
}
