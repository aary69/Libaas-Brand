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
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[85vh] overflow-hidden flex items-center justify-center text-center text-white">
      
      {/* Scrolling Background Images */}
      <div 
        className="absolute inset-0 flex transition-transform duration-[1500ms] ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {HERO_IMAGES.map((img, index) => (
          <div 
            key={index}
            className="w-full h-full flex-shrink-0 bg-cover bg-center"
            style={{ 
              backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.5) 100%), url('${img}')` 
            }}
          />
        ))}
      </div>

      {/* Floating Foreground Content */}
      <div className="relative z-10 px-6 max-w-5xl mx-auto flex flex-col items-center mt-12">
        <span className="text-[11px] uppercase tracking-[0.4em] text-white/80 mb-6 block font-bold backdrop-blur-sm px-4 py-1 rounded-full border border-white/20 bg-black/10">
          New Arrival
        </span>
        <h1 className="text-5xl md:text-7xl font-display mb-6 tracking-wide drop-shadow-2xl leading-[1.1]">
          Premium Collection<br/>Launches
        </h1>
        <p className="text-base md:text-lg text-white/90 mb-10 font-light max-w-2xl mx-auto drop-shadow-md">
          Hand-embroidered luxury garments designed for global modern connoisseurs. Discover the timeless elegance of authentic Chikankari.
        </p>
        <Link 
          href="/shop?newLaunch=true" 
          className="inline-block bg-white text-black px-10 py-4 uppercase tracking-widest text-[11px] font-bold hover:bg-white/90 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] hover:scale-105"
        >
          Explore the Collection
        </Link>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-4 z-10">
        {HERO_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all duration-700 ${
              index === currentIndex ? 'bg-white w-8 shadow-[0_0_10px_rgba(255,255,255,0.8)]' : 'bg-white/40 w-2 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
