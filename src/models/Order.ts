import mongoose, { Schema, Document } from 'mongoose';

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface IOrder extends Document {
  user?: mongoose.Types.ObjectId;
  guestEmail?: string;
  items: { product: mongoose.Types.ObjectId; size: string; quantity: number; price: number }[];
  totalAmount: number;
  shippingAddress: { name: string; street: string; city: string; state: string; zipCode: string; country: string; phone: string };
  status: OrderStatus;
  paymentMethod?: 'upi' | 'razorpay' | 'cod';
  paymentId?: string;
  razorpayOrderId?: string;
  utrNumber?: string;
  paymentVerified?: boolean;
}

const OrderSchema = new Schema<IOrder>({
  user:       { type: Schema.Types.ObjectId, ref: 'User' },
  guestEmail: { type: String },
  items: [{
    product:  { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    size:     { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price:    { type: Number, required: true },
  }],
  totalAmount: { type: Number, required: true },
  shippingAddress: {
    name: String, street: String, city: String,
    state: String, zipCode: String, country: String, phone: String,
  },
  status:          { type: String, enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'], default: 'Pending' },
  paymentMethod:   { type: String, enum: ['upi', 'razorpay', 'cod'], default: 'upi' },
  paymentId:       { type: String },
  razorpayOrderId: { type: String },
  utrNumber:       { type: String },
  paymentVerified: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
