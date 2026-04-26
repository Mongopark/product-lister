import React, { useCallback } from 'react';
import { FlatList, RefreshControl, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../theme/ThemeProvider';
import { useProductsViewModel } from '../viewmodels/useProductsViewModel';
import { useUIStore } from '../store/uiStore';

import { AppText } from '../components/AppText';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { CategoryChips } from '../components/CategoryChips';
import { SortBar } from '../components/SortBar';
import { LoadingView } from '../components/LoadingView';
import { ErrorView } from '../components/ErrorView';
import { EmptyView } from '../components/EmptyView';
import { ThemeToggle } from '../components/ThemeToggle';
import { borders } from '../theme/tokens';

export default function ProductListScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const search = useUIStore((s) => s.search);
  const setSearch = useUIStore((s) => s.setSearch);
  const category = useUIStore((s) => s.category);
  const setCategory = useUIStore((s) => s.setCategory);
  const sort = useUIStore((s) => s.sort);
  const setSort = useUIStore((s) => s.setSort);

  const {
    products,
    visibleCount,
    totalCount,
    categories,
    isLoading,
    isRefreshing,
    isError,
    error,
    refetch,
  } = useProductsViewModel();

  const onRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, paddingTop: insets.top }}>
        <Header insetTop={insets.top} totalCount={totalCount} visibleCount={visibleCount} />
        <LoadingView />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={{ flex: 1, paddingTop: insets.top }}>
        <Header insetTop={insets.top} totalCount={totalCount} visibleCount={visibleCount} />
        <ErrorView
          title="Storefront unreachable"
          message={error?.message ?? 'Pull down to try again once you are back online.'}
          onRetry={onRefresh}
        />
      </View>
    );
  }

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item, index }) => <ProductCard product={item} index={index} />}
      contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={{ gap: 12, paddingBottom: 14 }}>
          <Header
            insetTop={insets.top}
            totalCount={totalCount}
            visibleCount={visibleCount}
          />
          <View style={{ paddingHorizontal: 20 }}>
            <SearchBar value={search} onChangeText={setSearch} />
          </View>
          <CategoryChips
            categories={categories}
            selected={category}
            onSelect={setCategory}
          />
          <SortBar value={sort} onChange={setSort} />
          <View
            style={{
              marginHorizontal: 20,
              marginTop: 6,
              borderTopWidth: borders.bold,
              borderTopColor: colors.border,
              paddingTop: 10,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <AppText variant="micro" uppercase mono tone="muted">
              Showing {visibleCount} / {totalCount}
            </AppText>
            <AppText variant="micro" uppercase mono tone="muted">
              Pull ↓ to refresh
            </AppText>
          </View>
        </View>
      }
      ListEmptyComponent={<EmptyView />}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          tintColor={colors.ink}
          colors={[colors.ink]}
          progressBackgroundColor={colors.surface}
        />
      }
    />
  );
}

function Header({
  insetTop,
  totalCount,
  visibleCount,
}: {
  insetTop: number;
  totalCount: number;
  visibleCount: number;
}) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        paddingTop: insetTop + 8,
        paddingBottom: 18,
        paddingHorizontal: 20,
        backgroundColor: colors.bg,
        borderBottomWidth: borders.bold,
        borderBottomColor: colors.border,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 10,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View
            style={{
              width: 22,
              height: 22,
              backgroundColor: colors.hot,
              borderWidth: borders.bold,
              borderColor: colors.border,
            }}
          />
          <View
            style={{
              width: 22,
              height: 22,
              backgroundColor: colors.accent,
              borderWidth: borders.bold,
              borderColor: colors.border,
              marginLeft: -10,
            }}
          />
          <AppText variant="small" uppercase mono weight="900" style={{ marginLeft: 6 }}>
            Lister · v1
          </AppText>
        </View>
        <ThemeToggle />
      </View>
      <AppText variant="display" weight="900">
        The
      </AppText>
      <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
        <AppText variant="display" weight="900" italic style={{ color: colors.hot }}>
          Edit
        </AppText>
        <AppText variant="display" weight="900">
          orial
        </AppText>
      </View>
      <AppText variant="display" weight="900">
        Shelf.
      </AppText>
      <AppText variant="small" tone="muted" style={{ marginTop: 8, maxWidth: 320 }}>
        A hand-picked index of {totalCount || '—'} objects, served fresh from the wire.
      </AppText>
    </View>
  );
}
