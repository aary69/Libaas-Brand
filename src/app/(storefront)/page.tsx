import type { Metadata } from 'next';
import HeroSection from '@/components/storefront/HeroSection';
import CelebritySpotlight from '@/components/storefront/CelebritySpotlight';
import NewLaunchSection from '@/components/storefront/NewLaunchSection';
import ProductGrid from '@/components/storefront/ProductGrid';
import ArtisanStoryBlock from '@/components/shared/ArtisanStoryBlock';

export const metadata: Metadata = {
  title: 'Libaas Chikankari Closet — Luxury Heritage Indian Wear',
  description:
    'Discover exquisite hand-crafted Chikankari, Chanderi, and Organza garments. Shop new launches and timeless classics.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CelebritySpotlight />
      <NewLaunchSection />
      <section id="catalog" className="section-container">
          <div className="section-header">
              <h2>Curated Masterpieces</h2>
              <p>Every piece is uniquely hand-carved block printed and hand-embroidered over several months.</p>
          </div>
          <ProductGrid />
      </section>
      <ArtisanStoryBlock />
    </>
  );
}
