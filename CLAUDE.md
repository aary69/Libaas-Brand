@AGENTS.md

## Tech Stack
- **Framework**: Next.js with TypeScript (Frontend and API)
- **UI & Styling**: Tailwind CSS and shadcn/ui
- **API Integration**: Axios and TanStack Query
- **State Management**: Zustand
- **Database**: Mongoose
- **Authentication**: JWT

## File Handling & Architecture Rules
- **Route Groups**: `app/(storefront)` (e-commerce) and `app/(admin)` (dashboard).
- **Component Structure**: `components/storefront`, `components/admin`, `components/ui`, `components/shared`.
- **State**: `src/store/` (Zustand).
- **DB Models**: `src/models/` (Mongoose).
- **Actions/Services**: `src/actions/` or `src/services/`.
- **Auth**: Next.js Middleware + JWT for protecting admin routes.
- **Uploads**: Cloudinary/S3 for admin product image uploads.
