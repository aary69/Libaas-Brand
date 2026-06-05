'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function CartDrawer() {
  const items      = useCartStore((s) => s.items);
  const isOpen     = useCartStore((s) => s.isOpen);
  const closeCart  = useCartStore((s) => s.closeCart);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQty  = useCartStore((s) => s.updateQuantity);
  const total      = useCartStore((s) => s.total());

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" className="w-full sm:max-w-[500px] flex flex-col p-0" style={{ padding: 0 }}>
        <SheetHeader style={{ padding: '1.5rem 1.5rem', borderBottom: '1px solid var(--brand-border)' }}>
          <SheetTitle className="font-display text-2xl font-normal tracking-wide flex items-center">
            Shopping Bag
            {items.length > 0 && (
              <span className="ml-4 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                {items.length}
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {/* Items */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center" style={{ padding: '2rem 1.5rem', gap: '2rem' }}>
            <div className="flex items-center justify-center rounded-full bg-muted" style={{ width: '6rem', height: '6rem' }}>
              <ShoppingBag className="size-12 text-muted-foreground" />
            </div>
            <div>
              <p className="font-display text-2xl font-medium text-foreground">Your bag is empty</p>
              <p className="text-base text-muted-foreground mt-3 max-w-[280px] mx-auto">
                Discover our hand-crafted Chikankari collection and find your next favorite piece.
              </p>
            </div>
            <Button size="lg" onClick={closeCart} className="w-full uppercase" style={{ marginTop: '1.5rem', maxWidth: '220px', height: '3.5rem' }}>
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 1.5rem' }}>
              <div>
                {items.map((item, index) => (
                  <div 
                    key={`${item.productId}-${item.size}`} 
                    className="flex"
                    style={{ 
                      padding: '1.25rem 0', 
                      gap: '1rem',
                      borderBottom: index !== items.length - 1 ? '1px solid var(--brand-border)' : 'none'
                    }}
                  >
                    {/* Image */}
                    <div className="relative shrink-0 overflow-hidden rounded-md bg-muted/50 border" style={{ height: '140px', width: '105px' }}>
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover object-center"
                        sizes="105px"
                        unoptimized={item.image.includes('unsplash')}
                      />
                    </div>

                    {/* Info */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="relative" style={{ paddingRight: '2rem' }}>
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="text-base font-medium leading-snug hover:text-primary transition-colors line-clamp-2"
                        >
                          {item.title}
                        </Link>
                        <p className="text-sm text-muted-foreground uppercase tracking-wider" style={{ marginTop: '0.5rem' }}>Size: {item.size}</p>
                        
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.productId, item.size)}
                          aria-label="Remove item"
                          className="absolute text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full transition-all"
                          style={{ top: '-0.5rem', right: '-0.75rem', width: '2rem', height: '2rem' }}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>

                      {/* Qty + Price row */}
                      <div className="flex items-end justify-between" style={{ marginTop: '1rem' }}>
                        {/* Stepper */}
                        <div className="flex items-center rounded-md border border-input bg-transparent" style={{ height: '2.5rem' }}>
                          <button
                            type="button"
                            className="flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-50 transition-colors"
                            onClick={() => updateQty(item.productId, item.size, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                            style={{ width: '2.5rem', height: '2.5rem' }}
                          >
                            <Minus className="size-4" />
                          </button>
                          <span className="text-center text-base font-medium" style={{ width: '2.5rem' }}>{item.quantity}</span>
                          <button
                            type="button"
                            className="flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                            onClick={() => updateQty(item.productId, item.size, item.quantity + 1)}
                            aria-label="Increase quantity"
                            style={{ width: '2.5rem', height: '2.5rem' }}
                          >
                            <Plus className="size-4" />
                          </button>
                        </div>

                        <span className="font-display text-lg font-medium">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <SheetFooter className="flex-col bg-muted/20" style={{ padding: '1.5rem 1.5rem', borderTop: '1px solid var(--brand-border)', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="flex justify-between text-lg font-medium">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-display text-xl">₹{total.toLocaleString('en-IN')} INR</span>
                </div>
                {total >= 2000 ? (
                  <div className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 rounded-md border border-emerald-100" style={{ padding: '0.75rem 1rem', gap: '0.75rem' }}>
                    <span className="flex items-center justify-center bg-emerald-100 rounded-full text-emerald-700 text-xs" style={{ width: '1.25rem', height: '1.25rem' }}>✓</span> 
                    Free shipping applied
                  </div>
                ) : (
                  <div className="w-full bg-muted rounded-full overflow-hidden" style={{ height: '0.5rem' }}>
                    <div 
                      className="bg-primary h-full transition-all duration-500" 
                      style={{ width: `${Math.min((total / 2000) * 100, 100)}%` }}
                    />
                  </div>
                )}
                {total > 0 && total < 2000 && (
                  <p className="text-sm text-muted-foreground text-center" style={{ marginTop: '0.5rem' }}>
                    Add ₹{(2000 - total).toLocaleString('en-IN')} more for free shipping
                  </p>
                )}
              </div>
              <Button asChild className="w-full text-sm uppercase tracking-wider" size="lg" onClick={closeCart} style={{ height: '3.5rem' }}>
                <Link href="/checkout">Proceed to Checkout</Link>
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
