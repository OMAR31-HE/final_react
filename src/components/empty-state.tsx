import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { useApp } from '@/context/app-context';

export function EmptyState({ text }: { text: string }) {
  const { colors } = useApp();

  return (
    <View style={styles.center}>
      <AppText color={colors.textSecondary}>{text}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
});
