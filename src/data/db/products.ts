import type { Product } from '../schemas'

const finishNote =
  'Printed in resin with fine temple detail, then hand-finished in a warm bronze tone. Crown, ornament and base detail are printed at 0.2 mm resolution.'
const careText = 'Dust with a dry, soft cloth. Keep away from direct sun and standing water.'

interface BuildInput {
  id: string
  name: string
  subtitle?: string
  badge?: string
  category: string
  /** Real reference price in rupees. */
  priceRupees: number
  description: string
  featured?: boolean
  heroOrder?: number
  devaName?: string
  stock?: number
}

function build(input: BuildInput): Product {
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
    pricePaise: input.priceRupees * 100,
    stock: input.stock ?? 8,
    materialNotes: finishNote,
    careNotes: careText,
    featured: input.featured ?? false,
    heroOrder: input.heroOrder,
    tags: input.badge ? [input.badge.toLowerCase().replace(/\s+/g, '-')] : [],
  }
}

/** The 12 pieces from the reference catalogue, with their real prices and descriptions. */
export const products: Product[] = [
  build({
    id: 'aadi-yogi',
    name: 'Aadi Yogi',
    badge: 'Signature Piece',
    category: 'lord-shiva',
    priceRupees: 3000,
    description:
      'Serene bust of Adiyogi Shiva with the crescent moon, flowing jata locks and the coiled serpent at his shoulder.',
    featured: true,
    heroOrder: 2,
    devaName: 'आदियोगी',
  }),
  build({
    id: 'adhikara-nandi',
    name: 'Adhikara Nandi',
    category: 'lord-shiva',
    priceRupees: 2000,
    description:
      'Adhikara Nandi in a graceful dancing stance, carrying Lord Shiva and Parvati on his shoulders, on a lotus pedestal.',
    heroOrder: 4,
  }),
  build({
    id: 'nataraja',
    name: 'Nataraja',
    badge: 'Cover Piece',
    category: 'lord-shiva',
    priceRupees: 2000,
    description:
      'Lord Shiva as the cosmic dancer, framed by the flaming Prabhavali ring and standing on a tiered temple base.',
    featured: true,
    heroOrder: 1,
    devaName: 'नटराज',
  }),
  build({
    id: 'kaliya-krishna',
    name: 'Kaliya Krishna',
    category: 'vishnu-bhakti',
    priceRupees: 2000,
    description:
      'Young Krishna dancing victoriously on the many hoods of the serpent Kaliya, full of movement and detail.',
    featured: true,
    heroOrder: 3,
  }),
  build({
    id: 'dandanatha-varahi',
    name: 'Dandanatha Varahi',
    category: 'devi-shakti',
    priceRupees: 2000,
    description:
      'Goddess Varahi, commander of the Divine Mother’s forces, seated on a lotus throne holding her sacred weapons.',
    heroOrder: 6,
  }),
  build({
    id: 'sri-hanuman',
    name: 'Sri Hanuman',
    category: 'vishnu-bhakti',
    priceRupees: 1500,
    description:
      'Sri Hanuman with a tall temple crown, seated on a rocky mount in a pose of devotion and strength.',
    devaName: 'हनुमान',
  }),
  build({
    id: 'durga-ammavaru',
    name: 'Durga Ammavaru',
    category: 'devi-shakti',
    priceRupees: 1500,
    description:
      'Durga Ammavaru riding her lion, holding the trishul and sword, crowned with a radiant halo.',
    featured: true,
    heroOrder: 5,
    devaName: 'दुर्गा',
  }),
  build({
    id: 'kanakadhara-lakshmi',
    name: 'Kanakadhara Lakshmi',
    category: 'devi-shakti',
    priceRupees: 1500,
    description:
      'Goddess Lakshmi seated on a lotus, flanked by overflowing pots of gold, the giver of abundance.',
    featured: true,
    heroOrder: 7,
    devaName: 'लक्ष्मी',
  }),
  build({
    id: 'hayagriva',
    name: 'Hayagriva',
    category: 'vishnu-bhakti',
    priceRupees: 1500,
    description:
      'Lord Hayagriva, the deity of knowledge and learning, seated with the conch, chakra and sacred book.',
  }),
  build({
    id: 'yelli',
    name: 'Yelli',
    category: 'temple-art',
    priceRupees: 600,
    description:
      'The mythical temple guardian Yali (Yelli), a lion-like creature with an ornate saddle and curling tail.',
  }),
  build({
    id: 'sri-venkateswara-swamy',
    name: 'Sri Venkateswara Swamy',
    category: 'vishnu-bhakti',
    priceRupees: 500,
    description:
      'Lord Venkateswara of Tirumala with his tall kireetam, flanked by the sacred shankha and chakra.',
    heroOrder: 8,
    devaName: 'वेंकटेश्वर',
  }),
  build({
    id: 'indrajith',
    name: 'Indrajith',
    subtitle: '2 in 1 Temple Gopuram',
    category: 'temple-art',
    priceRupees: 350,
    description:
      'A 2-in-1 temple gopuram with a golden multi-tier tower on a carved black base, a compact piece of temple architecture.',
    heroOrder: 9,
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
