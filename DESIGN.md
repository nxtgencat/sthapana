# Design system — Srishti Artlier

Palette and surfaces from the reference storefront at
`C:\Users\thesu\Downloads\admin`. Fonts are not the reference's: Marcellus / Tiro Devanagari
Hindi / Hanken Grotesk are kept.

## One sentence
A white gallery with crimson and gold: sculpture photography leads, the brand colour is an
accent and a frame, and every reading surface is light.

## Surfaces
- **White** `#FFFFFF` — page base, cards, header, forms.
- **Pearl** `#FAF6F0` — alternating sections, spec plaques.
- **Sandal** `#F6F0E8` — care section, gift wrap panels.
- **Crimson velvet** — hero, footer, product image wells, medallion discs. Never behind body text.

## Palette
Defined once in `src/styles/tokens.css` under `@theme`. Every text pairing is verified by
`scripts/contrast.mjs`.

| Role | Token | Value | Contrast |
|---|---|---|---|
| Page | `landing` | `#FFFFFF` | — |
| Pearl section | `sandal-50` | `#FAF6F0` | — |
| Body text | `clay-800` | `#2A1113` | 17.68:1 on white |
| Secondary text | `clay-600` | `#6F5153` | 7.05:1 on white |
| Primary action | `kumkum-500` | `#94181A` | 8.73:1 on white |
| Deep crimson | `kumkum-700` | `#5E0C0E` | — |
| Gold text on light | `gold-700` | `#7E5410` | 6.17:1 on pearl |
| Gold metal | `gold-500` | `#D4A038` | hairline / fill only |
| Bright gold | `gold-300` | `#E8C882` | on crimson only |
| Hero CTA fill | `saffron-500` | `#CDA656` | 8.75:1 with `clay-800` text |
| Success | `tulsi-700` | `#2F4A3A` | 9.02:1 on pearl |
| Velvet base / vein / deep | `velvet-*` | `#8E1618` / `#B11216` / `#380407` | — |

Every semantic token name is unchanged from the earlier build, so components never needed
rewriting when the theme flipped — only the values in `tokens.css` changed.

## The crimson velvet, as an effect
Not the reference photograph: five layered radial gradients tuned to the sampled colours of
`red-bg.jpg`, blended screen/multiply, with a 34 s drift on the mottling layers only, gated
behind `prefers-reduced-motion`. `.crimson-velvet` is used by the hero, footer, product image
wells and medallion discs — one effect, not several.

## Light-theme rules
- Body text is always `clay-800` on white/pearl; never white on gold (2.3:1).
- The hero CTA is gold fill with **dark** text, matching the reference.
- Cards are white with a 1 px `hairline-light` border and `shadow-lit`; no dark cards.
- Product photography sits on the velvet well, so the sculpture reads against depth while the
  card body stays light for the name and price.
- Gold is metal and hairlines. Gold text is allowed only at `gold-700` on light.

## Shape and detail
- Radii: card 14–16, control 10, pill 999.
- Buttons are full pills (the reference's `border-radius: 99px`), crimson fill, white text.
- Focus: 2 px `kumkum-500`, offset 2, on light. On velvet, 2 px `gold-300`.
- Icons: lucide only, one stroke weight per context, `currentColor`.

## Sacred Sanctums
Circular prabhavali medallions on white: a 24-tick SVG gold ring rotating 32° on hover, real
cover photography in a gold ring, three mini thumbnails under the disc, and an
"Explore N Pieces" pill that fills crimson on hover.

## Type
- Display **Marcellus** — headings, plaques.
- **Tiro Devanagari Hindi** — one Hindi accent per section at most, `lang="hi"`.
- Body **Hanken Grotesk Variable** 400/500/600.
- Numerals in the sans face with `.num` tabular figures: Marcellus renders `0` as an oval.

## No variants, no specs plaque, no 3D
Each piece has exactly one size (S/M/L), one price and one finish. There is no variant
selector, no spec plaque, no engraving field, no gift wrap, and no three.js in the bundle.

The product page is: photograph, name, price, stock, quantity and Add to cart, delivery check,
three accordions (material, care, shipping/returns), and the story. Nothing else.

All product imagery is the real photograph in `public/media/products/<slug>.jpg`, used in the
hero, cards and product page. There is no cutout/photo toggle and no procedural stand-in.

## Commerce patterns
- **Filters**: size chips, price radios, availability checkboxes. No switches (they overflowed
  at 390 px and read inconsistently against the rest of the form language).
- **Pagination**: numbered pages with prev/next, not "load more". Filters reset to page 1.
- **Coupons**: `SRISHTI10`, `MANDIR200`, `FESTIVE15`.
- **Free delivery** over ₹2,000.

## Support and socials
Instagram (`@srishtiartlier`) in the header and footer, WhatsApp in the footer, both as real
links. No hardcoded illustration SVGs: every icon is from lucide, and every brand mark is your
logo file.

## Corrections log
1. **White on gold is 2.3:1.** The hero CTA uses `clay-800` on gold (8.75:1), matching the reference.
2. **A header that floats over a crimson hero must be white itself,** or its nav text disappears.
   The header is a white bar; the hero begins below it.
3. **`repeating-linear-gradient` reads as wallpaper** on the velvet. Radial blobs only.
4. **Availability switches overflowed** the 200 px filter column. Checkboxes fit and match the form language.
5. **"Load more" gives no way back.** Numbered pagination with URL state does.
6. **`<em>` inside `<h1>` is flagged.** Use a `<span>` with the accent colour.
7. **Marcellus `0` is an oval.** Counts use the sans face with tabular figures.
8. **Products with real photography default to Photos,** never a procedural stand-in.
9. **Variant price steps must not undercut the reference price.** Sizes and finishes are gone now,
   so the reference price is the price.
10. **UI must not import `data/db/*`.** `tierLabels` and `categoryLabels` live in the repository
    so the boundary guard stays clean.
