# Data layer

Everything the UI reads comes through this folder. The UI never imports a fixture.
`scripts/check-boundaries.mjs` (run by `pnpm lint`) fails the build if anything outside
`src/data` imports `data/db/*` or `data/seed`.

## Shape

```
brand.ts          brand, shipping, returns, legal strings — all DEMO
schemas.ts        zod schemas; every repository return is validated by shape
db/               fixtures: collections, products, coupons, pincodes, occasions, faqs
seed.ts           in-memory demo DB; persists orders/addresses/users/wishlist/reminders
                  to localStorage "sthapana-demo-db" with a version key
network.ts        150–500ms jitter; failure injection via ?fail=1 or VITE_FAIL=1
repositories/     async functions shaped like a real API
```

| Repository | Functions |
|---|---|
| `products.ts` | `listProducts`, `getProduct`, `getFacets`, `getFeatured`, `getRelated`, `getProductsByIds`, `getHomepool` |
| `collections.ts` | `listCollections`, `getCollection`, `collectionCounts` |
| `search.ts` | `search`, `popularSearches` |
| `orders.ts` | `placeOrder`, `getOrder`, `listOrders`, `getStatusTimeline` |
| `users.ts` | addresses, wishlist, reminders, `sendOtp`, `verifyOtp` |
| `coupons.ts` | `getCoupon`, `listCoupons`, `listPublicCodes` |
| `shipping.ts` | `listShippingMethods`, `getShippingQuote` |
| `payments.ts` | `charge` — a stub; Cashfree replaces this file |
| `occasions.ts` | `listOccasions`, `getOccasion`, `checkPincode` |
| `content.ts` | `listFaqs` |

## Swapping a repository for a real API

The signatures are already the shape a fetch call returns. For example, replace this:

```ts
// src/data/repositories/products.ts
export async function getProduct(slug: string): Promise<Product> {
  return throughNetwork(() => {
    const found = products.find((p) => p.slug === slug)
    if (!found) throw new NotFoundError('That object is not in the catalogue.')
    return found
  })
}
```

with this:

```ts
export async function getProduct(slug: string): Promise<Product> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/products/${slug}`)
  if (res.status === 404) throw new NotFoundError('That object is not in the catalogue.')
  if (!res.ok) throw new NetworkError('The catalogue is not responding.')
  return productSchema.parse(await res.json())
}
```

Rules:

1. Keep the function name and return type. Nothing in `src/features` changes.
2. Parse with the zod schema in `schemas.ts`. The UI trusts the types, not the server.
3. Throw `NotFoundError` for a missing record and `NetworkError` for a failed call; the UI
   already renders a distinct state for each.
4. Move money to the server when you have one. `placeOrder` recomputes shipping server-side
   today; a real backend must also recompute prices, discounts and GST, and must never accept
   a client-supplied total.
5. Delete `seed.ts` and the `db/` fixtures once every repository points at the API.

## Payments

`repositories/payments.ts` is a single `charge()` function with three outcomes: success,
decline and invalid. Cashfree replaces this module in phase 2 without touching checkout:
map its order-create → checkout → verify flow into the same signature.

Demo behaviour:

- UPI `demo@okhdfc` succeeds. A VPA containing `fail` declines.
- Card `4111 1111 1111 1111` succeeds. A card ending `0002` declines.
- COD succeeds under ₹10,000 where the pincode is cash-serviceable.

## Demo data

30 products across 6 collections, 4 finishes, 1–2 sizes each, DEMO ratings and reviews.
Coupons: `SHUBH10`, `FIRST250`, `SANCTUM20` (inactive), `DIWALI24` (expired).
Pincodes: 17 serviceable, 9 with express.
Festival dates are placeholders and follow a lunar calendar — verify before launch.
