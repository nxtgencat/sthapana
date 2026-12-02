import { useSyncExternalStore } from 'react'
import { cartStore } from './cart'

export function useCart() {
  return useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getSnapshot)
}

export function useCartCount() {
  const cart = useCart()
  return cart.lines.reduce((sum, l) => sum + l.qty, 0)
}
