import type { Metadata } from 'next';
import ProductDetailClient from './ProductDetailClient';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `${slug.replace(/-/g, ' ')} — Libaas Chikankari Closet`,
    description: 'Hand-crafted Chikankari garment from Lucknow artisans.',
  };
}

export default function ProductDetailPage() {
  // In production: fetch product server-side using the slug
  // const product = await productService.getProductBySlug(params.slug);
  return <ProductDetailClient />;
}
