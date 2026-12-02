# Sthapana — build plan

Derived from the approved brief (sections 3–10). Phases follow section 13.

## 0. Setup
1. Vite + React + TS strict, Tailwind v4 via `@tailwindcss/vite`.
2. Alias `@/` → `src/`. Paths in tsconfig + vite.
3. Vitest + jsdom + testing-library. `pnpm test`.
4. ESLint-equivalent boundary rule: project uses `oxlint` (Vite 8 default) + a custom
   Node guard script `scripts/check-boundaries.mjs` wired into `lint`. A true ESLint
   install is optional; the boundary must fail the build if violated.
5. `PRODUCT.md` + `DESIGN.md` written once (impeccable init/document equivalent).

## 1. Tokens and type
1. `styles/tokens.css` — `@theme` with the sanctum/sandal palette, radii, eases, shadows, fonts.
2. `styles/base.css` — resets, focus rings, selection, scrollbar, image outline, `svh`.
3. `styles/grain.css` — static feTurbulence data URI at 3.5%.
4. Fonts imported in `main.tsx` from fontsource.
5. Contrast verification script `scripts/contrast.mjs` — prints ratios for every pairing.

## 2. Data layer and state (TDD for money/cart/orders)
1. `brand.ts`, `schemas.ts`.
2. `db/` fixtures: 6 collections, 30 products, coupons, pincodes, occasions, faqs.
3. `seed.ts` localStorage store with versioned key.
4. `network.ts` jitter + failure injection.
5. `repositories/` async, zod-parsed.
6. `lib/pricing.ts` pure integer-paise functions — tests first.
7. `state/` zustand stores; cart tests.
8. `placeOrder` idempotency test.

## 3. Primitives
Button, Input, Field, Sheet, Dialog, Tabs, Accordion, Badge, Price, QuantityStepper,
Swatch, Skeleton, EmptyState, Placeholder, Chip, Tooltip, Progress.

## 4. 3D foundation
- `lib/gpu.ts` capabilities.
- `three/materials.ts` finish presets.
- `three/ProceduralObject.tsx` lathe/extrude/stack forms.
- `three/Lighting.tsx` flame flicker + drei Environment lightformers.
- `three/Pedestal.tsx`.
- `three/Scene.tsx` canvas wrapper, offscreen pause, adaptive dpr.
- `three/ModelSlot.tsx` GLB or procedural.
- `viewer3d/` viewer with constrained orbit, tabs, scale reference, keyboard.
- CSS poster fallback.

## 5. Home hero
- Intro sequence GSAP, sessionStorage, skippable.
- Ember particles canvas 2D.
- Poster → 3D handoff.

## 6. Shell and home sections
- Announcement, header, mega panel, overlay menu, search overlay, cart drawer, footer.
- Collections asymmetric grid, pinned finish story, featured tilt grid, craft timeline,
  occasions, gifting preview, sandal care section, voices, FAQ.

## 7. Catalog
- `/shop`, `/collections/:slug`, filters, sort, chips, load more, URL state.
- `/search`.
- `/product/:slug` with viewer, spec plaque, finish/size/engraving/gift, pincode,
  accordions, related, reviews.

## 8. Cart and checkout
- Cart page + drawer.
- Checkout single page with 6 collapsible steps, sandal surface.

## 9. Confirmation, auth, account, static
- Diya moment, timeline, petals.
- Phone OTP login.
- Account overview/orders/detail/addresses/mandir list/reminders/profile/payments/help.
- Static policy pages.

## 10–13. Motion, responsive, quality gates, security
- Reduced-motion audit, width sweep, keyboard flow, slop detectors, contrast,
  build, security review of client app.
