import React from 'react';
import { View } from 'react-native';
import { PackageOpen } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';
import { borders } from '../theme/tokens';

type Props = {
  title?: string;
  message?: string;
};

export function EmptyView({
  title = 'Nothing matches',
  message = 'Try a different search term or clear your filters.',
}: Props) {
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: 'center', padding: 40, gap: 14 }}>
      <View
        style={{
          padding: 20,
          backgroundColor: colors.accent,
          borderWidth: borders.bold,
          borderColor: colors.border,
        }}
      >
        <PackageOpen size={36} color={colors.ink} strokeWidth={2.5} />
      </View>
      <AppText variant="h3" align="center">
        {title}
      </AppText>
      <AppText variant="body" tone="muted" align="center">
        {message}
      </AppText>
    </View>
  );
}
