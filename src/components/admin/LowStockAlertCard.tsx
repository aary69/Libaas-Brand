'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export function LowStockAlertCard({ items }: { items: any[] }) {
  if (items.length === 0) return null;

  return (
    <Card className="border-orange-200 shadow-sm overflow-hidden relative">
      <div className="absolute top-0 left-0 w-1 h-full bg-orange-500" />
      <CardHeader className="bg-orange-50/50 border-b border-orange-100 pb-4">
        <div className="flex items-center gap-2 text-orange-700">
          <AlertTriangle className="size-5" />
          <CardTitle className="text-lg">Low-Stock Threshold Alert</CardTitle>
        </div>
        <p className="text-sm text-orange-600/80 mt-1">
          Items below configured threshold (&lt; 5 pieces per size).
        </p>
      </CardHeader>
      <CardContent className="p-0 max-h-[400px] overflow-y-auto">
        <div className="divide-y divide-gray-100">
          {items.map(item => (
            <div key={item._id} className="p-4 hover:bg-gray-50 flex items-start justify-between">
              <div>
                <Link href={`/admin/products/${item._id}/edit`} className="font-medium text-gray-900 hover:text-pink-600 hover:underline">
                  {item.title}
                </Link>
                <div className="text-xs text-gray-500 font-mono mt-0.5">{item.sku}</div>
              </div>
              <div className="text-right">
                <div className="flex flex-col gap-1 items-end">
                  {item.lowStockSizes.map((s: any) => (
                    <span key={s.name} className="text-xs bg-orange-100 text-orange-800 px-2 py-0.5 rounded flex items-center gap-2">
                      <span className="font-bold">{s.name}</span>
                      <span>{s.stock} left</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
