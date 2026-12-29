import { StyleSheet, View, type ImageSourcePropType } from 'react-native';

import { AppText } from '@/components/app-text';
import { Avatar } from '@/components/avatar';
import { useApp } from '@/context/app-context';

type Props = {
  title: string;
  subtitle: string;
  color: string;
  image?: ImageSourcePropType;
};

// The big photo and name on the contact, group, channel and settings screens.
export function ProfileTop({ title, subtitle, color, image }: Props) {
  const { colors } = useApp();

  return (
    <View style={styles.box}>
      <Avatar title={title} color={color} image={image} size={104} />
      <AppText bold size={22} style={styles.title}>
        {title}
      </AppText>
      <AppText size={14} color={colors.textSecondary}>
        {subtitle}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', paddingVertical: 24, paddingHorizontal: 24, gap: 4 },
  title: { marginTop: 10, textAlign: 'center' },
});
