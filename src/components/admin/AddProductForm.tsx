'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Trash2, Plus, UploadCloud, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const FABRICS = ['Georgette', 'Organza', 'Chanderi', 'Mulmul', 'Other'];

export function AddProductForm({ initialData }: { initialData?: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [localFiles, setLocalFiles] = useState<{ front?: File; macro?: File }>({});
  const [previewUrls, setPreviewUrls] = useState<{ front?: string; macro?: string }>({});

  const [formData, setFormData] = useState({
    sku: initialData?.sku || '',
    title: initialData?.title || '',
    description: initialData?.description || '',
    price: initialData?.price || '',
    compareAtPrice: initialData?.compareAtPrice || '',
    fabric: initialData?.fabric || '',
    collection: initialData?.collection || '',
    isNewLaunch: initialData?.isNewLaunch || false,
    images: initialData?.images || [
      { url: '', public_id: '', type: 'front' },
      { url: '', public_id: '', type: 'macro' }
    ],
    sizes: initialData?.sizes?.length > 0 ? initialData.sizes : [{ name: 'M', stock: 0 }],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSizeChange = (index: number, field: string, value: string | number) => {
    const newSizes = [...formData.sizes];
    newSizes[index] = { ...newSizes[index], [field]: value };
    setFormData(prev => ({ ...prev, sizes: newSizes }));
  };

  const addSizeRow = () => {
    setFormData(prev => ({ ...prev, sizes: [...prev.sizes, { name: '', stock: 0 }] }));
  };

  const removeSizeRow = (index: number) => {
    setFormData(prev => ({ ...prev, sizes: prev.sizes.filter((_: any, i: number) => i !== index) }));
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>, type: 'front' | 'macro') => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLocalFiles(prev => ({ ...prev, [type]: file }));
    setPreviewUrls(prev => ({ ...prev, [type]: URL.createObjectURL(file) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!initialData?._id) {
        if (!localFiles.front && !formData.images.find(i => i.type === 'front' && i.url)) {
          toast.error('Front image is required');
          setLoading(false);
          return;
        }
        if (!localFiles.macro && !formData.images.find(i => i.type === 'macro' && i.url)) {
          toast.error('Macro detail image is required');
          setLoading(false);
          return;
        }
      }

      let finalImages = [...formData.images];
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

      if ((localFiles.front || localFiles.macro) && !cloudName) {
        throw new Error('Cloudinary cloud name missing in environment variables.');
      }

      // Helper function to upload a single file
      const uploadSingleFile = async (file: File, type: 'front' | 'macro') => {
        const sigRes = await axios.post('/api/upload/signature', { folder: 'libaas/products' });
        const { signature, timestamp, apiKey } = sigRes.data.data;
        
        const formDataUpload = new FormData();
        formDataUpload.append('file', file);
        formDataUpload.append('signature', signature);
        formDataUpload.append('timestamp', timestamp);
        formDataUpload.append('api_key', apiKey);
        formDataUpload.append('folder', 'libaas/products');

        const uploadRes = await axios.post(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          formDataUpload
        );
        
        const imgIndex = finalImages.findIndex(img => img.type === type);
        if (imgIndex >= 0) {
          finalImages[imgIndex] = { url: uploadRes.data.secure_url, public_id: uploadRes.data.public_id, type };
        } else {
          finalImages.push({ url: uploadRes.data.secure_url, public_id: uploadRes.data.public_id, type });
        }
      };

      if (localFiles.front) await uploadSingleFile(localFiles.front, 'front');
      if (localFiles.macro) await uploadSingleFile(localFiles.macro, 'macro');

      const cleanedImages = finalImages.filter(img => img.url && img.public_id);

      const payload = {
        ...formData,
        images: cleanedImages,
        price: Number(formData.price),
        compareAtPrice: formData.compareAtPrice ? Number(formData.compareAtPrice) : undefined,
        sizes: formData.sizes.map((s: any) => ({ name: s.name, stock: Number(s.stock) }))
      };

      if (initialData?._id) {
        await axios.patch(`/api/products/${initialData._id}`, payload);
        toast.success('Product updated successfully!');
      } else {
        await axios.post('/api/products', payload);
        toast.success('Product added successfully!');
        router.push('/admin/products');
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.error || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  const frontImg = previewUrls.front || formData.images.find((img: any) => img.type === 'front')?.url;
  const macroImg = previewUrls.macro || formData.images.find((img: any) => img.type === 'macro')?.url;

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
      
      {/* 1. General Info */}
      <Card>
        <CardHeader>
          <CardTitle>General Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>SKU *</Label>
              <Input required name="sku" value={formData.sku} onChange={handleChange} placeholder="LCC-001" />
            </div>
            <div className="space-y-2">
              <Label>Title *</Label>
              <Input required name="title" value={formData.title} onChange={handleChange} placeholder="Midnight Blue Anarkali" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Description *</Label>
            <Textarea required name="description" value={formData.description} onChange={handleChange} rows={4} placeholder="Product description..." />
          </div>
        </CardContent>
      </Card>

      {/* 2. Classification & Pricing */}
      <Card>
        <CardHeader>
          <CardTitle>Classification & Pricing</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="space-y-2">
              <Label>Price (₹) *</Label>
              <Input required type="number" name="price" value={formData.price} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label>Compare-At Price (₹)</Label>
              <Input type="number" name="compareAtPrice" value={formData.compareAtPrice} onChange={handleChange} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Fabric *</Label>
              <Select value={formData.fabric} onValueChange={(val) => setFormData(prev => ({ ...prev, fabric: val }))}>
                <SelectTrigger><SelectValue placeholder="Select Fabric" /></SelectTrigger>
                <SelectContent>
                  {FABRICS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 flex flex-col justify-center">
              <div className="flex items-center space-x-2 mt-6">
                <Switch 
                  id="newLaunch" 
                  checked={formData.isNewLaunch} 
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isNewLaunch: checked }))} 
                />
                <Label htmlFor="newLaunch" className="font-medium">Mark as New Launch</Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 3. Sizes and Inventory */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle>Sizes & Inventory</CardTitle>
          <Button type="button" variant="outline" size="sm" onClick={addSizeRow}>
            <Plus className="size-4 mr-1" /> Add Size
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {formData.sizes.map((size: any, index: number) => (
              <div key={index} className="flex items-end gap-4 p-4 border rounded-lg bg-gray-50/50">
                <div className="flex-1 space-y-2">
                  <Label>Size Name</Label>
                  <Input required placeholder="e.g. S, M, L, Custom" value={size.name} onChange={(e) => handleSizeChange(index, 'name', e.target.value)} />
                </div>
                <div className="flex-1 space-y-2">
                  <Label>Stock Quantity</Label>
                  <Input required type="number" min="0" value={size.stock} onChange={(e) => handleSizeChange(index, 'stock', e.target.value)} />
                </div>
                <Button type="button" variant="ghost" className="text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => removeSizeRow(index)} disabled={formData.sizes.length === 1}>
                  <Trash2 className="size-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 4. Media Upload */}
      <Card>
        <CardHeader>
          <CardTitle>Product Images</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-8">
            {/* Front Image */}
            <div className="space-y-4">
              <Label>Front / Main Image *</Label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:bg-gray-50 transition-colors relative h-64 flex flex-col items-center justify-center">
                {frontImg ? (
                  <img src={frontImg} alt="Front" className="absolute inset-0 w-full h-full object-contain rounded-xl p-2" />
                ) : (
                  <div className="text-gray-400 flex flex-col items-center">
                    <UploadCloud className="size-8 mb-2" />
                    <span className="text-sm">Click or drop image</span>
                  </div>
                )}
                <input type="file" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={(e) => handleImageSelect(e, 'front')} />
              </div>
            </div>

            {/* Macro Image */}
            <div className="space-y-4">
              <Label>Macro Detail Image *</Label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:bg-gray-50 transition-colors relative h-64 flex flex-col items-center justify-center">
                {macroImg ? (
                  <img src={macroImg} alt="Macro" className="absolute inset-0 w-full h-full object-contain rounded-xl p-2" />
                ) : (
                  <div className="text-gray-400 flex flex-col items-center">
                    <UploadCloud className="size-8 mb-2" />
                    <span className="text-sm">Click or drop image</span>
                  </div>
                )}
                <input type="file" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={(e) => handleImageSelect(e, 'macro')} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
        <Button 
          type="submit" 
          disabled={loading} 
          style={{ backgroundColor: '#831843', color: '#ffffff', padding: '0.5rem 1.5rem', borderRadius: '0.375rem', fontWeight: 500 }}
        >
          {loading ? <Loader2 className="size-4 animate-spin mr-2" /> : null}
          {loading ? 'Saving...' : 'Save Product'}
        </Button>
      </div>

    </form>
  );
}
