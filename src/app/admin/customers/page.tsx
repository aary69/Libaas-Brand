'use client';

import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Eye, Download, UserPlus, Search, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import Link from 'next/link';

type Tier = 'Gold' | 'Silver' | 'New';

type Customer = {
  id: string;
  name: string;
  email: string;
  joined: string;
  orderCount: number;
  totalSpent: number;
  tier: Tier;
  avatar: string;
};

type CustomersResponse = {
  data: Customer[];
  meta: { total: number; page: number; limit: number; pages: number };
};

const TIER_STYLES: Record<Tier, { background: string; color: string }> = {
  Gold: { background: '#fef3c7', color: '#b45309' },
  Silver: { background: '#f3f4f6', color: '#4b5563' },
  New: { background: '#ecfeff', color: '#0891b2' },
};

const avatarColors = ['#db2777', '#7c3aed', '#0891b2', '#ea580c', '#059669'];

export default function AdminCustomersPage() {
  const [search, setSearch] = useState('');
  const [debouncedQ, setDebouncedQ] = useState('');
  const [page, setPage] = useState(1);
  const limit = 20;

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQ(search);
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [search]);

  const { data, isLoading, isFetching } = useQuery<CustomersResponse>({
    queryKey: ['admin-customers', debouncedQ, page],
    queryFn: async () => {
      const res = await axios.get('/api/admin/customers', {
        params: { q: debouncedQ, page, limit },
      });
      return res.data;
    },
    placeholderData: (prev) => prev,
  });

  const customers = data?.data ?? [];
  const meta = data?.meta ?? { total: 0, page: 1, limit, pages: 0 };
  const showInitialSpinner = isLoading && !data;

  return (
    <div className="admin-dashboard">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Customers</h1>
          <p className="admin-page-subtitle">{meta.total} registered customers</p>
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
        <div className="admin-card__header flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div>
            <div className="admin-card__title">All Customers</div>
            <div className="admin-card__subtitle">Manage customer directory and purchase history</div>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400 pointer-events-none" />
            <Input
              type="text"
              placeholder="Search by name or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9"
            />
          </div>
        </div>

        <div className="admin-card__body admin-card__body--flush">
          {showInitialSpinner ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-pink-600" />
            </div>
          ) : (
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
              <tbody className={isFetching ? 'opacity-60' : ''}>
                {customers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-gray-500 text-sm">
                      {debouncedQ
                        ? `No customers matching "${debouncedQ}".`
                        : 'No customers registered yet.'}
                    </td>
                  </tr>
                ) : (
                  customers.map((c, i) => (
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
                        {c.orderCount}
                      </td>
                      <td className="admin-table__td">
                        <span
                          className="admin-table__badge"
                          style={TIER_STYLES[c.tier]}
                        >
                          {c.tier}
                        </span>
                      </td>
                      <td className="admin-table__td text-xs text-gray-500">
                        {new Date(c.joined).toLocaleDateString('en-IN', { year: 'numeric', month: 'short' })}
                      </td>
                      <td className="admin-table__td admin-table__td--right admin-table__amount">
                        ₹{c.totalSpent.toLocaleString('en-IN')}
                      </td>
                      <td className="admin-table__td admin-table__td--right">
                        <Button variant="ghost" size="sm" className="h-8 px-2 text-pink-600 hover:text-pink-700 hover:bg-pink-50">
                          <Eye className="size-4" />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        {!showInitialSpinner && meta.pages > 1 && (
          <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3">
            <div className="text-xs text-gray-500">
              Showing{' '}
              <span className="font-medium text-gray-700">
                {(meta.page - 1) * meta.limit + 1}–{Math.min(meta.page * meta.limit, meta.total)}
              </span>{' '}
              of <span className="font-medium text-gray-700">{meta.total}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={meta.page === 1}
                className="h-8"
              >
                <ChevronLeft className="size-4 mr-1" /> Prev
              </Button>
              <span className="text-xs text-gray-600 px-2">
                Page <span className="font-semibold text-gray-900">{meta.page}</span> of {meta.pages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(meta.pages, p + 1))}
                disabled={meta.page === meta.pages}
                className="h-8"
              >
                Next <ChevronRight className="size-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
