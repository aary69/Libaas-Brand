import mongoose, { Schema } from 'mongoose';

export interface IProduct {
  _id?: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  sku: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  fabric: 'Georgette' | 'Organza' | 'Chanderi' | 'Mulmul' | 'Other';
  collection?: string;
  images: { url: string; public_id: string; type: 'front' | 'macro' }[];
  sizes: { name: string; stock: number }[];
  isNewLaunch: boolean;
  isDeleted: boolean;
  tags?: string[];
}

const ProductSchema = new Schema<IProduct>({
  title:           { type: String, required: true, trim: true },
  slug:            { type: String, required: true, unique: true },
  sku:             { type: String, required: true, unique: true },
  description:     { type: String, required: true },
  price:           { type: Number, required: true, min: 0 },
  compareAtPrice:  { type: Number },
  fabric:          { type: String, required: true, enum: ['Georgette', 'Organza', 'Chanderi', 'Mulmul', 'Other'] },
  collection:      { type: String },
  images: [{
    url:        { type: String, required: true },
    public_id:  { type: String, required: true },
    type:       { type: String, enum: ['front', 'macro'], required: true },
  }],
  sizes: [{
    name:  { type: String, required: true },
    stock: { type: Number, default: 0, min: 0 },
  }],
  isNewLaunch: { type: Boolean, default: false },
  isDeleted:   { type: Boolean, default: false },
  tags:        [{ type: String }],
}, { timestamps: true });

ProductSchema.pre('save', function (this: any, next: any) {
  if (this.isModified('title')) {
    this.slug = this.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  }
  next();
});

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
