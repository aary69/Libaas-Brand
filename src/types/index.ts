// Shared TypeScript types for Libaas Chikankari Closet

export type FabricType = 'Georgette' | 'Organza' | 'Chanderi' | 'Mulmul' | 'Other';
export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
export type UserRole = 'customer' | 'admin';
export type ImageType = 'front' | 'macro';

export interface ProductImage {
  url: string;
  public_id: string;
  type: ImageType;
}

export interface ProductSize {
  name: string;
  stock: number;
}

export interface IProduct {
  _id: string;
  title: string;
  slug: string;
  sku: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  fabric: FabricType;
  collection?: string;
  images: ProductImage[];
  sizes: ProductSize[];
  isNewLaunch: boolean;
  isDeleted: boolean;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface IOrderItem {
  product: IProduct | string;
  size: string;
  quantity: number;
  price: number;
}

export interface IShippingAddress {
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
}

export interface IOrder {
  _id: string;
  user?: IUser | string;
  guestEmail?: string;
  items: IOrderItem[];
  totalAmount: number;
  shippingAddress: IShippingAddress;
  status: OrderStatus;
  paymentId?: string;
  razorpayOrderId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IAddress {
  _id?: string;
  label: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  wishlist: string[];
  addresses: IAddress[];
  createdAt: string;
  updatedAt: string;
}

// Cart item stored in Zustand
export interface CartItem {
  productId: string;
  title: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
  slug: string;
}

// API response wrapper
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Filter state for /shop
export interface ShopFilters {
  fabric?: string;
  collection?: string;
  size?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'price_asc' | 'price_desc' | 'newest' | 'oldest';
  page?: number;
}

// Admin KPI data
export interface KpiData {
  dailyRevenue: number;
  totalOrders: number;
  activeProducts: number;
  lowStockCount: number;
}
