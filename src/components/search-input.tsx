import { StyleSheet, TextInput } from 'react-native';

type Props = {
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
  color: string;
  autoFocus?: boolean;
};

export function SearchInput({ value, onChange, placeholder, color, autoFocus }: Props) {
  return (
    <TextInput
      autoCorrect={false}
      autoFocus={autoFocus}
      placeholder={placeholder}
      placeholderTextColor={`${color}99`}
      value={value}
      onChangeText={onChange}
      style={[styles.input, { color }]}
    />
  );
}

const styles = StyleSheet.create({
  input: { flex: 1, minWidth: 0, height: 48, fontSize: 17, paddingHorizontal: 10 },
});
