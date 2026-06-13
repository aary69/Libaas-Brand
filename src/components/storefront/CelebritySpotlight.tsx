'use client';

import Link from 'next/link';

const CELEBRITIES = [
  {
    name: 'Shraddha Kapoor',
    product: 'Mul Cotton Chikankari Kurti',
    price: '₹3,200',
    href: '/shop',
    image: 'https://images.unsplash.com/photo-1583391733981-8498408ee4b6?auto=format&fit=crop&w=800&q=80',
    span: 'large',
  },
  {
    name: 'Taapsee Pannu',
    product: 'Chanderi Hand-Embroidered Suit',
    price: '₹4,500',
    href: '/shop',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=80',
    span: 'small',
  },
  {
    name: 'Kriti Sanon',
    product: 'Organza Pastel Saree',
    price: '₹6,800',
    href: '/shop',
    image: 'https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=600&q=80',
    span: 'small',
  },
];

export default function CelebritySpotlight() {
  return (
    <section style={{ backgroundColor: '#FCE7F3', padding: '100px 48px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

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
            Spotted In Libaas
          </span>
          <h2 style={{
            fontFamily: 'var(--font-display, Georgia, serif)',
            fontSize: '3rem',
            fontWeight: '400',
            color: '#831843',
            margin: '0 0 24px 0',
            lineHeight: '1.2',
          }}>
            Celebrity Lookbook
          </h2>
          <div style={{ width: '60px', height: '1px', background: 'rgba(219,39,119,0.3)', margin: '0 auto' }} />
        </div>

        {/* Grid Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gridTemplateRows: '400px 400px',
          gap: '16px',
        }}>
          {/* Large Feature Card - spans 2 rows on the left */}
          <div
            style={{
              gridColumn: '1 / 3',
              gridRow: '1 / 3',
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '20px',
              cursor: 'pointer',
            }}
            className="celeb-card"
          >
            <img
              src={CELEBRITIES[0].image}
              alt={`${CELEBRITIES[0].name} wearing Libaas`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block', transition: 'transform 1s ease' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)',
            }} />
            <div style={{ position: 'absolute', bottom: '36px', left: '36px', right: '36px' }}>
              <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.35em', color: 'rgba(255,255,255,0.7)', margin: '0 0 8px 0', fontWeight: '600' }}>
                {CELEBRITIES[0].name}
              </p>
              <h3 style={{ fontFamily: 'var(--font-display, Georgia, serif)', fontSize: '1.8rem', fontWeight: '400', color: 'white', margin: '0 0 20px 0', lineHeight: '1.2' }}>
                {CELEBRITIES[0].product}
              </h3>
              <Link href={CELEBRITIES[0].href} style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '12px 24px', background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)',
                color: 'white', borderRadius: '99px', fontSize: '11px',
                textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: '600',
                textDecoration: 'none', transition: 'all 0.3s ease',
              }}>
                Shop Her Look — {CELEBRITIES[0].price}
              </Link>
            </div>
          </div>

          {/* Small Card 1 */}
          <div style={{ gridColumn: '3 / 4', gridRow: '1 / 2', position: 'relative', overflow: 'hidden', borderRadius: '20px' }}>
            <img
              src={CELEBRITIES[1].image}
              alt={`${CELEBRITIES[1].name} wearing Libaas`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block', transition: 'transform 1s ease' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 55%)',
            }} />
            <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px' }}>
              <p style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.7)', margin: '0 0 6px 0', fontWeight: '600' }}>
                {CELEBRITIES[1].name}
              </p>
              <h3 style={{ fontFamily: 'var(--font-display, Georgia, serif)', fontSize: '1.1rem', fontWeight: '400', color: 'white', margin: '0', lineHeight: '1.3' }}>
                {CELEBRITIES[1].product}
              </h3>
            </div>
          </div>

          {/* Small Card 2 */}
          <div style={{ gridColumn: '3 / 4', gridRow: '2 / 3', position: 'relative', overflow: 'hidden', borderRadius: '20px' }}>
            <img
              src={CELEBRITIES[2].image}
              alt={`${CELEBRITIES[2].name} wearing Libaas`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block', transition: 'transform 1s ease' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 55%)',
            }} />
            <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px' }}>
              <p style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.7)', margin: '0 0 6px 0', fontWeight: '600' }}>
                {CELEBRITIES[2].name}
              </p>
              <h3 style={{ fontFamily: 'var(--font-display, Georgia, serif)', fontSize: '1.1rem', fontWeight: '400', color: 'white', margin: '0', lineHeight: '1.3' }}>
                {CELEBRITIES[2].product}
              </h3>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
