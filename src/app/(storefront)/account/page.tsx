'use client';

import { useAuthStore } from '@/store/useAuthStore';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Package, Heart, MapPin, ExternalLink, LogOut, User as UserIcon, Calendar, Mail, ShieldCheck, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function AccountPage() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();

  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    // Fetch Orders
    axios.get('/api/orders/my-orders')
      .then(res => {
        setOrders(res.data.data || []);
      })
      .catch(err => console.error(err))
      .finally(() => setLoadingOrders(false));
  }, [user, router]);

  if (!user) return null;

  // Safely parse date
  const memberDate = user.createdAt ? new Date(user.createdAt) : null;
  const isDateValid = memberDate && !isNaN(memberDate.getTime());

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50/30">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight text-gray-900">
              My Account
            </h1>
            <p className="text-gray-500 mt-2 text-sm">
              Manage your profile, track orders, and view your wishlist.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={logout}
            className="gap-2 shrink-0 border-gray-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
          >
            <LogOut className="size-4" />
            Sign Out
          </Button>
        </div>

        <Tabs defaultValue="profile" className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Navigation */}
          <div className="w-full md:w-64 shrink-0">
            <TabsList className="flex md:flex-col h-auto w-full bg-transparent p-0 space-y-1 space-x-0 overflow-x-auto">
              <TabsTrigger 
                value="profile" 
                className="justify-start px-4 py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm border border-transparent data-[state=active]:border-gray-200 rounded-lg w-full text-left"
              >
                <UserIcon className="size-4 mr-3 text-gray-500" />
                Profile Details
              </TabsTrigger>
              <TabsTrigger 
                value="orders" 
                className="justify-start px-4 py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm border border-transparent data-[state=active]:border-gray-200 rounded-lg w-full text-left"
              >
                <Package className="size-4 mr-3 text-gray-500" />
                Order History
                <Badge variant="secondary" className="ml-auto bg-gray-100">{orders.length}</Badge>
              </TabsTrigger>
              <TabsTrigger 
                value="wishlist" 
                className="justify-start px-4 py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm border border-transparent data-[state=active]:border-gray-200 rounded-lg w-full text-left"
              >
                <Heart className="size-4 mr-3 text-gray-500" />
                Wishlist
              </TabsTrigger>
              <TabsTrigger 
                value="addresses" 
                className="justify-start px-4 py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm border border-transparent data-[state=active]:border-gray-200 rounded-lg w-full text-left"
              >
                <MapPin className="size-4 mr-3 text-gray-500" />
                Saved Addresses
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            
            {/* PROFILE TAB */}
            <TabsContent value="profile" className="mt-0 outline-none">
              <Card className="border-gray-200 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-medium">Personal Information</CardTitle>
                  <CardDescription>Your personal details and account settings.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-6">
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-500 mb-1">
                        <UserIcon className="size-3.5 mr-1.5" /> Full Name
                      </div>
                      <p className="text-base font-medium text-gray-900">{user.name}</p>
                    </div>
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-500 mb-1">
                        <Mail className="size-3.5 mr-1.5" /> Email Address
                      </div>
                      <p className="text-base font-medium text-gray-900">{user.email}</p>
                    </div>
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-500 mb-1">
                        <ShieldCheck className="size-3.5 mr-1.5" /> Account Type
                      </div>
                      <Badge variant="secondary" className="capitalize mt-1">
                        {user.role}
                      </Badge>
                    </div>
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-500 mb-1">
                        <Calendar className="size-3.5 mr-1.5" /> Member Since
                      </div>
                      <p className="text-base font-medium text-gray-900">
                        {isDateValid ? memberDate.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Active Member'}
                      </p>
                    </div>
                  </div>

                  {user.role === 'admin' && (
                    <>
                      <Separator className="my-8" />
                      <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                          <h4 className="font-semibold text-brand-primary flex items-center gap-2">
                            <ShieldCheck className="size-5" /> Administrator Access
                          </h4>
                          <p className="text-sm text-gray-600 mt-1">
                            You have elevated privileges. Access the dashboard to manage store operations.
                          </p>
                        </div>
                        <Button asChild className="bg-brand-primary hover:bg-brand-muted text-white shrink-0">
                          <Link href="/admin/dashboard">
                            Admin Dashboard <ExternalLink className="size-4 ml-2" />
                          </Link>
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* ORDERS TAB */}
            <TabsContent value="orders" className="mt-0 outline-none">
              <Card className="border-gray-200 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-medium">Order History</CardTitle>
                  <CardDescription>Track the status of your recent purchases.</CardDescription>
                </CardHeader>
                <CardContent>
                  {loadingOrders ? (
                    <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                      <Loader2 className="size-8 animate-spin mb-4" />
                      <p>Loading your orders...</p>
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center bg-gray-50/50 rounded-lg border border-dashed border-gray-200">
                      <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 mb-4">
                        <Package className="size-8 text-gray-400" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900">No orders yet</h3>
                      <p className="text-sm text-gray-500 mt-1 max-w-sm mb-6">
                        You haven't made any purchases yet. Your order history will appear here once you do.
                      </p>
                      <Button asChild className="bg-brand-primary hover:bg-brand-muted text-white">
                        <Link href="/shop">Start Shopping</Link>
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div key={order._id} className="border border-gray-100 rounded-xl p-4 sm:p-6 hover:shadow-md transition-shadow bg-white">
                          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
                            <div>
                              <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase mb-1">Order ID</p>
                              <p className="font-mono text-sm font-medium">#{order._id.slice(-8).toUpperCase()}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase mb-1">Date</p>
                              <p className="text-sm font-medium">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase mb-1">Total</p>
                              <p className="text-sm font-semibold">₹{order.totalAmount.toLocaleString('en-IN')}</p>
                            </div>
                            <div>
                              <Badge variant="outline" className={
                                order.status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-200' :
                                order.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
                                'bg-blue-50 text-blue-700 border-blue-200'
                              }>
                                {order.status}
                              </Badge>
                            </div>
                          </div>
                          
                          <Separator className="my-4" />
                          
                          <div className="flex flex-wrap gap-4">
                            {order.items.map((item: any, i: number) => (
                              <div key={i} className="flex items-center gap-3">
                                {item.product?.images?.[0]?.url ? (
                                  <img src={item.product.images[0].url} alt="Product" className="size-12 rounded-md object-cover border border-gray-100" />
                                ) : (
                                  <div className="size-12 rounded-md bg-gray-100 flex items-center justify-center">
                                    <Package className="size-4 text-gray-400" />
                                  </div>
                                )}
                                <div>
                                  <p className="text-sm font-medium line-clamp-1">{item.product?.title || 'Unknown Product'}</p>
                                  <p className="text-xs text-gray-500">Qty: {item.quantity} • Size: {item.size}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* WISHLIST TAB */}
            <TabsContent value="wishlist" className="mt-0 outline-none">
              <Card className="border-gray-200 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-medium">Wishlist</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center justify-center py-16 text-center bg-gray-50/50 rounded-lg border border-dashed border-gray-200">
                    <Heart className="size-10 text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">Your wishlist is empty</h3>
                    <p className="text-sm text-gray-500 mt-1 max-w-sm mb-6">
                      Save items you love to your wishlist to easily find them later.
                    </p>
                    <Button asChild variant="outline">
                      <Link href="/shop">Explore Collection</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* ADDRESSES TAB */}
            <TabsContent value="addresses" className="mt-0 outline-none">
              <Card className="border-gray-200 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-medium">Saved Addresses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center justify-center py-16 text-center bg-gray-50/50 rounded-lg border border-dashed border-gray-200">
                    <MapPin className="size-10 text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No addresses saved</h3>
                    <p className="text-sm text-gray-500 mt-1 max-w-sm mb-6">
                      Add a shipping address to speed up your checkout process.
                    </p>
                    <Button variant="outline">
                      Add New Address
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

          </div>
        </Tabs>

      </div>
    </div>
  );
}
