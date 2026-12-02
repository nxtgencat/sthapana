# Sthapana — Design system

## One sentence
A lit sanctum at night: warm black, one flame, antique gold as hairlines, objects glowing
from within. Rich from restraint.

## Theme split
- **Sanctum (dark)** — hero, product viewer, collections, craft. `ink-950` page base.
- **Sandal (light)** — checkout, account, policies, care. Flat `sandal-50`/`100`, no gradients.

## Palette
Defined once in `src/styles/tokens.css` under `@theme`. Every pairing used for text is
verified by `scripts/contrast.mjs` (all ≥ 4.5:1; large text ≥ 3:1).

| Role | Token |
|---|---|
| Dark page | `ink-950 #0E0907` |
| Raised card | `ink-800 #1E1310` |
| Body on dark | `bone #F1E6D2` |
| Secondary on dark | `bone-muted #B8A78C` |
| Flame / primary action | `saffron-500 #E8871E` |
| Gold hairline, large type | `gold-300 #E4C98A` |
| Gold text on sandal | `gold-700 #7A5C18` |
| Error on dark | `kumkum-300 #E4695F` |
| Error on sandal | `kumkum-500 #A3201F` |
| Success on sandal | `tulsi-700 #2F4A3A` |
| Sandal page | `sandal-50 #FAF3E6` |
| Body on sandal | `clay-800 #3B261B` |
| Secondary on sandal | `clay-600 #6B5646` |

Gold is a hairline and a highlight, never a flood, never gradient text.

## Type
- Display **Marcellus** — headings, plaques, numerals. Single weight, line-height 1.05–1.15.
- **Tiro Devanagari Hindi** — one Devanagari accent per section at most, `lang="hi"`.
- Body **Hanken Grotesk Variable** 400/500/600.
- Fluid: hero 48→120, h1 40→72, h2 30→48, h3 22→28, body 16–17.
- Nunerics for prices, dimensions, weights, counts: `.num` utility.

## Gradients (the only ones)
1. Ember glow behind hero and card media.
2. Vignette on dark sections.
3. Gold hairline rule (1px only).
4. Sandal is flat.

## Surface and depth
- Cards: `ink-800`, `--shadow-lit` (hairline + inner top light + warm ambient).
- Concentric radii: outer = inner + padding. Card 14, inner 8, control 10.
- Media outline: 1px pure white/black at 10% — never tinted.

## Signature details
1. **Flame light.** One warm point light with layered-sine flicker; also drives `--flame`
   so CSS ember glow breathes with the scene.
2. **Plinth.** Every object stands on a low dark plinth with a gold hairline and contact shadow.
3. **Gold hairline sweep** on card hover, 900ms once.
4. **Spec plaque.** Dimensions/weight/material as a museum label.
5. **Diya success moment.** One flame, once, on order confirmation.

## Motion
Cinematic where it matters, silent everywhere else.
- Eases: `power3.out` UI, `expo.out`/`--ease-sanctum` reveals, `sine.inOut` ambient.
- UI 150–250ms, reveals 700–1200ms, hero 2.2s.
- Animate transform/opacity only. No layout animation. No `transition: all`.
- Hover and press states in CSS. Scroll and timelines in GSAP.
- Reduced motion: intro, particles, tilt, pointer light, pinned story, orb and petals are off;
  100ms opacity fades remain; the 3D hero becomes a static poster.

## Respect rules (non-negotiable)
- Sacred objects upright, at dignity. Never under a cursor, on a floor, repeated as wallpaper,
  on a button, in a loader, or as decorative pattern.
- Never crop a face awkwardly, never flip, never show an object lying down.
- 3D viewer: polar angle 20°–95°, free azimuth, no pan, no underside.
- Placeholder forms are abstract and faceless. No deity likeness is attempted.
- Sacred symbols sparingly: one flame, one lotus, one Om — never tiled.
- No audio. No emoji. No humour.

## Components
Primitives live in `src/ui`. Radix for dialogs, sheets, tabs, accordions, selects.
Buttons scale to 0.96 on press. Focus: 2px gold-300 offset 2 on dark; 2px ink-900 on sandal.
Hit areas ≥ 44px on touch, 40px dense desktop.

## Anti-slop
No Inter/Roboto brand voice, no Cinzel/Playfair, no purple gradients, no neon, no glassmorphism
default, no gold gradient text, no blurred blobs, no eyebrow above every heading, no
centre-everything hero with two pills, no three identical feature columns, no nested cards,
no uniform radius, no lorem, no fake counts or scarcity. Copy is quiet, specific, short;
business claims marked DEMO.

## Corrections log
Collected while building and verified in the browser. Each one changed the system.

1. **Gold-on-saffron fails contrast.** Icons inside a saffron fill use `ink-950`, never gold.
2. **`kumkum-500` is a light-surface error colour only.** Its dark counterpart is `kumkum-300`
   (`#E4695F`, 6.11:1 on ink-950). Mixing them silently fails AA on dark.
3. **Any `gold-500` or `bone-muted` text below 70% opacity fails AA on ink-950.** Measured:
   gold-500 @55% = 3.17:1, @70% = 4.48:1, @80% = 5.55:1. Floor is 80% for text; the 70%
   band is only safe for decorative hairlines.
4. **Remove the tracked-uppercase eyebrow above headings.** The slop detector flagged eight
   of them; the brief bans them. Section openings now let the Marcellus heading carry the
   weight, with an optional hairline rule and a plain-sentence opener.
5. **No `uppercase` or wide tracking on functional micro-labels.** It reads as editorial
   scaffolding at 11px and fails the detector. Size carries the difference instead.
6. **11px body text is the floor, and 12px is better for anything a customer reads twice.**
   Uppercase labels stay at 12px without tracking.
7. **Marcellus renders `0` as an oval.** It reads as a loading spinner at hero size. Counts,
   prices and stats use Hanken Grotesk with `tabular-nums`; Marcellus is for words.
8. **The hero headline needs explicit GSAP start values.** Tailwind v4's `translate-y-*`
   writes the CSS `translate` property, which GSAP's `yPercent` does not override. Set
   `yPercent` from the timeline, not from a utility class.
9. **Reduced motion must un-hide every hero element, not just the `[data-hero-reveal]` group.**
   The headline lines and the object are separate targets; a single group reset leaves the
   page blank.
10. **Pinned scroll sections need the whole left column wrapped before the finish list.**
    An unclosed column pushes the list out of the layout and breaks the JSX tree.
11. **The order-confirmation page cannot call `useQuery` after an early return.** React's
    hook order breaks on the loading → loaded transition. All hooks run before any guard.
12. **The empty-cart guard must not race the success navigation.** `placeOrder` clears the
    cart and then navigates; a guard that fires on `lines.length === 0` bounces the customer
    to `/cart` before the confirmation mounts. Guard on a `placed` ref plus a short delay.
13. **Account and checkout routes need their own header.** They sit outside `Shell`, so the
    header must be mounted by each layout, with `pt-[68px]` on the light surface.
14. **A "pair" product needs two forms.** One lathe form labelled "Laya Pair" is dishonest;
    `PairForms` renders two offset silhouettes on one plinth.
15. **The renderer sets `PCFShadowMap` explicitly.** `PCFSoftShadowMap` is removed in current
    three; R3F's default emitted a console warning on every scene.
16. **Do not manually chunk `three`.** A `manualChunks` entry pulls it into the entry graph
    and Vite modulepreloads 1 MB of WebGL before first paint. Let the dynamic import split it.

