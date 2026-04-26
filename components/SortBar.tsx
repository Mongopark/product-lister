import React from 'react';
import { Pressable, View } from 'react-native';
import { ArrowDownAZ, ArrowDownZA, Sparkles, Star } from 'lucide-react-native';
import type { ProductSortKey } from '../models/product';
import { useTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';
import { borders } from '../theme/tokens';

type Props = {
  value: ProductSortKey;
  onChange: (v: ProductSortKey) => void;
};

const items: { key: ProductSortKey; label: string; Icon: any }[] = [
  { key: 'default', label: 'Curated', Icon: Sparkles },
  { key: 'price-asc', label: 'Price ↑', Icon: ArrowDownAZ },
  { key: 'price-desc', label: 'Price ↓', Icon: ArrowDownZA },
  { key: 'rating', label: 'Top rated', Icon: Star },
];

export function SortBar({ value, onChange }: Props) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        marginHorizontal: 20,
        borderWidth: borders.bold,
        borderColor: colors.border,
        backgroundColor: colors.surface,
      }}
    >
      {items.map((item, i) => {
        const active = value === item.key;
        const Icon = item.Icon;
        return (
          <Pressable
            key={item.key}
            onPress={() => onChange(item.key)}
            style={({ pressed }) => ({
              flex: 1,
              paddingVertical: 10,
              backgroundColor: active ? colors.ink : 'transparent',
              borderLeftWidth: i === 0 ? 0 : borders.bold,
              borderLeftColor: colors.border,
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
              gap: 6,
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <Icon size={12} color={active ? colors.bg : colors.ink} strokeWidth={2.5} />
            <AppText
              variant="micro"
              uppercase
              weight="900"
              style={{ color: active ? colors.bg : colors.ink }}
            >
              {item.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
