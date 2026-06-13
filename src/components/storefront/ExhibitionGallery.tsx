'use client';

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80',
    alt: 'Global Exhibition Event',
    gridColumn: '1 / 3',
    gridRow: '1 / 3',
  },
  {
    src: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    alt: 'Studio Behind The Scenes',
    gridColumn: '3 / 4',
    gridRow: '1 / 2',
  },
  {
    src: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=600&q=80',
    alt: 'Physical Pop-Up Store',
    gridColumn: '4 / 5',
    gridRow: '1 / 2',
  },
  {
    src: 'https://images.unsplash.com/photo-1583391733958-d25e07fac0ec?auto=format&fit=crop&w=600&q=80',
    alt: 'Artisan Workshop',
    gridColumn: '3 / 4',
    gridRow: '2 / 3',
  },
  {
    src: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=80',
    alt: 'Libaas Collection Showcase',
    gridColumn: '4 / 5',
    gridRow: '2 / 3',
  },
];

export default function ExhibitionGallery() {
  return (
    <section
      style={{
        backgroundColor: '#FDF2F8',
        paddingTop: '120px',
        paddingBottom: '120px',
        paddingLeft: '48px',
        paddingRight: '48px',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '72px' }}>
          <span
            style={{
              display: 'block',
              fontSize: '10px',
              textTransform: 'uppercase',
              letterSpacing: '0.4em',
              color: '#DB2777',
              fontWeight: '700',
              marginBottom: '18px',
            }}
          >
            The Libaas Experience
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display, Georgia, serif)',
              fontSize: '3rem',
              fontWeight: '400',
              color: '#831843',
              margin: '0 0 20px 0',
              lineHeight: '1.2',
            }}
          >
            Exhibition Gallery
          </h2>
          <p
            style={{
              color: '#BE185D',
              fontSize: '0.95rem',
              margin: '0 auto 28px auto',
              maxWidth: '560px',
              lineHeight: '1.8',
            }}
          >
            Moments from our global exhibitions, physical pop-ups, and intimate studio events — bringing the heritage of Chikankari to the world.
          </p>
          <div
            style={{
              width: '60px',
              height: '1px',
              background: 'rgba(219,39,119,0.3)',
              margin: '0 auto',
            }}
          />
        </div>

        {/* Media Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gridTemplateRows: '290px 290px',
            gap: '14px',
          }}
        >
          {GALLERY_IMAGES.map((img, index) => (
            <div
              key={index}
              style={{
                gridColumn: img.gridColumn,
                gridRow: img.gridRow,
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '18px',
                cursor: 'pointer',
                background: '#F0D9E8',
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.7s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.08)';
                  const overlay = e.currentTarget.nextSibling as HTMLElement;
                  if (overlay) overlay.style.opacity = '1';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  const overlay = e.currentTarget.nextSibling as HTMLElement;
                  if (overlay) overlay.style.opacity = '0';
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0,0,0,0.38)',
                  opacity: 0,
                  transition: 'opacity 0.5s ease',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: '24px',
                }}
              >
                <p
                  style={{
                    color: 'white',
                    fontSize: '13px',
                    fontWeight: '500',
                    letterSpacing: '0.05em',
                    margin: 0,
                  }}
                >
                  {img.alt}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
