'use client';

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
  TrendingUp, Package, ShoppingCart, Users,
  AlertTriangle, ArrowUpRight, ArrowDownRight, Plus,
  Eye, MoreHorizontal, Activity,
} from 'lucide-react';

const SALES_DATA = [
  { day: 'May 1',  revenue: 12400, orders: 8 },
  { day: 'May 5',  revenue: 18900, orders: 14 },
  { day: 'May 10', revenue: 15600, orders: 11 },
  { day: 'May 15', revenue: 24100, orders: 19 },
  { day: 'May 20', revenue: 19800, orders: 16 },
  { day: 'May 25', revenue: 31200, orders: 24 },
  { day: 'May 30', revenue: 28500, orders: 21 },
];

const RECENT_ORDERS = [
  { id: '#LCC-0042', customer: 'Priya Sharma',  item: 'Ivory Organza Kurta',       amount: 4800,  status: 'Processing', avatar: 'P' },
  { id: '#LCC-0041', customer: 'Aisha Khan',    item: 'Rose Georgette Anarkali',   amount: 8900,  status: 'Shipped',    avatar: 'A' },
  { id: '#LCC-0040', customer: 'Meera Patel',   item: 'Champagne Chanderi Set',    amount: 6500,  status: 'Delivered',  avatar: 'M' },
  { id: '#LCC-0039', customer: 'Nisha Gupta',   item: 'Gold Organza Saree',        amount: 12500, status: 'Pending',   avatar: 'N' },
  { id: '#LCC-0038', customer: 'Ritu Verma',    item: 'Pearl Mulmul Suit',         amount: 3200,  status: 'Delivered',  avatar: 'R' },
];

const TOP_PRODUCTS = [
  { name: 'Gold Organza Saree',        revenue: 37500, units: 3, pct: 88 },
  { name: 'Rose Georgette Anarkali',   revenue: 26700, units: 3, pct: 73 },
  { name: 'Ivory Organza Kurta',       revenue: 19200, units: 4, pct: 52 },
  { name: 'Champagne Chanderi Set',    revenue: 13000, units: 2, pct: 38 },
];

const KPI_CARDS = [
  { label: 'Total Revenue',    value: '₹1,31,900', change: '+18.4%',   trend: 'up',   icon: TrendingUp,   color: '#db2777' },
  { label: 'Total Orders',     value: '42',          change: '+8 today', trend: 'up',   icon: ShoppingCart, color: '#7c3aed' },
  { label: 'Active Products',  value: '18',          change: '+2 week',  trend: 'up',   icon: Package,      color: '#0891b2' },
  { label: 'Low Stock Alerts', value: '3',           change: 'Restock',  trend: 'down', icon: AlertTriangle, color: '#ea580c' },
];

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

  return (
    <div className="admin-dashboard">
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
          <div key={kpi.label} className="admin-kpi-card">
            <div className="admin-kpi-card__header">
              <div className="admin-kpi-card__label">{kpi.label}</div>
              <div
                className="admin-kpi-card__icon"
                style={{ background: `${kpi.color}18`, color: kpi.color }}
              >
                <kpi.icon className="size-4" />
              </div>
            </div>
            <div className="admin-kpi-card__value">{kpi.value}</div>
            <div className="admin-kpi-card__change">
              {kpi.trend === 'up' ? (
                <ArrowUpRight className="size-3.5 text-emerald-500" />
              ) : (
                <ArrowDownRight className="size-3.5 text-red-500" />
              )}
              <span className={kpi.trend === 'up' ? 'text-emerald-600' : 'text-red-500'}>
                {kpi.change}
              </span>
              <span className="text-gray-400">vs last week</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="admin-charts-row">
        {/* Revenue Chart */}
        <div className="admin-card admin-card--large">
          <div className="admin-card__header">
            <div>
              <div className="admin-card__title">Revenue Overview</div>
              <div className="admin-card__subtitle">May 2026 — daily revenue</div>
            </div>
            <div className="admin-card__tag">
              <Activity className="size-3" /> Live
            </div>
          </div>
          <div className="admin-card__body">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={SALES_DATA} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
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
          </div>
        </div>

        {/* Orders Bar Chart */}
        <div className="admin-card">
          <div className="admin-card__header">
            <div>
              <div className="admin-card__title">Daily Orders</div>
              <div className="admin-card__subtitle">Volume trend</div>
            </div>
          </div>
          <div className="admin-card__body">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={SALES_DATA} margin={{ top: 8, right: 8, left: -20, bottom: 0 }} barSize={14}>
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
          </div>
        </div>
      </div>

      {/* Bottom Row: Orders Table + Top Products */}
      <div className="admin-bottom-row">
        {/* Recent Orders */}
        <div className="admin-card admin-card--large">
          <div className="admin-card__header">
            <div>
              <div className="admin-card__title">Recent Orders</div>
              <div className="admin-card__subtitle">Latest transactions</div>
            </div>
            <Button asChild variant="ghost" size="sm" className="text-xs text-pink-600 hover:text-pink-700 hover:bg-pink-50">
              <Link href="/admin/orders">View All →</Link>
            </Button>
          </div>
          <div className="admin-card__body admin-card__body--flush">
            <table className="admin-table">
              <thead>
                <tr className="admin-table__head-row">
                  <th className="admin-table__th">Customer</th>
                  <th className="admin-table__th">Item</th>
                  <th className="admin-table__th">Status</th>
                  <th className="admin-table__th admin-table__th--right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_ORDERS.map((order, i) => (
                  <tr key={order.id} className="admin-table__row">
                    <td className="admin-table__td">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="admin-table__avatar"
                          style={{ background: avatarColors[i % avatarColors.length] }}
                        >
                          {order.avatar}
                        </div>
                        <div>
                          <div className="admin-table__customer">{order.customer}</div>
                          <div className="admin-table__order-id">{order.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="admin-table__td admin-table__item">{order.item}</td>
                    <td className="admin-table__td">
                      <span
                        className="admin-table__badge"
                        style={Object.fromEntries(
                          STATUS_STYLES[order.status]
                            .split(';').filter(Boolean)
                            .map(s => s.split(':'))
                        )}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="admin-table__td admin-table__td--right admin-table__amount">
                      ₹{order.amount.toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="admin-card">
          <div className="admin-card__header">
            <div>
              <div className="admin-card__title">Top Products</div>
              <div className="admin-card__subtitle">By revenue</div>
            </div>
          </div>
          <div className="admin-card__body">
            <div className="admin-top-products">
              {TOP_PRODUCTS.map((p, i) => (
                <div key={p.name} className="admin-top-product">
                  <div className="admin-top-product__rank">#{i + 1}</div>
                  <div className="admin-top-product__info">
                    <div className="admin-top-product__name">{p.name}</div>
                    <div className="admin-top-product__bar-wrap">
                      <div
                        className="admin-top-product__bar"
                        style={{ width: `${p.pct}%` }}
                      />
                    </div>
                    <div className="admin-top-product__meta">
                      <span>₹{p.revenue.toLocaleString('en-IN')}</span>
                      <span>{p.units} sold</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="admin-quick-stats">
              <div className="admin-quick-stat">
                <div className="admin-quick-stat__value">₹31.2k</div>
                <div className="admin-quick-stat__label">Best Day</div>
              </div>
              <div className="admin-quick-stat admin-quick-stat--border">
                <div className="admin-quick-stat__value">May 25</div>
                <div className="admin-quick-stat__label">Peak Date</div>
              </div>
              <div className="admin-quick-stat">
                <div className="admin-quick-stat__value">₹21.5k</div>
                <div className="admin-quick-stat__label">Avg/Day</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
