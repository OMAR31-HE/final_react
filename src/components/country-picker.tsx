import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { useApp } from '@/context/app-context';
import { countries } from '@/data/countries';
import type { Country } from '@/types';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSelect: (country: Country) => void;
};

export function CountryPicker({ visible, onClose, onSelect }: Props) {
  const { colors, country: selected } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.screen, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        <View style={styles.header}>
          <Pressable accessibilityLabel="Close" hitSlop={12} onPress={onClose}>
            <Icon name="close" color={colors.text} />
          </Pressable>
          <Text style={[styles.title, { color: colors.text }]}>Choose a country</Text>
        </View>

        <FlatList
          data={countries}
          keyExtractor={(item) => item.name}
          contentContainerStyle={{ paddingBottom: insets.bottom }}
          renderItem={({ item }) => (
            <Pressable style={styles.row} onPress={() => onSelect(item)}>
              <Text style={styles.flag}>{item.flag}</Text>
              <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
              {item.name === selected.name && <Icon name="check" color={colors.accent} size={20} />}
              <Text style={[styles.code, { color: colors.accent }]}>{item.dialCode}</Text>
            </Pressable>
          )}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { height: 56, flexDirection: 'row', alignItems: 'center', gap: 24, paddingHorizontal: 16 },
  title: { fontSize: 20, fontWeight: '600' },
  row: { height: 52, flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 20 },
  flag: { fontSize: 22 },
  name: { flex: 1, fontSize: 16 },
  code: { fontSize: 16 },
});
