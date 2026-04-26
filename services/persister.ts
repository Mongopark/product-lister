import AsyncStorage from '@react-native-async-storage/async-storage';
import type { QueryClient } from '@tanstack/react-query';
import type { Product } from '../models/product';
import { QK } from './queryClient';

const KEY_PRODUCTS = 'product-lister:cache:products:v1';
const KEY_PRODUCT = (id: number | string) => `product-lister:cache:product:${id}:v1`;
const KEY_CATEGORIES = 'product-lister:cache:categories:v1';

export const cache = {
  async hydrate(client: QueryClient) {
    try {
      const [rawProducts, rawCategories] = await Promise.all([
        AsyncStorage.getItem(KEY_PRODUCTS),
        AsyncStorage.getItem(KEY_CATEGORIES),
      ]);
      if (rawProducts) {
        const products = JSON.parse(rawProducts) as Product[];
        client.setQueryData(QK.products, products);
        for (const p of products) {
          client.setQueryData(QK.product(p.id), p);
        }
      }
      if (rawCategories) {
        const cats = JSON.parse(rawCategories) as string[];
        client.setQueryData(QK.categories, cats);
      }
    } catch {
      // ignore corrupt cache
    }
  },

  saveProducts(products: Product[]) {
    AsyncStorage.setItem(KEY_PRODUCTS, JSON.stringify(products)).catch(() => {});
  },

  saveProduct(product: Product) {
    AsyncStorage.setItem(KEY_PRODUCT(product.id), JSON.stringify(product)).catch(() => {});
  },

  saveCategories(cats: string[]) {
    AsyncStorage.setItem(KEY_CATEGORIES, JSON.stringify(cats)).catch(() => {});
  },

  async readProduct(id: number | string): Promise<Product | null> {
    try {
      const raw = await AsyncStorage.getItem(KEY_PRODUCT(id));
      return raw ? (JSON.parse(raw) as Product) : null;
    } catch {
      return null;
    }
  },
};
