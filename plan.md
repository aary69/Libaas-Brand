# Libaas Chikankari Closet — Full-Stack E-Commerce Platform

**Project Name:** Libaas Chikankari Closet  
**Objective:** Build a luxury, full-stack e-commerce application with a dedicated admin dashboard for a heritage handcrafted clothing brand.  
**Brand Identity:** Luxury · Heritage · Artisanal · Slow-Fashion  
**Target Audience:** Modern connoisseurs of traditional Indian wear (Chikankari, Chanderi, Mulmul cotton, Organza) — globally.

---

## 1. Technology Stack

| Layer | Technology | Notes |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | SSR, SSG, Server Actions, Route Handlers |
| **Language** | TypeScript 5 | Strict mode enabled |
| **Styling** | Tailwind CSS v4 + shadcn/ui | Custom brand tokens via CSS variables |
| **Data Fetching** | Axios + TanStack Query v5 | Client-side, with SSR prefetch support |
| **State Management** | Zustand | Cart, wishlist, auth UI state |
| **Database** | MongoDB via Mongoose | Flexible schema for product variants |
| **Authentication** | JWT (custom route handlers) | Role-based: `customer` / `admin` |
| **Media Storage** | Cloudinary | Optimized images, macro-detail shots |
| **Payments** | Razorpay (primary) / Stripe (fallback) | Unified checkout integration |
| **Deployment** | Vercel | Edge functions + environment secrets |

> **Note:** The project uses **Next.js 16** with **React 19** and **Tailwind CSS v4** — APIs differ significantly from older versions. Always consult `node_modules/next/dist/docs/` before writing new code.

---

## 2. UI/UX Design System

The design language is rooted in heritage luxury — clean ivory whites, champagne gold accents, and editorial-style typography.

### 2.1 Typography

| Role | Font | Weights |
|---|---|---|
| Display / Headers | `Cormorant Garamond` (serif) | 400, 500, 600 |
| Body / UI | `Inter` (sans-serif) | 300, 400, 500 |

Import via `<link>` in `app/layout.tsx` from Google Fonts.

### 2.2 Brand Color Palette

```typescript
// globals.css (Tailwind CSS v4 — CSS variable syntax)
:root {
  --color-brand-primary:    #FFFFFF;
  --color-brand-ivory:      #FDFBF7;  /* Soft Ivory background */
  --color-brand-charcoal:   #1A1A1A;  /* Deep text */
  --color-brand-muted:      #767676;  /* Secondary text */
  --color-brand-gold:       #D4AF37;  /* Champagne Gold accent */
  --color-brand-gold-light: #EDD87A;  /* Hover highlight */
  --color-brand-border:     #E8E2D9;  /* Subtle borders */
  --color-brand-surface:    #F5F1EA;  /* Card / panel background */
}
```

> ⚠️ **Tailwind CSS v4** uses CSS-first configuration — no `tailwind.config.js/ts` needed for colors. Use `@theme` and CSS variables directly in `globals.css`.

### 2.3 Shadcn UI Configuration

```json
// components.json (already present in repo)
{
  "style": "new-york",
  "tailwind": { "baseColor": "neutral", "cssVariables": true },
  "aliases": { "components": "@/components/ui" }
}
```

Override shadcn tokens in `globals.css` to match brand palette (gold as primary, ivory as background).

### 2.4 Micro-Interactions & Animations

- Product card image: 400ms cross-fade from front-view → macro-detail on hover (`transition-opacity`)
- Cart drawer: slide-in from right using `vaul` (already installed)
- Button hover states: subtle gold underline sweep
- Page transitions: `opacity` fade using Next.js layout transitions

---

## 3. Core Features Specification

### 3.1 Customer-Facing Storefront (`app/(storefront)/`)

#### 3.1.1 Homepage (`/`)
- Sticky navigation bar (transparent → solid on scroll, with backdrop blur)
- Full-viewport hero section: Cloudinary-optimized banner image with editorial headline
- **"New Launch"** split-grid section: 2-column asymmetric layout featuring `isNewLaunch: true` products
- Brand story / artisan context strip
- Featured collections horizontal scroll

#### 3.1.2 Product Catalog (`/shop`)
- Responsive masonry/grid layout (1 col mobile → 3 col desktop)
- **Hover-Macro Feature:** On hover, product image cross-fades from `type: 'front'` → `type: 'macro'` using CSS opacity transition
- Sidebar/pill filters: **Fabric** (Organza, Georgette, Chanderi, Mulmul), **Collection**, **Size**, **Price range**
- URL-synced filters using `useSearchParams` + `router.push` (no extra state library)
- Skeleton loaders for initial fetch

#### 3.1.3 Product Detail Page (PDP) (`/product/[slug]`)
- Image gallery: primary image + thumbnail strip, powered by Cloudinary
- Size selector with live stock indicator per variant
- Artisan story block (embroidery origin, region, stitch count metadata)
- "Add to Cart" / "Add to Wishlist" CTA with Zustand store integration
- Related products row (same fabric)

#### 3.1.4 Cart
- Slide-out drawer (`vaul`) accessible from any page, no route change
- Real-time line-item subtotal, quantity stepper
- Persistent cart via `localStorage` (Zustand `persist` middleware)
- "Proceed to Checkout" CTA

#### 3.1.5 Checkout & User Accounts
- Multi-step checkout: Cart → Address → Payment → Confirmation
- JWT-secured user profile: order history, saved addresses
- Guest checkout option (no account required)
- Razorpay payment modal integration

#### 3.1.6 Authentication Pages (`/login`, `/register`)
- Form validation with `react-hook-form` + `zod`
- JWT stored in `httpOnly` cookie via Route Handler (not localStorage)
- Redirect to `/account` on success

---

### 3.2 Admin Dashboard (`app/(admin)/admin/`)

> Protected by Next.js Middleware — only `role: 'admin'` JWT tokens can access.

#### 3.2.1 Dashboard Overview (`/admin/dashboard`)
- KPI cards: Daily Revenue, Total Orders, Active Products, Low-Stock Alerts
- Sales chart (last 30 days) using `recharts` (already installed)
- Recent orders table

#### 3.2.2 Product Management (`/admin/products`)
- Data table: sortable, filterable, paginated using TanStack Table
- **Add / Edit Product Form:**
  - Title, SKU (auto-generate option), Price, Fabric type, Description
  - Per-size stock management (S, M, L, XL, Free Size, Unstitched)
  - Multi-image Cloudinary upload widget (drag & drop, reorder, designate `front` vs `macro`)
  - `isNewLaunch` toggle
- Soft delete with restore option

#### 3.2.3 Order Management (`/admin/orders`)
- View all orders with status badges
- Update fulfillment status: `Pending → Processing → Shipped → Delivered`
- Filter by status, date range
- Order detail modal with line items and shipping address

#### 3.2.4 Customer Management (`/admin/customers`)
- View registered users, registration date, order count
- Order history per customer

---

## 4. API Routes Design (`app/api/`)

| Method | Route | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Create user, return JWT |
| `POST` | `/api/auth/login` | Public | Validate credentials, set `httpOnly` cookie |
| `POST` | `/api/auth/logout` | Public | Clear JWT cookie |
| `GET` | `/api/auth/me` | JWT | Get current user profile |
| `GET` | `/api/products` | Public | List products (with filters via query params) |
| `GET` | `/api/products/[id]` | Public | Single product detail |
| `POST` | `/api/products` | Admin | Create product |
| `PUT` | `/api/products/[id]` | Admin | Update product |
| `DELETE` | `/api/products/[id]` | Admin | Soft delete product |
| `GET` | `/api/orders` | Admin | List all orders |
| `POST` | `/api/orders` | JWT | Create order post-payment |
| `PUT` | `/api/orders/[id]` | Admin | Update order status |
| `GET` | `/api/orders/my-orders` | JWT | Customer's own orders |
| `POST` | `/api/upload/signature` | Admin | Generate Cloudinary signed upload URL |
| `POST` | `/api/payment/create-order` | JWT | Create Razorpay order |
| `POST` | `/api/payment/verify` | JWT | Verify Razorpay signature |

---

## 5. Database Schema Design (Mongoose Models)

### 5.1 Product Model (`src/models/Product.ts`)

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  slug: string;
  sku: string;
  description: string;
  price: number;
  compareAtPrice?: number;       // Original price for sale badge
  fabric: 'Georgette' | 'Organza' | 'Chanderi' | 'Mulmul' | 'Other';
  collection?: string;
  images: { url: string; public_id: string; type: 'front' | 'macro' }[];
  sizes: { name: string; stock: number }[];
  isNewLaunch: boolean;
  isDeleted: boolean;            // Soft delete flag
  tags?: string[];
}

const ProductSchema = new Schema<IProduct>({
  title:           { type: String, required: true, trim: true },
  slug:            { type: String, required: true, unique: true },
  sku:             { type: String, required: true, unique: true },
  description:     { type: String, required: true },
  price:           { type: Number, required: true, min: 0 },
  compareAtPrice:  { type: Number },
  fabric:          { type: String, required: true, enum: ['Georgette', 'Organza', 'Chanderi', 'Mulmul', 'Other'] },
  collection:      { type: String },
  images: [{
    url:        { type: String, required: true },
    public_id:  { type: String, required: true },
    type:       { type: String, enum: ['front', 'macro'], required: true },
  }],
  sizes: [{
    name:  { type: String, required: true },
    stock: { type: Number, default: 0, min: 0 },
  }],
  isNewLaunch: { type: Boolean, default: false },
  isDeleted:   { type: Boolean, default: false },
  tags:        [{ type: String }],
}, { timestamps: true });

// Auto-generate slug from title before save
ProductSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  }
  next();
});

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
```

### 5.2 Order Model (`src/models/Order.ts`)

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface IOrder extends Document {
  user?: mongoose.Types.ObjectId;    // Optional for guest checkout
  guestEmail?: string;
  items: { product: mongoose.Types.ObjectId; size: string; quantity: number; price: number }[];
  totalAmount: number;
  shippingAddress: { name: string; street: string; city: string; state: string; zipCode: string; country: string; phone: string };
  status: OrderStatus;
  paymentId?: string;               // Razorpay payment ID
  razorpayOrderId?: string;
}

const OrderSchema = new Schema<IOrder>({
  user:       { type: Schema.Types.ObjectId, ref: 'User' },
  guestEmail: { type: String },
  items: [{
    product:  { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    size:     { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price:    { type: Number, required: true },
  }],
  totalAmount: { type: Number, required: true },
  shippingAddress: {
    name: String, street: String, city: String,
    state: String, zipCode: String, country: String, phone: String,
  },
  status:          { type: String, enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'], default: 'Pending' },
  paymentId:       { type: String },
  razorpayOrderId: { type: String },
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
```

### 5.3 User Model (`src/models/User.ts`)

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;              // bcrypt hashed
  role: 'customer' | 'admin';
  wishlist: mongoose.Types.ObjectId[];
  addresses: { label: string; street: string; city: string; state: string; zipCode: string; country: string; phone: string; isDefault: boolean }[];
}

const UserSchema = new Schema<IUser>({
  name:     { type: String, required: true, trim: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role:     { type: String, enum: ['customer', 'admin'], default: 'customer' },
  wishlist: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
  addresses: [{
    label:     { type: String, default: 'Home' },
    street:    String, city: String, state: String,
    zipCode:   String, country: String, phone: String,
    isDefault: { type: Boolean, default: false },
  }],
}, { timestamps: true });

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
```

---

## 6. Folder Structure (Next.js App Router)

```text
src/
├── app/
│   ├── (storefront)/                  # Public-facing storefront
│   │   ├── layout.tsx                 # Navbar (with cart drawer) + Footer
│   │   ├── page.tsx                   # Homepage: Hero + New Launches
│   │   ├── shop/
│   │   │   └── page.tsx               # Product catalog with filters
│   │   ├── product/
│   │   │   └── [slug]/
│   │   │       └── page.tsx           # Product Detail Page
│   │   ├── cart/
│   │   │   └── page.tsx               # Full cart page (fallback)
│   │   ├── checkout/
│   │   │   └── page.tsx               # Multi-step checkout
│   │   ├── account/
│   │   │   ├── page.tsx               # Profile + order history
│   │   │   └── layout.tsx
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   │
│   ├── (admin)/                       # Admin Dashboard (JWT protected)
│   │   └── admin/
│   │       ├── layout.tsx             # Sidebar + top header layout
│   │       ├── dashboard/page.tsx     # KPIs + charts
│   │       ├── products/
│   │       │   ├── page.tsx           # Products data table
│   │       │   ├── new/page.tsx       # Add product form
│   │       │   └── [id]/edit/page.tsx # Edit product form
│   │       ├── orders/
│   │       │   ├── page.tsx           # Orders list
│   │       │   └── [id]/page.tsx      # Order detail
│   │       └── customers/page.tsx
│   │
│   ├── api/                           # Next.js Route Handlers
│   │   ├── auth/
│   │   │   ├── register/route.ts
│   │   │   ├── login/route.ts
│   │   │   ├── logout/route.ts
│   │   │   └── me/route.ts
│   │   ├── products/
│   │   │   ├── route.ts               # GET (list) + POST (create)
│   │   │   └── [id]/route.ts          # GET + PUT + DELETE
│   │   ├── orders/
│   │   │   ├── route.ts
│   │   │   ├── [id]/route.ts
│   │   │   └── my-orders/route.ts
│   │   ├── upload/
│   │   │   └── signature/route.ts     # Cloudinary signed URL
│   │   └── payment/
│   │       ├── create-order/route.ts
│   │       └── verify/route.ts
│   │
│   ├── globals.css                    # Brand tokens, Tailwind v4 @theme
│   └── layout.tsx                     # Root layout + Google Fonts
│
├── components/
│   ├── ui/                            # shadcn/ui generated components
│   ├── storefront/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── CartDrawer.tsx             # vaul-powered slide drawer
│   │   ├── ProductCard.tsx            # Hover macro-detail feature
│   │   ├── ProductGrid.tsx
│   │   ├── FilterSidebar.tsx
│   │   ├── HeroSection.tsx
│   │   └── NewLaunchSection.tsx
│   ├── admin/
│   │   ├── AdminSidebar.tsx
│   │   ├── ProductForm.tsx
│   │   ├── ProductsTable.tsx
│   │   ├── OrdersTable.tsx
│   │   └── KpiCard.tsx
│   └── shared/
│       ├── SizeSelector.tsx
│       ├── ImageGallery.tsx
│       └── ArtisanStoryBlock.tsx
│
├── lib/
│   ├── dbConnect.ts                   # Mongoose singleton connection
│   ├── cloudinary.ts                  # Cloudinary SDK config
│   ├── jwt.ts                         # signToken / verifyToken helpers
│   └── razorpay.ts                    # Razorpay instance
│
├── middleware.ts                      # JWT guard for /admin/** routes
│
├── models/
│   ├── Product.ts
│   ├── Order.ts
│   └── User.ts
│
├── services/                          # Axios API call functions (client-side)
│   ├── productService.ts
│   ├── orderService.ts
│   └── authService.ts
│
├── store/                             # Zustand stores
│   ├── useCartStore.ts
│   ├── useWishlistStore.ts
│   └── useAuthStore.ts
│
└── types/
    └── index.ts                       # Shared TS interfaces (IProduct, IOrder, etc.)
```

---

## 7. Key Implementation Details

### 7.1 Middleware (JWT Route Protection)

```typescript
// src/middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  const isAdminRoute = req.nextUrl.pathname.startsWith('/admin');

  if (isAdminRoute) {
    if (!token) return NextResponse.redirect(new URL('/login', req.url));
    const payload = verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.redirect(new URL('/', req.url));
    }
  }
  return NextResponse.next();
}

export const config = { matcher: ['/admin/:path*'] };
```

### 7.2 Mongoose Singleton Connection

```typescript
// src/lib/dbConnect.ts
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;
let cached = (global as any).mongoose ?? { conn: null, promise: null };

export async function dbConnect() {
  if (cached.conn) return cached.conn;
  cached.promise ??= mongoose.connect(MONGODB_URI, { bufferCommands: false });
  cached.conn = await cached.promise;
  return cached.conn;
}
```

### 7.3 Cart Store (Zustand + Persist)

```typescript
// src/store/useCartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem { productId: string; title: string; price: number; size: string; quantity: number; image: string; }

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, qty: number) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => set((s) => {
        const exists = s.items.find(i => i.productId === item.productId && i.size === item.size);
        if (exists) return { items: s.items.map(i => i.productId === item.productId && i.size === item.size ? { ...i, quantity: i.quantity + item.quantity } : i) };
        return { items: [...s.items, item] };
      }),
      removeItem: (productId, size) => set((s) => ({ items: s.items.filter(i => !(i.productId === productId && i.size === size)) })),
      updateQuantity: (productId, size, qty) => set((s) => ({ items: s.items.map(i => i.productId === productId && i.size === size ? { ...i, quantity: qty } : i) })),
      clearCart: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    { name: 'libaas-cart' }
  )
);
```

---

## 8. Environment Variables

```env
# .env.local

# MongoDB
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/libaas

# JWT
JWT_SECRET=your_super_secret_jwt_key_min_32_chars
JWT_EXPIRES_IN=7d

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=libaas_products

# Razorpay
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=your_razorpay_secret

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 9. Implementation Roadmap

### Phase 1 — Foundation & Design System (Week 1)
- [ ] Configure `globals.css` with brand color tokens (Tailwind v4 `@theme`)
- [ ] Add Google Fonts (`Cormorant Garamond` + `Inter`) in root `layout.tsx`
- [ ] Override shadcn CSS variables to match brand palette
- [ ] Set up `src/lib/dbConnect.ts`, `jwt.ts`, `cloudinary.ts`
- [ ] Create Mongoose models: `Product`, `Order`, `User`
- [ ] Scaffold folder structure per Section 6

### Phase 2 — Backend & Authentication (Week 2)
- [ ] `POST /api/auth/register` — hash password with `bcryptjs`, return JWT cookie
- [ ] `POST /api/auth/login` — validate credentials, set `httpOnly` cookie
- [ ] `GET /api/auth/me` — decode JWT from cookie, return user
- [ ] Middleware for admin route protection
- [ ] `GET/POST /api/products` — list (public, with filters) + create (admin)
- [ ] `PUT/DELETE /api/products/[id]` — update and soft delete (admin)
- [ ] `POST /api/upload/signature` — Cloudinary signed upload

### Phase 3 — Admin Dashboard (Week 3)
- [ ] Admin sidebar layout with navigation links
- [ ] Dashboard KPI cards + `recharts` sales chart
- [ ] Products data table (TanStack Table) with search, sort, pagination
- [ ] Add / Edit product form with Cloudinary multi-image upload widget
- [ ] Orders table with status badge and inline status update
- [ ] Customer list view

### Phase 4 — Storefront (Week 4)
- [ ] Storefront layout: Navbar (transparent → solid on scroll) + Footer
- [ ] Cart drawer (`vaul`) with Zustand store integration
- [ ] Hero section with Cloudinary banner + CTA
- [ ] New Launch split-grid section
- [ ] Product catalog grid with URL-synced filters
- [ ] ProductCard with hover macro-detail cross-fade
- [ ] Product Detail Page: gallery, size selector, stock badge, artisan story
- [ ] Wishlist toggle functionality
- [ ] Login / Register pages with `react-hook-form` + `zod` validation

### Phase 5 — Checkout, Payments & Deployment (Week 5)
- [ ] Multi-step checkout flow (Address → Payment → Confirmation)
- [ ] Razorpay order creation + signature verification
- [ ] `POST /api/orders` — create order after payment success, decrement stock
- [ ] Account page: profile + order history
- [ ] Mobile responsiveness audit across all pages
- [ ] JWT expiry + refresh strategy testing
- [ ] Deploy to Vercel, configure environment variables
- [ ] Add `next/image` optimization + Cloudinary loader

---

## 10. Missing Packages to Install

The following packages are needed but not yet in `package.json`:

```bash
# Production dependencies
npm install axios @tanstack/react-query zustand mongoose bcryptjs jsonwebtoken razorpay cloudinary react-hook-form zod @hookform/resolvers

# Type definitions
npm install -D @types/bcryptjs @types/jsonwebtoken

# Shadcn components to add (via CLI)
npx shadcn@latest add button input label card table badge dialog sheet form select toast skeleton separator
```

---

## 11. Open Questions & Decisions

| # | Question | Options | Decision |
|---|---|---|---|
| 1 | Payment gateway primary choice? | Razorpay (INR, India-first) vs Stripe (global) | **Razorpay** (primary), Stripe as fallback |
| 2 | Auth strategy: custom JWT vs NextAuth? | Custom Route Handler + JWT cookie | **Custom JWT** (simpler, more control) |
| 3 | Guest checkout support? | Required / Not required | **Yes** — guest checkout with email |
| 4 | Product slugs: auto-generated or admin-set? | Auto from title / Manual | **Auto-generated**, editable in admin |
| 5 | Image CDN: Cloudinary vs Next.js built-in? | Cloudinary (macro features) | **Cloudinary** for all product images |
| 6 | Search: basic filter vs full-text? | URL params filter / MongoDB Atlas Search | **URL param filters** (Phase 1), Atlas Search later |
