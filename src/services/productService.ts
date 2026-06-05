import axios from 'axios';
import { IProduct, ApiResponse, ShopFilters } from '@/types';

const BASE = '/api/products';

export const productService = {
  /** Get paginated + filtered product list */
  getProducts: async (filters: ShopFilters = {}): Promise<{ data: IProduct[]; meta: { total: number; pages: number } }> => {
    const params = new URLSearchParams();
    if (filters.fabric)     params.set('fabric', filters.fabric);
    if (filters.collection) params.set('collection', filters.collection);
    if (filters.size)       params.set('size', filters.size);
    if (filters.minPrice)   params.set('minPrice', String(filters.minPrice));
    if (filters.maxPrice)   params.set('maxPrice', String(filters.maxPrice));
    if (filters.sort)       params.set('sort', filters.sort);
    if (filters.page)       params.set('page', String(filters.page));

    const { data } = await axios.get<ApiResponse<IProduct[]>>(`${BASE}?${params}`);
    return { data: data.data || [], meta: (data as { meta?: { total: number; pages: number } }).meta || { total: 0, pages: 0 } };
  },

  /** Get single product by ID */
  getProductById: async (id: string): Promise<IProduct | null> => {
    const { data } = await axios.get<ApiResponse<IProduct>>(`${BASE}/${id}`);
    return data.data || null;
  },

  /** Admin: create product */
  createProduct: async (body: Partial<IProduct>): Promise<IProduct> => {
    const { data } = await axios.post<ApiResponse<IProduct>>(BASE, body);
    return data.data!;
  },

  /** Admin: update product */
  updateProduct: async (id: string, body: Partial<IProduct>): Promise<IProduct> => {
    const { data } = await axios.put<ApiResponse<IProduct>>(`${BASE}/${id}`, body);
    return data.data!;
  },

  /** Admin: soft delete product */
  deleteProduct: async (id: string): Promise<void> => {
    await axios.delete(`${BASE}/${id}`);
  },

  /** Get new launch products */
  getNewLaunches: async (): Promise<IProduct[]> => {
    const { data: res } = await axios.get<ApiResponse<IProduct[]>>(`${BASE}?newLaunch=true&limit=6`);
    return res.data || [];
  },
};
