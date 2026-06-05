'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1583391733958-d25e07fac0ec?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=1600&q=80'
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % HERO_IMAGES.length);
    }, 3000); // 3 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[75vh] overflow-hidden flex items-center justify-center text-center text-white">
      
      {/* Scrolling Background Images */}
      <div 
        className="absolute inset-0 flex transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {HERO_IMAGES.map((img, index) => (
          <div 
            key={index}
            className="w-full h-full flex-shrink-0 bg-cover bg-center"
            style={{ 
              backgroundImage: `linear-gradient(rgba(0,0,0,0.15), rgba(0,0,0,0.3)), url('${img}')` 
            }}
          />
        ))}
      </div>

      {/* Floating Foreground Content */}
      <div className="relative z-10 px-5 max-w-4xl mx-auto hero-content">
        <h1>The Art of Lucknowi Needlework</h1>
        <p>Hand-embroidered luxury garments designed for global modern connoisseurs.</p>
        <Link href="#catalog" className="btn-luxury">Discover the Collection</Link>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-10">
        {HERO_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? 'bg-white scale-125' : 'bg-white/40 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
