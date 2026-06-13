'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Loader2 } from 'lucide-react';
import { InventoryStockTable } from '@/components/admin/InventoryStockTable';
import { LowStockAlertCard } from '@/components/admin/LowStockAlertCard';
import { NearingOutOfStockPanel } from '@/components/admin/NearingOutOfStockPanel';

export default function AdminInventoryPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-inventory'],
    queryFn: async () => {
      const res = await axios.get('/api/products/inventory');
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

  const items = data || [];
  
  // Filter for panels
  const lowStockItems = items.filter((item: any) => item.lowStockSizes.length > 0 && !item.highVelocity);
  const nearingOOSItems = items.filter((item: any) => item.highVelocity);

  return (
    <div className="admin-dashboard space-y-8">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Inventory Dashboard</h1>
          <p className="admin-page-subtitle">Real-time stock metrics and predictive alerts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Main Table (takes up 2 columns) */}
        <div className="lg:col-span-2 space-y-6">
          <InventoryStockTable data={items} />
        </div>

        {/* Right Col: Alerts and Priority Panels */}
        <div className="space-y-6">
          <NearingOutOfStockPanel items={nearingOOSItems} />
          <LowStockAlertCard items={lowStockItems} />
          
          {nearingOOSItems.length === 0 && lowStockItems.length === 0 && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center text-emerald-800">
              <p className="font-semibold">All Clear!</p>
              <p className="text-sm mt-1">Inventory levels are looking healthy.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
