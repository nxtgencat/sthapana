import type { Collection } from '../schemas'

export const collections: Collection[] = [
  {
    slug: 'murtis',
    name: 'Murtis',
    shortName: 'Murtis',
    line: 'Seated and standing forms for the home mandir.',
    description:
      'Quiet silhouettes in brass, stone and rosewood. Each piece begins as a digital sculpt and is finished by hand after printing. Studio photography and the client’s real models replace the placeholders shown here.',
    span: 'tall',
    silhouette: 'stack',
    order: 1,
  },
  {
    slug: 'diyas-and-lamps',
    name: 'Diyas and Lamps',
    shortName: 'Diyas',
    line: 'One flame, held steady.',
    description:
      'Lathe-turned diyas and standing lamps. The flame sits low and protected, so the light stays where you place it.',
    span: 'wide',
    silhouette: 'diya',
    order: 2,
  },
  {
    slug: 'yantras-and-plates',
    name: 'Yantras and Plates',
    shortName: 'Yantras',
    line: 'Geometry cut thin into metal.',
    description:
      'Engraved plates for a shelf or a puja table. Line work only — no printed colour, no applied imagery.',
    span: 'standard',
    silhouette: 'plate',
    order: 3,
  },
  {
    slug: 'bells-and-kalash',
    name: 'Bells and Kalash',
    shortName: 'Bells',
    line: 'Sound and vessel.',
    description:
      'Hand-bell forms and kalash vessels with a turned shoulder and a weighted base. The bell is tuned for a low, short ring.',
    span: 'standard',
    silhouette: 'bell',
    order: 4,
  },
  {
    slug: 'temple-miniatures',
    name: 'Temple Miniatures',
    shortName: 'Temples',
    line: 'A small architecture for a small room.',
    description:
      'Miniature sanctums and wall shelves that hold one object and one light. Built in sections, assembled by hand.',
    span: 'standard',
    silhouette: 'stack',
    order: 5,
  },
  {
    slug: 'gift-sets',
    name: 'Gift Sets',
    shortName: 'Gifts',
    line: 'Packed to arrive without ceremony.',
    description:
      'A diya, a bell and a plate, boxed together with a written card. Choose the finish once and the set follows.',
    span: 'wide',
    silhouette: 'stack',
    order: 6,
  },
]
