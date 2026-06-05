'use client';

import { useState } from 'react';
import { IProduct } from '@/types';
import ImageGallery from '@/components/shared/ImageGallery';
import SizeSelector from '@/components/shared/SizeSelector';
import ArtisanStoryBlock from '@/components/shared/ArtisanStoryBlock';
import ProductGrid from '@/components/storefront/ProductGrid';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Heart, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

// Demo product for static rendering
const DEMO_PRODUCT: IProduct = {
  _id: 'demo-1',
  title: 'Ivory Organza Anarkali',
  slug: 'ivory-organza-anarkali',
  sku: 'LCC-DEMO-001',
  description: 'A timeless ivory Anarkali crafted from the finest Organza silk, adorned with over 40 hours of hand-embroidered Chikankari work. The intricate jali motifs are inspired by the geometric patterns of Lucknawi architecture — each stitch a bridge between history and modernity.',
  price: 14800,
  compareAtPrice: 18000,
  fabric: 'Organza',
  collection: 'Heritage Edition',
  isNewLaunch: true,
  isDeleted: false,
  images: [
    { url: 'https://images.unsplash.com/photo-1631947430066-48c30d57b943?auto=format&fit=crop&w=700&q=85', public_id: 'd1', type: 'front' },
    { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=85', public_id: 'd2', type: 'macro' },
    { url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=700&q=85', public_id: 'd3', type: 'macro' },
  ],
  sizes: [
    { name: 'XS', stock: 1 },
    { name: 'S',  stock: 3 },
    { name: 'M',  stock: 2 },
    { name: 'L',  stock: 0 },
    { name: 'XL', stock: 4 },
  ],
  tags: ['anarkali', 'organza', 'chikankari', 'heritage'],
  createdAt: '2026-01-01',
  updatedAt: '2026-01-01',
};

export default function ProductDetailClient({ product = DEMO_PRODUCT }: { product?: IProduct }) {
  const [selectedSize, setSelectedSize] = useState('');

  const addItem      = useCartStore((s) => s.addItem);
  const toggle       = useWishlistStore((s) => s.toggle);
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(product._id));

  const frontImage = product.images.find((i) => i.type === 'front')?.url || product.images[0]?.url;

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem({
      productId: product._id,
      title: product.title,
      price: product.price,
      size: selectedSize,
      quantity: 1,
      image: frontImage || '',
      slug: product.slug,
    });
    toast.success('Added to Bag', {
      description: `${product.title} (Size: ${selectedSize}) has been added to your cart.`
    });
  };

  const savings = product.compareAtPrice
    ? product.compareAtPrice - product.price
    : null;

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12" style={{ paddingTop: '100px' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-24">
          {/* Gallery */}
          <div className="w-full">
            <ImageGallery images={product.images} title={product.title} />
          </div>

          {/* Info */}
          <div className="flex flex-col pt-2 md:pt-4">
            {product.isNewLaunch && (
              <span className="text-[0.68rem] tracking-[3px] uppercase text-amber-600 font-medium mb-2">
                ✦ New Launch
              </span>
            )}

            <h1 className="font-display text-4xl lg:text-5xl font-normal text-foreground mt-2 mb-3">
              {product.title}
            </h1>

            <p className="text-[0.72rem] text-muted-foreground tracking-[1.5px] uppercase mb-6">
              {product.fabric} · SKU: {product.sku}
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-4 mb-8">
              <span className="font-display text-3xl font-medium text-foreground">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.compareAtPrice && (
                <span className="text-base text-muted-foreground line-through">
                  ₹{product.compareAtPrice.toLocaleString('en-IN')}
                </span>
              )}
              {savings && (
                <span className="text-[0.78rem] bg-emerald-50 text-emerald-700 px-2.5 py-1 tracking-wider rounded-sm font-medium">
                  Save ₹{savings.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p className="text-muted-foreground text-[0.95rem] leading-relaxed mb-8 max-w-prose">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mb-8">
              <SizeSelector
                sizes={product.sizes}
                selected={selectedSize}
                onSelect={setSelectedSize}
              />
            </div>

            {/* CTAs */}
            <div className="flex gap-4 mb-4">
              <Button
                className={cn(
                  "flex-1 h-14 text-xs tracking-[2.5px] uppercase rounded-xl shadow-md transition-all",
                  !selectedSize ? "bg-gray-200 text-gray-500 shadow-none hover:bg-gray-200 cursor-not-allowed" : "hover:shadow-lg hover:-translate-y-0.5"
                )}
                onClick={handleAddToCart}
                disabled={!selectedSize}
              >
                {!selectedSize ? 'Select a Size' : 'Add to Bag'}
              </Button>

              <Button
                variant="outline"
                size="icon"
                className={cn(
                  "h-14 w-14 shrink-0 rounded-xl transition-all shadow-sm bg-white/50 border-border/60 hover:bg-white hover:shadow-md hover:-translate-y-0.5",
                  isWishlisted ? "text-destructive border-destructive/50 bg-destructive/5 hover:bg-destructive/10" : "text-muted-foreground hover:text-foreground"
                )}
                onClick={() => toggle(product._id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={cn("size-6 transition-colors", isWishlisted ? "fill-destructive text-destructive" : "")} />
              </Button>
            </div>

            {!selectedSize && (
              <p className="text-sm text-destructive mb-4">
                Please select a size to add to bag.
              </p>
            )}

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3 py-6 border-y border-border mt-4 mb-8">
              {[
                { icon: '🧵', text: '100% Handcrafted' },
                { icon: '🚚', text: 'Free Shipping ₹2000+' },
                { icon: '↩', text: '7-Day Returns' }
              ].map((badge) => (
                <div key={badge.text} className="flex items-center gap-2 bg-white/60 border border-border/50 px-3 py-1.5 rounded-full shadow-sm backdrop-blur-sm">
                  <span className="text-sm">{badge.icon}</span>
                  <span className="text-[11px] font-medium text-foreground tracking-wide uppercase">{badge.text}</span>
                </div>
              ))}
            </div>

            {/* Artisan Details */}
            <details className="group border-b border-border pb-4">
              <summary className="text-sm tracking-[1.5px] uppercase cursor-pointer font-semibold list-none flex items-center justify-between">
                Artisan Details
                <ChevronDown className="size-4 text-muted-foreground group-open:rotate-180 transition-transform" />
              </summary>
              <div className="text-sm text-muted-foreground leading-relaxed pt-4 space-y-2">
                <p>Fabric: <strong className="text-foreground font-medium">{product.fabric}</strong></p>
                <p>Embroidery: <strong className="text-foreground font-medium">Hand Chikankari (Shadow Work + Jali)</strong></p>
                <p>Origin: <strong className="text-foreground font-medium">Lucknow, Uttar Pradesh, India</strong></p>
                <p>Care: <strong className="text-foreground font-medium">Dry clean only</strong></p>
              </div>
            </details>
          </div>
        </div>

        {/* Related Products */}
        <div className="mb-24 mt-12 pt-12 border-t">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase mb-3">You May Also Like</p>
            <h2 className="font-display text-3xl font-normal text-foreground">
              More in {product.fabric}
            </h2>
          </div>
          <ProductGrid />
        </div>
      </div>

      <ArtisanStoryBlock />
    </>
  );
}
