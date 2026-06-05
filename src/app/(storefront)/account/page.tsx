'use client';

import { useAuthStore } from '@/store/useAuthStore';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Package, Heart, MapPin, ExternalLink, LogOut } from 'lucide-react';

export default function AccountPage() {
  const user   = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push('/login');
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">My Account</p>
            <h1 className="font-display text-3xl font-normal">
              Welcome, {user.name.split(' ')[0]}
            </h1>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={logout}
            className="gap-2"
          >
            <LogOut className="size-3.5" />
            Sign Out
          </Button>
        </div>

        <Separator className="mb-8" />

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: Package, label: 'My Orders',       href: '#orders' },
            { icon: Heart,   label: 'Wishlist',         href: '/shop' },
            { icon: MapPin,  label: 'Saved Addresses',  href: '#addresses' },
          ].map(({ icon: Icon, label, href }) => (
            <Card key={label} className="hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer">
              <CardContent className="flex flex-col items-center gap-3 py-6">
                <Icon className="size-6 text-muted-foreground" />
                <span className="text-xs uppercase tracking-widest font-medium">{label}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Profile */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="font-display text-lg font-normal">Profile Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Full Name',    value: user.name },
                { label: 'Email',        value: user.email },
                { label: 'Account Type', value: user.role === 'admin' ? 'Administrator' : 'Customer' },
                { label: 'Member Since', value: new Date(user.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' }) },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">{label}</p>
                  <p className="text-sm font-medium">{value}</p>
                </div>
              ))}
            </div>

            {user.role === 'admin' && (
              <>
                <Separator className="my-5" />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Admin Access</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Manage products, orders and customers</p>
                  </div>
                  <Button asChild size="sm" className="gap-2">
                    <Link href="/admin/dashboard">
                      <ExternalLink className="size-3.5" />
                      Dashboard
                    </Link>
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Orders */}
        <Card id="orders">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="font-display text-lg font-normal">Order History</CardTitle>
              <Badge variant="secondary">0 orders</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center gap-4 py-10 text-center">
              <Package className="size-10 text-muted-foreground/40" />
              <div>
                <p className="text-sm font-medium">No orders yet</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Your order history will appear here after your first purchase.
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/shop">Start Shopping</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
