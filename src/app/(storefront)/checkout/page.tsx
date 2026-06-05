'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCartStore } from '@/store/useCartStore';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2,
  ChevronRight,
  Copy,
  Loader2,
  QrCode,
  Smartphone,
  Building2,
  AlertCircle,
  ShoppingBag,
  ShieldCheck,
  MapPin,
  CreditCard,
  PartyPopper,
} from 'lucide-react';
import Image from 'next/image';

/* ============================================================
   SCHEMA & TYPES
   ============================================================ */
const addressSchema = z.object({
  name:    z.string().min(2, 'Name required'),
  email:   z.string().email('Valid email required'),
  phone:   z.string().regex(/^[6-9]\d{9}$/, 'Valid 10-digit mobile required'),
  street:  z.string().min(5, 'Address required'),
  city:    z.string().min(2, 'City required'),
  state:   z.string().min(2, 'State required'),
  zipCode: z.string().regex(/^\d{6}$/, 'Valid 6-digit PIN required'),
});
type AddressForm = z.infer<typeof addressSchema>;
type CheckoutStep = 'address' | 'payment' | 'confirmation';

interface PaymentSettings {
  upiId: string;
  upiName: string;
  qrImageUrl: string;
  bankName: string;
  bankAccountNumber: string;
  bankIfsc: string;
  bankAccountHolder: string;
  paymentEnabled: boolean;
  paymentNote: string;
}

/* ============================================================
   UPI PAYMENT PANEL
   ============================================================ */
function UpiPaymentPanel({
  settings,
  finalTotal,
  address,
  onPay,
  onBack,
}: {
  settings: PaymentSettings;
  finalTotal: number;
  address: AddressForm;
  onPay: (utr: string) => void;
  onBack: () => void;
}) {
  const [utr,    setUtr]    = useState('');
  const [copied, setCopied] = useState<'upi' | 'acc' | null>(null);
  const [error,  setError]  = useState('');

  const copy = (text: string, key: 'upi' | 'acc') => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = () => {
    if (!utr.trim()) { setError('Enter the UTR / Transaction ID after paying.'); return; }
    setError('');
    onPay(utr.trim());
  };

  const hasBankDetails = settings.bankAccountNumber && settings.bankIfsc;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      {/* Delivery chip */}
      <div style={{ padding: '20px', border: '1px solid var(--brand-border)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '15px' }}>
          <MapPin size={20} color="var(--text-muted)" />
          <div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-muted)', marginBottom: '5px' }}>Delivering to</div>
            <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{address.name}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              {address.street}, {address.city}, {address.state} — {address.zipCode}
            </div>
          </div>
        </div>
        <button onClick={onBack} style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', textDecoration: 'underline', color: 'var(--text-main)', fontWeight: 600 }}>Edit</button>
      </div>

      {/* Amount Banner */}
      <div style={{ backgroundColor: 'var(--text-main)', color: 'white', padding: '40px 20px', textAlign: 'center', borderRadius: '8px' }}>
        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '3px', opacity: 0.8, marginBottom: '10px' }}>Amount to Pay</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '3.5rem', lineHeight: 1 }}>₹{finalTotal.toLocaleString('en-IN')}</div>
        {settings.upiName && <div style={{ marginTop: '10px', fontSize: '0.85rem', opacity: 0.7 }}>To: {settings.upiName}</div>}
      </div>

      {/* QR Code section */}
      <div className="checkout-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="checkout-card-header" style={{ margin: 0, padding: '20px', fontSize: '1rem', borderBottom: '1px solid var(--brand-border)' }}>
          <QrCode size={18} /> SCAN TO PAY
        </div>
        <div style={{ padding: '30px', display: 'flex', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {settings.qrImageUrl && (
            <div style={{ padding: '10px', border: '1px solid var(--brand-border)', borderRadius: '8px', width: '200px', height: '200px' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={settings.qrImageUrl} alt="QR Code" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
          )}
          
          <div style={{ flex: 1, minWidth: '250px' }}>
            {settings.upiId && (
              <div style={{ background: 'var(--bg-secondary)', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-muted)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Smartphone size={14} /> UPI ID
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-main)', wordBreak: 'break-all' }}>{settings.upiId}</span>
                  <button onClick={() => copy(settings.upiId, 'upi')} className="btn-outline" style={{ padding: '8px 16px', fontSize: '0.65rem' }}>
                    {copied === 'upi' ? 'COPIED!' : 'COPY'}
                  </button>
                </div>
              </div>
            )}
            
            <ol style={{ paddingLeft: '20px', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              <li style={{ marginBottom: '10px' }}>Open any UPI app (GPay, PhonePe, Paytm)</li>
              <li style={{ marginBottom: '10px' }}>Scan the QR code or use the UPI ID above</li>
              <li style={{ marginBottom: '10px' }}>Pay exactly <strong>₹{finalTotal.toLocaleString('en-IN')}</strong></li>
              <li>Note the UTR / Transaction Reference Number</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Bank Details */}
      {hasBankDetails && (
        <div className="checkout-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="checkout-card-header" style={{ margin: 0, padding: '20px', fontSize: '1rem', borderBottom: '1px solid var(--brand-border)' }}>
            <Building2 size={18} /> OR PAY VIA BANK TRANSFER
          </div>
          <div style={{ padding: '30px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '15px', fontSize: '0.95rem' }}>
              <div style={{ color: 'var(--text-muted)' }}>Account Name</div>
              <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{settings.bankAccountHolder}</div>
              
              <div style={{ color: 'var(--text-muted)' }}>Bank</div>
              <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{settings.bankName}</div>
              
              <div style={{ color: 'var(--text-muted)' }}>Account No.</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{settings.bankAccountNumber}</span>
                <button onClick={() => copy(settings.bankAccountNumber, 'acc')} style={{ color: 'var(--text-muted)' }}>
                  {copied === 'acc' ? <CheckCircle2 size={16} color="#2ECC71" /> : <Copy size={16} />}
                </button>
              </div>
              
              <div style={{ color: 'var(--text-muted)' }}>IFSC</div>
              <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{settings.bankIfsc}</div>
            </div>
          </div>
        </div>
      )}

      {/* UTR Confirm */}
      <div className="checkout-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="checkout-card-header" style={{ margin: 0, padding: '20px', fontSize: '1rem', borderBottom: '1px solid var(--brand-border)' }}>
          <CreditCard size={18} /> CONFIRM PAYMENT
        </div>
        <div style={{ padding: '30px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '20px' }}>
            {settings.paymentNote || 'After paying, enter the UTR or Transaction Reference Number shown in your UPI app.'}
          </p>
          <div className="form-group" style={{ marginBottom: '10px' }}>
            <input 
              type="text" 
              placeholder="e.g. 426123456789" 
              value={utr}
              onChange={e => { setUtr(e.target.value); setError(''); }}
              className={error ? 'has-error' : ''}
              style={{ fontSize: '1.2rem', letterSpacing: '2px' }}
            />
          </div>
          {error && <div style={{ color: '#E74C3C', fontSize: '0.85rem', marginTop: '10px', display: 'flex', alignItems: 'center', gap: '5px' }}><AlertCircle size={14} /> {error}</div>}
        </div>
      </div>

      <button onClick={handleSubmit} className="btn-dark" style={{ width: '100%', textAlign: 'center', fontSize: '1rem', padding: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
        <ShieldCheck size={20} /> I'VE PAID — CONFIRM ORDER
      </button>
    </div>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */
export default function CheckoutPage() {
  const [step,        setStep]        = useState<CheckoutStep>('address');
  const [address,     setAddress]     = useState<AddressForm | null>(null);
  const [placed,      setPlaced]      = useState(false);
  const [paySettings, setPaySettings] = useState<PaymentSettings | null>(null);

  const items     = useCartStore((s) => s.items);
  const total     = useCartStore((s) => s.total());
  const clearCart = useCartStore((s) => s.clearCart);
  const router    = useRouter();

  const { register, handleSubmit, formState: { errors } } =
    useForm<AddressForm>({ resolver: zodResolver(addressSchema) });

  const shipping   = total >= 2000 ? 0 : 150;
  const finalTotal = total + shipping;

  const STEPS = ['address', 'payment', 'confirmation'];
  const currentStepIdx = STEPS.indexOf(step);

  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(({ data }) => { if (data) setPaySettings(data); })
      .catch(console.error);
  }, []);

  const onAddressSubmit = (values: AddressForm) => {
    setAddress(values);
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = (utr: string) => {
    clearCart();
    setPlaced(true);
    setStep('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        guestEmail: address?.email,
        items: items.map(i => ({ product: i.productId, size: i.size, quantity: i.quantity, price: i.price })),
        totalAmount: finalTotal,
        shippingAddress: {
          name: address?.name, street: address?.street,
          city: address?.city, state: address?.state,
          zipCode: address?.zipCode, country: 'India', phone: address?.phone,
        },
        paymentMethod: 'upi',
        utrNumber: utr,
      }),
    }).catch(console.error);
  };

  useEffect(() => {
    if (items.length === 0 && !placed) {
      router.push('/cart');
    }
  }, [items.length, placed, router]);

  if (items.length === 0 && !placed) {
    return null;
  }

  if (step === 'confirmation') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', padding: '40px 20px' }}>
        <div className="checkout-card" style={{ textAlign: 'center', padding: '80px 40px', maxWidth: '600px', width: '100%', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', border: 'none' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '100px', height: '100px', borderRadius: '50%', background: '#F0FDF4', marginBottom: '30px' }}>
            <PartyPopper size={48} color="#2ECC71" />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '3.5rem', color: 'var(--text-main)', marginBottom: '20px', lineHeight: 1 }}>
            Order Placed Successfully!
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '500px', margin: '0 auto 40px' }}>
            Thank you for shopping with Libaas. Your order is currently pending payment verification. 
            We will confirm and prepare your handcrafted piece once the payment is verified.
            <br /><br />
            Updates will be sent to <strong style={{ color: 'var(--text-main)' }}>{address?.email}</strong>.
          </p>
          <button onClick={() => router.push('/shop')} className="btn-dark" style={{ width: 'auto', padding: '15px 40px', letterSpacing: '2px', borderRadius: '4px' }}>
            CONTINUE SHOPPING
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container" style={{ marginTop: '20px', marginBottom: '20px' }}>
      
      {/* ── Page title ── */}
      <div style={{ marginBottom: '5px' }}>
        <p style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '4px', color: 'var(--text-muted)', marginBottom: '10px' }}>
          Libaas Chikankari Closet
        </p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 400, color: 'var(--text-main)', lineHeight: 1 }}>
          Checkout
        </h1>
        <p style={{ marginTop: '10px', fontSize: '1.05rem', color: 'var(--text-muted)' }}>
          Secure & simple — complete your order below
        </p>
      </div>

      {/* ── Step Progress ── */}
      <div className="checkout-steps" style={{ marginBottom: '10px' }}>
        <div className={`step ${currentStepIdx === 0 ? 'active' : currentStepIdx > 0 ? 'done' : ''}`}>
          <MapPin size={16} /> <span>Address</span>
        </div>
        <div className="step-line" />
        <div className={`step ${currentStepIdx === 1 ? 'active' : currentStepIdx > 1 ? 'done' : ''}`}>
          <CreditCard size={16} /> <span>Payment</span>
        </div>
        <div className="step-line" />
        <div className={`step ${currentStepIdx === 2 ? 'active' : ''}`}>
          <CheckCircle2 size={16} /> <span>Complete</span>
        </div>
      </div>

      {/* ── Main Grid ── */}
      <div className="checkout-layout" style={{ marginTop: '10px' }}>
        
        {/* LEFT COLUMN */}
        <div>
          {/* ADDRESS */}
          {step === 'address' && (
            <div className="checkout-card">
              <h2 className="checkout-card-header">
                <MapPin size={24} /> Shipping Details
              </h2>
              
              <form onSubmit={handleSubmit(onAddressSubmit)}>
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" placeholder="Zara Khan" className={errors.name ? 'has-error' : ''} {...register('name')} />
                  {errors.name && <div style={{ color: '#E74C3C', fontSize: '0.75rem', marginTop: '6px' }}>{errors.name.message}</div>}
                </div>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input type="email" placeholder="zara@email.com" className={errors.email ? 'has-error' : ''} {...register('email')} />
                    {errors.email && <div style={{ color: '#E74C3C', fontSize: '0.75rem', marginTop: '6px' }}>{errors.email.message}</div>}
                  </div>
                  <div className="form-group">
                    <label>Mobile Number *</label>
                    <input type="tel" maxLength={10} inputMode="numeric" placeholder="9876543210" className={errors.phone ? 'has-error' : ''} {...register('phone')} onInput={(e) => e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '').slice(0, 10)} />
                    {errors.phone && <div style={{ color: '#E74C3C', fontSize: '0.75rem', marginTop: '6px' }}>{errors.phone.message}</div>}
                  </div>
                </div>
                
                <div style={{ height: '1px', background: 'var(--brand-border)', margin: '30px 0' }} />
                
                <div className="form-group">
                  <label>Street Address *</label>
                  <input type="text" placeholder="House / Flat No., Street, Area" className={errors.street ? 'has-error' : ''} {...register('street')} />
                  {errors.street && <div style={{ color: '#E74C3C', fontSize: '0.75rem', marginTop: '6px' }}>{errors.street.message}</div>}
                </div>
                
                <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                  <div className="form-group">
                    <label>City *</label>
                    <input type="text" placeholder="Lucknow" className={errors.city ? 'has-error' : ''} {...register('city')} />
                    {errors.city && <div style={{ color: '#E74C3C', fontSize: '0.75rem', marginTop: '6px' }}>{errors.city.message}</div>}
                  </div>
                  <div className="form-group">
                    <label>State *</label>
                    <input type="text" placeholder="Uttar Pradesh" className={errors.state ? 'has-error' : ''} {...register('state')} />
                    {errors.state && <div style={{ color: '#E74C3C', fontSize: '0.75rem', marginTop: '6px' }}>{errors.state.message}</div>}
                  </div>
                  <div className="form-group">
                    <label>PIN Code *</label>
                    <input type="tel" maxLength={6} inputMode="numeric" placeholder="226001" className={errors.zipCode ? 'has-error' : ''} {...register('zipCode')} onInput={(e) => e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '').slice(0, 6)} />
                    {errors.zipCode && <div style={{ color: '#E74C3C', fontSize: '0.75rem', marginTop: '6px' }}>{errors.zipCode.message}</div>}
                  </div>
                </div>
                
                <button type="submit" className="btn-dark" style={{ width: '100%', textAlign: 'center', marginTop: '20px', padding: '20px' }}>
                  CONTINUE TO PAYMENT
                </button>
              </form>
            </div>
          )}

          {/* PAYMENT */}
          {step === 'payment' && address && (
            <>
              {paySettings ? (
                <UpiPaymentPanel
                  settings={paySettings}
                  finalTotal={finalTotal}
                  address={address}
                  onPay={handlePlaceOrder}
                  onBack={() => setStep('address')}
                />
              ) : (
                <div className="checkout-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '80px 20px', color: 'var(--text-muted)' }}>
                  <Loader2 className="animate-spin" size={32} style={{ marginBottom: '20px' }} />
                  <div>Loading secure payment details...</div>
                </div>
              )}
            </>
          )}
        </div>

        {/* RIGHT COLUMN: SUMMARY */}
        <div style={{ position: 'sticky', top: '120px' }}>
            <div className="checkout-card" style={{ padding: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--brand-border)', paddingBottom: '20px', marginBottom: '10px' }}>
                <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 600, color: 'var(--text-main)' }}>
                  Order Summary
                </h3>
                <span style={{ fontSize: '0.75rem', background: 'var(--brand-surface)', color: 'var(--text-main)', padding: '4px 10px', borderRadius: '20px', fontWeight: 600 }}>
                  {items.length} ITEM{items.length !== 1 ? 'S' : ''}
                </span>
              </div>
              
              <div style={{ maxHeight: '45vh', overflowY: 'auto' }}>
                {items.map((item) => (
                  <div key={`${item.productId}-${item.size}`} className="checkout-summary-item">
                    {item.image ? (
                      <img src={item.image} alt={item.title} className="checkout-summary-img" />
                    ) : (
                      <div className="checkout-summary-img" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ShoppingBag color="var(--brand-border)" />
                      </div>
                    )}
                    <div className="checkout-summary-details">
                      <div className="checkout-summary-title">{item.title}</div>
                      <div className="checkout-summary-meta">Size: {item.size} • Qty: {item.quantity}</div>
                      <div className="checkout-summary-price">₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="checkout-totals">
                <div className="checkout-totals-row">
                  <span>Subtotal</span>
                  <span style={{ color: 'var(--text-main)' }}>₹{total.toLocaleString('en-IN')}</span>
                </div>
                <div className="checkout-totals-row">
                  <span>Shipping</span>
                  <span style={{ color: shipping === 0 ? '#2ECC71' : 'var(--text-main)' }}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                {shipping === 0 && (
                  <div style={{ fontSize: '0.75rem', color: '#2ECC71', marginBottom: '10px' }}>
                    ✓ You qualify for free shipping!
                  </div>
                )}
                
                <div className="checkout-totals-row grand-total">
                  <span>Total</span>
                  <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginTop: '30px', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <ShieldCheck size={16} /> Secure
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <CheckCircle2 size={16} /> Authentic
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}
