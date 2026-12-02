import { CartView } from '@/features/cart/CartView'

export default function CartPage() {
  return (
    <div className="pt-[68px]">
      <div className="container-page py-10 md:py-14">
        <p className="text-[12px] text-gold-500">Your cart</p>
        <h1 className="mt-3 font-display text-[clamp(30px,4vw,48px)] leading-tight text-bone">Before you light it.</h1>
        <div className="mt-10">
          <CartView />
        </div>
      </div>
    </div>
  )
}
