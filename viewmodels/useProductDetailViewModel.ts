import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { productService } from '../services/productService';
import { QK } from '../services/queryClient';
import { cache } from '../services/persister';
import type { Product } from '../models/product';

/**
 * View-model for the product details screen.
 * Falls back to AsyncStorage cache while the network request is in flight,
 * so the user always sees something on slow / offline connections.
 */
export function useProductDetailViewModel(id: string | number) {
  const [cached, setCached] = useState<Product | null>(null);

  useEffect(() => {
    let alive = true;
    cache.readProduct(id).then((p) => {
      if (alive) setCached(p);
    });
    return () => {
      alive = false;
    };
  }, [id]);

  const query = useQuery({
    queryKey: QK.product(id),
    queryFn: ({ signal }) => productService.getById(id, signal),
    enabled: id !== undefined && id !== null,
  });

  if (query.data && query.isSuccess && !query.isFetching) {
    cache.saveProduct(query.data);
  }

  const product = query.data ?? cached;

  return {
    product,
    isLoading: query.isLoading && !cached,
    isError: query.isError && !cached,
    error: query.error as Error | null,
    refetch: query.refetch,
  };
}
