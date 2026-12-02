import { CartView } from '@/features/cart/CartView'
import { BackLink } from '@/ui/BackLink'

export default function CartPage() {
  return (
    <div className="border-b border-hairline-light bg-white">
      <div className="container-page py-8 md:py-10">
        <BackLink to="/shop" label="Continue shopping" className="mb-5" />
        <p className="text-[12px] font-medium text-kumkum-500">Your cart</p>
        <h1 className="mt-2 font-display text-[clamp(30px,4vw,44px)] leading-tight text-clay-800">
          Before you light it.
        </h1>
        <div className="mt-8">
          <CartView />
        </div>
      </div>
    </div>
  )
}
