import React from 'react';
import { Image, ScrollView, View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Star, Tag } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeProvider';
import { useProductDetailViewModel } from '../../viewmodels/useProductDetailViewModel';
import { AppText } from '../../components/AppText';
import { HardButton } from '../../components/HardButton';
import { LoadingView } from '../../components/LoadingView';
import { ErrorView } from '../../components/ErrorView';
import { borders } from '../../theme/tokens';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const { product, isLoading, isError, error, refetch } = useProductDetailViewModel(id ?? '');

  if (isLoading || !product) {
    if (isError && !product) {
      return (
        <View style={{ flex: 1 }}>
          <TopBar />
          <ErrorView message={error?.message} onRetry={() => refetch()} />
        </View>
      );
    }
    return (
      <View style={{ flex: 1 }}>
        <TopBar />
        <LoadingView label="Loading details" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <TopBar />
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero image */}
        <View
          style={{
            marginHorizontal: 20,
            marginTop: 8,
            backgroundColor: colors.accent,
            borderWidth: borders.bold,
            borderColor: colors.border,
            position: 'relative',
          }}
        >
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              backgroundColor: colors.ink,
              paddingHorizontal: 10,
              paddingVertical: 6,
              zIndex: 2,
            }}
          >
            <AppText variant="micro" mono uppercase style={{ color: colors.bg }}>
              SKU · {String(product.id).padStart(4, '0')}
            </AppText>
          </View>
          <View
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
              backgroundColor: colors.surface,
              borderLeftWidth: borders.bold,
              borderBottomWidth: borders.bold,
              borderColor: colors.border,
              paddingHorizontal: 10,
              paddingVertical: 6,
              zIndex: 2,
            }}
          >
            <Star size={12} color={colors.ink} fill={colors.ink} strokeWidth={2} />
            <AppText variant="micro" mono>
              {product.rating.rate.toFixed(1)} · {product.rating.count}
            </AppText>
          </View>
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              padding: 24,
              height: 320,
            }}
          >
            <Image
              source={{ uri: product.image }}
              style={{ width: '85%', height: '100%' }}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Category */}
        <View
          style={{
            marginHorizontal: 20,
            marginTop: 18,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Tag size={14} color={colors.hot} strokeWidth={2.5} />
          <AppText variant="micro" uppercase mono style={{ color: colors.hot }}>
            {product.category}
          </AppText>
        </View>

        {/* Title */}
        <View style={{ marginHorizontal: 20, marginTop: 8 }}>
          <AppText variant="h1" weight="900">
            {product.title}
          </AppText>
        </View>

        {/* Price strip */}
        <View
          style={{
            marginHorizontal: 20,
            marginTop: 18,
            flexDirection: 'row',
            alignItems: 'stretch',
            borderWidth: borders.bold,
            borderColor: colors.border,
          }}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: colors.ink,
              paddingHorizontal: 14,
              paddingVertical: 14,
            }}
          >
            <AppText variant="micro" uppercase mono style={{ color: colors.bg, opacity: 0.7 }}>
              Price
            </AppText>
            <AppText variant="h1" mono weight="900" style={{ color: colors.bg }}>
              ${product.price.toFixed(2)}
            </AppText>
          </View>
          <View
            style={{
              flex: 1,
              backgroundColor: colors.hot,
              paddingHorizontal: 14,
              paddingVertical: 14,
              borderLeftWidth: borders.bold,
              borderLeftColor: colors.border,
            }}
          >
            <AppText
              variant="micro"
              uppercase
              mono
              style={{ color: colors.hotInk, opacity: 0.8 }}
            >
              Stock
            </AppText>
            <AppText variant="h1" mono weight="900" style={{ color: colors.hotInk }}>
              In hand
            </AppText>
          </View>
        </View>

        {/* Description */}
        <View
          style={{
            marginHorizontal: 20,
            marginTop: 22,
            padding: 16,
            backgroundColor: colors.surface,
            borderWidth: borders.bold,
            borderColor: colors.border,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              marginBottom: 10,
            }}
          >
            <View
              style={{
                width: 6,
                height: 18,
                backgroundColor: colors.hot,
              }}
            />
            <AppText variant="micro" uppercase mono>
              The story
            </AppText>
          </View>
          <AppText variant="body" tone="soft" style={{ lineHeight: 22 }}>
            {product.description}
          </AppText>
        </View>

        {/* Spec block */}
        <View
          style={{
            marginHorizontal: 20,
            marginTop: 18,
            borderWidth: borders.bold,
            borderColor: colors.border,
          }}
        >
          <SpecRow label="Identifier" value={`#${product.id}`} />
          <SpecRow label="Category" value={product.category} />
          <SpecRow
            label="Reviews"
            value={`${product.rating.rate.toFixed(1)} ★  ·  ${product.rating.count} ratings`}
          />
          <SpecRow label="Currency" value="USD" last />
        </View>
      </ScrollView>

      {/* Sticky CTA */}
      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          paddingHorizontal: 20,
          paddingTop: 14,
          paddingBottom: insets.bottom + 14,
          backgroundColor: colors.bg,
          borderTopWidth: borders.bold,
          borderTopColor: colors.border,
          flexDirection: 'row',
          gap: 10,
          alignItems: 'center',
        }}
      >
        <View
          style={{
            paddingHorizontal: 12,
            paddingVertical: 10,
            backgroundColor: colors.surface,
            borderWidth: borders.bold,
            borderColor: colors.border,
          }}
        >
          <AppText variant="micro" uppercase mono tone="muted">
            Total
          </AppText>
          <AppText variant="h3" mono weight="900">
            ${product.price.toFixed(2)}
          </AppText>
        </View>
        <View style={{ flex: 1 }}>
          <HardButton
            label="Add to bag"
            variant="hot"
            size="lg"
            fullWidth
            onPress={() => {}}
          />
        </View>
      </View>
    </View>
  );
}

function TopBar() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  return (
    <View
      style={{
        paddingTop: insets.top + 8,
        paddingHorizontal: 20,
        paddingBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.bg,
        borderBottomWidth: borders.bold,
        borderBottomColor: colors.border,
      }}
    >
      <HardButton
        label="Back"
        variant="outline"
        size="sm"
        icon={<ArrowLeft size={14} color={colors.ink} strokeWidth={2.5} />}
        onPress={() => router.back()}
      />
      <AppText variant="micro" uppercase mono tone="muted">
        Object · Detail
      </AppText>
    </View>
  );
}

function SpecRow({
  label,
  value,
  last,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderBottomWidth: last ? 0 : borders.bold,
        borderBottomColor: colors.border,
        backgroundColor: colors.surface,
      }}
    >
      <AppText variant="micro" uppercase mono tone="muted">
        {label}
      </AppText>
      <AppText variant="small" mono weight="900">
        {value}
      </AppText>
    </View>
  );
}
