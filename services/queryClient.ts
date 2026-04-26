import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 60 * 5, // 5 min cache freshness
      gcTime: 1000 * 60 * 30, // 30 min in-memory cache
      refetchOnWindowFocus: false,
    },
  },
});

export const QK = {
  products: ['products'] as const,
  product: (id: number | string) => ['product', String(id)] as const,
  categories: ['categories'] as const,
};
