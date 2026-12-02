import type { Collection } from '../schemas'

const img = (id: string) => `/media/products/${id}.jpg`
const cut = (id: string) => `/media/products/${id}-cutout.png`

/**
 * The four sacred realms from the reference storefront.
 * Cover and thumbnails are real product photography.
 */
export const collections: Collection[] = [
  {
    slug: 'lord-shiva',
    name: 'Lord Shiva',
    shortName: 'Shiva',
    line: 'The destroyer, the dancer, the first yogi.',
    description:
      'Adiyogi in meditation, Nataraja mid-dance, and Adhikara Nandi carrying the divine couple. Each piece is printed with fine crown and ornament detail, then inspected by hand.',
    order: 1,
    cover: img('nataraja'),
    thumbs: [img('aadi-yogi'), img('adhikara-nandi'), img('nataraja')],
  },
  {
    slug: 'devi-shakti',
    name: 'Devi Shakti',
    shortName: 'Devi',
    line: 'The mother, in her many forms.',
    description:
      'Durga on her lion, Lakshmi with her overflowing pots, Varahi commanding the divine forces. Radiant halos and weapon detail, printed at scale.',
    order: 2,
    cover: img('durga-ammavaru'),
    thumbs: [img('dandanatha-varahi'), img('kanakadhara-lakshmi'), img('durga-ammavaru')],
  },
  {
    slug: 'vishnu-bhakti',
    name: 'Vishnu & Bhakti',
    shortName: 'Vishnu',
    line: 'Preservation, devotion and play.',
    description:
      'Krishna triumphant over Kaliya, Hanuman in devotion, Hayagriva with the sacred book, Venkateswara of Tirumala. The bhakti line, in miniature.',
    order: 3,
    cover: img('kaliya-krishna'),
    thumbs: [img('sri-hanuman'), img('hayagriva'), img('sri-venkateswara-swamy')],
  },
  {
    slug: 'temple-art',
    name: 'Temple Art',
    shortName: 'Temple',
    line: 'Architecture, carried home.',
    description:
      'A two-in-one gopuram tower and the mythical Yali guardian. Compact pieces of temple architecture, printed on carved bases.',
    order: 4,
    cover: img('indrajith'),
    thumbs: [img('yelli'), img('indrajith'), img('yelli')],
  },
]

export { img, cut }
