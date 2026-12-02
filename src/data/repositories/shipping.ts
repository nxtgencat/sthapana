import type { ShippingMethod } from '../schemas'
import { brand } from '../brand'
import { deliveryWindow } from '../../lib/money'
import { throughNetwork } from '../network'

export async function listShippingMethods(input?: {
  expressAvailable?: boolean
  subtotalAfterDiscountPaise?: number
}): Promise<ShippingMethod[]> {
  return throughNetwork(() => {
    const subtotal = input?.subtotalAfterDiscountPaise ?? 0
    const freeStandard = subtotal >= brand.shipping.freeThresholdPaise
    return [
      {
        id: 'standard',
        label: 'Standard',
        line: 'Fragile-safe packing, dispatched in 2 working days.',
        feePaise: subtotal === 0 || freeStandard ? 0 : brand.shipping.standardPaise,
        etaLabel: deliveryWindow(brand.shipping.standardDays),
        available: true,
      },
      {
        id: 'express',
        label: 'Express',
        line: 'Priority dispatch, same fragile-safe packing.',
        feePaise: brand.shipping.expressPaise,
        etaLabel: deliveryWindow(brand.shipping.expressDays),
        available: input?.expressAvailable ?? true,
      },
    ]
  })
}

export async function getShippingQuote(pincode: string, subtotalPaise: number) {
  return throughNetwork(() => ({
    pincode,
    freeThresholdPaise: brand.shipping.freeThresholdPaise,
    standardPaise: subtotalPaise >= brand.shipping.freeThresholdPaise ? 0 : brand.shipping.standardPaise,
    expressPaise: brand.shipping.expressPaise,
    codFeePaise: brand.shipping.codFeePaise,
    codLimitPaise: brand.shipping.codLimitPaise,
    dispatchDays: brand.shipping.dispatchDays,
  }))
}
