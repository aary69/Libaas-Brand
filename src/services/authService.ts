import axios from 'axios';
import { IUser, ApiResponse } from '@/types';

export const authService = {
  register: async (name: string, email: string, password: string): Promise<IUser> => {
    const { data } = await axios.post<ApiResponse<IUser>>('/api/auth/register', { name, email, password });
    return data.data!;
  },

  login: async (email: string, password: string): Promise<IUser> => {
    const { data } = await axios.post<ApiResponse<IUser>>('/api/auth/login', { email, password });
    return data.data!;
  },

  logout: async (): Promise<void> => {
    await axios.post('/api/auth/logout');
  },

  me: async (): Promise<IUser | null> => {
    try {
      const { data } = await axios.get<ApiResponse<IUser>>('/api/auth/me');
      return data.data || null;
    } catch {
      return null;
    }
  },
};
