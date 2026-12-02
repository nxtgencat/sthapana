import { formatMoney } from '../../lib/money'
import { brand } from '../brand'
import type { Address, Order } from '../schemas'
import { db } from '../seed'
import { throughNetwork, NotFoundError } from '../network'
import { codEligibility, shippingFor } from '../../lib/pricing'

export interface PlaceOrderInput {
  clientKey: string
  items: Order['items']
  address: Address
  contact: Order['contact']
  delivery: Order['delivery']
  gift: Order['gift']
  amounts: Order['amounts']
  couponCode: string | null
  payment: Order['payment']
  note?: string
  subtotalPaise: number
  method: 'standard' | 'express'
  pincodeCod: boolean
  codLimitPaise: number
}

function newId(): string {
  const t = Date.now().toString(36).toUpperCase().slice(-6)
  const r = Math.random().toString(36).toUpperCase().slice(2, 5)
  return `STH-${t}${r}`
}

export async function placeOrder(input: PlaceOrderInput): Promise<Order> {
  return throughNetwork(() => {
    const existingId = db.read().idempotency[input.clientKey]
    if (existingId) {
      const existing = db.read().orders.find((o) => o.id === existingId)
      if (existing) return existing
    }

    if (input.payment.method === 'cod') {
      const check = codEligibility({
        totalPaise: input.amounts.totalPaise,
        limitPaise: input.codLimitPaise,
        pincodeCod: input.pincodeCod,
      })
      if (!check.ok) throw new Error(check.message)
    }

    // Recompute shipping server-side so a tampered client cannot underpay.
    const expectedShipping =
      input.delivery.method === 'standard'
        ? shippingFor({
            subtotalAfterDiscountPaise: input.subtotalPaise,
            method: 'standard',
            thresholdPaise: brand.shipping.freeThresholdPaise,
            standardPaise: brand.shipping.standardPaise,
            expressPaise: brand.shipping.expressPaise,
          })
        : input.delivery.feePaise
    if (Math.abs(expectedShipping - input.amounts.shippingPaise) > 1) {
      throw new Error('Shipping changed while you were checking out. Review the total.')
    }

    const order: Order = {
      id: newId(),
      clientKey: input.clientKey,
      createdAt: new Date().toISOString(),
      status: 'placed',
      items: input.items,
      address: input.address,
      contact: input.contact,
      delivery: input.delivery,
      gift: input.gift,
      amounts: input.amounts,
      couponCode: input.couponCode,
      payment: input.payment,
      note: input.note,
    }
    db.mutate((draft) => {
      draft.orders.unshift(order)
      draft.idempotency[input.clientKey] = order.id
      const existingAddress = draft.addresses.find(
        (a) => a.pincode === input.address.pincode && a.line1 === input.address.line1,
      )
      if (!existingAddress) draft.addresses.push({ ...input.address, id: `addr-${Date.now()}` })
    })
    return order
  })
}

export async function getOrder(id: string): Promise<Order> {
  return throughNetwork(() => {
    const order = db.read().orders.find((o) => o.id === id)
    if (!order) throw new NotFoundError('That order is not on this device.')
    return order
  })
}

export async function listOrders(): Promise<Order[]> {
  return throughNetwork(() => [...db.read().orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
}

export async function getStatusTimeline(order: Order) {
  const steps = ['placed', 'finishing', 'packed', 'dispatched', 'delivered'] as const
  const current = steps.indexOf(order.status === 'cancelled' ? 'placed' : order.status)
  return steps.map((step, i) => ({
    status: step,
    label: step.charAt(0).toUpperCase() + step.slice(1),
    done: i <= current,
    at: i === 0 ? order.createdAt : null,
  }))
}

export function demoTotalLabel(paise: number): string {
  return formatMoney(paise)
}
