'use client';

import { AddProductForm } from '@/components/admin/AddProductForm';

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Add New Product</h1>
        <p className="text-sm text-gray-500 mt-1">Create a new product in the catalog.</p>
      </div>
      <AddProductForm />
    </div>
  );
}
