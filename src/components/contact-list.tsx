import type { ReactElement } from 'react';
import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ListRow } from '@/components/list-row';
import { useApp } from '@/context/app-context';
import { contacts } from '@/data/contacts';
import { useOpenChat } from '@/hooks/use-open-chat';

const sortedContacts = [...contacts].sort((a, b) => a.name.localeCompare(b.name));

// Contacts from A to Z. Tapping one opens the private chat with them.
export function ContactList({ header }: { header?: ReactElement }) {
  const { chats } = useApp();
  const openChat = useOpenChat();
  const insets = useSafeAreaInsets();

  function openContact(contactId: string) {
    const chat = chats.find((item) => item.contactId === contactId);
    if (chat) openChat(chat);
  }

  return (
    <FlatList
      data={sortedContacts}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={header}
      contentContainerStyle={{ paddingBottom: insets.bottom }}
      renderItem={({ item }) => (
        <ListRow title={item.name} subtitle={item.status} color={item.color} onPress={() => openContact(item.id)} />
      )}
    />
  );
}
