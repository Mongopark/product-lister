import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { Star } from 'lucide-react-native';
import { router } from 'expo-router';
import type { Product } from '../models/product';
import { useTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';
import { borders } from '../theme/tokens';

type Props = {
  product: Product;
  index: number;
};

const accentRotation = ['accent', 'hot', 'surfaceAlt'] as const;

export function ProductCard({ product, index }: Props) {
  const { colors } = useTheme();
  const accentKey = accentRotation[index % accentRotation.length];
  const accentBg =
    accentKey === 'accent'
      ? colors.accent
      : accentKey === 'hot'
      ? colors.hot
      : colors.surfaceAlt;
  const accentFg = accentKey === 'hot' ? colors.hotInk : colors.ink;

  return (
    <Pressable
      onPress={() => router.push(`/product/${product.id}`)}
      style={({ pressed }) => ({
        marginHorizontal: 20,
        marginBottom: 18,
        transform: [{ translateY: pressed ? 2 : 0 }],
      })}
    >
      {/* Hard offset shadow */}
      <View
        style={{
          position: 'absolute',
          top: 6,
          left: 6,
          right: -6,
          bottom: -6,
          backgroundColor: colors.shadow,
        }}
      />
      <View
        style={{
          backgroundColor: colors.surface,
          borderWidth: borders.bold,
          borderColor: colors.border,
        }}
      >
        {/* Top: image on accent block */}
        <View
          style={{
            backgroundColor: accentBg,
            paddingVertical: 22,
            paddingHorizontal: 18,
            borderBottomWidth: borders.bold,
            borderBottomColor: colors.border,
            position: 'relative',
          }}
        >
          {/* Index badge */}
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              backgroundColor: colors.ink,
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          >
            <AppText variant="micro" uppercase mono style={{ color: colors.bg }}>
              № {String(index + 1).padStart(2, '0')}
            </AppText>
          </View>

          {/* Rating pill */}
          <View
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              backgroundColor: colors.surface,
              borderLeftWidth: borders.bold,
              borderBottomWidth: borders.bold,
              borderColor: colors.border,
              paddingHorizontal: 8,
              paddingVertical: 4,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Star size={10} color={colors.ink} fill={colors.ink} strokeWidth={2} />
            <AppText variant="micro" mono style={{ color: colors.ink }}>
              {product.rating.rate.toFixed(1)}
            </AppText>
          </View>

          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              height: 150,
              marginTop: 12,
            }}
          >
            <Image
              source={{ uri: product.image }}
              style={{ width: '85%', height: '100%' }}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Bottom: meta */}
        <View style={{ padding: 14, gap: 8 }}>
          <AppText
            variant="micro"
            uppercase
            tone="muted"
            style={{ color: accentKey === 'hot' ? colors.hot : colors.inkMuted }}
          >
            {product.category}
          </AppText>
          <AppText variant="h3" numberOfLines={2}>
            {product.title}
          </AppText>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 4,
            }}
          >
            <View
              style={{
                backgroundColor: colors.ink,
                paddingHorizontal: 10,
                paddingVertical: 6,
              }}
            >
              <AppText variant="body" mono weight="900" style={{ color: colors.bg }}>
                ${product.price.toFixed(2)}
              </AppText>
            </View>
            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 6,
                backgroundColor: accentBg,
                borderWidth: borders.thin,
                borderColor: colors.border,
              }}
            >
              <AppText variant="micro" uppercase weight="900" style={{ color: accentFg }}>
                View →
              </AppText>
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
