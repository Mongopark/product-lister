import React from 'react';
import { TextInput, View } from 'react-native';
import { Search, X } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeProvider';
import { borders } from '../theme/tokens';
import { AppText } from './AppText';

type Props = {
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
};

export function SearchBar({ value, onChangeText, placeholder = 'Search the catalogue' }: Props) {
  const { colors } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: borders.bold,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        paddingHorizontal: 12,
        height: 48,
        gap: 10,
      }}
    >
      <Search size={18} color={colors.ink} strokeWidth={2.5} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.inkMuted}
        autoCorrect={false}
        autoCapitalize="none"
        style={{
          flex: 1,
          color: colors.ink,
          fontSize: 14,
          fontWeight: '600',
          padding: 0,
        }}
      />
      {value.length > 0 && (
        <View
          onTouchEnd={() => onChangeText('')}
          style={{
            backgroundColor: colors.ink,
            paddingHorizontal: 6,
            paddingVertical: 4,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <X size={12} color={colors.bg} strokeWidth={3} />
          <AppText variant="micro" uppercase style={{ color: colors.bg }}>
            Clear
          </AppText>
        </View>
      )}
    </View>
  );
}
