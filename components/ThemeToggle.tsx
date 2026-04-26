import React from 'react';
import { Pressable, View } from 'react-native';
import { Moon, Sun } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeProvider';
import { borders } from '../theme/tokens';
import { AppText } from './AppText';

export function ThemeToggle() {
  const { mode, toggle, colors } = useTheme();
  const isDark = mode === 'dark';

  return (
    <Pressable
      onPress={toggle}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        borderWidth: borders.bold,
        borderColor: colors.border,
        backgroundColor: isDark ? colors.ink : colors.surface,
        paddingHorizontal: 10,
        paddingVertical: 6,
        transform: [{ translateY: pressed ? 1 : 0 }],
      })}
    >
      {isDark ? (
        <Sun size={14} color={colors.bg} strokeWidth={2.5} />
      ) : (
        <Moon size={14} color={colors.ink} strokeWidth={2.5} />
      )}
      <AppText
        variant="micro"
        uppercase
        weight="900"
        style={{ color: isDark ? colors.bg : colors.ink }}
      >
        {isDark ? 'Day' : 'Night'}
      </AppText>
    </Pressable>
  );
}
