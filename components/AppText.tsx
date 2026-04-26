import React from 'react';
import { Text, type TextProps, type TextStyle } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { type } from '../theme/tokens';

type Variant = keyof typeof type;
type Tone = 'ink' | 'soft' | 'muted' | 'accent' | 'hot' | 'inverse';

type Props = TextProps & {
  variant?: Variant;
  tone?: Tone;
  weight?: TextStyle['fontWeight'];
  uppercase?: boolean;
  mono?: boolean;
  italic?: boolean;
  align?: TextStyle['textAlign'];
  style?: TextStyle | TextStyle[];
};

const monoFamily = 'Courier' as const;

export function AppText({
  variant = 'body',
  tone = 'ink',
  weight,
  uppercase,
  mono,
  italic,
  align,
  style,
  children,
  ...rest
}: Props) {
  const { colors } = useTheme();

  const colorMap: Record<Tone, string> = {
    ink: colors.ink,
    soft: colors.inkSoft,
    muted: colors.inkMuted,
    accent: colors.accent,
    hot: colors.hot,
    inverse: colors.bg,
  };

  const composed: TextStyle = {
    color: colorMap[tone],
    fontWeight: weight ?? (variant === 'display' || variant === 'h1' ? '900' : '700'),
    textAlign: align,
    fontStyle: italic ? 'italic' : 'normal',
    ...type[variant],
  };

  if (uppercase) composed.textTransform = 'uppercase';
  if (mono) composed.fontFamily = monoFamily;

  return (
    <Text {...rest} style={[composed, style as TextStyle]}>
      {children}
    </Text>
  );
}
