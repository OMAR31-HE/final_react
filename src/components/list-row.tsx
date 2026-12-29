import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';

import { AppText } from '@/components/app-text';
import { Avatar } from '@/components/avatar';
import { useApp } from '@/context/app-context';

type Props = {
  title: string;
  subtitle: string;
  color: string;
  image?: ImageSourcePropType;
  onPress?: () => void;
  children?: ReactNode; // shown on the right side
};

// A row with an avatar and two lines: contacts, members and search results.
export function ListRow({ title, subtitle, color, image, onPress, children }: Props) {
  const { colors } = useApp();

  return (
    <Pressable
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.border }]}>
      <Avatar title={title} color={color} image={image} size={46} />
      <View style={styles.texts}>
        <AppText bold numberOfLines={1}>
          {title}
        </AppText>
        <AppText size={14} color={colors.textSecondary} numberOfLines={1}>
          {subtitle}
        </AppText>
      </View>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 6 },
  texts: { flex: 1, gap: 2 },
});
