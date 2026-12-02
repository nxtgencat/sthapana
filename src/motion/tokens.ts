export const durations = {
  ui: 0.2,
  fast: 0.15,
  reveal: 0.9,
  revealSlow: 1.2,
  hero: 2.2,
} as const

export const eases = {
  ui: 'power3.out',
  reveal: 'expo.out',
  sanctum: 'cubic-bezier(0.16, 1, 0.3, 1)',
  ambient: 'sine.inOut',
} as const

export const stagger = {
  text: 0.09,
  link: 0.06,
  card: 0.07,
} as const
