<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Tech Stack
- **Framework**: Next.js with TypeScript (Frontend and API)
- **UI & Styling**: Tailwind CSS and shadcn/ui
- **API Integration**: Axios and TanStack Query
- **State Management**: Zustand
- **Database**: Mongoose
- **Authentication**: JWT

## File Handling & Architecture Rules (E-commerce & Admin Dashboard)
- **Route Groups**: Use `app/(storefront)` for user-facing e-commerce pages (home, products, cart) and `app/(admin)` for the admin dashboard. Keep `app/api` for API endpoints.
- **Component Structure**: Group components by domain: `components/storefront`, `components/admin`, `components/ui` (shadcn), and `components/shared`.
- **State Management**: Place Zustand stores in `src/store/` (e.g., `useCartStore.ts`, `useAuthStore.ts`).
- **Database Models**: Define Mongoose schemas and models in `src/models/`.
- **API Services & Actions**: Place Server Actions and reusable API fetching logic in `src/actions/` or `src/services/`.
- **Authentication & Middleware**: Protect `(admin)` routes and admin `app/api` endpoints using Next.js Middleware with JWT validation.
- **File & Image Uploads**: Product image uploads in the admin dashboard should be routed to a dedicated service cloudinary
Every time you make any changes look into shadcn components property also because it will override
Do task based work
