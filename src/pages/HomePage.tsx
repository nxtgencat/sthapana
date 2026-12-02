import { HomeHero } from '@/features/home/HomeHero'
import { CollectionsSection } from '@/features/home/CollectionsSection'
import { FinishStory } from '@/features/home/FinishStory'
import { FeaturedObjects } from '@/features/home/FeaturedObjects'
import { CraftProcess } from '@/features/home/CraftProcess'
import { OccasionsSection } from '@/features/home/OccasionsSection'
import { GiftingPreview } from '@/features/home/GiftingPreview'
import { CareSection } from '@/features/home/CareSection'
import { VoicesSection } from '@/features/home/VoicesSection'
import { FaqSection } from '@/features/home/FaqSection'
import { useQuickAdd } from '@/features/cart/useQuickAdd'

export default function HomePage() {
  const quickAdd = useQuickAdd()
  return (
    <>
      <HomeHero />
      <CollectionsSection />
      <FinishStory />
      <FeaturedObjects onQuickAdd={quickAdd} />
      <CraftProcess />
      <OccasionsSection />
      <GiftingPreview />
      <CareSection />
      <VoicesSection />
      <FaqSection />
    </>
  )
}
