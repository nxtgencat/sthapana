import { beforeEach, describe, expect, it } from 'vitest'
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
        productId: 'nataraja',
        name: 'Nataraja',
        tier: 'L',
        qty: 1,
        unitPricePaise: 200_000,
        lineTotalPaise: 200_000,
      },
    ],
    address,
    contact: { name: 'Ananya Rao', phone: '9876543210' },
    delivery: { method: 'standard', label: 'Standard', windowLabel: '5–7 days', feePaise: 0 },
    gift: { wrap: false, message: '', hidePrices: false },
    amounts: {
      subtotalPaise: 200_000,
      discountPaise: 0,
      giftWrapPaise: 0,
      shippingPaise: 0,
      codFeePaise: 0,
      totalPaise: 200_000,
      gstIncludedPaise: 9_524,
    },
    couponCode: null,
    payment: { method: 'upi', label: 'UPI', reference: 'UPI-TEST' },
    subtotalPaise: 200_000,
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
          subtotalPaise: 50_000,
          amounts: {
            subtotalPaise: 50_000,
            discountPaise: 0,
            giftWrapPaise: 0,
            shippingPaise: 0,
            codFeePaise: 0,
            totalPaise: 50_000,
            gstIncludedPaise: 2_381,
          },
        }),
      ),
    ).rejects.toThrow(/Shipping changed/)
  })

  it('blocks COD over the limit', async () => {
    await expect(
      placeOrder(
        baseInput({
          payment: { method: 'cod', label: 'Cash on delivery', reference: 'COD-TEST' },
          subtotalPaise: 2_000_000,
          method: 'express',
          delivery: { method: 'express', label: 'Express', windowLabel: '2–4 days', feePaise: 24_900 },
          amounts: {
            subtotalPaise: 2_000_000,
            discountPaise: 0,
            giftWrapPaise: 0,
            shippingPaise: 24_900,
            codFeePaise: 7_500,
            totalPaise: 2_032_400,
            gstIncludedPaise: 96_781,
          },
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
