import { create } from 'zustand'
import type { GiftOptions } from '../data/schemas'
import type { PaymentMethod } from '../data/repositories/payments'

export interface CheckoutDraft {
  step: number
  contactName: string
  phone: string
  email: string
  contactReady: boolean
  addressId: string | null
  delivery: 'standard' | 'express'
  payment: PaymentMethod
  upiVpa: string
  cardNumber: string
  cardExpiry: string
  cardCvc: string
  bank: string
  gift: GiftOptions
  giftWrapAll: boolean
  note: string
  clientKey: string
}

interface CheckoutState extends CheckoutDraft {
  set: (patch: Partial<CheckoutDraft>) => void
  regenerateKey: () => void
  reset: () => void
}

function makeKey(): string {
  return `ck-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

export const useCheckout = create<CheckoutState>((set) => ({
  step: 0,
  contactName: '',
  phone: '',
  email: '',
  contactReady: false,
  addressId: null,
  delivery: 'standard',
  payment: 'upi',
  upiVpa: '',
  cardNumber: '',
  cardExpiry: '',
  cardCvc: '',
  bank: 'HDFC Bank',
  gift: { wrap: false, message: '', hidePrices: false },
  giftWrapAll: false,
  note: '',
  clientKey: makeKey(),
  set: (patch) => set(patch),
  regenerateKey: () => set({ clientKey: makeKey() }),
  reset: () =>
    set({
      step: 0,
      payment: 'upi',
      upiVpa: '',
      cardNumber: '',
      cardExpiry: '',
      cardCvc: '',
      clientKey: makeKey(),
    }),
}))
