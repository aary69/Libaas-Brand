'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar,
} from 'recharts';
import Link from 'next/link';
import {
  TrendingUp, Package, ShoppingCart, AlertTriangle, ArrowUpRight, 
  Plus, Eye, Activity, Loader2
} from 'lucide-react';

const STATUS_STYLES: Record<string, string> = {
  'Delivered':  'background:#dcfce7;color:#166534;',
  'Shipped':    'background:#dbeafe;color:#1e40af;',
  'Processing': 'background:#fef9c3;color:#854d0e;',
  'Pending':    'background:#f3f4f6;color:#374151;',
  'Cancelled':  'background:#fee2e2;color:#991b1b;',
};

const avatarColors = ['#db2777','#7c3aed','#0891b2','#ea580c','#059669'];

export default function AdminDashboard() {
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: async () => {
      const res = await axios.get('/api/admin/dashboard');
      return res.data.data;
    }
  });

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-pink-600" />
      </div>
    );
  }

  const { kpis, salesData, recentOrders, topProducts } = data || {
    kpis: { totalRevenue: 0, totalOrders: 0, activeProducts: 0, lowStockAlerts: 0 },
    salesData: [],
    recentOrders: [],
    topProducts: [],
  };

  const KPI_CARDS = [
    { label: 'Total Revenue',    value: `₹${kpis.totalRevenue.toLocaleString('en-IN')}`, icon: TrendingUp,   color: '#db2777' },
    { label: 'Total Orders',     value: kpis.totalOrders.toString(),                     icon: ShoppingCart, color: '#7c3aed' },
    { label: 'Active Products',  value: kpis.activeProducts.toString(),                  icon: Package,      color: '#0891b2' },
    { label: 'Low Stock Alerts', value: kpis.lowStockAlerts.toString(),                  icon: AlertTriangle, color: '#ea580c' },
  ];

  // For quick stats calculation
  const bestDay = [...salesData].sort((a, b) => b.revenue - a.revenue)[0];
  const totalRevenueAllDays = salesData.reduce((sum: number, d: any) => sum + d.revenue, 0);
  const avgDay = salesData.length > 0 ? (totalRevenueAllDays / salesData.length) : 0;

  return (
    <div className="admin-dashboard space-y-8">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Dashboard</h1>
          <p className="admin-page-subtitle">{today}</p>
        </div>
        <div className="admin-page-actions">
          <Button asChild variant="outline" size="sm" className="admin-btn-outline">
            <Link href="/admin/orders"><Eye className="size-3.5 mr-1.5" />View Orders</Link>
          </Button>
          <Button asChild size="sm" className="admin-btn-primary">
            <Link href="/admin/products/new"><Plus className="size-3.5 mr-1.5" />Add Product</Link>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="admin-kpi-grid">
        {KPI_CARDS.map((kpi) => (
          <Card key={kpi.label} className="border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="text-sm font-medium text-gray-500">{kpi.label}</div>
                  <div className="text-2xl font-bold text-gray-900">{kpi.value}</div>
                </div>
                <div
                  className="p-3 rounded-xl"
                  style={{ background: `${kpi.color}18`, color: kpi.color }}
                >
                  <kpi.icon className="size-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="admin-charts-row">
        {/* Revenue Chart */}
        <Card className="admin-card--large border-gray-100 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-lg">Revenue Overview</CardTitle>
              <div className="text-sm text-gray-500 mt-1">Last 30 Days</div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold bg-pink-50 text-pink-600 px-2 py-1 rounded-md">
              <Activity className="size-3" /> Live
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={salesData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#db2777" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#db2777" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 11, fill: '#aaa' }}
                  axisLine={false}
                  tickLine={false}
                  dy={8}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#aaa' }}
                  tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                  axisLine={false}
                  tickLine={false}
                  dx={-4}
                />
                <Tooltip
                  cursor={{ stroke: '#db277718', strokeWidth: 20 }}
                  contentStyle={{
                    background: '#fff',
                    border: '1px solid #f0f0f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                    fontSize: '12px',
                  }}
                  formatter={(v: any) => [`₹${Number(v).toLocaleString('en-IN')}`, 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#db2777"
                  strokeWidth={2}
                  fill="url(#revenueGrad)"
                  dot={false}
                  activeDot={{ r: 5, fill: '#db2777', stroke: '#fff', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Orders Bar Chart */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Daily Orders</CardTitle>
            <div className="text-sm text-gray-500 mt-1">Volume trend (30 Days)</div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={salesData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }} barSize={10}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 10, fill: '#aaa' }}
                  axisLine={false}
                  tickLine={false}
                  dy={8}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#aaa' }}
                  axisLine={false}
                  tickLine={false}
                  dx={-4}
                />
                <Tooltip
                  cursor={{ fill: '#f9f9f9' }}
                  contentStyle={{
                    background: '#fff',
                    border: '1px solid #f0f0f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                    fontSize: '12px',
                  }}
                  formatter={(v: any) => [v, 'Orders']}
                />
                <Bar dataKey="orders" fill="#7c3aed" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Orders Table + Top Products */}
      <div className="admin-bottom-row">
        {/* Recent Orders using shadcn Table */}
        <Card className="admin-card--large border-gray-100 shadow-sm overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-100 bg-white">
            <div>
              <CardTitle className="text-lg">Recent Orders</CardTitle>
              <div className="text-sm text-gray-500 mt-1">Latest transactions</div>
            </div>
            <Button asChild variant="ghost" size="sm" className="text-xs text-pink-600 hover:text-pink-700 hover:bg-pink-50">
              <Link href="/admin/orders">View All →</Link>
            </Button>
          </CardHeader>
          <div className="p-0">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="w-[300px]">Customer</TableHead>
                  <TableHead>Order Info</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-gray-500">
                      No recent orders found.
                    </TableCell>
                  </TableRow>
                ) : (
                  recentOrders.map((order: any, i: number) => {
                    const firstItem = order.items?.[0]?.product;
                    const itemName = firstItem?.title || 'Unknown Item';
                    const itemCount = order.items?.length || 0;
                    const customerName = order.user?.name || order.guestEmail || 'Guest User';
                    const avatarLetter = customerName.charAt(0).toUpperCase();

                    return (
                      <TableRow key={order._id} className="hover:bg-gray-50/50">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs"
                              style={{ background: avatarColors[i % avatarColors.length] }}
                            >
                              {avatarLetter}
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">{customerName}</div>
                              <div className="text-xs font-mono text-gray-500">#{order._id.substring(order._id.length - 8).toUpperCase()}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm text-gray-700 font-medium">{itemName}</div>
                          {itemCount > 1 && (
                            <div className="text-xs text-gray-500">+{itemCount - 1} more items</div>
                          )}
                        </TableCell>
                        <TableCell>
                          <span
                            className="inline-flex items-center text-xs px-2 py-1 rounded font-semibold tracking-wide"
                            style={Object.fromEntries(
                              (STATUS_STYLES[order.status] || STATUS_STYLES['Pending'])
                                .split(';').filter(Boolean)
                                .map(s => s.split(':'))
                            )}
                          >
                            {order.status}
                          </span>
                        </TableCell>
                        <TableCell className="text-right font-bold text-gray-900">
                          ₹{order.totalAmount.toLocaleString('en-IN')}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Top Products */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="pb-4 border-b border-gray-100">
            <CardTitle className="text-lg">Top Products</CardTitle>
            <div className="text-sm text-gray-500 mt-1">By revenue</div>
          </CardHeader>
          <CardContent className="p-0">
            {topProducts.length === 0 ? (
              <div className="p-6 text-center text-gray-500 text-sm">
                No product sales data yet.
              </div>
            ) : (
              <div className="p-6 space-y-6">
                {topProducts.map((p: any, i: number) => (
                  <div key={p.id} className="flex items-start gap-4">
                    <div className="text-sm font-bold text-gray-400 mt-1">#{i + 1}</div>
                    <div className="flex-1 space-y-1.5">
                      <div className="text-sm font-semibold text-gray-900">{p.name}</div>
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <div
                          className="bg-pink-600 h-1.5 rounded-full"
                          style={{ width: `${p.pct}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 font-medium">
                        <span>₹{p.revenue.toLocaleString('en-IN')}</span>
                        <span>{p.units} sold</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-3 divide-x divide-gray-100 border-t border-gray-100 bg-gray-50">
              <div className="p-4 text-center">
                <div className="text-lg font-bold text-gray-900">
                  ₹{bestDay?.revenue ? (bestDay.revenue / 1000).toFixed(1) + 'k' : '0'}
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mt-1">Best Day</div>
              </div>
              <div className="p-4 text-center">
                <div className="text-sm font-bold text-gray-900 mt-0.5">
                  {bestDay?.day || 'N/A'}
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mt-1.5">Peak Date</div>
              </div>
              <div className="p-4 text-center">
                <div className="text-lg font-bold text-gray-900">
                  ₹{(avgDay / 1000).toFixed(1)}k
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mt-1">Avg/Day</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
