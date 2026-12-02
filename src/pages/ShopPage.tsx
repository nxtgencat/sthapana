import { useQuickAdd } from '@/features/cart/useQuickAdd'
import { ListingView, ListingHeader } from '@/features/catalog/ListingView'

export default function ShopPage() {
  const quickAdd = useQuickAdd()
  return (
    <>
      <ListingHeader
        eyebrow="All objects"
        title="Everything in the catalogue."
        line="Six collections, one material language. Every price includes GST, and every order leaves the studio in fragile-safe packing."
      />
      <div className="container-page py-10 md:py-14">
        <ListingView onQuickAdd={quickAdd} />
        <p className="mt-10 max-w-[62ch] text-[12px] leading-relaxed text-bone-muted/80">
          DEMO catalogue. Thirty objects across six collections, four finishes and one or two sizes.
          Studio photography and the client’s scanned models replace the procedural stand-ins before launch.
        </p>
      </div>
    </> 
  )
}
