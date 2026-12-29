import { StyleSheet } from 'react-native';

import { AppText } from '@/components/app-text';
import { useApp } from '@/context/app-context';

export function SectionTitle({ title }: { title: string }) {
  const { colors } = useApp();

  return (
    <AppText bold size={14} color={colors.accent} style={styles.title}>
      {title}
    </AppText>
  );
}

const styles = StyleSheet.create({
  title: { paddingHorizontal: 16, paddingTop: 18, paddingBottom: 8 },
});
