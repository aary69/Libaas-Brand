import Link from 'next/link';
import Image from 'next/image';
import logoImg from '../../../public/logo.png';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        {/* Brand Column */}
        <div>
          <Image
            src={logoImg}
            alt="LIBAAS Logo"
            className="h-auto w-32 md:w-40 object-contain mb-6 ml-[-8px]"
            priority
          />
          <p className="footer-tagline">
            Heritage craftsmanship meeting contemporary sensibility. Each garment is a testament to
            the timeless art of Chikankari — hand-stitched with love in Lucknow.
          </p>
        </div>

        {/* Shop Column */}
        <div className="footer-col">
          <div className="footer-col-title">Shop</div>
          <ul>
            <li><Link href="/shop">All Products</Link></li>
            <li><Link href="/shop?newLaunch=true">New Launch</Link></li>
            <li><Link href="/shop?fabric=Chikankari">Chikankari</Link></li>
            <li><Link href="/shop?fabric=Chanderi">Chanderi</Link></li>
            <li><Link href="/shop?fabric=Organza">Organza</Link></li>
            <li><Link href="/shop?fabric=Mulmul">Mulmul</Link></li>
          </ul>
        </div>

        {/* Help Column */}
        <div className="footer-col">
          <div className="footer-col-title">Help</div>
          <ul>
            <li><Link href="/account">My Account</Link></li>
            <li><Link href="/account">Order History</Link></li>
            <li><Link href="#">Size Guide</Link></li>
            <li><Link href="#">Returns & Exchanges</Link></li>
            <li><Link href="#">Shipping Info</Link></li>
            <li><Link href="#">Contact Us</Link></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div>
          <div className="footer-col-title">Stay Connected</div>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '20px', lineHeight: 1.7 }}>
            Subscribe for new launches, artisan stories, and exclusive early access.
          </p>
          <div style={{ display: 'flex', gap: 0 }}>
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                flex: 1, padding: '10px 14px', background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.15)', color: '#FFF', fontSize: '0.82rem',
                outline: 'none',
              }}
            />
            <button
              style={{
                padding: '10px 18px', background: 'var(--accent-gold)', color: '#FFF',
                fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase', border: 'none',
                cursor: 'pointer',
              }}
            >
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Libaas Chikankari Closet. All rights reserved.</span>
        <span>Made with ♡ for slow fashion.</span>
      </div>
    </footer>
  );
}
