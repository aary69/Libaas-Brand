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
import { Button } from '@/components/ui/button';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Plus, Search, Edit, Trash2 } from 'lucide-react';

type Product = {
  _id: string;
  sku: string;
  title: string;
  fabric: string;
  price: number;
  totalStock: number;
  isNewLaunch: boolean;
};

const MOCK_PRODUCTS: Product[] = [
  { _id: '1', sku: 'LCC-001', title: 'Ivory Organza Kurta',    fabric: 'Organza',   price: 4800,  totalStock: 10, isNewLaunch: true },
  { _id: '2', sku: 'LCC-002', title: 'Champagne Chanderi Set', fabric: 'Chanderi',  price: 6500,  totalStock: 10, isNewLaunch: true },
  { _id: '3', sku: 'LCC-003', title: 'Rose Georgette Anarkali',fabric: 'Georgette', price: 8900,  totalStock: 6,  isNewLaunch: false },
  { _id: '4', sku: 'LCC-004', title: 'Pearl White Mulmul Suit',fabric: 'Mulmul',    price: 3200,  totalStock: 19, isNewLaunch: false },
  { _id: '5', sku: 'LCC-005', title: 'Gold Organza Saree',     fabric: 'Organza',   price: 12500, totalStock: 8,  isNewLaunch: true },
  { _id: '6', sku: 'LCC-006', title: 'Mint Chanderi Dupatta',  fabric: 'Chanderi',  price: 5400,  totalStock: 2,  isNewLaunch: false },
];

const FABRICS = ['All', 'Georgette', 'Organza', 'Chanderi', 'Mulmul'];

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
    accessorKey: 'totalStock',
    header: 'Stock',
    cell: ({ row }) => {
      const stock = parseInt(row.getValue('totalStock'));
      return (
        <span className={`font-medium ${stock <= 3 ? 'text-red-600' : 'text-gray-700'}`}>
          {stock} {stock <= 3 && <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded ml-1 uppercase tracking-wider">Low</span>}
        </span>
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
              <DropdownMenuItem className="text-red-600 hover:bg-red-50 hover:text-red-700 cursor-pointer rounded-lg mx-1 flex items-center">
                <Trash2 className="mr-2 size-4 opacity-70" /> Delete Product
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  },
];

export default function AdminProductsPage() {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const table = useReactTable({
    data: MOCK_PRODUCTS,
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
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Products</h1>
          <p className="admin-page-subtitle">Manage your inventory and catalog</p>
        </div>
        <div className="admin-page-actions">
          <Button asChild className="admin-btn-primary">
            <Link href="/admin/products/new"><Plus className="mr-2 size-4" /> Add Product</Link>
          </Button>
        </div>
      </div>

      <div className="admin-card admin-card--large">
        <div className="admin-card__header flex-col md:flex-row gap-4 items-start md:items-center">
          <div>
            <div className="admin-card__title">Catalog</div>
            <div className="admin-card__subtitle">{table.getFilteredRowModel().rows.length} products found</div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                placeholder="Search products..."
                value={(table.getColumn('title')?.getFilterValue() as string) ?? ''}
                onChange={(event) => table.getColumn('title')?.setFilterValue(event.target.value)}
                className="w-full pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 transition-all"
                style={{ paddingLeft: '36px' }}
              />
            </div>
            {/* Fabric Filter */}
            <Select 
              value={(table.getColumn('fabric')?.getFilterValue() as string) ?? 'All'} 
              onValueChange={(val) => table.getColumn('fabric')?.setFilterValue(val)}
            >
              <SelectTrigger className="w-full sm:w-[140px] h-[38px] bg-gray-50 border-gray-200 text-sm focus:ring-2 focus:ring-pink-500/20">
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

        <div className="admin-card__body admin-card__body--flush">
          <table className="admin-table">
            <thead>
              <tr className="admin-table__head-row">
                {table.getHeaderGroups().map((headerGroup) => (
                  headerGroup.headers.map((header) => (
                    <th key={header.id} className={`admin-table__th ${header.id === 'actions' ? 'admin-table__th--right' : ''}`}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))
                ))}
              </tr>
            </thead>
            <tbody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="admin-table__row">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="admin-table__td">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="text-center py-12 text-gray-500 text-sm">
                    No results found for your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
