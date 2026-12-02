import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { db } from '../../data/seed'
import { listWishlist, setWishlist } from '../../data/repositories/users'

const wishlistKey = ['wishlist'] as const

export function useWishlist() {
  return useQuery({ queryKey: wishlistKey, queryFn: listWishlist })
}

export function useWishlistToggle() {
  const client = useQueryClient()
  return async (productId: string) => {
    const current = client.getQueryData<string[]>(wishlistKey) ?? []
    const next = current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId]
    client.setQueryData(wishlistKey, next)
    await setWishlist(next)
  }
}

export function useWishlistSync() {
  const client = useQueryClient()
  useEffect(() => {
    const unsubscribe = db.subscribe(() => {
      void client.invalidateQueries({ queryKey: wishlistKey })
    })
    return () => {
      unsubscribe()
    }
  }, [client])
}
