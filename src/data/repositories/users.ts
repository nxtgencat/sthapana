import type { Address, CartLine, FinishId, Product, Reminder, User } from '../schemas'
import { db } from '../seed'
import { throughNetwork, delay } from '../network'

export async function listAddresses(): Promise<Address[]> {
  return throughNetwork(() => [...db.read().addresses])
}

export async function saveAddress(address: Address): Promise<Address> {
  return throughNetwork(() => {
    const withId = { ...address, id: address.id || `addr-${Date.now()}` }
    db.mutate((draft) => {
      const index = draft.addresses.findIndex((a) => a.id === withId.id)
      if (withId.isDefault) draft.addresses = draft.addresses.map((a) => ({ ...a, isDefault: false }))
      if (index === -1) draft.addresses.push(withId)
      else draft.addresses[index] = withId
    })
    return withId
  })
}

export async function deleteAddress(id: string): Promise<void> {
  return throughNetwork(() => {
    db.mutate((draft) => {
      draft.addresses = draft.addresses.filter((a) => a.id !== id)
    })
  })
}

export async function listWishlist(): Promise<string[]> {
  return throughNetwork(() => [...db.read().wishlist])
}

export async function setWishlist(ids: string[]): Promise<string[]> {
  return throughNetwork(() => {
    db.mutate((draft) => {
      draft.wishlist = ids
    })
    return ids
  })
}

export async function listReminders(): Promise<Reminder[]> {
  return throughNetwork(() => [...db.read().reminders])
}

export async function saveReminder(reminder: Reminder): Promise<Reminder> {
  return throughNetwork(() => {
    db.mutate((draft) => {
      const index = draft.reminders.findIndex((r) => r.id === reminder.id)
      if (index === -1) draft.reminders.push(reminder)
      else draft.reminders[index] = reminder
    })
    return reminder
  })
}

export async function deleteReminder(id: string): Promise<void> {
  return throughNetwork(() => {
    db.mutate((draft) => {
      draft.reminders = draft.reminders.filter((r) => r.id !== id)
    })
  })
}

export async function sendOtp(phone: string): Promise<{ demoCode: string; phone: string }> {
  return throughNetwork(() => {
    if (!/^[6-9]\d{9}$/.test(phone)) throw new Error('Enter a 10-digit Indian mobile number.')
    return { demoCode: '123456', phone }
  })
}

export async function verifyOtp(phone: string, code: string): Promise<User> {
  return throughNetwork((): User => {
    if (code !== '123456') throw new Error('That code is not correct.')
    const existing = db.read().users.find((u) => u.phone === phone)
    if (existing) return existing
    const user: User = { id: `user-${Date.now()}`, name: '', phone, email: '' }
    db.mutate((draft) => {
      draft.users.push(user)
    })
    return user
  })
}

/** Demo payment repository. Cashfree replaces this module in phase 2. */
export async function payWith(input: {
  method: 'upi' | 'card' | 'netbanking' | 'cod'
  upiVpa?: string
  cardNumber?: string
  bank?: string
  amountPaise: number
}): Promise<{ ok: true; reference: string; label: string } | { ok: false; message: string }> {
  await delay(900)
  if (input.method === 'cod') {
    return { ok: true, reference: `COD-${Date.now().toString(36).toUpperCase()}`, label: 'Cash on delivery' }
  }
  if (input.method === 'upi') {
    const vpa = (input.upiVpa ?? '').trim().toLowerCase()
    if (!/^[A-Za-z0-9._-]{2,}@[a-z]{2,}$/.test(vpa)) {
      return { ok: false, message: 'Enter a UPI ID in the form name@bank.' }
    }
    if (vpa.includes('fail')) {
      return { ok: false, message: 'The UPI app declined this payment. Try another method.' }
    }
    return { ok: true, reference: `UPI-${Date.now().toString(36).toUpperCase()}`, label: 'UPI' }
  }
  if (input.method === 'card') {
    const digits = (input.cardNumber ?? '').replace(/\s/g, '')
    if (digits.length !== 16 || !/^\d+$/.test(digits)) {
      return { ok: false, message: 'Enter a 16-digit demo card number.' }
    }
    if (digits.endsWith('0002')) {
      return { ok: false, message: 'The card was declined by the demo issuer. Try another card.' }
    }
    return { ok: true, reference: `CARD-${digits.slice(-4)}`, label: `Card ending ${digits.slice(-4)}` }
  }
  return {
    ok: true,
    reference: `NB-${Date.now().toString(36).toUpperCase()}`,
    label: input.bank ? `Netbanking — ${input.bank}` : 'Netbanking',
  }
}

export function cartSnapshotSignature(lines: CartLine[]): string {
  return lines
    .map((l) => `${l.productId}:${l.variantId}:${l.qty}:${l.engraving ?? ''}:${Number(Boolean(l.giftWrap))}`)
    .join('|')
}

export function variantPrice(products: Product[], line: CartLine): number | null {
  const product = products.find((p) => p.id === line.productId)
  if (!product) return null
  const variant = product.variants.find((v) => v.id === line.variantId)
  return variant ? variant.pricePaise : null
}

export const finishOrder: FinishId[] = ['antique-brass', 'matte-obsidian', 'ivory-stone', 'rosewood']
