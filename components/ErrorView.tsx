import React from 'react';
import { View } from 'react-native';
import { AlertTriangle, RefreshCw } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';
import { HardButton } from './HardButton';
import { borders } from '../theme/tokens';

type Props = {
  title?: string;
  message?: string;
  onRetry?: () => void;
};

export function ErrorView({
  title = 'Signal lost',
  message = 'We could not reach the storefront. Check your connection and try again.',
  onRetry,
}: Props) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        flex: 1,
        padding: 24,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
      }}
    >
      <View
        style={{
          padding: 24,
          backgroundColor: colors.hot,
          borderWidth: borders.bold,
          borderColor: colors.border,
        }}
      >
        <AlertTriangle size={40} color={colors.hotInk} strokeWidth={2.5} />
      </View>
      <AppText variant="h2" align="center">
        {title}
      </AppText>
      <AppText variant="body" tone="soft" align="center" style={{ maxWidth: 320 }}>
        {message}
      </AppText>
      {onRetry && (
        <HardButton
          label="Try again"
          variant="solid"
          icon={<RefreshCw size={14} color={colors.bg} strokeWidth={2.5} />}
          onPress={onRetry}
        />
      )}
    </View>
  );
}
