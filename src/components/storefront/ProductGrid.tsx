'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import axios from 'axios';
import { IProduct } from '@/types';
import ProductCard from './ProductCard';
import { Loader2 } from 'lucide-react';

export default function ProductGrid({ limit }: { limit?: number }) {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams(searchParams?.toString() || '');
        if (limit) params.set('limit', limit.toString());

        const res = await axios.get(`/api/products?${params.toString()}`);
        if (res.data.success) {
          setProducts(res.data.data);
        } else {
          setError('Failed to fetch products.');
        }
      } catch (err: any) {
        console.error(err);
        setError('Error loading products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchParams, limit]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24 min-h-[400px]">
        <Loader2 className="size-10 animate-spin text-brand-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-24 text-red-500">
        <p>{error}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-24 min-h-[400px] flex flex-col justify-center items-center">
        <h3 className="text-xl font-medium text-gray-900 mb-2">No products found</h3>
        <p className="text-gray-500 max-w-md mx-auto">
          We couldn't find any products matching your current filters. Try adjusting them or clearing your selection.
        </p>
      </div>
    );
  }

  return (
    <div className="catalog-grid">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
