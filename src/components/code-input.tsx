import { StyleSheet, Text, TextInput, View } from 'react-native';

import { useApp } from '@/context/app-context';

const BOXES = [0, 1, 2, 3, 4];

type Props = {
  value: string;
  onChange: (value: string) => void;
  hasError: boolean;
};

// The boxes only show the digits. An invisible TextInput on top of them
// does the typing, so we need just one input instead of five.
export function CodeInput({ value, onChange, hasError }: Props) {
  const { colors } = useApp();

  function getBorderColor(index: number) {
    if (hasError) return colors.danger;
    if (index === value.length) return colors.accent;
    return colors.border;
  }

  return (
    <View style={styles.row}>
      {BOXES.map((index) => (
        <View key={index} style={[styles.box, { borderColor: getBorderColor(index) }]}>
          <Text style={[styles.digit, { color: colors.text }]}>{value[index]}</Text>
        </View>
      ))}
      <TextInput
        accessibilityLabel="Verification code"
        autoFocus
        caretHidden
        keyboardType="number-pad"
        maxLength={BOXES.length}
        value={value}
        onChangeText={(text) => onChange(text.replace(/\D/g, ''))}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  box: {
    width: 46,
    height: 54,
    borderWidth: 2,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  digit: { fontSize: 24, fontWeight: '600' },
  input: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0 },
});
