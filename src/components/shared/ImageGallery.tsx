'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ProductImage } from '@/types';

interface Props {
  images: ProductImage[];
  title: string;
}

export default function ImageGallery({ images, title }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];

  if (!images.length) return null;

  return (
    <div>
      {/* Main Image */}
      <div className="gallery-main relative rounded-2xl overflow-hidden glass-panel shadow-sm">
        <Image
          src={activeImage.url}
          alt={`${title} — ${activeImage.type} view`}
          width={700}
          height={580}
          style={{ width: '100%', height: 'auto', objectFit: 'cover', transition: 'opacity 0.3s ease' }}
          priority={activeIndex === 0}
          unoptimized={activeImage.url.includes('unsplash')}
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="gallery-thumbs">
          {images.map((img, i) => (
            <button
              key={img.public_id}
              className={`gallery-thumb ${i === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`View ${img.type} image`}
            >
              <Image
                src={img.url}
                alt={`${title} thumbnail ${i + 1}`}
                width={90}
                height={90}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                unoptimized={img.url.includes('unsplash')}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
