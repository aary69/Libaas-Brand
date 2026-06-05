import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: 'customer' | 'admin';
  wishlist: mongoose.Types.ObjectId[];
  addresses: { label: string; street: string; city: string; state: string; zipCode: string; country: string; phone: string; isDefault: boolean }[];
  comparePassword(password: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>({
  name:     { type: String, required: true, trim: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role:     { type: String, enum: ['customer', 'admin'], default: 'customer' },
  wishlist: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
  addresses: [{
    label:     { type: String, default: 'Home' },
    street:    String, city: String, state: String,
    zipCode:   String, country: String, phone: String,
    isDefault: { type: Boolean, default: false },
  }],
}, { timestamps: true });

UserSchema.pre('save', async function (this: any, next: any) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err: any) {
    next(err);
  }
});

UserSchema.methods.comparePassword = async function (password: string) {
  return bcrypt.compare(password, this.password);
};

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
