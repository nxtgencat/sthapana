import { useNavigate } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type { Product } from '@/data/schemas'
import { cartStore } from '@/state/cart'
import { useUi } from '@/state/ui'
import { finishLabel } from '@/three/materials'
import { lowestVariant } from '@/data/repositories/products'

export function useQuickAdd() {
  const navigate = useNavigate()
  const setCartOpen = useUi((s) => s.setCartOpen)
  const client = useQueryClient()

  return (product: Product) => {
    const variant = product.variants.find((v) => v.stock > 0) ?? lowestVariant(product)
    if (!variant || variant.stock === 0) {
      toast('This piece is out of stock', {
        description: 'Add it to your Mandir list and we will show stock changes here.',
        action: { label: 'Mandir list', onClick: () => navigate('/account/mandir-list') },
      })
      return
    }
    cartStore.add({
      productId: product.id,
      variantId: variant.id,
      qty: 1,
      productName: product.name,
      productSlug: product.slug,
      sizeLabel: variant.sizeLabel,
      finish: variant.finish,
      unitPaise: variant.pricePaise,
      imageHint: product.procedural,
    })
    void client.invalidateQueries({ queryKey: ['catalog'] })
    setCartOpen(true)
    toast(`${product.name} added`, {
      description: `${variant.sizeLabel} · ${finishLabel(variant.finish)}`,
    })
  }
}
