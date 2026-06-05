'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from '@/components/ui/dialog';
import { Download, Filter, Eye } from 'lucide-react';

const MOCK_ORDERS = [
  { id: '#LCC-0042', customer: 'Priya Sharma', amount: 4800,  items: 1, date: '2026-05-25', status: 'Processing',
    address: '12 MG Road, Lucknow, UP — 226001', phone: '9876543210', avatar: 'P' },
  { id: '#LCC-0041', customer: 'Aisha Khan',   amount: 8900,  items: 1, date: '2026-05-24', status: 'Shipped',
    address: '5 Park Street, Delhi — 110001', phone: '9123456789', avatar: 'A' },
  { id: '#LCC-0040', customer: 'Meera Patel',  amount: 6500,  items: 2, date: '2026-05-23', status: 'Delivered',
    address: '8 Marine Drive, Mumbai — 400020', phone: '9988776655', avatar: 'M' },
  { id: '#LCC-0039', customer: 'Nisha Gupta',  amount: 12500, items: 1, date: '2026-05-22', status: 'Pending',
    address: '3 Brigade Road, Bengaluru — 560025', phone: '9900112233', avatar: 'N' },
  { id: '#LCC-0038', customer: 'Ritu Verma',   amount: 3200,  items: 1, date: '2026-05-21', status: 'Delivered',
    address: '7 Civil Lines, Jaipur — 302006', phone: '9811234567', avatar: 'R' },
  { id: '#LCC-0037', customer: 'Sonia Kumar',  amount: 9600,  items: 3, date: '2026-05-20', status: 'Processing',
    address: '14 Anna Nagar, Chennai — 600040', phone: '9444556677', avatar: 'S' },
];

const ALL_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const STATUS_STYLES: Record<string, string> = {
  'Delivered':  'background:#dcfce7;color:#166534;',
  'Shipped':    'background:#dbeafe;color:#1e40af;',
  'Processing': 'background:#fef9c3;color:#854d0e;',
  'Pending':    'background:#f3f4f6;color:#374151;',
  'Cancelled':  'background:#fee2e2;color:#991b1b;',
};

const avatarColors = ['#db2777','#7c3aed','#0891b2','#ea580c','#059669'];

type Order = typeof MOCK_ORDERS[number];

export default function AdminOrdersPage() {
  const [statusFilter, setStatusFilter] = useState('All');
  const [orders, setOrders] = useState(MOCK_ORDERS);
  const [selected, setSelected] = useState<Order | null>(null);

  const filtered = statusFilter === 'All' ? orders : orders.filter((o) => o.status === statusFilter);

  const updateStatus = (id: string, newStatus: string) =>
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status: newStatus } : o));

  return (
    <div className="admin-dashboard">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Orders</h1>
          <p className="admin-page-subtitle">{orders.length} total orders in store</p>
        </div>
        <div className="admin-page-actions">
          <Button variant="outline" size="sm" className="admin-btn-outline">
            <Download className="size-3.5 mr-1.5" />Export CSV
          </Button>
        </div>
      </div>

      <div className="admin-card admin-card--large">
        <div className="admin-card__header flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div>
            <div className="admin-card__title">All Orders</div>
            <div className="admin-card__subtitle">View and update fulfillment status</div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 mr-2 text-sm text-gray-500 font-medium">
              <Filter className="size-4" /> Filter:
            </div>
            {['All', ...ALL_STATUSES].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                  statusFilter === s 
                    ? 'bg-pink-600 text-white shadow-sm' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="admin-card__body admin-card__body--flush">
          <table className="admin-table">
            <thead>
              <tr className="admin-table__head-row">
                <th className="admin-table__th">Customer</th>
                <th className="admin-table__th text-center">Items</th>
                <th className="admin-table__th">Date</th>
                <th className="admin-table__th">Status</th>
                <th className="admin-table__th">Update Status</th>
                <th className="admin-table__th admin-table__th--right">Amount</th>
                <th className="admin-table__th admin-table__th--right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-gray-500 text-sm">
                    No orders found with status "{statusFilter}".
                  </td>
                </tr>
              ) : (
                filtered.map((order, i) => (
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
                    <td className="admin-table__td text-center text-gray-600 font-medium">
                      {order.items}
                    </td>
                    <td className="admin-table__td text-xs text-gray-500">
                      {new Date(order.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </td>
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
                    <td className="admin-table__td">
                      <Select
                        value={order.status}
                        onValueChange={(v) => updateStatus(order.id, v)}
                      >
                        <SelectTrigger className="h-8 w-32 text-xs bg-gray-50 border-gray-200">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                          {ALL_STATUSES.map((s) => (
                            <SelectItem key={s} value={s} className="text-xs cursor-pointer">{s}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="admin-table__td admin-table__td--right admin-table__amount">
                      ₹{order.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="admin-table__td admin-table__td--right">
                      <Button variant="ghost" size="sm" className="h-8 px-2 text-pink-600 hover:text-pink-700 hover:bg-pink-50" onClick={() => setSelected(order)}>
                        <Eye className="size-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Dialog */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-md bg-white p-6 border-gray-100 rounded-xl shadow-xl">
          <DialogHeader className="mb-4">
            <DialogTitle className="text-xl font-bold text-gray-900 flex justify-between items-center">
              <span>Order {selected?.id}</span>
              {selected && (
                <span
                  className="admin-table__badge text-xs px-3 py-1"
                  style={Object.fromEntries(
                    STATUS_STYLES[selected.status]
                      .split(';').filter(Boolean)
                      .map(s => s.split(':'))
                  )}
                >
                  {selected.status}
                </span>
              )}
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              Customer order details and shipping address.
            </DialogDescription>
          </DialogHeader>

          {selected && (
            <div className="space-y-6 text-sm">
              <div className="grid grid-cols-2 gap-y-5 gap-x-4">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Customer</p>
                  <p className="font-semibold text-gray-900">{selected.customer}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Phone</p>
                  <p className="font-medium text-gray-700">{selected.phone}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Total Amount</p>
                  <p className="font-bold text-lg text-gray-900">₹{selected.amount.toLocaleString('en-IN')}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Items Count</p>
                  <p className="font-medium text-gray-700">{selected.items} items</p>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-100">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-2">Shipping Address</p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700 leading-relaxed">{selected.address}</p>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <Button variant="outline" className="border-gray-200" onClick={() => setSelected(null)}>Close</Button>
                <Button className="admin-btn-primary">Print Invoice</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
