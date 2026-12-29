import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { IconButton } from '@/components/icon-button';
import { useApp } from '@/context/app-context';

type Props = {
  title?: string;
  subtitle?: string;
  avatar?: ReactNode;
  onPressTitle?: () => void;
  showBack?: boolean;
  color?: string;
  children?: ReactNode; // buttons on the right side
};

// The bar at the top of every screen after sign-in.
export function Header({ title, subtitle, avatar, onPressTitle, showBack = true, color, children }: Props) {
  const { colors } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ backgroundColor: color ?? colors.header, paddingTop: insets.top }}>
      <View style={styles.row}>
        {showBack && <IconButton icon="back" label="Go back" onPress={() => router.back()} />}
        {title !== undefined && (
          <Pressable disabled={!onPressTitle} onPress={onPressTitle} style={styles.titleArea}>
            {avatar}
            <View style={styles.texts}>
              <AppText bold size={18} color="#FFFFFF" numberOfLines={1}>
                {title}
              </AppText>
              {subtitle !== undefined && (
                <AppText size={13} color="#FFFFFFCC" numberOfLines={1}>
                  {subtitle}
                </AppText>
              )}
            </View>
          </Pressable>
        )}
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { height: 58, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6 },
  titleArea: { flex: 1, height: '100%', flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 8 },
  texts: { flex: 1 },
});
