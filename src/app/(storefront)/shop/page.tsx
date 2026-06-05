import type { Metadata } from 'next';
import { Suspense } from 'react';
import FilterSidebar from '@/components/storefront/FilterSidebar';
import ProductGrid from '@/components/storefront/ProductGrid';

export const metadata: Metadata = {
  title: 'Shop All — Libaas Chikankari Closet',
  description: 'Browse our complete collection of hand-crafted Chikankari garments — filter by fabric, size, and price.',
};

export default function ShopPage() {
  return (
    <div>
      {/* Page Header */}
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--brand-border)',
                    padding: '80px 4% 40px', textAlign: 'center' }}>
        <p className="section-eyebrow">All Products</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)',
                     fontWeight: 400, color: 'var(--text-main)', marginBottom: 8 }}>
          The Collection
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Hand-crafted garments from the artisans of Lucknow
        </p>
      </div>

      {/* Shop Layout */}
      <div className="max-w-7xl mx-auto !px-4 sm:!px-6 lg:!px-8 !py-16">
        <Suspense fallback={<div className="h-16 bg-muted animate-pulse mb-8 rounded-md" />}>
          <FilterSidebar />
        </Suspense>

        <Suspense fallback={<ProductGrid isLoading />}>
          <ProductGrid />
        </Suspense>
      </div>
    </div>
  );
}
