import React from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';
import { borders } from '../theme/tokens';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: 'solid' | 'outline' | 'hot' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  style?: ViewStyle;
  disabled?: boolean;
};

export function HardButton({
  label,
  onPress,
  variant = 'solid',
  size = 'md',
  icon,
  iconRight,
  fullWidth,
  style,
  disabled,
}: Props) {
  const { colors } = useTheme();

  const sizing = {
    sm: { px: 10, py: 6, gap: 6 },
    md: { px: 14, py: 10, gap: 8 },
    lg: { px: 18, py: 14, gap: 10 },
  }[size];

  const palette =
    variant === 'solid'
      ? { bg: colors.ink, fg: colors.bg, border: colors.ink }
      : variant === 'hot'
      ? { bg: colors.hot, fg: colors.hotInk, border: colors.border }
      : variant === 'ghost'
      ? { bg: 'transparent', fg: colors.ink, border: 'transparent' }
      : { bg: 'transparent', fg: colors.ink, border: colors.border };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        {
          paddingHorizontal: sizing.px,
          paddingVertical: sizing.py,
          backgroundColor: palette.bg,
          borderColor: palette.border,
          borderWidth: variant === 'ghost' ? 0 : borders.bold,
          opacity: disabled ? 0.45 : pressed ? 0.85 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
          transform: [{ translateX: pressed ? 1 : 0 }, { translateY: pressed ? 1 : 0 }],
        },
        style,
      ]}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: sizing.gap,
        }}
      >
        {icon}
        <AppText variant="small" uppercase weight="900" style={{ color: palette.fg }}>
          {label}
        </AppText>
        {iconRight}
      </View>
    </Pressable>
  );
}
