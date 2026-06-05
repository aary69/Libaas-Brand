import React from 'react';

export interface CartItemType {
  name: string;
  price: number;
  qty: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItemType[];
  cartTotal: number;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, cartItems, cartTotal }) => {
  return (
    <>
      {/* Cart Overlay */}
      <div 
        className={`cart-overlay ${isOpen ? 'show' : ''}`} 
        id="cartOverlay"
        onClick={onClose}
      ></div>

      {/* Cart Drawer */}
      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`} id="cartDrawer">
        <div className="cart-header">
          <h3>Your Shopping Bag</h3>
          <button className="cart-close-btn" onClick={onClose} aria-label="Close Cart">✕</button>
        </div>
        
        <div className="cart-items-container" id="cartItemsList">
          {cartItems.length === 0 ? (
            <p className="empty-cart-msg">Your collection bag is currently empty.</p>
          ) : (
            cartItems.map((item, index) => (
              <div key={index} style={{ padding: '12px 0', borderBottom: '1px solid #ECE9E4', display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontWeight: 500, fontSize: '0.9rem' }}>{item.name}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Qty: {item.qty}</p>
                </div>
                <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>₹{item.price.toLocaleString('en-IN')} INR</p>
              </div>
            ))
          )}
        </div>
        
        <div className="cart-footer">
          <div className="cart-subtotal">
            <span>Subtotal:</span>
            <span id="cartSubtotalAmount">₹{cartTotal.toLocaleString('en-IN')} INR</span>
          </div>
          <button 
            className="btn-checkout" 
            onClick={() => alert('Proceeding to luxury dynamic secure checkout... (Unified Checkout Integration Gateway)')}
          >
            Proceed To Checkout
          </button>
        </div>
      </aside>
    </>
  );
};

export default CartDrawer;
