import { useMemo } from 'react'
import { brand } from '@/data/brand'
import { codEligibility, shippingFor } from '@/lib/pricing'
import { formatMoney } from '@/lib/money'
import { useCartTotals } from '@/features/cart/useCartTotals'

export interface CheckoutTotals {
  subtotalPaise: number
  discountPaise: number
  giftWrapPaise: number
  shippingPaise: number
  codFeePaise: number
  totalPaise: number
  gstIncludedPaise: number
  units: number
  products: import('@/data/schemas').Product[]
  codCheck: ReturnType<typeof codEligibility>
}

export function useCheckoutTotals(input: {
  delivery: 'standard' | 'express'
  payment: 'upi' | 'card' | 'netbanking' | 'cod'
  pincodeCod: boolean
}): CheckoutTotals {
  const totals = useCartTotals()

  const afterDiscount = Math.max(0, totals.subtotalPaise - totals.discountPaise)
  const shipping = shippingFor({
    subtotalAfterDiscountPaise: afterDiscount,
    method: input.delivery,
    thresholdPaise: brand.shipping.freeThresholdPaise,
    standardPaise: brand.shipping.standardPaise,
    expressPaise: brand.shipping.expressPaise,
  })

  const codCheck = codEligibility({
    totalPaise: afterDiscount + totals.giftWrapPaise + shipping,
    limitPaise: brand.shipping.codLimitPaise,
    pincodeCod: input.pincodeCod,
  })

  const codFee = input.payment === 'cod' ? brand.shipping.codFeePaise : 0
  const total = afterDiscount + totals.giftWrapPaise + shipping + codFee

  return useMemo(
    () => ({
      subtotalPaise: totals.subtotalPaise,
      discountPaise: totals.discountPaise,
      giftWrapPaise: totals.giftWrapPaise,
      shippingPaise: shipping,
      codFeePaise: codFee,
      totalPaise: total,
      gstIncludedPaise: totals.gstIncludedPaise,
      units: totals.units,
      products: totals.products,
      codCheck,
    }),
    [totals, shipping, codFee, total, codCheck],
  )
}

export function summaryLine(paise: number): string {
  return formatMoney(paise)
}

export { formatMoney }
