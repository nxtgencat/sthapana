# Srishti Artlier

A storefront for 3D-printed temple sculptures, ported from the reference storefront in
`C:\Users\thesu\Downloads\admin`. Light theme, real catalogue, no 3D runtime.

## Run

```bash
pnpm install
pnpm dev        # http://localhost:5273
pnpm test       # 46 unit tests
pnpm build      # production bundle
pnpm preview    # serve the build
pnpm lint       # oxlint + data-boundary guard
pnpm contrast   # WCAG check of every token pairing
```

## Stack

React 19, Vite 8, TypeScript strict, Tailwind v4 (`@tailwindcss/vite`, tokens in CSS `@theme`),
GSAP for scroll reveals, TanStack Query for server-like data, Zustand for cart/auth/ui,
react-hook-form + zod for forms, Radix for dialogs and accordions, vaul for sheets.

**No three.js.** The 3D viewer, procedural objects, GLB slot and GPU capability check were
removed along with `three`, `@react-three/fiber`, `@react-three/drei` and `@types/three`.

## Structure

```
src/
  app/        router, providers, layouts (Shell / Checkout / Account), header, footer, overlays
  pages/      one thin file per route
  features/   catalog, cart, checkout, account, orders, home sections, content
  ui/         Button, Field, Price, Sheet, Dialog, Tabs, Accordion, Badge, Skeleton, EmptyState
  state/      cart, wishlist, ui, auth, checkout
  data/       brand, schemas, fixtures, seed, network, repositories  (see src/data/README.md)
  lib/        money, pricing (+ tests), contrast, cn
  styles/     tokens, base, surfaces
public/media/ brand, products, posters, texture
```

## Catalogue

Twelve pieces across four realms, with the reference's real prices (₹350–₹3,000), real
descriptions and one size bucket each (S/M/L). No colour or size variants, by design.

Real photography in `public/media/products/<slug>.jpg` and `<slug>-cutout.png`.

## Commerce

- Free standard delivery over ₹2,000; express ₹249; COD ₹75 up to ₹10,000.
- Coupons `SRISHTI10`, `MANDIR200`, `FESTIVE15`.
- Checkout is four steps: contact, address and delivery, delivery method, payment with a final review read-back.
- Payments are a stub; Cashfree replaces `src/data/repositories/payments.ts`.
- Orders persist to `localStorage` under `srishti-demo-db`, idempotent on a client key.

## Checks

- `pnpm test` — pricing (coupon caps, minimums, COD, engraving, price drift), cart edges,
  `placeOrder` idempotency and shipping/COD guards. 46 tests.
- `pnpm lint` — oxlint plus `scripts/check-boundaries.mjs`, which fails if UI imports a fixture.
- `pnpm contrast` — every text pairing asserted against WCAG AA.
- `pnpm dlx impeccable detect http://localhost:5273` — two remaining findings, both intentional
  (the italic accent in the hero headline, and the 11.5 px announcement line).

## Known limits

- Payments are a demo stub.
- Festival dates are placeholders and follow a lunar calendar; verify before launch.
- GSTIN and trade licence strings are placeholders.
- WhatsApp number is a placeholder (`910000000000`).
