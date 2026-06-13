'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  ColumnDef,
  ColumnFiltersState,
} from '@tanstack/react-table';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Plus, Search, Edit, Trash2, AlertTriangle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

type Product = {
  _id: string;
  sku: string;
  title: string;
  fabric: string;
  price: number;
  sizes: { name: string; stock: number }[];
  isNewLaunch: boolean;
};

const FABRICS = ['All', 'Georgette', 'Organza', 'Chanderi', 'Mulmul', 'Other'];

export default function AdminProductsPage() {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const queryClient = useQueryClient();

  const { data: productsData, isLoading } = useQuery({
    queryKey: ['admin-products'],
    queryFn: async () => {
      const res = await axios.get('/api/products?limit=1000');
      return res.data.data;
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await axios.delete(`/api/products/${id}`);
    },
    onSuccess: () => {
      toast.success('Product deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    },
    onError: () => {
      toast.error('Failed to delete product');
    }
  });

  const columns: ColumnDef<Product>[] = [
    {
      accessorKey: 'title',
      header: 'Product',
      cell: ({ row }) => (
        <div>
          <div className="font-semibold text-gray-900">{row.getValue('title')}</div>
          <div className="text-xs text-gray-500 font-mono mt-0.5">{row.original.sku}</div>
        </div>
      ),
    },
    {
      accessorKey: 'fabric',
      header: 'Fabric',
      cell: ({ row }) => <span className="admin-table__badge bg-gray-100 text-gray-700">{row.getValue('fabric')}</span>,
      filterFn: (row, id, value) => {
        if (value === 'All') return true;
        return row.getValue(id) === value;
      },
    },
    {
      accessorKey: 'price',
      header: 'Price',
      cell: ({ row }) => {
        const amount = parseFloat(row.getValue('price'));
        return <span className="font-bold text-gray-900">₹{amount.toLocaleString('en-IN')}</span>;
      },
    },
    {
      id: 'totalStock',
      header: 'Exact Stock Count',
      cell: ({ row }) => {
        const sizes = row.original.sizes || [];
        const totalStock = sizes.reduce((sum, s) => sum + s.stock, 0);
        const hasLowStock = sizes.some(s => s.stock < 5);
        
        return (
          <div className="flex items-center gap-2">
            <span className={`font-medium ${totalStock === 0 ? 'text-red-600' : 'text-gray-700'}`}>
              {totalStock} pcs
            </span>
            {hasLowStock && totalStock > 0 && (
              <div className="flex items-center text-[10px] bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded uppercase tracking-wider font-bold">
                <AlertTriangle className="size-3 mr-1" /> Low
              </div>
            )}
            {totalStock === 0 && (
              <div className="flex items-center text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded uppercase tracking-wider font-bold">
                Out of Stock
              </div>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: 'isNewLaunch',
      header: 'Status',
      cell: ({ row }) => {
        const isNew = row.getValue('isNewLaunch');
        return isNew ? (
          <span className="admin-table__badge" style={{ background: '#fdf2f8', color: '#db2777' }}>New Launch</span>
        ) : (
          <span className="admin-table__badge" style={{ background: '#f3f4f6', color: '#4b5563' }}>Standard</span>
        );
      },
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const product = row.original;
        return (
          <div className="text-right">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0 text-gray-500 hover:text-pink-600 hover:bg-pink-50">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[160px] bg-white border-gray-100 shadow-xl rounded-xl">
                <DropdownMenuLabel className="text-gray-900 font-bold">Actions</DropdownMenuLabel>
                <DropdownMenuItem asChild className="hover:bg-gray-50 text-gray-700 cursor-pointer rounded-lg mx-1">
                  <Link href={`/admin/products/${product._id}/edit`} className="flex items-center">
                    <Edit className="mr-2 size-4 text-gray-400" /> Edit Product
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gray-100 mx-2" />
                <DropdownMenuItem 
                  className="text-red-600 hover:bg-red-50 hover:text-red-700 cursor-pointer rounded-lg mx-1 flex items-center"
                  onClick={() => {
                    if (confirm('Are you sure you want to delete this product?')) {
                      deleteMutation.mutate(product._id);
                    }
                  }}
                >
                  <Trash2 className="mr-2 size-4 opacity-70" /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
    },
  ];

  const table = useReactTable({
    data: productsData || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnFiltersChange: setColumnFilters,
    state: {
      columnFilters,
    },
  });

  return (
    <div className="admin-dashboard">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Products</h1>
          <p className="admin-page-subtitle">Manage your inventory and catalog</p>
        </div>
        <div className="admin-page-actions">
          <Button asChild className="admin-btn-primary bg-[#DB2777] text-white hover:bg-[#BE185D]">
            <Link href="/admin/products/new"><Plus className="mr-2 size-4" /> Add Product</Link>
          </Button>
        </div>
      </div>

      <div className="bg-white border border-gray-100 shadow-sm rounded-xl overflow-hidden mt-6">
        {/* Table Header Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 bg-white" style={{ padding: '1.5rem' }}>
          <div>
            <div className="text-lg font-semibold text-gray-900">Catalog</div>
            <div className="text-sm text-gray-500 mt-1">{productsData?.length || 0} products found</div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                placeholder="Search products..."
                value={(table.getColumn('title')?.getFilterValue() as string) ?? ''}
                onChange={(event) => table.getColumn('title')?.setFilterValue(event.target.value)}
                className="w-full h-10 pr-4 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 transition-all"
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>
            {/* Fabric Filter */}
            <Select 
              value={(table.getColumn('fabric')?.getFilterValue() as string) ?? 'All'} 
              onValueChange={(val) => table.getColumn('fabric')?.setFilterValue(val)}
            >
              <SelectTrigger className="w-full sm:w-[160px] h-10 bg-gray-50 border-gray-200 text-sm focus:ring-2 focus:ring-pink-500/20">
                <SelectValue placeholder="Fabric" />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-100 rounded-xl shadow-xl">
                {FABRICS.map((f) => (
                  <SelectItem key={f} value={f} className="focus:bg-pink-50 focus:text-pink-900 cursor-pointer rounded-lg mx-1">
                    {f === 'All' ? 'All Fabrics' : f}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="p-0">
          <div className="overflow-x-auto min-h-[400px]">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
                <tr>
                  {table.getHeaderGroups().map((headerGroup) => (
                    headerGroup.headers.map((header) => (
                      <th key={header.id} className={`font-medium ${header.id === 'actions' ? 'text-right' : ''}`} style={{ padding: '1rem 1.5rem' }}>
                        {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                      </th>
                    ))
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoading ? (
                  <tr>
                    <td colSpan={columns.length} className="px-6 py-12 text-center">
                      <Loader2 className="size-6 animate-spin mx-auto text-pink-600 mb-2" />
                      <p className="text-gray-500">Loading products...</p>
                    </td>
                  </tr>
                ) : table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className="whitespace-nowrap" style={{ padding: '1rem 1.5rem' }}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-500 text-sm">
                      No results found for your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
