'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import { Download, Calendar, ArrowUpRight } from 'lucide-react';

const REVENUE_DATA = [
  { month: 'Jan', revenue: 145000 },
  { month: 'Feb', revenue: 182000 },
  { month: 'Mar', revenue: 210000 },
  { month: 'Apr', revenue: 198000 },
  { month: 'May', revenue: 254000 },
  { month: 'Jun', revenue: 312000 },
];

const DEVICE_DATA = [
  { name: 'Mobile', value: 65 },
  { name: 'Desktop', value: 28 },
  { name: 'Tablet', value: 7 },
];
const COLORS = ['#db2777', '#7c3aed', '#0891b2'];

const TRAFFIC_DATA = [
  { source: 'Organic Search', visitors: 12500 },
  { source: 'Direct', visitors: 8400 },
  { source: 'Social Media', visitors: 18200 },
  { source: 'Referral', visitors: 3100 },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="admin-dashboard">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Analytics</h1>
          <p className="admin-page-subtitle">Track your store's performance and growth</p>
        </div>
        <div className="admin-page-actions">
          <Button variant="outline" size="sm" className="admin-btn-outline">
            <Calendar className="size-3.5 mr-1.5" /> Last 6 Months
          </Button>
          <Button variant="outline" size="sm" className="admin-btn-outline">
            <Download className="size-3.5 mr-1.5" /> Export Report
          </Button>
        </div>
      </div>

      <div className="admin-charts-row mb-6">
        {/* Revenue Trend */}
        <div className="admin-card admin-card--large">
          <div className="admin-card__header">
            <div>
              <div className="admin-card__title">Revenue Trend</div>
              <div className="admin-card__subtitle">Monthly gross revenue</div>
            </div>
            <div className="text-right">
              <div className="text-xl font-bold text-gray-900">₹13,01,000</div>
              <div className="text-xs text-emerald-600 flex items-center justify-end font-medium">
                <ArrowUpRight className="size-3 mr-0.5" /> +24% vs prev period
              </div>
            </div>
          </div>
          <div className="admin-card__body">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} tickFormatter={(v) => `₹${v/1000}k`} dx={-10} />
                <Tooltip 
                  cursor={{ stroke: '#f4f4f5', strokeWidth: 2 }}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #f0f0f0', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                  formatter={(value: any) => [`₹${Number(value || 0).toLocaleString()}`, 'Revenue']}
                />
                <Line type="monotone" dataKey="revenue" stroke="#db2777" strokeWidth={3} dot={{ r: 4, fill: '#fff', strokeWidth: 2, stroke: '#db2777' }} activeDot={{ r: 6, fill: '#db2777', stroke: '#fff' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device Sessions */}
        <div className="admin-card">
          <div className="admin-card__header">
            <div>
              <div className="admin-card__title">Sessions by Device</div>
              <div className="admin-card__subtitle">Traffic breakdown</div>
            </div>
          </div>
          <div className="admin-card__body flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={DEVICE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {DEVICE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  formatter={(value: any) => [`${value}%`, 'Traffic']}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex gap-4 mt-2">
              {DEVICE_DATA.map((item, i) => (
                <div key={item.name} className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  {item.name} ({item.value}%)
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="admin-bottom-row">
        {/* Traffic Sources */}
        <div className="admin-card admin-card--large">
          <div className="admin-card__header">
            <div>
              <div className="admin-card__title">Top Traffic Sources</div>
              <div className="admin-card__subtitle">Where your visitors are coming from</div>
            </div>
          </div>
          <div className="admin-card__body">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={TRAFFIC_DATA} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
                <YAxis dataKey="source" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#333', fontWeight: 500 }} dx={-10} />
                <Tooltip 
                  cursor={{ fill: '#f9f9f9' }}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #f0f0f0', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                  formatter={(value: any) => [value.toLocaleString(), 'Visitors']}
                />
                <Bar dataKey="visitors" fill="#7c3aed" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Conversion Funnel Summary */}
        <div className="admin-card">
          <div className="admin-card__header">
            <div>
              <div className="admin-card__title">Conversion Funnel</div>
              <div className="admin-card__subtitle">Last 30 days</div>
            </div>
          </div>
          <div className="admin-card__body p-6">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-semibold text-gray-700">Total Sessions</span>
                  <span className="font-bold">42,200</span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-semibold text-gray-700">Added to Cart</span>
                  <span className="font-bold">5,480 <span className="text-gray-400 font-normal text-xs">(12.9%)</span></span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-pink-500 h-full rounded-full" style={{ width: '12.9%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-semibold text-gray-700">Reached Checkout</span>
                  <span className="font-bold">2,150 <span className="text-gray-400 font-normal text-xs">(5.0%)</span></span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full rounded-full" style={{ width: '5.0%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-semibold text-gray-700">Purchased</span>
                  <span className="font-bold text-emerald-600">890 <span className="text-emerald-400 font-normal text-xs">(2.1%)</span></span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: '2.1%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
