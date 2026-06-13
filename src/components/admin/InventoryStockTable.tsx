'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export function InventoryStockTable({ data }: { data: any[] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">Exact Stock Count</h3>
        <p className="text-sm text-gray-500">Real-time piece availability per SKU and size.</p>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead>SKU / Product</TableHead>
              <TableHead className="text-center">Total Stock</TableHead>
              <TableHead>Size Breakdown</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow key={item._id} className="hover:bg-gray-50/50">
                <TableCell>
                  <div className="font-semibold text-gray-900">{item.title}</div>
                  <div className="text-xs font-mono text-gray-500">{item.sku}</div>
                </TableCell>
                <TableCell className="text-center">
                  <span className={`text-lg font-bold ${item.totalStock === 0 ? 'text-red-600' : item.totalStock < 5 ? 'text-orange-600' : 'text-gray-900'}`}>
                    {item.totalStock}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2">
                    {item.sizes.map((s: any) => (
                      <div key={s.name} className={`px-2 py-1 border rounded text-xs flex items-center gap-1.5 ${s.stock === 0 ? 'bg-red-50 border-red-200 text-red-700' : s.stock < 5 ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-gray-50 border-gray-200 text-gray-700'}`}>
                        <span className="font-semibold">{s.name}:</span> {s.stock}
                      </div>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  {item.isOutOfStock ? (
                    <span className="inline-flex items-center text-xs bg-red-100 text-red-700 px-2 py-1 rounded font-bold uppercase tracking-wider">
                      Out of Stock
                    </span>
                  ) : item.lowStockSizes.length > 0 ? (
                    <span className="inline-flex items-center text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded font-bold uppercase tracking-wider">
                      Low Stock
                    </span>
                  ) : (
                    <span className="inline-flex items-center text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded font-bold uppercase tracking-wider">
                      In Stock
                    </span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
