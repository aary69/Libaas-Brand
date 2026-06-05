import mongoose, { Schema, Document } from 'mongoose';

export interface IStoreSettings extends Document {
  upiId: string;
  upiName: string;
  qrImageUrl: string;
  bankName: string;
  bankAccountNumber: string;
  bankIfsc: string;
  bankAccountHolder: string;
  paymentEnabled: boolean;
  paymentNote: string;
}

const StoreSettingsSchema = new Schema<IStoreSettings>({
  upiId:             { type: String, default: '' },
  upiName:           { type: String, default: 'Libaas Chikankari Closet' },
  qrImageUrl:        { type: String, default: '' },
  bankName:          { type: String, default: '' },
  bankAccountNumber: { type: String, default: '' },
  bankIfsc:          { type: String, default: '' },
  bankAccountHolder: { type: String, default: '' },
  paymentEnabled:    { type: Boolean, default: true },
  paymentNote:       { type: String, default: 'Please complete your payment and enter the UTR/transaction ID below.' },
}, { timestamps: true });

export default mongoose.models.StoreSettings ||
  mongoose.model<IStoreSettings>('StoreSettings', StoreSettingsSchema);
