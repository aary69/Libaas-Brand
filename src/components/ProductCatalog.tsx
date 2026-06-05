"use client";
import React, { useEffect, useState } from 'react';
import ProductCard, { type ProductType } from './ProductCard';

interface ProductCatalogProps {
  onAddToCart: (name: string, price: number) => void;
}

const ProductCatalog: React.FC<ProductCatalogProps> = ({ onAddToCart }) => {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch products', err);
        setLoading(false);
      });
  }, []);

  return (
    <section id="catalog" className="section-container">
      <div className="section-header">
        <h2>Curated Masterpieces</h2>
        <p>Every piece is uniquely hand-carved block printed and hand-embroidered over several months.</p>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading collections...</p>
      ) : (
        <div className="catalog-grid">
          {products.map(product => (
            <ProductCard 
              key={product.sku} 
              product={product} 
              onAddToCart={onAddToCart} 
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductCatalog;
