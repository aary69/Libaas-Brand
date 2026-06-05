import React from 'react';

interface NavbarProps {
  cartItemCount: number;
  openCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartItemCount, openCart }) => {
  return (
    <header className="header-nav">
      <nav className="nav-container">
        <button className="nav-toggle" aria-label="Toggle Menu">☰</button>
        
        <div className="brand-logo">
          <img src="/logo.png" alt="LIBAAS Logo" style={{ height: '70px', width: 'auto', objectFit: 'contain' }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          <ul className="nav-links">
            <li><a href="#new-launch">New Launch</a></li>
            <li><a href="#catalog">Shop All</a></li>
            <li><a href="#artisan-heritage">Our Heritage</a></li>
          </ul>

          <div className="nav-utilities">
            <button aria-label="Search">🔍</button>
            <button aria-label="Wishlist">♡</button>
            <button className="cart-trigger-btn" onClick={openCart} aria-label="Shopping Cart">
              🛒 <span className="cart-count-badge">{cartItemCount}</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
