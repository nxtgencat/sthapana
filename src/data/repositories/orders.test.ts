import { beforeEach, describe, expect, it } from 'vitest'
import type { Order } from '@/data/schemas'
import { placeOrder, type PlaceOrderInput } from './orders'
import { db } from '../seed'

const address = {
  id: 'addr-1',
  label: 'Home',
  name: 'Ananya Rao',
  phone: '9876543210',
  line1: '14 Shanti Nivas',
  line2: '',
  city: 'Bengaluru',
  state: 'Karnataka',
  pincode: '560001',
  gstin: '',
  isDefault: true,
}

function baseInput(overrides: Partial<PlaceOrderInput> = {}): PlaceOrderInput {
  return {
    clientKey: 'ck-test-1',
    items: [
      {
        productId: 'diya-ayana',
        variantId: 'diya-ayana-antique-brass-4',
        name: 'Ayana Diya',
        sizeLabel: '4 in',
        finishLabel: 'Antique Brass',
        qty: 1,
        unitPricePaise: 89_900,
        lineTotalPaise: 89_900,
      },
    ],
    address,
    contact: { name: 'Ananya Rao', phone: '9876543210' },
    delivery: { method: 'standard', label: 'Standard', windowLabel: '4–7 days', feePaise: 9_900 },
    gift: { wrap: false, message: '', hidePrices: false },
    amounts: {
      subtotalPaise: 89_900,
      discountPaise: 0,
      giftWrapPaise: 0,
      shippingPaise: 9_900,
      codFeePaise: 0,
      totalPaise: 99_800,
      gstIncludedPaise: 4_752,
    },
    couponCode: null,
    payment: { method: 'upi', label: 'UPI', reference: 'UPI-TEST' },
    subtotalPaise: 89_900,
    method: 'standard',
    pincodeCod: true,
    codLimitPaise: 1_000_000,
    ...overrides,
  }
}

describe('placeOrder', () => {
  beforeEach(() => {
    db.reset()
  })

  it('writes an order and returns it', async () => {
    const order = await placeOrder(baseInput())
    expect(order.id).toMatch(/^STH-/)
    expect(order.status).toBe('placed')
    expect(db.read().orders).toHaveLength(1)
  })

  it('is idempotent on the client key', async () => {
    const first = await placeOrder(baseInput())
    const second = await placeOrder(baseInput())
    expect(second.id).toBe(first.id)
    expect(db.read().orders).toHaveLength(1)
  })

  it('treats a different client key as a new order', async () => {
    await placeOrder(baseInput({ clientKey: 'ck-a' }))
    await placeOrder(baseInput({ clientKey: 'ck-b' }))
    expect(db.read().orders).toHaveLength(2)
  })

  it('rejects a tampered standard shipping fee', async () => {
    await expect(
      placeOrder(
        baseInput({
          amounts: { ...baseInput().amounts, shippingPaise: 0, totalPaise: 89_900 },
        }),
      ),
    ).rejects.toThrow(/Shipping changed/)
  })

  it('blocks COD over the limit', async () => {
    await expect(
      placeOrder(
        baseInput({
          payment: { method: 'cod', label: 'Cash on delivery', reference: 'COD-TEST' },
          amounts: {
            subtotalPaise: 2_000_000,
            discountPaise: 0,
            giftWrapPaise: 0,
            shippingPaise: 24_900,
            codFeePaise: 7_500,
            totalPaise: 2_032_400,
            gstIncludedPaise: 96_781,
          },
          subtotalPaise: 2_000_000,
          method: 'express',
          delivery: { method: 'express', label: 'Express', windowLabel: '2–3 days', feePaise: 24_900 },
        }),
      ),
    ).rejects.toThrow(/Cash on delivery is limited/)
  })

  it('blocks COD where the pincode is not cash-serviceable', async () => {
    await expect(
      placeOrder(
        baseInput({
          payment: { method: 'cod', label: 'Cash on delivery', reference: 'COD-TEST' },
          pincodeCod: false,
        }),
      ),
    ).rejects.toThrow(/not available at this pincode/)
  })
})

export type { Order }
