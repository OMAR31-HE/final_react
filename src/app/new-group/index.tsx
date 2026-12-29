import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, KeyboardAvoidingView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { Header } from '@/components/header';
import { Icon } from '@/components/icon';
import { ListRow } from '@/components/list-row';
import { PrimaryButton } from '@/components/primary-button';
import { SearchInput } from '@/components/search-input';
import { useApp } from '@/context/app-context';
import { contacts } from '@/data/contacts';

// Screen 14: New Group, Select Members
export default function SelectMembersScreen() {
  const { colors } = useApp();
  const [query, setQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const results = contacts.filter((contact) => contact.name.toLowerCase().includes(query.trim().toLowerCase()));

  function toggleContact(id: string) {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <Header title="New Group" subtitle={`${selectedIds.length} of ${contacts.length} selected`} />
      <View style={[styles.search, { borderColor: colors.border }]}>
        <SearchInput value={query} onChange={setQuery} placeholder="Who would you like to add?" color={colors.text} />
      </View>

      {results.length === 0 ? (
        <EmptyState text="No contacts found" />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <ListRow
                title={item.name}
                subtitle={item.status}
                color={item.color}
                onPress={() => toggleContact(item.id)}>
                <View
                  style={[
                    styles.mark,
                    { borderColor: colors.border },
                    isSelected && { backgroundColor: colors.accent, borderColor: colors.accent },
                  ]}>
                  {isSelected && <Icon name="check" color="#FFFFFF" size={16} />}
                </View>
              </ListRow>
            );
          }}
        />
      )}

      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <PrimaryButton
          title="Next"
          disabled={selectedIds.length === 0}
          onPress={() => router.push({ pathname: '/new-group/details', params: { members: selectedIds.join(',') } })}
        />
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  search: { height: 52, paddingHorizontal: 8, borderBottomWidth: 1, flexDirection: 'row', alignItems: 'center' },
  mark: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  footer: { padding: 16 },
});
