import type { Coupon } from '../schemas'
import { coupons } from '../db/occasions'
import { throughNetwork } from '../network'

export async function listCoupons(): Promise<Coupon[]> {
  return throughNetwork(() => coupons.filter((c) => c.active))
}

export async function getCoupon(code: string): Promise<Coupon | null> {
  return throughNetwork(() => {
    const normalised = code.trim().toUpperCase()
    return coupons.find((c) => c.code === normalised) ?? null
  })
}

export async function listPublicCodes(): Promise<Coupon[]> {
  return throughNetwork(() => coupons.filter((c) => c.active && c.code !== 'SANCTUM20'))
}
