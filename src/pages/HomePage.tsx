import { HeroSanctum } from '@/features/home/HeroSanctum'
import { SanctumMedallions } from '@/features/home/SanctumMedallions'
import { FeaturedObjects } from '@/features/home/FeaturedObjects'
import { CraftProcess } from '@/features/home/CraftProcess'
import { OccasionsSection } from '@/features/home/OccasionsSection'
import { GiftingPreview } from '@/features/home/GiftingPreview'
import { CareSection } from '@/features/home/CareSection'
import { FaqSection } from '@/features/home/FaqSection'
import { useQuickAdd } from '@/features/cart/useQuickAdd'

export default function HomePage() {
  const quickAdd = useQuickAdd()
  return (
    <>
      <HeroSanctum />
      <SanctumMedallions />
      <FeaturedObjects onQuickAdd={quickAdd} />
      <CraftProcess />
      <OccasionsSection />
      <GiftingPreview />
      <CareSection />
      <FaqSection />
    </>
  )
}
