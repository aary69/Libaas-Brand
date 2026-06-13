# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Development Commands

```bash
npm run dev      # Start dev server (Next.js 16 with Turbopack)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint (flat config, eslint-config-next core-web-vitals + typescript)
```

There is **no test framework configured**. The two `.mjs` files at the repo root (`test-admin-apis.mjs`, `test-sig.mjs`) are ad-hoc Node scripts run directly with `node test-admin-apis.mjs` — not a test suite.

Database seeding is done with a plain Node script: `node seed.js` (uses `dotenv` to load `.env.local`).

## Next.js 16 — Read Before Coding

This is Next.js `16.2.6` with React `19.2.4`. Conventions differ from older training data — always check `node_modules/next/dist/docs/` first.

Key things that have changed:
- **Request middleware is `proxy.ts`, not `middleware.ts`.** It uses a **default export** of an async function (not the old named `middleware` export). The matcher is exported from the same file. See `src/proxy.ts` for the canonical pattern.
- The proxy file lives at **`src/proxy.ts`** (under `src/`, not at the project root) — Next.js 16's default detection location.
- `next.config.ts` is the config entrypoint.
- The `app/` directory still uses the App Router with route groups.

## High-Level Architecture

**Libaas Chikankari Closet** — a Next.js 16 e-commerce site for handcrafted Chikankari clothing, with a paired admin dashboard. It is a single Next.js app serving both storefront and admin from the same codebase, split by route groups.

### Route groups (in `src/app/`)

- **`(storefront)/`** — public e-commerce. Pages: `account`, `cart`, `checkout`, `login`, `register`, `shop`, `product/[slug]`, plus the home `page.tsx`. Has its own `layout.tsx` wrapping the storefront chrome (Navbar, Footer, CartDrawer).
- **`admin/`** — protected dashboard. Sections: `dashboard`, `products` (list + new + `[id]/edit`), `inventory`, `orders`, `customers`, `analytics`, `collections`, `settings`. Uses a separate `layout.tsx` that wraps children in `AdminLayoutClient` (sidebar + header).
- **`api/`** — Route handlers. Currently organized by resource: `auth/{login,logout,me,register}`, `products`, `products/[id]`, `products/inventory`, `orders`, `payment`, `upload/signature`, `seed`, `settings`, `admin/dashboard`.

### Source layout (`src/`)

| Directory | Purpose |
|---|---|
| `app/` | Route groups, route handlers, root `layout.tsx` (fonts, Providers, Toaster) |
| `components/storefront/` | Customer-facing UI (Hero, ProductGrid, CartDrawer, Navbar, Footer, etc.) |
| `components/admin/` | Dashboard UI (AdminSidebar, AddProductForm, InventoryStockTable, KpiCard, …) |
| `components/shared/` | Cross-domain UI (ImageGallery, SizeSelector, ArtisanStoryBlock) |
| `components/ui/` | shadcn/ui primitives (Radix-Nova style — see `components.json`) |
| `models/` | Mongoose schemas: `Product`, `User`, `Order`, `StoreSettings` |
| `services/` | API service functions: `authService`, `productService`, `orderService` |
| `store/` | Zustand stores: `useAuthStore`, `useCartStore`, `useWishlistStore` |
| `lib/` | Cross-cutting helpers: `dbConnect`, `jwt` (jose-based), `cloudinary`, `razorpay`, `utils` (cn helper) |
| `hooks/`, `providers/`, `types/` | Reserved/auxiliary |

### Auth flow

- JWT signed/verified with `jose` in `src/lib/jwt.ts` (HS256, 7-day expiry by default).
- Token stored in an `httpOnly` `token` cookie set by `POST /api/auth/login`.
- `src/proxy.ts` runs before any `/admin/*` request: no token → redirect to `/login?redirect=/admin/dashboard`; invalid token → redirect + delete cookie; valid but non-admin → redirect to `/`. API route handlers also re-check `verifyToken` and `payload.role === 'admin'` independently (e.g. `POST /api/products` at `src/app/api/products/route.ts:64`) — do **not** rely on `proxy.ts` alone for protecting API endpoints.

### Data flow

- Server: Route handlers in `src/app/api/*/route.ts` call `dbConnect()` (cached connection in `src/lib/dbConnect.ts`) and Mongoose models directly. There is no separate service layer on the server.
- Client: `Providers.tsx` wraps the app in a single `QueryClient` (TanStack Query, 5-min `staleTime`). Client components fetch via `@tanstack/react-query` and call the `/api/*` endpoints (or use the helpers in `src/services/`).
- Cart/wishlist/auth state is held client-side in Zustand stores under `src/store/`.

### Uploads (admin product images)

1. Admin UI calls `POST /api/upload/signature` to get a signed Cloudinary payload.
2. Browser uploads directly to Cloudinary using that signature.
3. Product create/update stores the resulting `{ url, public_id, type }` in the `Product.images` array (types are `'front' | 'macro'`).

### shadcn/ui gotcha

Components in `src/components/ui/` are **radix-nova style** (`components.json` → `"style": "radix-nova"`) and some have been locally hand-edited. When changing UI behavior, read the existing component first — modifying the shadcn-generated file blindly can lose project-specific overrides. See `AGENTS.md` note: "Every time you make any changes look into shadcn components property also because it will override."

### Payments

Razorpay is initialized in `src/lib/razorpay.ts` and used by `src/app/api/payment/*` route handlers (order creation + verification). Order status is tracked in the `Order` Mongoose model.

## Design system & docs

- `design-system/libaas-chikankari-closet/` — project design system (MASTER.md + page specs). Read before restyling storefront pages.
- `docs/LIBAAS_UI_UX_Audit.md` — UI/UX audit reference.
- `bussiness_requirement.md` — product requirements.
- `plan.md` — implementation plan.
- `photos/` — product photography assets.

## Environment

Required env vars (see `.env.local`, which is gitignored):

- `MONGODB_URI` — defaults to `mongodb://localhost:27017/libaas`
- `JWT_SECRET` — must be ≥32 chars; a dev fallback exists in `src/lib/jwt.ts` but do not rely on it
- `JWT_EXPIRES_IN` — defaults to `7d`
- `CLOUDINARY_CLOUD_NAME` (also exposed as `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` for client use)
- `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- Razorpay keys (used by `src/lib/razorpay.ts`)
