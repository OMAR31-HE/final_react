import { Pressable, StyleSheet } from 'react-native';

import { Icon, type IconName } from '@/components/icon';

type Props = {
  icon: IconName;
  label: string; // read by screen readers
  onPress: () => void;
  color?: string;
  disabled?: boolean;
};

export function IconButton({ icon, label, onPress, color = '#FFFFFF', disabled = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, (pressed || disabled) && styles.faded]}>
      <Icon name={icon} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  faded: { opacity: 0.4 },
});
