import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { brand } from '../../data/brand'
import { getCoupon } from '../../data/repositories/coupons'
import { useCart } from '../../state/useCart'
import { useProductCatalog } from './useProductCatalog'
import {
  applyCoupon,
  cartSubtotalPaise,
  cartWeightGrams,
  giftWrapTotalPaise,
  gstFromInclusivePaise,
  validateCoupon,
  type PricingCoupon,
  type PricingLine,
} from '../../lib/pricing'

const cartCouponKey = (code: string | null) => ['cart-coupon', code] as const

export function useCartCoupon(code: string | null) {
  return useQuery({
    queryKey: cartCouponKey(code),
    queryFn: () => (code ? getCoupon(code) : Promise.resolve(null)),
    enabled: Boolean(code),
  })
}

export function useCartTotals() {
  const cart = useCart()
  const { products, isLoading } = useProductCatalog()
  const couponQuery = useCartCoupon(cart.couponCode)

  const lines: PricingLine[] = cart.lines.map((l) => ({
    productId: l.productId,
    variantId: l.variantId,
    qty: l.qty,
    engraving: l.engraving,
    giftWrap: l.giftWrap,
  }))

  const subtotal = cartSubtotalPaise(lines, products)
  const weight = cartWeightGrams(lines, products)
  const wrapTotal = giftWrapTotalPaise(lines, products, brand.giftWrapFeePaise)

  const coupon = couponQuery.data ?? null
  const pricingCoupon: PricingCoupon | null = coupon
    ? {
        code: coupon.code,
        kind: coupon.kind,
        value: coupon.value,
        maxDiscountPaise: coupon.maxDiscountPaise,
        minSubtotalPaise: coupon.minSubtotalPaise,
        expiresAt: coupon.expiresAt,
        active: coupon.active,
        label: coupon.label,
      }
    : null
  // Stable per-cart evaluation: the coupon check runs against the day the cart was reviewed.
  const now = useMemo(() => new Date().toISOString(), [])
  const couponCheck = pricingCoupon ? validateCoupon(pricingCoupon, subtotal, now) : null
  const discount = pricingCoupon && couponCheck?.ok ? applyCoupon(pricingCoupon, subtotal, now) : 0
  const afterDiscount = Math.max(0, subtotal - discount)
  const gst = gstFromInclusivePaise(Math.round(afterDiscount * 0.95), 0.05)

  return {
    lines,
    products,
    isLoading,
    subtotalPaise: subtotal,
    discountPaise: discount,
    couponCheck,
    coupon,
    giftWrapPaise: wrapTotal,
    weightGrams: weight,
    gstIncludedPaise: gst,
    freeShippingRemainingPaise: Math.max(0, brand.shipping.freeThresholdPaise - afterDiscount),
  }
}
