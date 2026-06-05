'use client';

import { IProduct } from '@/types';
import { useState } from 'react';
import { useCartStore } from '@/store/useCartStore';

export default function ProductCard({ product }: { product: IProduct }) {
  const { addItem } = useCartStore();
  const [activeSize, setActiveSize] = useState<string | null>(null);

  const frontImage = product.images.find((i) => i.type === 'front')?.url || product.images[0]?.url;
  const macroImage = product.images.find((i) => i.type === 'macro')?.url || product.images[1]?.url || frontImage;

  return (
    <article className="product-card">
        <button className="wishlist-btn" aria-label="Add to Wishlist">♡</button>
        <div className="product-image-wrap">
            <img src={frontImage} alt={`${product.title} Front View`} className="img-front-view" />
            <img src={macroImage} alt="Hand-embroidery detailing" className="img-macro-detail" />
        </div>
        <div className="product-info">
            <div className="product-sku">SKU: {product.sku}</div>
            <h3 className="product-title">{product.title}</h3>
            <div className="product-price">₹{product.price.toLocaleString('en-IN')} INR</div>
            
            <div className="size-selector-row">
                {product.sizes.map(s => (
                  <button 
                    key={s.name} 
                    className={`size-chip ${activeSize === s.name ? 'active' : ''}`}
                    onClick={() => setActiveSize(s.name)}
                  >
                    {s.name}
                  </button>
                ))}
            </div>
            <button 
              className="btn-add-cart" 
              onClick={() => {
                const size = activeSize || product.sizes[0].name;
                addItem({
                  productId: product._id,
                  title: product.title,
                  price: product.price,
                  size,
                  quantity: 1,
                  image: frontImage,
                  slug: product.slug,
                });
              }}
            >
              Add To Bag
            </button>
        </div>
    </article>
  );
}
