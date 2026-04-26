import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { productService } from '../services/productService';
import { QK } from '../services/queryClient';
import { cache } from '../services/persister';
import { useUIStore } from '../store/uiStore';
import type { Product } from '../models/product';

/**
 * View-model for the product list screen.
 * Fetches via react-query, persists to AsyncStorage on success,
 * and derives the visible list using filters/sort from the UI store.
 */
export function useProductsViewModel() {
  const search = useUIStore((s) => s.search);
  const category = useUIStore((s) => s.category);
  const sort = useUIStore((s) => s.sort);

  const products = useQuery({
    queryKey: QK.products,
    queryFn: ({ signal }) => productService.list(signal),
  });

  const categories = useQuery({
    queryKey: QK.categories,
    queryFn: ({ signal }) => productService.categories(signal),
  });

  // Persist successful results
  if (products.data && products.isSuccess && !products.isFetching) {
    cache.saveProducts(products.data);
  }
  if (categories.data && categories.isSuccess && !categories.isFetching) {
    cache.saveCategories(categories.data);
  }

  const visible = useMemo<Product[]>(() => {
    const list = products.data ?? [];
    const q = search.trim().toLowerCase();
    let next = list.filter((p) => {
      const matchesQuery =
        q.length === 0 ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchesCategory = !category || p.category === category;
      return matchesQuery && matchesCategory;
    });

    switch (sort) {
      case 'price-asc':
        next = [...next].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        next = [...next].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        next = [...next].sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        break;
    }
    return next;
  }, [products.data, search, category, sort]);

  return {
    products: visible,
    totalCount: products.data?.length ?? 0,
    visibleCount: visible.length,
    categories: categories.data ?? [],
    isLoading: products.isLoading,
    isRefreshing: products.isRefetching,
    isError: products.isError,
    error: products.error as Error | null,
    refetch: products.refetch,
  };
}
