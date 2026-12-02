/**
 * Payment repository. A stub that behaves like a gateway: latency, success,
 * declines on a demo card ending 0002 and on a VPA containing "fail".
 * Cashfree replaces this single module in phase 2.
 */
import { delay } from '../network'

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod'

export interface PaymentRequest {
  method: PaymentMethod
  amountPaise: number
  upiVpa?: string
  cardNumber?: string
  cardExpiry?: string
  cardCvc?: string
  bank?: string
}

export type PaymentResult =
  | { ok: true; reference: string; label: string }
  | { ok: false; code: 'declined' | 'invalid' | 'network'; message: string }

export async function charge(request: PaymentRequest): Promise<PaymentResult> {
  await delay(900)
  switch (request.method) {
    case 'cod':
      return { ok: true, reference: `COD-${Date.now().toString(36).toUpperCase()}`, label: 'Cash on delivery' }
    case 'upi': {
      const vpa = (request.upiVpa ?? '').trim().toLowerCase()
      if (!/^[A-Za-z0-9._-]{2,}@[a-z]{2,}$/.test(vpa)) {
        return { ok: false, code: 'invalid', message: 'Enter a UPI ID in the form name@bank.' }
      }
      if (vpa.includes('fail')) {
        return { ok: false, code: 'declined', message: 'The UPI app declined this payment. Try another method.' }
      }
      return { ok: true, reference: `UPI-${Date.now().toString(36).toUpperCase()}`, label: 'UPI' }
    }
    case 'card': {
      const digits = (request.cardNumber ?? '').replace(/\s/g, '')
      if (!/^\d{16}$/.test(digits)) {
        return { ok: false, code: 'invalid', message: 'Enter a 16-digit demo card number.' }
      }
      if (!/^\d{4}$/.test(request.cardCvc ?? '') || !/^\d{4}$/.test((request.cardExpiry ?? '').slice(0, 2) + (request.cardExpiry ?? '').slice(-2))) {
        return { ok: false, code: 'invalid', message: 'Check the expiry and CVC.' }
      }
      if (digits.endsWith('0002')) {
        return { ok: false, code: 'declined', message: 'The card was declined by the demo issuer. Try another card.' }
      }
      return { ok: true, reference: `CARD-${digits.slice(-4)}`, label: `Card ending ${digits.slice(-4)}` }
    }
    default:
      return {
        ok: true,
        reference: `NB-${Date.now().toString(36).toUpperCase()}`,
        label: request.bank ? `Netbanking — ${request.bank}` : 'Netbanking',
      }
  }
}

export const DEMO_CARD_DECLINE = '4111 1111 1111 0002'
export const DEMO_UPI_FAIL = 'fail@demo'
export const DEMO_UPI_OK = 'demo@okhdfc'
