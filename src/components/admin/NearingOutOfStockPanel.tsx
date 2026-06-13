'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, Flame } from 'lucide-react';
import Link from 'next/link';

export function NearingOutOfStockPanel({ items }: { items: any[] }) {
  if (items.length === 0) return null;

  return (
    <Card className="border-red-200 shadow-sm overflow-hidden relative bg-white">
      <div className="absolute top-0 left-0 w-1 h-full bg-red-600" />
      <CardHeader className="bg-red-50/50 border-b border-red-100 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-red-700">
            <Activity className="size-5" />
            <CardTitle className="text-lg">Nearing Out-of-Stock</CardTitle>
          </div>
          <span className="flex items-center gap-1 text-[10px] bg-red-600 text-white px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">
            <Flame className="size-3" /> Priority
          </span>
        </div>
        <p className="text-sm text-red-600/80 mt-1">
          Predictive dashboard: high velocity items with rapid countdowns.
        </p>
      </CardHeader>
      <CardContent className="p-0 max-h-[400px] overflow-y-auto">
        <div className="divide-y divide-gray-100">
          {items.map(item => {
            const pct = Math.max(5, (item.totalStock / 20) * 100); // mock baseline of 20 for progress bar
            const isCritical = item.totalStock <= 2;

            return (
              <div key={item._id} className={`p-4 flex flex-col gap-3 ${isCritical ? 'bg-red-50/30' : 'hover:bg-gray-50'}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <Link href={`/admin/products/${item._id}/edit`} className="font-medium text-gray-900 hover:text-pink-600 hover:underline">
                      {item.title}
                    </Link>
                    <div className="text-xs text-gray-500 font-mono mt-0.5">{item.sku}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-red-600">{item.totalStock} pieces left</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden flex">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${isCritical ? 'bg-red-600 animate-pulse' : 'bg-red-400'}`} 
                    style={{ width: `${pct}%` }} 
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
