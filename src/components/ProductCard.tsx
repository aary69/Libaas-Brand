import React, { useState } from 'react';

export interface ProductType {
  sku: string;
  title: string;
  price: number;
  frontImage: string;
  macroImage: string;
  sizes: string[];
}

interface ProductCardProps {
  product: ProductType;
  onAddToCart: (name: string, price: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);

  return (
    <article className="product-card">
      <button className="wishlist-btn" aria-label="Add to Wishlist">♡</button>
      <div className="product-image-wrap">
        <img src={product.frontImage} alt={`${product.title} Front View`} className="img-front-view" />
        <img src={product.macroImage} alt={`${product.title} close-up`} className="img-macro-detail" />
      </div>
      <div className="product-info">
        <div className="product-sku">SKU: {product.sku}</div>
        <h3 className="product-title">{product.title}</h3>
        <div className="product-price">₹{product.price.toLocaleString('en-IN')} INR</div>
        
        <div className="size-selector-row">
          {product.sizes.map(size => (
            <button 
              key={size}
              className={`size-chip ${selectedSize === size ? 'active' : ''}`}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>
        <button 
          className="btn-add-cart" 
          onClick={() => onAddToCart(product.title, product.price)}
        >
          Add To Bag
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
