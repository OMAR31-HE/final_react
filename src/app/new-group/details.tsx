import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DetailsForm } from '@/components/details-form';
import { Header } from '@/components/header';
import { ListRow } from '@/components/list-row';
import { PrimaryButton } from '@/components/primary-button';
import { SectionTitle } from '@/components/section-title';
import { useApp } from '@/context/app-context';
import { contacts } from '@/data/contacts';

// Screen 15: New Group, Details
export default function GroupDetailsScreen() {
  // The selected ids arrive as one text, for example "adam,hana".
  const { members = '' } = useLocalSearchParams<{ members: string }>();
  const { createGroup } = useApp();
  const [name, setName] = useState('');

  const memberIds = members.split(',');
  const selectedContacts = contacts.filter((contact) => memberIds.includes(contact.id));

  function create() {
    const groupId = createGroup(name.trim(), memberIds);
    // Close the "new group" screens, then open the group above the chat list.
    router.dismissAll();
    router.push(`/group/${groupId}`);
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <Header title="New Group" subtitle="Add a name" />
      <ScrollView keyboardShouldPersistTaps="handled">
        <DetailsForm placeholder="Group name" name={name} onChangeName={setName} />
        <SectionTitle title={`Selected members: ${selectedContacts.length}`} />
        {selectedContacts.map((contact) => (
          <ListRow key={contact.id} title={contact.name} subtitle={contact.status} color={contact.color} />
        ))}
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <PrimaryButton title="Create Group" disabled={name.trim() === ''} onPress={create} />
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  footer: { padding: 16 },
});
