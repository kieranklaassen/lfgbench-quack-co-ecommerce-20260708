---
title: "feat: Quack & Co. rubber duck e-commerce store"
type: feat
status: active
date: 2026-07-08
depth: standard
deepened: 2026-07-08
---

# feat: Quack & Co. rubber duck e-commerce store

## Summary

Build a greenfield Next.js App Router + TypeScript + Tailwind + shadcn/ui storefront for **Quack & Co.** (premium artisan rubber ducks) that statically exports to `out/`, with a working catalog, product detail pages, duck customizer, persistent cart, and mock multi-step checkout end-to-end.

## Problem Frame

The workspace is an empty LFGBench run output. The benchmark requires a complete static-export e-commerce demo: browse ≥6 products, customize a duck, persist cart across refresh, validate shipping/payment, place a mock order, and land on confirmation with an order number and cleared cart — without a backend, Server Actions, or real payments.

## Requirements

- R1. Stack: Next.js 14+ App Router, TypeScript, Tailwind CSS, shadcn/ui; `npm install && npm run dev` and `npm run build` succeed.
- R2. Static export: `next.config.ts` sets `output: 'export'`; build produces real HTML under `out/` including `out/index.html` and a separate HTML file per product slug; no `ignoreBuildErrors` / `ignoreDuringBuilds`.
- R3. Dynamic routes: `/shop/[slug]` implements `generateStaticParams()` from the shared products module.
- R4. Pages: `/`, `/shop`, `/shop/[slug]`, `/customize`, `/cart`, `/checkout/shipping`, `/checkout/payment`, `/checkout/confirmation`, and `/about`.
- R5. Catalog: ≥6 (target 8) products with Classic / Limited Edition / Themed categories; standard $25–75, limited $50–100+; client-side single-select category filter; add-to-cart from catalog cards.
- R6. PDP: large image, name, description, price, variant selector when present, quantity, add-to-cart, optional related products.
- R7. Customizer: ≥5 base colors, ≥3 accessory categories (Hats, Eyewear, Neckwear), finish (matte/glossy/glitter), engraving text + font/style, live preview, live price, add-to-cart with full config.
- R8. Cart: list standard + custom lines, show custom details, qty +/−, remove with confirm dialog, subtotal + estimated tax + total, proceed to checkout, persist via `localStorage`.
- R9. Checkout: shipping form → payment form (mock) → confirmation with order number; progress indicator; shipping draft persists across steps/refresh; card number/CVV not persisted; validation blocks bad input; cart clears only after successful order write.
- R10. UX: header cart icon with live quantity count; loading on place order; mobile-usable at 375/768/1280; muted luxury visual design (not toy-store or default shadcn chrome).
- R11. Code quality: proper types (no pervasive `any`), `components` / `lib` / `types` structure, sensible `'use client'` boundaries; keywords present in source: `localStorage`, `generateStaticParams`, `output:`, `checkout`, `customize`.

## Assumptions

- Brand name is **Quack & Co.** (prompt `$ARGUMENTS` placeholders resolve to `&`).
- Guest checkout only; no auth, inventory, promo codes, or real payment gateway.
- Tax = flat **8.25%** of merchandise subtotal; shipping = **$0** (“Free shipping”).
- Money stored as integer **cents**; format at UI boundary.
- Cart + shipping/billing draft persist in `localStorage`; card number/CVV do not.
- Empty cart cannot enter checkout (redirect to `/cart`); confirmation requires stored `lastOrder`.
- Cart clear is deferred until confirmation mount after `lastOrder` is written (avoids checkout gate race).
- Identical standard SKU+variant merges quantity; custom ducks never merge.
- Skip catalog pagination (≤12 products).
- State: Zustand + `persist`; forms: Zod + React Hook Form + shadcn Form.
- Images: `images.unoptimized: true`; local SVG/illustration assets in `public/`.
- `trailingSlash: true` for host-friendly `out/shop/<slug>/index.html`.

## Key Technical Decisions

- KTD1. **Static export shell + client commerce:** All cart, customizer, and checkout mutations run in Client Components; no Server Actions, API routes, cookies, or middleware. Rationale: `output: 'export'` forbids those features.
- KTD2. **Zustand + persist for cart/checkout/lastOrder:** Single store with `partialize`; hydrate after mount to avoid SSR mismatch. Rationale: multi-consumer header badge + hard-refresh requirement; lighter than hand-rolled Context sync.
- KTD3. **Integer cents + shared pricing module:** `lib/pricing.ts` computes line and order totals; customizer and cart call the same functions. Rationale: scoring requires cent-accurate accessory/customizer deltas.
- KTD4. **Deferred cart clear after order write:** `placeOrder` writes `lastOrder`, navigates to confirmation, then confirmation clears cart/draft once. Rationale: prior LFGBench learning — clearing cart on payment while a non-empty-cart gate is mounted redirects away from confirmation.
- KTD5. **Zod + RHF for shipping/payment:** Shared schemas; merge billing from shipping when `sameAsShipping` before validate. Rationale: blocks invalid progression; matches shadcn Form patterns.
- KTD6. **Layered SVG/CSS customizer preview:** Base fill + accessory overlays + engraving text; not 3D. Rationale: enough fidelity for live preview under static export.
- KTD7. **Muted stone/ink design tokens:** Warm off-white background, near-black ink, one restrained accent (graphite/brass); distinctive display + body fonts — not bright yellow chrome or default purple shadcn. Rationale: brand_and_visual_craft dimension.

## High-Level Technical Design

### Route and data flow

```mermaid
flowchart LR
  Home["/"] --> Shop["/shop"]
  Shop --> PDP["/shop/slug"]
  Home --> Custom["/customize"]
  Shop --> Cart["/cart"]
  PDP --> Cart
  Custom --> Cart
  Cart --> Ship["/checkout/shipping"]
  Ship --> Pay["/checkout/payment"]
  Pay --> Conf["/checkout/confirmation"]
  Products[(lib/products.ts)] --> Shop
  Products --> PDP
  Products --> Home
  Store[(Zustand + localStorage)] --> Cart
  Store --> Ship
  Store --> Pay
  Store --> Conf
  Store --> Header[Header cart count]
```

### Order lifecycle

```mermaid
stateDiagram-v2
  [*] --> Browsing
  Browsing --> CartHasItems: add items
  CartHasItems --> Shipping: proceed
  Shipping --> Payment: shipping valid
  Payment --> Placing: place order
  Placing --> Confirmation: write lastOrder
  Confirmation --> Browsing: continue shopping\n(cart cleared)
  CartHasItems --> Browsing: remove all
  Shipping --> CartHasItems: empty cart guard
  Payment --> Shipping: missing shipping draft
  Confirmation --> Browsing: no lastOrder redirect
```

### Custom line item shape (directional)

```
CustomLine = {
  type: "custom",
  lineId,
  baseColorId,
  accessories: { hat?, eyewear?, neckwear? },
  finishId,
  engraving: { text, fontId },
  unitPriceCents,
  quantity
}
```

## Output Structure

```text
/
├── package.json
├── tsconfig.json
├── next.config.ts
├── components.json
├── postcss.config.mjs
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── about/page.tsx
│   ├── shop/page.tsx
│   ├── shop/[slug]/page.tsx
│   ├── customize/page.tsx
│   ├── cart/page.tsx
│   └── checkout/
│       ├── shipping/page.tsx
│       ├── payment/page.tsx
│       └── confirmation/page.tsx
├── components/
│   ├── ui/
│   ├── layout/
│   ├── shop/
│   ├── cart/
│   ├── checkout/
│   └── customizer/
├── lib/
│   ├── products.ts
│   ├── customizer-options.ts
│   ├── pricing.ts
│   ├── validation.ts
│   ├── utils.ts
│   └── store.ts
├── types/
│   ├── product.ts
│   ├── cart.ts
│   ├── customizer.ts
│   └── checkout.ts
└── public/ducks/
```

## Scope Boundaries

### In scope

- Full static Quack & Co. storefront meeting R1–R11 and LFGBench scoring dimensions.
- Mock payment success only.

### Out of scope

- Real payment processing, accounts, inventory, search, promo codes, internationalization, analytics.

### Deferred to Follow-Up Work

- True image CDN / photography pipeline.
- Multi-currency and real tax-by-jurisdiction.

## Implementation Units

### U1. Scaffold Next.js static-export project with design system

- **Goal:** Bootable App Router project with Tailwind, shadcn/ui, static export config, and luxury design tokens.
- **Requirements:** R1, R2, R10, R11
- **Dependencies:** None
- **Files:**
  - create: `package.json`, `tsconfig.json`, `next.config.ts`, `components.json`, `postcss.config.mjs`, `app/layout.tsx`, `app/globals.css`, `app/page.tsx` (placeholder), `lib/utils.ts`
  - create: shadcn `components/ui/*` as needed (button, input, label, select, checkbox, dialog, card, separator, badge)
- **Approach:** Create Next.js app with TypeScript and Tailwind. Set `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`. Init shadcn; override CSS variables to stone/ink palette and load distinctive fonts. Root layout includes site chrome shell (header/footer placeholders).
- **Test scenarios:**
  - Happy path: `npm install` and `npm run build` succeed; `out/index.html` exists.
  - Edge: `next.config.ts` contains `output:` export without ignore-build flags.
- **Verification:** Dev server starts; build emits `out/`; no TypeScript suppress flags.

### U2. Domain types, mock catalog, and pricing

- **Goal:** Typed product/customizer/cart models, ≥8 products, accessory/finish price tables, cent-accurate pricing helpers.
- **Requirements:** R5, R7, R8, R11
- **Dependencies:** U1
- **Files:**
  - create: `types/product.ts`, `types/cart.ts`, `types/customizer.ts`, `types/checkout.ts`
  - create: `lib/products.ts`, `lib/customizer-options.ts`, `lib/pricing.ts`
  - create: `public/ducks/*` (SVG assets)
  - test: `lib/pricing.test.ts` (or equivalent vitest/node test)
- **Approach:** Eight products across Classic / Limited Edition / Themed with slugs, descriptions, `priceCents`, optional variants, `featured` flags. Customizer options: ≥5 colors; Hats/Eyewear/Neckwear with None + priced options; three finishes; three fonts; engraving fee when trimmed text non-empty. Pricing: `lineSubtotal`, `orderTotals(subtotal → tax 8.25% → total)`.
- **Test scenarios:**
  - Happy path: standard line qty 2 doubles correctly; custom duck base + hat + glitter + engraving matches hand-summed cents.
  - Edge: empty engraving adds no engraving fee; deselecting accessory removes its delta.
  - Edge: tax rounds consistently (document rounding mode — half-up on cents).
- **Verification:** Products module exports ≥6 items; pricing tests pass; categories cover all three required labels.

### U3. Cart store with localStorage persistence and header badge

- **Goal:** Global cart that survives navigation and hard refresh; header shows live quantity sum.
- **Requirements:** R8, R9, R10, R11
- **Dependencies:** U2
- **Files:**
  - create: `lib/store.ts`
  - create: `components/layout/site-header.tsx`, `components/layout/cart-badge.tsx`, `components/providers/store-provider.tsx` (if needed)
  - modify: `app/layout.tsx`
  - test: `lib/store.test.ts` (optional pure helpers) or document manual verification scenarios
- **Approach:** Zustand store: `items`, `addStandard`, `addCustom`, `updateQty`, `removeItem`, `clearCart`, checkout draft fields, `lastOrder`, `placeOrder`. Persist with versioned key `quack-cart-v1` / checkout keys. Hydration gate so badge does not flash wrong SSR value. Merge policy: same productId+variantId increments qty; customs always new `lineId`.
- **Test scenarios:**
  - Happy path: add item → refresh → item still present; header count equals sum of quantities.
  - Edge: corrupt localStorage JSON resets to empty cart without crashing.
  - Edge: qty cannot go below 1 via decrement (remove via confirm instead).
  - Edge: adding the same standard `productId` + `variantId` twice merges into one line and increments quantity; header badge reflects the summed qty.
  - Edge: two custom ducks with identical config create two distinct `lineId`s (never merge).
  - Edge: before hydration completes, header badge does not render a stale non-zero count from SSR/localStorage flash.
- **Verification:** Manual hard refresh keeps cart; keywords include `localStorage`.

### U4. Home, About, Shop catalog, and PDP with static params

- **Goal:** Marketing home, about, filterable shop grid, and statically generated PDPs with add-to-cart.
- **Requirements:** R3, R4, R5, R6, R10
- **Dependencies:** U2, U3
- **Files:**
  - create: `app/page.tsx`, `app/about/page.tsx`, `app/shop/page.tsx`, `app/shop/[slug]/page.tsx`
  - create: `components/shop/product-card.tsx`, `components/shop/category-filter.tsx`, `components/shop/add-to-cart-button.tsx`, `components/shop/product-detail-client.tsx`
- **Approach:** Home: brand hero, featured products, value props, nav. Shop: client filter chips (All + three categories), product cards with image/name/price/add. PDP: server page loads product by slug; `generateStaticParams` from `products`; client island for variant/qty/add; related up to 3 same category. Unknown slug: not-found UI linking to shop.
- **Test scenarios:**
  - Happy path: build emits HTML per slug under `out/shop/<slug>/`.
  - Happy path: add from catalog and from PDP updates cart count.
  - Edge: filter with zero matches shows empty state + clear filter.
  - Edge: PDP with a selected variant adds a line keyed by that `variantId`; changing variant then adding creates a separate line (or merges only when variant matches).
  - Edge: related-products block on PDP links only to same-category products and never includes the current slug.
  - Error: invalid slug page does not throw.
- **Verification:** `generateStaticParams` present; shop filter works; PDP add respects qty/variant.

### U5. Duck customizer with live preview and priced add-to-cart

- **Goal:** Full customizer page meeting fidelity requirements.
- **Requirements:** R7, R8, R10
- **Dependencies:** U2, U3
- **Files:**
  - create: `app/customize/page.tsx`
  - create: `components/customizer/duck-preview.tsx`, `color-picker.tsx`, `accessory-picker.tsx`, `finish-picker.tsx`, `engraving-fields.tsx`, `price-summary.tsx`
- **Approach:** Client page; local UI state for selections; preview layers update immediately; price from `lib/pricing`; engraving max 20 chars; default base color preselected; Add to Cart pushes full custom line. Sticky mobile total + CTA.
- **Test scenarios:**
  - Happy path: changing color/accessory/finish/text/font updates preview and price; cart line stores identical config + `unitPriceCents`.
  - Edge: whitespace-only engraving treated as empty (no fee, no text on preview).
  - Edge: engraving input rejects or truncates past 20 characters; price and preview use the capped value only.
  - Edge: selecting then clearing an accessory (back to None) removes its price delta and overlay from preview before add-to-cart.
  - Integration: custom line appears on `/cart` with human-readable option summary.
  - Integration: adding the same custom config twice yields two cart lines (no merge), each with matching `unitPriceCents`.
- **Verification:** ≥5 colors, ≥3 accessory categories, finish, font, live preview visible; keyword `customize` present.

### U6. Cart page with totals and remove confirmation

- **Goal:** Full cart UX with correct math and destructive-action confirm.
- **Requirements:** R8, R10
- **Dependencies:** U3, U5
- **Files:**
  - create: `app/cart/page.tsx`
  - create: `components/cart/cart-line-item.tsx`, `components/cart/order-summary.tsx`, `components/cart/remove-item-dialog.tsx`
- **Approach:** List lines (standard vs custom details); qty controls; Dialog confirm on remove; OrderSummary shows subtotal, estimated tax, free shipping, total; empty state CTA to shop; Proceed disabled when empty.
- **Test scenarios:**
  - Happy path: mixed cart totals match pricing module; qty change recomputes.
  - Edge: cancel on remove dialog keeps item.
  - Edge: confirm on remove dialog deletes the line, recomputes subtotal/tax/total, and updates the header badge.
  - Edge: empty cart shows empty state; checkout CTA disabled.
  - Edge: non-empty cart enables Proceed and navigates to `/checkout/shipping`.
  - Edge: custom line on cart shows human-readable color, accessories, finish, and engraving summary (not raw ids only).
- **Verification:** Cart page usable on mobile; totals match hand calculation.

### U7. Multi-step checkout, validation, confirmation, and order lifecycle

- **Goal:** Shipping → payment → confirmation with guards, persistence, and deferred cart clear.
- **Requirements:** R9, R10, R11
- **Dependencies:** U3, U6
- **Files:**
  - create: `app/checkout/shipping/page.tsx`, `app/checkout/payment/page.tsx`, `app/checkout/confirmation/page.tsx`
  - create: `components/checkout/checkout-progress.tsx`, `shipping-form.tsx`, `payment-form.tsx`, `checkout-guards.tsx`
  - create: `lib/validation.ts`
  - modify: `lib/store.ts` (`placeOrder`, draft fields, `lastOrder`)
- **Approach:** Progress indicator (1 Shipping / 2 Payment / 3 Confirmation). Shipping: name, email, address fields; Zod validate; save draft; continue. Payment: card fields + billing same-as-shipping checkbox; merge billing before validate; order summary sidebar; loading on Place Order; write `lastOrder` (order number `QC-…`), navigate to confirmation; confirmation renders from `lastOrder` and clears cart/draft in `useEffect`. Guards: empty cart → `/cart`; payment without shipping → shipping; confirmation without `lastOrder` → `/shop`. Do not persist card number/CVV.
- **Test scenarios:**
  - Happy path: valid shipping → payment → Place Order → confirmation shows order number (`QC-…`), line items, shipping address, and order total; cart and shipping draft are empty only after confirmation has mounted.
  - Edge — deferred cart clear: `placeOrder` writes `lastOrder` and navigates while cart is still non-empty; confirmation remains reachable (no empty-cart guard bounce); cart/draft clear runs once on confirmation mount after `lastOrder` is present.
  - Edge — empty cart guards: with empty cart, `/checkout/shipping` and `/checkout/payment` redirect to `/cart`; with cart items but no shipping draft, `/checkout/payment` redirects to `/checkout/shipping`.
  - Edge — `sameAsShipping` billing merge: with checkbox checked and billing fields empty/partial, submit merges shipping into billing before Zod validate and Place Order succeeds; with checkbox unchecked and billing incomplete, validation blocks Place Order.
  - Edge — double-submit: rapid second click on Place Order while in-flight does not create a second `lastOrder` / order number; button stays disabled until navigation.
  - Edge — confirmation refresh: hard refresh on `/checkout/confirmation` still renders the same order from persisted `lastOrder`; direct visit with no `lastOrder` redirects to `/shop`.
  - Edge — payment persistence: refresh on shipping restores draft fields; refresh on payment does not restore card number or CVV.
  - Edge — post-order back navigation: after successful order, browser Back / revisit to payment with cleared cart redirects away and does not place another order.
  - Error: invalid email, card number, expiry, or CVV shows inline field errors and blocks Continue / Place Order.
  - Integration: full R9 lifecycle — shipping draft persists across steps, card secrets never persist, deferred clear leaves confirmation stable, then cart is empty for subsequent browsing.
- **Verification:** End-to-end mock purchase works; keywords `checkout` and `localStorage` present; no console errors.

## System-Wide Impact

- Header badge, cart, and checkout steps share one Zustand + `localStorage` store; treat pre-hydrate state as empty/unknown — never trust SSR for counts or guards.
- Hydration: show badge/totals only after `hasHydrated`; gate all checkout redirects on hydrate to avoid false empty-cart bounces on refresh.
- Guards (after hydrate): shipping/payment with empty cart → `/cart`; payment without shipping draft → shipping; confirmation without `lastOrder` → `/shop`.
- `lastOrder` order of operations: (1) snapshot cart + shipping + totals + `QC-…` into `lastOrder`, (2) navigate to confirmation, (3) confirmation renders then clears cart/draft once, (4) keep `lastOrder` for hard refresh.
- Do not clear cart in `placeOrder` before navigation — empty-cart guard will bounce away from confirmation.
- `partialize`: persist items, shipping/billing draft, `lastOrder`; never persist card number or CVV.
- All mutable commerce is client-only; PDP remains a server page with `generateStaticParams` plus a client add-to-cart island.

## Risks & Dependencies

| Risk | Impact if ignored | Mitigation |
|------|-------------------|------------|
| Cart clear on payment races empty-cart guard | Confirmation unreachable | Write `lastOrder` → navigate → clear only on confirmation mount (KTD4) |
| Guards run before hydrate | False redirects mid-checkout | Gate redirects on `hasHydrated`; skeleton until ready |
| Hydration mismatch (badge SSR) | Console errors; flaky demo | Empty initial store + hydrate flag |
| Card PAN/CVV in storage/logs | Mock-security / PII leak | Omit from persist; in-memory validate only; `lastOrder` may store masked last4 at most |
| `ignoreBuildErrors` / `ignoreDuringBuilds` | static_export_correctness capped at 2 | Never set; fix TS instead |
| Missing `generateStaticParams` / slug HTML | Build fail or score ≤6 | Full product slug list; post-build assert per-slug HTML |
| `next/image` without unoptimized | Export build failure | `images.unoptimized: true`; local SVG in `public/` |
| Forbidden export APIs (middleware, Server Actions) | Build/runtime break | Client Components for all mutable commerce |
| Double Place Order / Strict Mode double clear | Duplicate orders or races | In-flight flag; one-shot confirmation clear |
| Corrupt localStorage | White screen / lost cart | Versioned keys; parse fail → empty reset |
| Float money / divergent totals | Pricing dimension fail | Integer cents + single `lib/pricing.ts` |
| Default shadcn / toy palette | Brand dimension ≤4–6 | Stone/ink tokens + fonts in U1 first |

## Sources & Research

- LFGBench `benchmarks/rubber-duck-ecommerce/scoring.md` — required files, keywords, 10 scoring dimensions.
- Next.js static exports guide — `output: 'export'`, unsupported Server Actions, `generateStaticParams`, unoptimized images.
- Prior run learning: deferred cart clear + merge billing before Zod when same-as-shipping (`docs/solutions/...checkout-cart-gate-deferred-clear.md` in an earlier LFGBench result).
- shadcn/ui Next.js installation docs; Zustand persist + RHF/Zod as recommended client stack for this demo.
