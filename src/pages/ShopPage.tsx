import { ListingView, ListingHeader } from '@/features/catalog/ListingView'

export default function ShopPage() {
  return (
    <>
      <ListingHeader
        eyebrow="All sculptures"
        title="Everything in the catalogue."
        line="Twelve sculptures across four sacred realms. Every price includes GST, and every order ships insured in shock-proof foam."
      />
      <div className="container-page py-10 md:py-14">
        <ListingView />
          <p className="text-[12px] leading-relaxed text-bone-muted/80">
          Real catalogue: twelve sculptures across four sacred realms, priced from ₹350.
        </p>
      </div>
    </> 
  )
}
