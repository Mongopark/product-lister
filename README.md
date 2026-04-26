# product-lister

A small, opinionated mobile catalogue powered by [fakestoreapi.com](https://fakestoreapi.com/products).
Editorial / brutalist visual language — sharp edges, off-white surfaces, deep ink, electric accents.

## Stack

- **Expo SDK 54** (`expo-router` 6, React Native 0.81, React 19)
- **TypeScript** strict
- **TanStack Query** for fetching, retries and stale-while-revalidate caching
- **Zustand** for UI state (search / filter / sort / theme override)
- **AsyncStorage** lightweight persister, hydrating the query cache on cold start (offline-friendly)
- **lucide-react-native** icons over `react-native-svg`
- **axios** API client

## Folder layout

```
app/                  expo-router routes
  _layout.tsx         providers (QueryClient, Theme, GestureHandler, SafeArea)
  index.tsx           Product list (view)
  product/[id].tsx    Product details (view)

components/           Stateless presentational components
models/               Domain types (Product, ProductSortKey)
services/             API client, productService, queryClient, AsyncStorage cache
viewmodels/           Hooks that orchestrate services + UI state for each screen
store/                Zustand stores (UI state)
theme/                Design tokens + ThemeProvider (light/dark)
```

UI is fully decoupled from business logic: screens read derived state from
view-model hooks (`useProductsViewModel`, `useProductDetailViewModel`), which
in turn talk to `services/` and `store/`.

## Features delivered

- Product list with image, title, price, category, rating
- Tap-through to a rich Product Detail screen (full image, description, specs, sticky CTA)
- Loading + error + empty states with retry
- **Pull-to-refresh**
- **Search** (title / description / category)
- **Category filter chips**
- **Sort** by curated / price ↑ / price ↓ / rating
- **Dark mode** with manual override (system default otherwise)
- **Offline cache** via AsyncStorage hydration of the query cache
- AbortController-aware fetches (cancel on unmount via react-query signal)

## Scripts

```sh
npm install
npm run ios      # or: npm run android / npm run web
```

## Notes

The visual system intentionally avoids the usual rounded-card / soft-shadow
look. Cards use a 2px ink border with a hard offset block "shadow", monospace
metadata, and an electric lime / coral accent rotation per row.
