# Srishti Artlier — theme migration plan

Reference: `C:\Users\thesu\Downloads\admin` (the real storefront).
Approach: **styles and data only**. No component rewrites. Every change is either a token
value, an asset, a font stack, or fixture data.

## 1. Tokens (`styles/tokens.css`) — values only, names unchanged

Keep the semantic names (`ink-950`, `bone`, `gold-300`, `sandal-50`, `clay-800`) so every
existing `text-bone` / `bg-ink-950` keeps working, and repoint them at the reference palette.
That is why no component has to change.

| Token | Old (sanctum) | New (reference) |
|---|---|---|
| `ink-950` | `#0E0907` | `#160305` warm near-black with a red undertone |
| `ink-900` | `#150D0A` | `#1F0507` |
| `ink-800` | `#1E1310` | `#2B0A0C` |
| `ink-700` | `#2A1B16` | `#3A0F12` |
| `saffron-500` | `#E8871E` | `#CDA656` the reference CTA gold |
| `ember-400` | `#F2A33A` | `#E0BE74` |
| `gold-300` | `#E4C98A` | `#FAE094` |
| `gold-500` | `#C9A24A` | `#D4A038` |
| `gold-700` | `#7A5C18` | `#7E5410` (darkened from `#B57C1E`, which is only 3.3:1 on sandal) |
| `kumkum-700` | `#7E1618` | `#5E0C0E` |
| `kumkum-500` | `#A3201F` | `#94181A` the reference crimson |
| `kumkum-300` | `#E4695F` | `#E08A7E` (error text on dark) |
| `tulsi-700` | `#2F4A3A` | `#2F4A3A` unchanged (success stays a cool note) |
| `sandal-50` | `#FAF3E6` | `#FAF6F0` pearl |
| `sandal-100` | `#F4E9D6` | `#F5EFE6` cream |
| `sandal-200` | `#E6D5B8` | `#EAE0D2` |
| `sandal-300` | `#CDB78F` | `#D8C9B6` |
| `clay-600` | `#6B5646` | `#755658` muted rose-brown |
| `clay-800` | `#3B261B` | `#2A1113` |
| `bone` | `#F1E6D2` | `#F7EDE3` |
| `bone-muted` | `#B8A78C` | `#C9B3AC` |
| `hairline-dark` | gold 18% | `rgb(250 224 148 / 0.20)` |
| `hairline-light` | clay 14% | `rgb(42 17 19 / 0.14)` |

New tokens for the reference's textures and gradients (added, not replacing):

- `--texture-crimson`: the `red-bg.jpg` texture, used as the hero and medallion surface.
- `--grad-gold`: `linear-gradient(135deg, #FBE5A2, #E5B856 45%, #B87E22)` — the reference
  gold, for hairlines and the medallion ring only, never on text.
- `--grad-crimson`: `linear-gradient(135deg, #A81C1F, #7D1113)`.

## 2. The hero texture, as an effect

The reference hero is not red-flat: it is a mottled crimson fabric/stone photograph with a
soft radial lift behind the sculpture. Reproducing it as an **effect** (per the brief: "use
that texture as main theme not image but that effect"):

1. A CSS multi-stop radial + conic stack tuned to the sampled colours of `red-bg.jpg`
   (base `#94181A`, veins `#B11216`, shadow `#5E0C0E`), plus the existing grain layer.
2. A slow `background-position` drift on the deepest layer only, 30 s, `sine.inOut`,
   disabled under reduced motion — this is the "living velvet" feel, not a slideshow.
3. The radial lift behind the object becomes gold-tinted instead of orange.

Implemented in `styles/surfaces.css` as `.crimson-velvet`. The hero, the collection header
and the product viewer backdrop all reuse that one class, so it is one effect, not three.

## 3. Real photography replaces procedural placeholders

The reference ships cutout PNGs and JPGs for all 12 pieces. Copy to
`public/media/products/` and point the product fixture at them:

- `image` (grid/poster), `cutout` (hero and cards, transparent PNG).
- `MediaPlaceholder` keeps working: when `image` exists it renders `<img>`, otherwise the
  SVG silhouette. One branch in one component.

Keep the Three.js viewer as-is. It is the differentiator, and it already falls back to the
poster when a GLB is absent.

## 4. The Sacred Sanctums section

Reuse the reference's design as the collections section: four circular prabhavali
medallions on the velvet, gold ring, three mini thumbnails tucked under the disc, and an
"Explore N Pieces" pill that fills with the velvet on hover.

Built with the existing `Collection` data extended with `cover` + `thumbs` (real product
ids), one new component `features/home/SanctumMedallions.tsx`, one CSS block. The animation
is the ring rotating 32° and the disc scaling 1.09 on hover, plus a staggered entrance.

## 5. Logo, favicon, name

- `logo-full-cropped.png` → `public/media/brand/wordmark.png` (header, footer).
- `logo-icon-cropped.png` → `public/media/brand/mark.png` and `public/favicon.svg`
  (regenerated as an SVG of the same flame mark so it stays crisp at 16 px).
- `brand.name` → **Srishti Artlier**; `devaName` keeps a Devanagari accent but must be a real
  word. Use `सृष्टि` (srishti, "creation").
- Wordmark component renders the image instead of the Marcellus text.

## 6. Typography — unchanged

Marcellus / Tiro Devanagari Hindi / Hanken Grotesk stay. The reference's Cinzel, Playfair,
Cormorant and Plus Jakarta are explicitly **not** imported.

## 7. Data

Replace the 30-item fictional catalogue with the reference's 12 real pieces, 4 real realms
(`Lord Shiva`, `Devi Shakti`, `Vishnu & Bhakti`, `Temple Art`), real prices (₹350–₹3,000),
real sizes (S/M/L), real descriptions, and the hero slide set. Coupons become
`SRISHTI10`, `MANDIR200`, `FESTIVE15`. Shipping threshold becomes ₹2,000.

## Order of work and checks

1. Tokens + surfaces + fonts wiring → contrast script must pass.
2. Copy assets → fixtures (12 products, 4 collections) → media branch in `MediaPlaceholder`.
3. Wordmark + favicon + brand strings.
4. Sanctum medallions + hero velvet effect.
5. Screenshot sweep at 390/768/1440, reduced motion, WebGL off, full purchase flow.
6. `pnpm test`, boundary guard, contrast, impeccable + sloplint, `pnpm build`.
