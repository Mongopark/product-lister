import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';
import { borders } from '../theme/tokens';

type Props = { label?: string };

export function LoadingView({ label = 'Loading the catalogue' }: Props) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        gap: 16,
      }}
    >
      <View
        style={{
          padding: 18,
          borderWidth: borders.bold,
          borderColor: colors.border,
          backgroundColor: colors.surface,
        }}
      >
        <ActivityIndicator size="large" color={colors.ink} />
      </View>
      <AppText variant="micro" uppercase tone="muted" mono>
        {label}…
      </AppText>
    </View>
  );
}
