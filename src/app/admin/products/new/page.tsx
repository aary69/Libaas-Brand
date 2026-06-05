'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Save, Image as ImageIcon, ArrowLeft } from 'lucide-react';

const FABRICS = ['Georgette', 'Organza', 'Chanderi', 'Mulmul', 'Cotton', 'Silk'];
const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'Free Size', 'Unstitched'];

export default function NewProductPage() {
  const router = useRouter();
  const [isNewLaunch, setIsNewLaunch] = useState(false);
  // selectedSizes maps size name → stock quantity
  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>({});

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) => {
      const next = { ...prev };
      if (size in next) delete next[size]; else next[size] = 0;
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: POST to /api/products with form data + cloudinary URLs
    alert('Connect to POST /api/products to save.');
    router.push('/admin/products');
  };

  return (
    <div className="admin-dashboard max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Add New Product</h1>
          <p className="admin-page-subtitle">Create a new product for your catalog.</p>
        </div>
        <div className="admin-page-actions">
          <Button 
            variant="outline" 
            onClick={() => router.back()}
            className="admin-btn-outline"
          >
            <ArrowLeft className="size-3.5 mr-1.5" /> Back to Products
          </Button>
          <Button onClick={handleSubmit} className="admin-btn-primary">
            <Save className="size-3.5 mr-1.5" /> Save Product
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
          {/* LEFT COLUMN */}
          <div className="space-y-8">
            {/* Basic Info */}
            <div className="admin-card">
              <div className="admin-card__header">
                <div>
                  <div className="admin-card__title">Basic Information</div>
                  <div className="admin-card__subtitle">Core details about the product</div>
                </div>
              </div>
              <div className="admin-card__body p-6 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Product Title *</Label>
                  <Input id="title" required placeholder="e.g. Ivory Organza Kurta" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors" />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="sku" className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">SKU *</Label>
                    <Input id="sku" required placeholder="LCC-001" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors uppercase" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fabric" className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Fabric *</Label>
                    <Select required>
                      <SelectTrigger id="fabric" className="h-11 bg-gray-50 border-gray-200 text-gray-900 rounded-lg focus:ring-1 focus:ring-pink-500 focus:border-pink-500">
                        <SelectValue placeholder="Select fabric" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-gray-200">
                        {FABRICS.map((f) => (
                          <SelectItem key={f} value={f} className="focus:bg-pink-50 focus:text-pink-900 cursor-pointer">{f}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="price" className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Price (₹) *</Label>
                    <Input id="price" type="number" required min="0" placeholder="4800" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="comparePrice" className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Compare At Price (₹)</Label>
                    <Input id="comparePrice" type="number" min="0" placeholder="6000" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Description *</Label>
                  <Textarea
                    id="description"
                    required
                    rows={5}
                    placeholder="Describe the garment, embroidery technique, origin…"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors resize-y leading-relaxed"
                  />
                </div>
              </div>
            </div>

            {/* Sizes & Stock */}
            <div className="admin-card">
              <div className="admin-card__header">
                <div>
                  <div className="admin-card__title">Sizes &amp; Stock</div>
                  <div className="admin-card__subtitle">Manage inventory levels by size</div>
                </div>
              </div>
              <div className="admin-card__body p-0">
                <div className="divide-y divide-gray-100">
                  {SIZE_OPTIONS.map((size) => {
                    const isSelected = size in selectedSizes;
                    return (
                      <div 
                        key={size} 
                        className={`flex items-center justify-between p-5 px-6 transition-colors ${
                          isSelected ? 'bg-pink-50/30' : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-4 w-40">
                          <Switch 
                            checked={isSelected}
                            onCheckedChange={() => toggleSize(size)}
                            className="data-[state=checked]:bg-pink-600"
                          />
                          <span className={`text-sm font-semibold ${isSelected ? 'text-gray-900' : 'text-gray-500'}`}>
                            {size}
                          </span>
                        </div>
                        
                        <div className="flex-1 flex justify-end">
                          {isSelected ? (
                            <div className="flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-200">
                              <Label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Stock Qty</Label>
                              <Input
                                type="number"
                                min="0"
                                defaultValue={selectedSizes[size] || 0}
                                className="w-24 h-9 px-3 bg-white border border-gray-200 rounded-md text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors shadow-sm"
                                placeholder="Qty"
                                onChange={(e) =>
                                  setSelectedSizes((prev) => ({ ...prev, [size]: +e.target.value }))
                                }
                              />
                            </div>
                          ) : (
                            <span className="text-xs font-medium text-gray-400 italic">Disabled</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-8">
            {/* Images */}
            <div className="admin-card">
              <div className="admin-card__header">
                <div>
                  <div className="admin-card__title">Images</div>
                  <div className="admin-card__subtitle">Product media</div>
                </div>
              </div>
              <div className="admin-card__body p-6">
                <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-pink-200 bg-pink-50/50 p-8 text-center cursor-pointer hover:bg-pink-50 hover:border-pink-400 transition-all group">
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <ImageIcon className="size-5 text-pink-500" />
                  </div>
                  <p className="text-sm font-bold text-gray-800">Click to upload images</p>
                  <p className="mt-2 text-[11px] text-gray-500 uppercase tracking-wider font-semibold">
                    via Cloudinary
                  </p>
                </div>
              </div>
            </div>

            {/* Options */}
            <div className="admin-card">
              <div className="admin-card__header">
                <div>
                  <div className="admin-card__title">Options</div>
                  <div className="admin-card__subtitle">Organization & Visibility</div>
                </div>
              </div>
              <div className="admin-card__body p-6 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="collection" className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Collection</Label>
                  <Input id="collection" placeholder="e.g. Heritage Edition" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tags" className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">Tags (comma separated)</Label>
                  <Input id="tags" placeholder="anarkali, organza, chikankari" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors" />
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <Label htmlFor="newLaunch" className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">New Launch Flag</Label>
                    <p className="text-xs text-gray-500 mt-1">
                      Highlight on homepage
                    </p>
                  </div>
                  <Switch
                    id="newLaunch"
                    checked={isNewLaunch}
                    onCheckedChange={setIsNewLaunch}
                    className="data-[state=checked]:bg-pink-600"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
