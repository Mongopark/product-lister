import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';
import { borders } from '../theme/tokens';

type Props = {
  categories: string[];
  selected: string | null;
  onSelect: (cat: string | null) => void;
};

export function CategoryChips({ categories, selected, onSelect }: Props) {
  const { colors } = useTheme();
  const items: (string | null)[] = [null, ...categories];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8, paddingHorizontal: 20 }}
    >
      {items.map((cat) => {
        const isActive = (cat ?? null) === selected;
        const label = cat === null ? 'All' : cat;
        return (
          <Pressable
            key={label}
            onPress={() => onSelect(cat)}
            style={({ pressed }) => ({
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderWidth: borders.bold,
              borderColor: colors.border,
              backgroundColor: isActive ? colors.ink : colors.surface,
              transform: [{ translateY: pressed ? 1 : 0 }],
            })}
          >
            <AppText
              variant="micro"
              uppercase
              weight="900"
              style={{ color: isActive ? colors.bg : colors.ink }}
            >
              {label}
            </AppText>
          </Pressable>
        );
      })}
      <View style={{ width: 4 }} />
    </ScrollView>
  );
}
