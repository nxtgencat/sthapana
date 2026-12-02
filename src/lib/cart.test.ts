import { describe, expect, it } from 'vitest'
import { addLine, cartSubtotalPaise, pruneLines, updateQty, type PricingProduct } from '@/lib/pricing'

const product: PricingProduct = {
  id: 'p1',
  name: 'Ayana Diya',
  slug: 'ayana-diya',
  engravable: true,
  variants: [
    { id: 'v1', finish: 'antique-brass', sizeLabel: '4 in', pricePaise: 89_900, stock: 5, weightGrams: 310 },
    { id: 'v2', finish: 'antique-brass', sizeLabel: '6 in', pricePaise: 115_000, stock: 2, weightGrams: 520 },
  ],
}

describe('cart edge cases', () => {
  it('keeps engraving apart from the plain line', () => {
    const lines = addLine([], { productId: 'p1', variantId: 'v1', qty: 1 })
    const withEngraving = addLine(lines, { productId: 'p1', variantId: 'v1', qty: 1, engraving: 'Om' })
    expect(withEngraving).toHaveLength(2)
    expect(cartSubtotalPaise(withEngraving, [product])).toBe(179_800)
  })

  it('clamps huge quantities to the cap', () => {
    const lines = addLine([], { productId: 'p1', variantId: 'v1', qty: 90 })
    expect(updateQty(lines, 0, 5000)[0].qty).toBe(99)
  })

  it('drops a line at zero quantity', () => {
    const lines = addLine([], { productId: 'p1', variantId: 'v1', qty: 1 })
    expect(updateQty(lines, 0, 0)).toHaveLength(0)
  })

  it('reports removed variants and price changes', () => {
    const lines = [
      { productId: 'p1', variantId: 'v1', qty: 1 },
      { productId: 'p1', variantId: 'gone', qty: 2 },
    ]
    const pruned = pruneLines(lines, [product], { v1: 80_000 })
    expect(pruned.removed).toHaveLength(1)
    expect(pruned.changed).toHaveLength(1)
    expect(pruned.changed[0].unitPaise).toBe(89_900)
  })

  it('ignores a removed product entirely', () => {
    const pruned = pruneLines([{ productId: 'nope', variantId: 'x', qty: 1 }], [product])
    expect(pruned.lines).toHaveLength(0)
    expect(pruned.removed).toHaveLength(1)
  })

  it('handles a very large price without rounding drift', () => {
    const expensive: PricingProduct = {
      ...product,
      variants: [{ ...product.variants[0], pricePaise: 9_999_900 }],
    }
    expect(cartSubtotalPaise([{ productId: 'p1', variantId: 'v1', qty: 3 }], [expensive])).toBe(29_999_700)
  })
})
