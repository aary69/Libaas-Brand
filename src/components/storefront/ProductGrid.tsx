'use client';

import { IProduct } from '@/types';
import ProductCard from './ProductCard';

// Mock data for demo
const MOCK_PRODUCTS: IProduct[] = [
  {
    _id: '1', title: 'Gulnaz Hand-Embroidered Georgette Kurta', slug: 'gulnaz-georgette', sku: 'LCC-GEO-0924',
    description: '', price: 14500, fabric: 'Georgette', isNewLaunch: false, isDeleted: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=500&q=80', public_id: '1a', type: 'front' },
      { url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=500&q=80', public_id: '1b', type: 'macro' },
    ],
    sizes: [{ name: 'S', stock: 1 }, { name: 'M', stock: 1 }, { name: 'L', stock: 1 }, { name: 'XL', stock: 1 }],
    createdAt: '2026-01-01', updatedAt: '2026-01-01',
  },
  {
    _id: '2', title: 'Afreen Ivory Handcrafted Organza Saree', slug: 'afreen-organza', sku: 'LCC-ORG-0311',
    description: '', price: 26000, fabric: 'Organza', isNewLaunch: false, isDeleted: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=500&q=80', public_id: '2a', type: 'front' },
      { url: 'https://images.unsplash.com/photo-1610030470344-934d4ba3bbfd?auto=format&fit=crop&w=500&q=80', public_id: '2b', type: 'macro' },
    ],
    sizes: [{ name: 'Free Size', stock: 1 }],
    createdAt: '2026-01-01', updatedAt: '2026-01-01',
  },
  {
    _id: '3', title: 'Firoza Jaali Work Chanderi Tunic', slug: 'firoza-chanderi', sku: 'LCC-CHA-0562',
    description: '', price: 11200, fabric: 'Chanderi', isNewLaunch: false, isDeleted: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80', public_id: '3a', type: 'front' },
      { url: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=500&q=80', public_id: '3b', type: 'macro' },
    ],
    sizes: [{ name: 'S', stock: 1 }, { name: 'M', stock: 1 }, { name: 'L', stock: 1 }],
    createdAt: '2026-01-01', updatedAt: '2026-01-01',
  },
  {
    _id: '4', title: 'Mehrunissa Unstitched Luxury Silk Set', slug: 'mehrunissa-silk', sku: 'LCC-SLK-0844',
    description: '', price: 19800, fabric: 'Other', isNewLaunch: false, isDeleted: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1605522491035-839f22ecfc53?auto=format&fit=crop&w=500&q=80', public_id: '4a', type: 'front' },
      { url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=500&q=80', public_id: '4b', type: 'macro' },
    ],
    sizes: [{ name: 'Unstitched', stock: 1 }],
    createdAt: '2026-01-01', updatedAt: '2026-01-01',
  },
];

export default function ProductGrid({ products, isLoading }: { products?: IProduct[]; isLoading?: boolean }) {
  const displayProducts = products ?? MOCK_PRODUCTS;

  if (isLoading) return null; // Simplified for recreation

  return (
    <div className="catalog-grid">
      {displayProducts.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
