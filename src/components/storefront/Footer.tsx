import Link from 'next/link';
import Image from 'next/image';
import logoImg from '../../../public/logo.png';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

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
          <div style={{ display: 'flex', gap: 0, marginBottom: '32px' }}>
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
          
          <div className="footer-col-title" style={{ marginTop: '0', marginBottom: '16px' }}>Follow Us</div>
          <div className="flex items-center gap-4">
            <Link 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors duration-300"
              aria-label="Instagram"
            >
              <InstagramIcon className="size-5" />
            </Link>
            <Link 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors duration-300"
              aria-label="Facebook"
            >
              <FacebookIcon className="size-5" />
            </Link>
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
