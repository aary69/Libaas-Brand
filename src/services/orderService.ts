import axios from 'axios';
import { IOrder, ApiResponse } from '@/types';

export const orderService = {
  /** Get customer's own orders */
  getMyOrders: async (): Promise<IOrder[]> => {
    const { data } = await axios.get<ApiResponse<IOrder[]>>('/api/orders/my-orders');
    return data.data || [];
  },

  /** Admin: get all orders */
  getAllOrders: async (status?: string, page = 1): Promise<{ data: IOrder[]; meta: { total: number; pages: number } }> => {
    const params = new URLSearchParams({ page: String(page) });
    if (status) params.set('status', status);
    const { data } = await axios.get<ApiResponse<IOrder[]>>(`/api/orders?${params}`);
    return { data: data.data || [], meta: (data as { meta?: { total: number; pages: number } }).meta || { total: 0, pages: 0 } };
  },

  /** Get single order */
  getOrderById: async (id: string): Promise<IOrder | null> => {
    const { data } = await axios.get<ApiResponse<IOrder>>(`/api/orders/${id}`);
    return data.data || null;
  },

  /** Create order after payment */
  createOrder: async (body: Partial<IOrder>): Promise<IOrder> => {
    const { data } = await axios.post<ApiResponse<IOrder>>('/api/orders', body);
    return data.data!;
  },

  /** Admin: update order status */
  updateOrderStatus: async (id: string, status: string): Promise<IOrder> => {
    const { data } = await axios.put<ApiResponse<IOrder>>(`/api/orders/${id}`, { status });
    return data.data!;
  },

  /** Create Razorpay order */
  createPaymentOrder: async (amount: number): Promise<{ orderId: string; amount: number; currency: string; keyId: string }> => {
    const { data } = await axios.post('/api/payment/create-order', { amount });
    return data.data;
  },

  /** Verify Razorpay payment */
  verifyPayment: async (params: { razorpayOrderId: string; razorpayPaymentId: string; razorpaySignature: string }): Promise<boolean> => {
    const { data } = await axios.post('/api/payment/verify', params);
    return data.success;
  },
};
