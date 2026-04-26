import { create } from 'zustand';
import type { ProductSortKey } from '../models/product';
import type { ThemeMode } from '../theme/tokens';

type UIState = {
  search: string;
  category: string | null;
  sort: ProductSortKey;
  themeOverride: ThemeMode | null;
  setSearch: (v: string) => void;
  setCategory: (v: string | null) => void;
  setSort: (v: ProductSortKey) => void;
  setThemeOverride: (v: ThemeMode | null) => void;
  reset: () => void;
};

export const useUIStore = create<UIState>((set) => ({
  search: '',
  category: null,
  sort: 'default',
  themeOverride: null,
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  setSort: (sort) => set({ sort }),
  setThemeOverride: (themeOverride) => set({ themeOverride }),
  reset: () => set({ search: '', category: null, sort: 'default' }),
}));
