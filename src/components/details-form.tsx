import type { ReactNode } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Icon } from '@/components/icon';
import { useApp } from '@/context/app-context';

type Props = {
  placeholder: string;
  name: string;
  onChangeName: (name: string) => void;
  children?: ReactNode;
};

// Photo placeholder and name field, used for new groups and new channels.
export function DetailsForm({ placeholder, name, onChangeName, children }: Props) {
  const { colors } = useApp();

  return (
    <View style={styles.form}>
      <View style={styles.row}>
        <View style={[styles.photo, { backgroundColor: colors.accent }]}>
          <Icon name="camera" color="#FFFFFF" size={28} />
        </View>
        <TextInput
          autoFocus
          maxLength={40}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          value={name}
          onChangeText={onChangeName}
          style={[styles.input, { color: colors.text, borderColor: colors.accent }]}
        />
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  form: { padding: 20, gap: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  photo: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1, minWidth: 0, height: 48, fontSize: 17, borderBottomWidth: 2 },
});
