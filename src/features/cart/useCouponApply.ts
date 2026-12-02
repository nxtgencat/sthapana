import { useState } from 'react'
import { toast } from 'sonner'
import { getCoupon } from '@/data/repositories/coupons'
import { cartStore } from '@/state/cart'
import { useCart } from '@/state/useCart'
import { validateCoupon } from '@/lib/pricing'
import { useCartTotals } from './useCartTotals'
import { formatMoney } from '@/lib/money'

type State = 'idle' | 'applying' | 'applied' | 'invalid' | 'expired' | 'minimum'

export function useCouponApply() {
  const cart = useCart()
  const totals = useCartTotals()
  const [code, setCode] = useState(cart.couponCode ?? '')
  const [state, setState] = useState<State>(cart.couponCode ? 'applied' : 'idle')
  const [message, setMessage] = useState(cart.couponCode ? `${cart.couponCode} applied` : '')

  async function apply() {
    const trimmed = code.trim().toUpperCase()
    if (!trimmed) {
      setState('idle')
      setMessage('')
      return
    }
    setState('applying')
    setMessage('')
    try {
      const coupon = await getCoupon(trimmed)
      if (!coupon) {
        setState('invalid')
        setMessage('That code is not recognised.')
        return
      }
      const check = validateCoupon(
        {
          code: coupon.code,
          kind: coupon.kind,
          value: coupon.value,
          maxDiscountPaise: coupon.maxDiscountPaise,
          minSubtotalPaise: coupon.minSubtotalPaise,
          expiresAt: coupon.expiresAt,
          active: coupon.active,
          label: coupon.label,
        },
        totals.subtotalPaise,
        new Date().toISOString(),
        formatMoney,
      )
      if (!check.ok) {
        setState(
          check.reason === 'expired' ? 'expired' : check.reason === 'minimum' ? 'minimum' : 'invalid',
        )
        setMessage(check.message)
        return
      }
      cartStore.setCoupon(trimmed)
      setState('applied')
      setMessage(`${trimmed} applied, ${coupon.label}`)
      toast('Coupon applied', { description: coupon.label })
    } catch {
      setState('invalid')
      setMessage('Could not check that code. Try again.')
    }
  }

  function remove() {
    cartStore.setCoupon(null)
    setState('idle')
    setMessage('')
  }

  return { code, setCode, apply, remove, state, message }
}
