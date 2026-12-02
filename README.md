# Sthapana

A premium storefront for devotional objects designed in 3D, printed, and finished by hand.
React + Vite + TypeScript, Tailwind v4, GSAP, Three.js via React Three Fiber. All data is demo
data behind an async repository layer.

## Run

```bash
pnpm install
pnpm dev        # http://localhost:5273
pnpm test       # 50 unit tests
pnpm build      # production bundle
pnpm preview    # serve the build on 4273
pnpm lint       # oxlint + the data-boundary guard
pnpm contrast   # WCAG check of every token pairing
```

## What is where

| Path | Contents |
|---|---|
| `src/app` | router, providers, error boundary, Shell / Checkout / Account layouts, header, footer, overlays |
| `src/pages` | one thin file per route |
| `src/features` | catalog, cart, checkout, account, orders, home sections, 3D viewer, content |
| `src/ui` | Button, Field, Price, Swatch, Sheet, Dialog, Tabs, Accordion, Badge, Placeholder, Skeleton, EmptyState, QuantityStepper |
| `src/three` | Scene, materials, procedural forms, lighting, plinth, framing, GLB slot |
| `src/state` | cart, wishlist, ui, auth, checkout |
| `src/data` | brand, schemas, fixtures, seed, network, repositories — see `src/data/README.md` |
| `src/lib` | money, pricing (+ tests), contrast, gpu capability, cn |
| `src/styles` | tokens (`@theme`), base, grain |

## Design

`DESIGN.md` records the sanctum/sandal system, the type ramp, the only four allowed gradients,
the signature details (flame light, plinth, hairline sweep, spec plaque, diya moment) and the
respect rules (objects upright, orbit clamped 20°–95°, faceless placeholders, sacred symbols
never tiled).

`PRODUCT.md` records what the store is, who it is for, and which business claims are DEMO.

## Data and models

- Swap a repository for `fetch`: `src/data/README.md`.
- Drop a GLB and point the fixture at it: `public/models/README.md`.

## Checks

- `pnpm test` — pricing (coupon caps, minimums, COD limits, engraving, removed variants,
  price drift), cart edges, `placeOrder` idempotency and COD/shipping guards. 50 tests.
- `pnpm lint` — oxlint plus `scripts/check-boundaries.mjs`, which fails if UI code imports a fixture.
- `pnpm contrast` — every text pairing used, asserted against WCAG AA.
- `pnpm dlx impeccable detect http://localhost:4273` — UI anti-pattern scan.
- `node ~/.agents/skills/hallmark/scripts/sloplint.mjs src` — second slop detector.

## Known limits

- Payments are a stub; Cashfree replaces `src/data/repositories/payments.ts` in phase 2.
- Photography and real GLB models are placeholders; procedural forms are abstract by design.
- The Three.js `Clock` deprecation warning comes from `@react-three/fiber`, not this code.
- Festival dates are placeholders and must be verified before launch.
