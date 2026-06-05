'use client';

import { Button } from '@/components/ui/button';
import { Eye, Download, UserPlus } from 'lucide-react';
import Link from 'next/link';

const MOCK_CUSTOMERS = [
  { id: '1', name: 'Priya Sharma', email: 'priya@example.com',  orders: 4, joined: '2026-01-15', spent: 21800, avatar: 'P' },
  { id: '2', name: 'Aisha Khan',   email: 'aisha@example.com',  orders: 2, joined: '2026-02-08', spent: 17400, avatar: 'A' },
  { id: '3', name: 'Meera Patel',  email: 'meera@example.com',  orders: 6, joined: '2025-11-20', spent: 38200, avatar: 'M' },
  { id: '4', name: 'Nisha Gupta',  email: 'nisha@example.com',  orders: 1, joined: '2026-05-01', spent: 12500, avatar: 'N' },
  { id: '5', name: 'Ritu Verma',   email: 'ritu@example.com',   orders: 3, joined: '2026-03-14', spent: 14600, avatar: 'R' },
  { id: '6', name: 'Sonia Kumar',  email: 'sonia@example.com',  orders: 7, joined: '2025-09-05', spent: 51300, avatar: 'S' },
];

const avatarColors = ['#db2777','#7c3aed','#0891b2','#ea580c','#059669'];

export default function AdminCustomersPage() {
  return (
    <div className="admin-dashboard">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Customers</h1>
          <p className="admin-page-subtitle">{MOCK_CUSTOMERS.length} registered customers</p>
        </div>
        <div className="admin-page-actions">
          <Button asChild variant="outline" size="sm" className="admin-btn-outline">
            <Link href="#"><Download className="size-3.5 mr-1.5" />Export</Link>
          </Button>
          <Button asChild size="sm" className="admin-btn-primary">
            <Link href="#"><UserPlus className="size-3.5 mr-1.5" />Add Customer</Link>
          </Button>
        </div>
      </div>

      <div className="admin-card admin-card--large">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">All Customers</div>
            <div className="admin-card__subtitle">Manage customer directory and purchase history</div>
          </div>
        </div>
        <div className="admin-card__body admin-card__body--flush">
          <table className="admin-table">
            <thead>
              <tr className="admin-table__head-row">
                <th className="admin-table__th">Customer</th>
                <th className="admin-table__th text-center">Orders</th>
                <th className="admin-table__th">Tier</th>
                <th className="admin-table__th">Member Since</th>
                <th className="admin-table__th admin-table__th--right">Total Spent</th>
                <th className="admin-table__th admin-table__th--right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_CUSTOMERS.map((c, i) => (
                <tr key={c.id} className="admin-table__row">
                  <td className="admin-table__td">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="admin-table__avatar"
                        style={{ background: avatarColors[i % avatarColors.length] }}
                      >
                        {c.avatar}
                      </div>
                      <div>
                        <div className="admin-table__customer">{c.name}</div>
                        <div className="text-xs text-gray-500">{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="admin-table__td text-center font-medium">
                    {c.orders}
                  </td>
                  <td className="admin-table__td">
                    {c.spent >= 30000 ? (
                      <span className="admin-table__badge" style={{ background: '#fef3c7', color: '#b45309' }}>Gold</span>
                    ) : c.spent >= 10000 ? (
                      <span className="admin-table__badge" style={{ background: '#f3f4f6', color: '#4b5563' }}>Silver</span>
                    ) : (
                      <span className="admin-table__badge" style={{ background: '#ecfeff', color: '#0891b2' }}>New</span>
                    )}
                  </td>
                  <td className="admin-table__td text-xs text-gray-500">
                    {new Date(c.joined).toLocaleDateString('en-IN', { year: 'numeric', month: 'short' })}
                  </td>
                  <td className="admin-table__td admin-table__td--right admin-table__amount">
                    ₹{c.spent.toLocaleString('en-IN')}
                  </td>
                  <td className="admin-table__td admin-table__td--right">
                    <Button variant="ghost" size="sm" className="h-8 px-2 text-pink-600 hover:text-pink-700 hover:bg-pink-50">
                      <Eye className="size-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
