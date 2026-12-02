import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import type { Product } from '@/data/schemas'
import { formatMoney } from '@/lib/money'
import { cartStore } from '@/state/cart'
import { useUi } from '@/state/ui'

/** The product thumbnail a cart toast shows, as a node so sonner renders it in the icon slot. */
function thumb(src: string) {
  return (
    <img
      src={src}
      alt=""
      className="size-full rounded-[4px] object-cover"
      loading="eager"
      decoding="async"
    />
  )
}

export function useQuickAdd() {
  const navigate = useNavigate()
  const setCartOpen = useUi((s) => s.setCartOpen)

  return (product: Product) => {
    if (product.stock === 0) {
      toast('This piece is out of stock', {
        description: 'Save it and we will tell you when it returns.',
        action: { label: 'Saved items', onClick: () => navigate('/account/mandir-list') },
      })
      return
    }
    cartStore.add({
      productId: product.id,
      qty: 1,
      productName: product.name,
      productSlug: product.slug,
      unitPaise: product.pricePaise,
      image: product.image,
    })
    // From a card, the drawer would cover the grid the customer is browsing.
    // A toast confirms the add and offers the cart in one step.
    toast.success(`${product.name} added`, {
      description: `${formatMoney(product.pricePaise)} · 1 piece`,
      icon: thumb(product.image),
      action: { label: 'View cart', onClick: () => setCartOpen(true) },
    })
  }
}
