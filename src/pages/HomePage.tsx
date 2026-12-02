import { HeroSanctum } from '@/features/home/HeroSanctum'
import { SanctumMedallions } from '@/features/home/SanctumMedallions'
import { FeaturedObjects } from '@/features/home/FeaturedObjects'
import { CraftProcess } from '@/features/home/CraftProcess'
import { useQuickAdd } from '@/features/cart/useQuickAdd'
import { QuoteBanner } from '@/features/home/QuoteBanner'
import { ContactDock } from '@/features/home/ContactDock'

export default function HomePage() {
  const quickAdd = useQuickAdd()
  return (
    <>
      <HeroSanctum />
      <SanctumMedallions />
      <FeaturedObjects onQuickAdd={quickAdd} />
      <CraftProcess />
      <QuoteBanner />
      <ContactDock />
    </>
  )
}
