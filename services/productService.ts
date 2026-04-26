import { api } from './api';
import type { Product } from '../models/product';

export const productService = {
  async list(signal?: AbortSignal): Promise<Product[]> {
    const { data } = await api.get<Product[]>('/products', { signal });
    return data;
  },

  async getById(id: number | string, signal?: AbortSignal): Promise<Product> {
    const { data } = await api.get<Product>(`/products/${id}`, { signal });
    return data;
  },

  async categories(signal?: AbortSignal): Promise<string[]> {
    const { data } = await api.get<string[]>('/products/categories', { signal });
    return data;
  },
};
