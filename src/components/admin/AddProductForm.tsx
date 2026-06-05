"use client";
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function AddProductForm() {
  const [formData, setFormData] = useState({
    sku: '',
    title: '',
    price: '',
    frontImage: '',
    macroImage: '',
    sizes: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const payload = {
      ...formData,
      price: Number(formData.price),
      sizes: formData.sizes.split(',').map(s => s.trim())
    };

    try {
      const res = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        toast.success('Product added successfully!');
        setFormData({ sku: '', title: '', price: '', frontImage: '', macroImage: '', sizes: '' });
      } else {
        toast.error('Failed to add product.');
      }
    } catch (err) {
      console.error(err);
      toast.error('Error connecting to backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-[#222222]">Add Product</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* General Information Card */}
        <Card className="border border-gray-200 shadow-[0_1px_3px_rgba(0,0,0,0.1)] rounded-lg overflow-hidden bg-white">
          <CardHeader className="bg-white border-b border-gray-100 pb-4">
            <CardTitle className="text-lg font-medium text-[#222222]">General Information</CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label htmlFor="sku" className="text-sm font-medium text-[#222222]">SKU</Label>
                <Input id="sku" required type="text" name="sku" value={formData.sku} onChange={handleChange} placeholder="e.g. LCC-NEW-001" className="bg-white border-[#D1D5DB] focus:ring-2 focus:ring-gray-800 focus:border-transparent text-[#222222] placeholder:text-[#767676] h-11" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="title" className="text-sm font-medium text-[#222222]">Title</Label>
                <Input id="title" required type="text" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Midnight Blue Anarkali" className="bg-white border-[#D1D5DB] focus:ring-2 focus:ring-gray-800 focus:border-transparent text-[#222222] placeholder:text-[#767676] h-11" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pricing & Variants Card */}
        <Card className="border border-gray-200 shadow-[0_1px_3px_rgba(0,0,0,0.1)] rounded-lg overflow-hidden bg-white">
          <CardHeader className="bg-white border-b border-gray-100 pb-4">
            <CardTitle className="text-lg font-medium text-[#222222]">Pricing & Variants</CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label htmlFor="price" className="text-sm font-medium text-[#222222]">Price (INR)</Label>
                <Input id="price" required type="number" name="price" value={formData.price} onChange={handleChange} placeholder="e.g. 15000" className="bg-white border-[#D1D5DB] focus:ring-2 focus:ring-gray-800 focus:border-transparent text-[#222222] placeholder:text-[#767676] h-11" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sizes" className="text-sm font-medium text-[#222222]">Sizes (comma separated)</Label>
                <Input id="sizes" required type="text" name="sizes" value={formData.sizes} onChange={handleChange} placeholder="S, M, L, XL" className="bg-white border-[#D1D5DB] focus:ring-2 focus:ring-gray-800 focus:border-transparent text-[#222222] placeholder:text-[#767676] h-11" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Media Card */}
        <Card className="border border-gray-200 shadow-[0_1px_3px_rgba(0,0,0,0.1)] rounded-lg overflow-hidden bg-white">
          <CardHeader className="bg-white border-b border-gray-100 pb-4">
            <CardTitle className="text-lg font-medium text-[#222222]">Media Assets</CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label htmlFor="frontImage" className="text-sm font-medium text-[#222222]">Front Image URL</Label>
                <Input id="frontImage" required type="url" name="frontImage" value={formData.frontImage} onChange={handleChange} placeholder="https://..." className="bg-white border-[#D1D5DB] focus:ring-2 focus:ring-gray-800 focus:border-transparent text-[#222222] placeholder:text-[#767676] h-11" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="macroImage" className="text-sm font-medium text-[#222222]">Macro Detail Image URL</Label>
                <Input id="macroImage" required type="url" name="macroImage" value={formData.macroImage} onChange={handleChange} placeholder="https://..." className="bg-white border-[#D1D5DB] focus:ring-2 focus:ring-gray-800 focus:border-transparent text-[#222222] placeholder:text-[#767676] h-11" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="pt-4">
          <Button type="submit" disabled={loading} className="bg-[#222222] text-white hover:bg-[#333333] px-8 h-12 shadow-sm font-medium rounded-md">
            {loading ? 'Saving...' : 'Save Product'}
          </Button>
        </div>
      </form>
    </div>
  );
}
