import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Icon, type IconName } from '@/components/icon';
import { useApp } from '@/context/app-context';

type Props = {
  icon: IconName;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  children?: ReactNode; // shown on the right side
};

// A row with an icon: used for actions, information and settings.
export function MenuRow({ icon, title, subtitle, onPress, children }: Props) {
  const { colors } = useApp();

  return (
    <Pressable
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.border }]}>
      <Icon name={icon} color={colors.textSecondary} />
      <View style={styles.texts}>
        <AppText>{title}</AppText>
        {subtitle !== undefined && (
          <AppText size={13} color={colors.textSecondary}>
            {subtitle}
          </AppText>
        )}
      </View>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 24, paddingHorizontal: 20, paddingVertical: 8 },
  texts: { flex: 1, gap: 2 },
});
