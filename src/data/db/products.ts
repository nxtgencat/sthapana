import type { Product, Tier } from '../schemas'

/** The single size bucket per piece, as in the reference catalogue. */
const tierSpec: Record<Tier, { inches: number; dimensions: string; weight: number }> = {
  S: { inches: 5, dimensions: '≈ 12 × 8 × 8 cm', weight: 380 },
  M: { inches: 7, dimensions: '≈ 18 × 12 × 10 cm', weight: 720 },
  L: { inches: 9, dimensions: '≈ 24 × 16 × 12 cm', weight: 1_180 },
}

const finishNote =
  'Printed in resin with fine temple detail, then hand-finished in a warm bronze tone. Crown, ornament and base detail are printed at 0.2 mm resolution.'
const careText = 'Dust with a dry, soft cloth. Keep away from direct sun and standing water.'

interface BuildInput {
  id: string
  name: string
  subtitle?: string
  badge?: string
  category: string
  tier: Tier
  /** Real reference price in rupees. */
  priceRupees: number
  description: string
  featured?: boolean
  heroOrder?: number
  occasions?: string[]
  rating?: [number, number]
  devaName?: string
  stock?: number
}

function build(input: BuildInput): Product {
  const spec = tierSpec[input.tier]
  return {
    id: input.id,
    slug: input.id,
    name: input.name,
    devaName: input.devaName,
    subtitle: input.subtitle,
    badge: input.badge,
    collectionSlug: input.category,
    line: input.subtitle ?? input.description.split('.')[0] + '.',
    story: input.description,
    image: `/media/products/${input.id}.jpg`,
    cutout: `/media/products/${input.id}-cutout.png`,
    tier: input.tier,
    dimensions: spec.dimensions,
    weightGrams: spec.weight,
    pricePaise: input.priceRupees * 100,
    stock: input.stock ?? 8,
    sku: `SA-${input.id.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10)}`,
    materialNotes: finishNote,
    careNotes: careText,
    occasionSlugs: input.occasions ?? ['housewarming', 'diwali'],
    rating: { average: input.rating?.[0] ?? 4.8, count: input.rating?.[1] ?? 12, demo: true },
    engravable: input.priceRupees >= 1_500,
    featured: input.featured ?? false,
    heroOrder: input.heroOrder,
    tags: input.badge ? [input.badge.toLowerCase().replace(/\s+/g, '-')] : [],
    reviews: [],
  }
}

/** The 12 pieces from the reference catalogue, with their real prices and descriptions. */
export const products: Product[] = [
  build({
    id: 'aadi-yogi',
    name: 'Aadi Yogi',
    badge: 'Signature Piece',
    category: 'lord-shiva',
    tier: 'L',
    priceRupees: 3000,
    description:
      'Serene bust of Adiyogi Shiva with the crescent moon, flowing jata locks and the coiled serpent at his shoulder.',
    featured: true,
    heroOrder: 2,
    occasions: ['housewarming', 'wedding-gifting', 'mahashivratri'],
    rating: [4.9, 38],
    devaName: 'आदियोगी',
  }),
  build({
    id: 'adhikara-nandi',
    name: 'Adhikara Nandi',
    category: 'lord-shiva',
    tier: 'L',
    priceRupees: 2000,
    description:
      'Adhikara Nandi in a graceful dancing stance, carrying Lord Shiva and Parvati on his shoulders, on a lotus pedestal.',
    heroOrder: 4,
    occasions: ['housewarming', 'mahashivratri'],
    rating: [4.7, 21],
  }),
  build({
    id: 'nataraja',
    name: 'Nataraja',
    badge: 'Cover Piece',
    category: 'lord-shiva',
    tier: 'L',
    priceRupees: 2000,
    description:
      'Lord Shiva as the cosmic dancer, framed by the flaming Prabhavali ring and standing on a tiered temple base.',
    featured: true,
    heroOrder: 1,
    occasions: ['housewarming', 'diwali', 'wedding-gifting'],
    rating: [4.9, 44],
    devaName: 'नटराज',
  }),
  build({
    id: 'kaliya-krishna',
    name: 'Kaliya Krishna',
    category: 'vishnu-bhakti',
    tier: 'L',
    priceRupees: 2000,
    description:
      'Young Krishna dancing victoriously on the many hoods of the serpent Kaliya, full of movement and detail.',
    featured: true,
    heroOrder: 3,
    occasions: ['janmashtami', 'diwali'],
    rating: [4.8, 27],
  }),
  build({
    id: 'dandanatha-varahi',
    name: 'Dandanatha Varahi',
    category: 'devi-shakti',
    tier: 'M',
    priceRupees: 2000,
    description:
      'Goddess Varahi, commander of the Divine Mother’s forces, seated on a lotus throne holding her sacred weapons.',
    heroOrder: 6,
    occasions: ['navratri', 'housewarming'],
    rating: [4.7, 16],
  }),
  build({
    id: 'sri-hanuman',
    name: 'Sri Hanuman',
    category: 'vishnu-bhakti',
    tier: 'L',
    priceRupees: 1500,
    description:
      'Sri Hanuman with a tall temple crown, seated on a rocky mount in a pose of devotion and strength.',
    occasions: ['hanuman-jayanti', 'diwali', 'housewarming'],
    rating: [4.8, 31],
    devaName: 'हनुमान',
  }),
  build({
    id: 'durga-ammavaru',
    name: 'Durga Ammavaru',
    category: 'devi-shakti',
    tier: 'M',
    priceRupees: 1500,
    description:
      'Durga Ammavaru riding her lion, holding the trishul and sword, crowned with a radiant halo.',
    featured: true,
    heroOrder: 5,
    occasions: ['navratri', 'dussehra'],
    rating: [4.9, 34],
    devaName: 'दुर्गा',
  }),
  build({
    id: 'kanakadhara-lakshmi',
    name: 'Kanakadhara Lakshmi',
    category: 'devi-shakti',
    tier: 'M',
    priceRupees: 1500,
    description:
      'Goddess Lakshmi seated on a lotus, flanked by overflowing pots of gold, the giver of abundance.',
    featured: true,
    heroOrder: 7,
    occasions: ['diwali', 'housewarming', 'wedding-gifting'],
    rating: [4.9, 41],
    devaName: 'लक्ष्मी',
  }),
  build({
    id: 'hayagriva',
    name: 'Hayagriva',
    category: 'vishnu-bhakti',
    tier: 'M',
    priceRupees: 1500,
    description:
      'Lord Hayagriva, the deity of knowledge and learning, seated with the conch, chakra and sacred book.',
    occasions: ['housewarming', 'ugadi'],
    rating: [4.6, 14],
  }),
  build({
    id: 'yelli',
    name: 'Yelli',
    category: 'temple-art',
    tier: 'S',
    priceRupees: 600,
    description:
      'The mythical temple guardian Yali (Yelli), a lion-like creature with an ornate saddle and curling tail.',
    occasions: ['housewarming'],
    rating: [4.6, 9],
  }),
  build({
    id: 'sri-venkateswara-swamy',
    name: 'Sri Venkateswara Swamy',
    category: 'vishnu-bhakti',
    tier: 'S',
    priceRupees: 500,
    description:
      'Lord Venkateswara of Tirumala with his tall kireetam, flanked by the sacred shankha and chakra.',
    heroOrder: 8,
    occasions: ['housewarming', 'diwali'],
    rating: [4.8, 23],
    devaName: 'वेंकटेश्वर',
  }),
  build({
    id: 'indrajith',
    name: 'Indrajith',
    subtitle: '2 in 1 Temple Gopuram',
    category: 'temple-art',
    tier: 'S',
    priceRupees: 350,
    description:
      'A 2-in-1 temple gopuram with a golden multi-tier tower on a carved black base, a compact piece of temple architecture.',
    heroOrder: 9,
    occasions: ['housewarming', 'diwali'],
    rating: [4.7, 18],
  }),
]

export const productsById = new Map(products.map((p) => [p.id, p]))
export const productsBySlug = new Map(products.map((p) => [p.slug, p]))

export const heroProducts = products
  .filter((p) => p.heroOrder !== undefined)
  .sort((a, b) => (a.heroOrder ?? 99) - (b.heroOrder ?? 99))

export const categoryLabels: Record<string, string> = {
  'lord-shiva': 'Lord Shiva',
  'devi-shakti': 'Devi Shakti',
  'vishnu-bhakti': 'Vishnu & Bhakti',
  'temple-art': 'Temple Art',
}

export const tierLabels: Record<Tier, string> = {
  S: 'Small',
  M: 'Medium',
  L: 'Large',
}
