'use client';

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Anjali Sharma',
    location: 'Mumbai, India',
    text: 'The craftsmanship is simply unparalleled. The Chanderi suit I purchased feels like a piece of heritage passed down through generations. Absolutely in love with the intricate details.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Priya Patel',
    location: 'London, UK',
    text: 'Libaas has beautifully merged traditional Lucknowi art with modern silhouettes. The Organza saree is my absolute favorite for evening events. So light, yet so luxurious.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Meera Rajput',
    location: 'Delhi, India',
    text: 'I wore the Mul Cotton Kurti for a family gathering and received endless compliments. The embroidery is so fine and delicate. You can feel the love poured into every stitch.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Sarah Khan',
    location: 'Dubai, UAE',
    text: 'Fast shipping, premium packaging, and a garment that exceeded all expectations. The royal velvet kurta set is a masterpiece. I am a customer for life!',
    rating: 5,
  },
];

export default function TestimonialsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', () => setActiveIndex(emblaApi.selectedScrollSnap()));
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || isHovered) return;
    const intervalId = setInterval(scrollNext, 4000);
    return () => clearInterval(intervalId);
  }, [emblaApi, isHovered, scrollNext]);

  return (
    <section
      style={{
        backgroundColor: '#FFFFFF',
        padding: '100px 48px',
        borderTop: '1px solid #FBCFE8',
        borderBottom: '1px solid #FBCFE8',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span style={{
            display: 'block',
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.4em',
            color: '#DB2777',
            fontWeight: '700',
            marginBottom: '16px',
          }}>
            Words From Our Patrons
          </span>
          <h2 style={{
            fontFamily: 'var(--font-display, Georgia, serif)',
            fontSize: '3rem',
            fontWeight: '400',
            color: '#831843',
            margin: '0 0 24px 0',
            lineHeight: '1.2',
          }}>
            Customer Testimonials
          </h2>
          <div style={{ width: '60px', height: '1px', background: 'rgba(219,39,119,0.3)', margin: '0 auto' }} />
        </div>

        {/* Carousel Wrapper */}
        <div
          style={{ position: 'relative' }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div style={{ overflow: 'hidden' }} ref={emblaRef}>
            <div style={{ display: 'flex' }}>
              {TESTIMONIALS.map((testimonial) => (
                <div
                  key={testimonial.id}
                  style={{ flex: '0 0 100%', minWidth: 0, padding: '0 16px' }}
                >
                  <div style={{
                    backgroundColor: '#FDF2F8',
                    border: '1px solid #FBCFE8',
                    borderRadius: '24px',
                    padding: '60px 64px',
                    textAlign: 'center',
                    position: 'relative',
                  }}>
                    {/* Large decorative quote */}
                    <div style={{
                      fontSize: '96px',
                      color: 'rgba(219,39,119,0.1)',
                      lineHeight: '1',
                      fontFamily: 'Georgia, serif',
                      position: 'absolute',
                      top: '24px',
                      left: '40px',
                    }}>
                      &ldquo;
                    </div>

                    {/* Stars */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginBottom: '28px' }}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#DB2777">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>

                    {/* Review Text */}
                    <p style={{
                      fontFamily: 'var(--font-display, Georgia, serif)',
                      fontSize: '1.35rem',
                      fontStyle: 'italic',
                      color: 'rgba(131,24,67,0.75)',
                      lineHeight: '1.8',
                      margin: '0 0 36px 0',
                      maxWidth: '700px',
                      marginLeft: 'auto',
                      marginRight: 'auto',
                    }}>
                      &ldquo;{testimonial.text}&rdquo;
                    </p>

                    {/* Divider */}
                    <div style={{ width: '40px', height: '1px', background: '#FBCFE8', margin: '0 auto 28px auto' }} />

                    {/* Attribution */}
                    <h4 style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '0.3em',
                      color: '#831843',
                      margin: '0 0 8px 0',
                    }}>
                      {testimonial.name}
                    </h4>
                    <p style={{
                      fontSize: '10px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.25em',
                      color: '#BE185D',
                      margin: 0,
                    }}>
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '40px' }}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                style={{
                  width: i === activeIndex ? '28px' : '8px',
                  height: '8px',
                  borderRadius: '99px',
                  background: i === activeIndex ? '#DB2777' : '#FBCFE8',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.4s ease',
                }}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
