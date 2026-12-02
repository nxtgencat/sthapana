import { useNavigate } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type { Product } from '@/data/schemas'
import { cartStore } from '@/state/cart'
import { useUi } from '@/state/ui'
import { tierLabels } from '@/data/repositories/products'

export function useQuickAdd() {
  const navigate = useNavigate()
  const setCartOpen = useUi((s) => s.setCartOpen)
  const client = useQueryClient()

  return (product: Product) => {
    if (product.stock === 0) {
      toast('This piece is out of stock', {
        description: 'Save it and we will show stock changes here.',
        action: { label: 'Saved items', onClick: () => navigate('/account/mandir-list') },
      })
      return
    }
    cartStore.add({
      productId: product.id,
      qty: 1,
      productName: product.name,
      productSlug: product.slug,
      tier: tierLabels[product.tier],
      unitPaise: product.pricePaise,
      image: product.image,
    })
    void client.invalidateQueries({ queryKey: ['catalog'] })
    setCartOpen(true)
    toast(`${product.name} added`, {
      description: `${tierLabels[product.tier]} · ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.pricePaise / 100)}`,
    })
  }
}
