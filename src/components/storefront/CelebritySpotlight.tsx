'use client';

import Link from 'next/link';
import { Star, ShoppingBag, ChevronRight } from 'lucide-react';

// ─── Data ─────────────────────────────────────────────────────────────────────
const PRIMARY_CELEBRITY = {
  name: 'Shraddha Kapoor',
  tagline: 'Spotted in Libaas',
  product: {
    title: 'Mul Cotton Chikankari Kurti',
    price: '₹3,200 INR',
    fabric: 'Mul Cotton',
    href: '/shop',
    image: 'https://images.unsplash.com/photo-1583391733981-8498408ee4b6?auto=format&fit=crop&w=800&q=80',
  },
  image: '/shraddha-kapoor.png',
};

const SECONDARY_CELEBRITIES = [
  {
    name: 'Taapsee Pannu',
    action: 'purchased from our store',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=400&q=80',
    href: '/shop',
  },
];

// ─── Component ─────────────────────────────────────────────────────────────────
export default function CelebritySpotlight() {
  return (
    <section style={{ backgroundColor: '#FBF7F5', padding: '80px 0' }}>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 48px' }}>

        {/* Trust Bar */}
        <div
          style={{
            background: '#831843',
            borderRadius: '16px',
            padding: '14px 32px',
            marginBottom: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
          }}
        >
          <Star style={{ width: '14px', height: '14px', fill: 'white', color: 'white', flexShrink: 0 }} />
          <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.28em', fontWeight: '600', color: 'white', margin: 0 }}>
            As Worn by Bollywood&apos;s Finest · Libaas, Loved by Icons
          </p>
          <Star style={{ width: '14px', height: '14px', fill: 'white', color: 'white', flexShrink: 0 }} />
        </div>

        {/* Section Label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px' }}>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.35em', color: '#831843', fontWeight: '700', whiteSpace: 'nowrap' }}>
            Celebrity Spotlight
          </span>
          <div style={{ flex: 1, height: '1px', background: 'rgba(131,24,67,0.2)' }} />
        </div>

        {/* Primary Split Card */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 24px 80px rgba(131,24,67,0.10)',
          border: '1px solid rgba(131,24,67,0.10)',
          background: 'white',
        }}>

          {/* Left: Celebrity Photo */}
          <div style={{ position: 'relative', height: '580px', overflow: 'hidden', background: '#2b2b2b' }}>
            <img
              src={PRIMARY_CELEBRITY.image}
              alt={`${PRIMARY_CELEBRITY.name} wearing Libaas`}
              style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center', display: 'block' }}
            />
            {/* Gradient overlay */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.05) 50%, transparent 100%)'
            }} />
            {/* Celebrity name */}
            <div style={{ position: 'absolute', bottom: '32px', left: '32px', color: 'white' }}>
              <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.35em', color: 'rgba(255,255,255,0.65)', marginBottom: '8px', margin: '0 0 8px 0' }}>
                {PRIMARY_CELEBRITY.tagline}
              </p>
              <h3 style={{ fontSize: '28px', fontWeight: '400', lineHeight: '1.2', margin: 0, fontFamily: 'var(--font-display, Georgia, serif)' }}>
                {PRIMARY_CELEBRITY.name}
              </h3>
            </div>
          </div>

          {/* Right: Editorial Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '28px', padding: '56px 52px', background: 'white' }}>

            {/* Quote */}
            <div>
              <span style={{ fontSize: '64px', color: 'rgba(131,24,67,0.12)', lineHeight: '1', display: 'block', marginBottom: '-12px', fontFamily: 'Georgia, serif' }}>&ldquo;</span>
              <p style={{ fontSize: '20px', color: 'rgba(0,0,0,0.6)', fontStyle: 'italic', lineHeight: '1.6', margin: 0, fontFamily: 'var(--font-display, Georgia, serif)' }}>
                Effortlessly graceful — the very soul of Chikankari.
              </p>
            </div>

            {/* Divider */}
            <div style={{ width: '40px', height: '2px', background: 'rgba(131,24,67,0.3)', borderRadius: '99px' }} />

            {/* She Wore */}
            <div>
              <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.35em', color: '#831843', fontWeight: '700', margin: '0 0 16px 0' }}>
                She Wore
              </p>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '20px',
                padding: '20px', borderRadius: '16px',
                background: '#FBF7F5', border: '1px solid rgba(131,24,67,0.10)',
              }}>
                <div style={{ width: '72px', height: '88px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                  <img
                    src={PRIMARY_CELEBRITY.product.image}
                    alt={PRIMARY_CELEBRITY.product.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: 0 }}>
                  <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#999', margin: 0 }}>
                    {PRIMARY_CELEBRITY.product.fabric}
                  </p>
                  <h4 style={{ fontSize: '14px', fontWeight: '500', color: '#1a1a1a', margin: 0, lineHeight: '1.3' }}>
                    {PRIMARY_CELEBRITY.product.title}
                  </h4>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#831843', margin: 0 }}>
                    {PRIMARY_CELEBRITY.product.price}
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link
                href={PRIMARY_CELEBRITY.product.href}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                  padding: '16px 32px', background: '#831843', color: 'white',
                  borderRadius: '99px', fontSize: '12px', textTransform: 'uppercase',
                  letterSpacing: '0.22em', fontWeight: '600', textDecoration: 'none',
                  boxShadow: '0 8px 24px rgba(131,24,67,0.25)',
                  transition: 'all 0.3s ease',
                }}
              >
                <ShoppingBag style={{ width: '16px', height: '16px' }} />
                Shop Her Look
                <ChevronRight style={{ width: '16px', height: '16px' }} />
              </Link>
              <p style={{ textAlign: 'center', fontSize: '11px', color: 'rgba(0,0,0,0.35)', letterSpacing: '0.08em', margin: 0 }}>
                Handcrafted · Limited Pieces Available
              </p>
            </div>
          </div>
        </div>

        {/* Secondary Celebrity Row */}
        {SECONDARY_CELEBRITIES.length > 0 && (
          <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {SECONDARY_CELEBRITIES.map((celeb) => (
              <Link
                key={celeb.name}
                href={celeb.href}
                style={{
                  display: 'flex', alignItems: 'center', gap: '20px',
                  padding: '20px 24px', borderRadius: '16px',
                  background: 'white', border: '1px solid rgba(131,24,67,0.10)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{ width: '52px', height: '52px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '2px solid rgba(131,24,67,0.2)', background: '#f3f3f3' }}>
                  <img src={celeb.image} alt={celeb.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.25em', color: '#831843', fontWeight: '700', margin: '0 0 4px 0' }}>
                    Also Spotted
                  </p>
                  <p style={{ fontSize: '14px', fontWeight: '500', color: '#1a1a1a', margin: 0 }}>
                    <span style={{ fontWeight: '600' }}>{celeb.name}</span>
                    <span style={{ color: '#999' }}> {celeb.action}</span>
                  </p>
                </div>
                <ChevronRight style={{ width: '16px', height: '16px', color: 'rgba(0,0,0,0.25)', flexShrink: 0 }} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
