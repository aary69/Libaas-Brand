'use client';

import { Button } from '@/components/ui/button';
import { Plus, Edit, Trash2, Tag, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

const MOCK_COLLECTIONS = [
  { id: '1', title: 'Summer Festive 2026', products: 24, status: 'Active', image: 'S' },
  { id: '2', title: 'Bridal Chikankari', products: 18, status: 'Active', image: 'B' },
  { id: '3', title: 'Everyday Mulmul', products: 42, status: 'Active', image: 'E' },
  { id: '4', title: 'Winter Velvet Edit', products: 12, status: 'Draft', image: 'W' },
  { id: '5', title: 'Pastel Symphony', products: 28, status: 'Active', image: 'P' },
];

const collectionColors = ['#fbcfe8', '#ddd6fe', '#a5f3fc', '#fed7aa', '#d1fae5'];

export default function AdminCollectionsPage() {
  return (
    <div className="admin-dashboard">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Collections</h1>
          <p className="admin-page-subtitle">Organize your products into categories and curations</p>
        </div>
        <div className="admin-page-actions">
          <Button asChild size="sm" className="admin-btn-primary">
            <Link href="#"><Plus className="size-3.5 mr-1.5" />Create Collection</Link>
          </Button>
        </div>
      </div>

      <div className="admin-card admin-card--large">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">All Collections</div>
            <div className="admin-card__subtitle">Manage storefront categories</div>
          </div>
        </div>
        <div className="admin-card__body admin-card__body--flush">
          <table className="admin-table">
            <thead>
              <tr className="admin-table__head-row">
                <th className="admin-table__th">Collection Name</th>
                <th className="admin-table__th text-center">Products</th>
                <th className="admin-table__th">Status</th>
                <th className="admin-table__th admin-table__th--right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_COLLECTIONS.map((c, i) => (
                <tr key={c.id} className="admin-table__row">
                  <td className="admin-table__td">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-gray-700 shrink-0"
                        style={{ backgroundColor: collectionColors[i % collectionColors.length] }}
                      >
                        {c.image}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{c.title}</div>
                        <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                          <Tag className="size-3" /> /collections/{c.title.toLowerCase().replace(/ /g, '-')}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="admin-table__td text-center font-medium text-gray-700">
                    {c.products} items
                  </td>
                  <td className="admin-table__td">
                    {c.status === 'Active' ? (
                      <span className="admin-table__badge" style={{ background: '#ecfeff', color: '#0891b2' }}>Active</span>
                    ) : (
                      <span className="admin-table__badge" style={{ background: '#f3f4f6', color: '#4b5563' }}>Draft</span>
                    )}
                  </td>
                  <td className="admin-table__td admin-table__td--right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-gray-500 hover:text-pink-600 hover:bg-pink-50">
                        <Edit className="size-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-gray-400 hover:text-red-600 hover:bg-red-50">
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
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
