import { Image } from 'expo-image';
import { StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';

type Props = {
  title: string;
  color: string;
  image?: ImageSourcePropType;
  size?: number;
};

// Shows the image if there is one, or the first letters of the name.
export function Avatar({ title, color, image, size = 50 }: Props) {
  const circle = { width: size, height: size, borderRadius: size / 2, backgroundColor: color };
  const initials = title
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join('')
    .toUpperCase();

  if (image) return <Image source={image as number} style={circle} />;

  return (
    <View style={[styles.center, circle]}>
      <Text style={[styles.initials, { fontSize: size * 0.38 }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  initials: { color: '#FFFFFF', fontWeight: '600' },
});
