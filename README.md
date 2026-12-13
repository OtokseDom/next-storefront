# Next Storefront

Small storefront demo built for a technical assignment: product list and detail pages, a member-priced cart, and hosted Stripe Checkout in test mode.

## Stack

Next.js 16 (App Router, Server Components, Cache Components) · TypeScript · Tailwind CSS v4 · Zustand · Stripe (test mode)

## Setup

```bash
npm install
cp .env.example .env.local   # add STRIPE_SECRET_KEY (test mode)
npm run dev                  # http://localhost:3000
```

The only environment variable is `STRIPE_SECRET_KEY` (Stripe Dashboard → Developers → API keys, test mode). It stays server-side; there is no Stripe.js on the client because Checkout is hosted by Stripe.

## Stripe test mode

Checkout redirects to Stripe's hosted page. Use test card `4242 4242 4242 4242` with any future expiry date, any CVC, and any ZIP.

## Architecture

- **Product data** lives in `data/products.json` (prices in integer cents). It is read through `lib/products.ts` in Server Components; only plain product props cross into Client Components.
- **Cart state** is Zustand (`store/cart.ts`) and holds just `{ sku, quantity }` lines plus the `isMember` toggle. No prices are stored client-side.
- **Pricing** lives in `lib/pricing.ts` and is shared by the cart UI and the checkout API, so displayed totals and charged totals always agree.
- **Checkout** (`app/api/checkout/route.ts`) re-reads the catalog, re-validates stock, merges duplicate lines and rebuilds Stripe line-item prices server-side. Client quantities are validated; client prices are never accepted.
- **Hosted Stripe Checkout** is created with the server SDK only, then the browser is redirected to `session.url`. Success lands on `/checkout/success`; cancel returns to `/cart`.

## Routes

| Route                | Purpose                                |
| -------------------- | -------------------------------------- |
| `/`                  | Product list                           |
| `/products/[sku]`    | Product detail                         |
| `/cart`              | Cart, membership toggle, totals        |
| `/checkout/success`  | Order confirmation                     |
| `POST /api/checkout` | Validates cart, creates Stripe session |

## Notes and known trade-offs

- The cart is intentionally in-memory: refreshing or returning from Stripe resets it (scope choice for this assignment).
- Membership is a demo toggle, not a real entitlement.
- There are no webhooks or session verification; the success page assumes the redirect implies payment.

## What I would add for production

- **Cart persistence** (Zustand `persist` or a server-side cart) so refreshes and Stripe round-trips keep items.
- **Real auth and membership** so entitlement is verified server-side instead of a client toggle.
- **Stripe webhooks** (`checkout.session.completed`) to confirm payment and drive fulfilment, plus session verification before showing a success page.
- **Inventory reservations** so concurrent checkouts cannot oversell stock.
- **A real catalog** (database/CMS) with search and filtering instead of a JSON file.
- **Tests** (unit tests for pricing, Playwright checkout e2e), error monitoring, and rate limiting on the checkout API.
