'use client';

import { useCartStore } from '@/store/useCartStore';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const items      = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQty  = useCartStore((s) => s.updateQuantity);
  const total      = useCartStore((s) => s.total());
  const shipping   = total >= 2000 ? 0 : 150;

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <h1 className="font-display text-3xl font-normal mb-2">Your Bag</h1>
        <p className="text-sm text-muted-foreground mb-8">
          {items.length === 0 ? 'Your bag is empty' : `${items.length} item${items.length !== 1 ? 's' : ''}`}
        </p>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-5 rounded-xl border border-dashed py-24 text-center">
            <ShoppingBag className="size-12 text-muted-foreground/40" />
            <div>
              <p className="font-display text-xl font-normal">Your collection bag is empty</p>
              <p className="text-sm text-muted-foreground mt-1">
                Discover our hand-crafted Chikankari garments.
              </p>
            </div>
            <Button asChild size="lg">
              <Link href="/shop">Explore Collection</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 items-start">
            {/* Items List */}
            <div className="space-y-0 divide-y rounded-xl border overflow-hidden">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}`} className="flex gap-5 p-5 bg-card">
                  <div className="relative h-[120px] w-[90px] shrink-0 overflow-hidden bg-muted">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      unoptimized={item.image.includes('unsplash')}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <Link
                        href={`/product/${item.slug}`}
                        className="font-display text-base font-normal leading-snug hover:underline underline-offset-2"
                      >
                        {item.title}
                      </Link>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-[10px] tracking-wide">
                          Size: {item.size}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1 rounded-md border">
                        <Button
                          variant="ghost" size="icon-xs"
                          onClick={() => updateQty(item.productId, item.size, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="size-3" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost" size="icon-xs"
                          onClick={() => updateQty(item.productId, item.size, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus className="size-3" />
                        </Button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-display text-lg font-normal">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                        <Button
                          variant="ghost" size="icon-sm"
                          onClick={() => removeItem(item.productId, item.size)}
                          className="text-muted-foreground hover:text-destructive"
                          aria-label="Remove item"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-display text-lg font-normal">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className={shipping === 0 ? 'text-emerald-600' : ''}>
                    {shipping === 0 ? 'Free' : `₹${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-muted-foreground">
                    Add ₹{(2000 - total).toLocaleString('en-IN')} more for free shipping
                  </p>
                )}
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span className="font-display text-xl">
                    ₹{(total + shipping).toLocaleString('en-IN')}
                  </span>
                </div>
                <Button asChild className="w-full" size="lg">
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/shop">Continue Shopping</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
