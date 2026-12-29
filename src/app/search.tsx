import { useState } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/empty-state';
import { Header } from '@/components/header';
import { ListRow } from '@/components/list-row';
import { SearchInput } from '@/components/search-input';
import { SectionTitle } from '@/components/section-title';
import { useApp } from '@/context/app-context';
import { useOpenChat } from '@/hooks/use-open-chat';
import type { Chat } from '@/types';

type Result = { id: string; chat: Chat; text: string };

const typeNames = { private: 'Private chat', group: 'Group', channel: 'Channel' };

// Screen 5: Global Search
export default function SearchScreen() {
  const { chats, messages } = useApp();
  const openChat = useOpenChat();
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();

  const chatResults: Result[] = chats
    .filter((chat) => chat.title.toLowerCase().includes(search))
    .map((chat) => ({ id: chat.id, chat, text: typeNames[chat.type] }));

  const messageResults: Result[] = messages
    .filter((message) => message.text.toLowerCase().includes(search))
    .flatMap((message) => {
      const chat = chats.find((item) => item.id === message.chatId);
      return chat ? [{ id: message.id, chat, text: message.text }] : [];
    });

  // Groups without results are not shown.
  const sections = [
    { title: 'Chats', data: chatResults },
    { title: 'Messages', data: messageResults },
  ].filter((section) => section.data.length > 0);

  return (
    <View style={styles.screen}>
      <Header>
        <SearchInput autoFocus value={query} onChange={setQuery} placeholder="Search" color="#FFFFFF" />
      </Header>

      {search === '' && <EmptyState text="Search for chats and messages" />}
      {search !== '' && sections.length === 0 && <EmptyState text="No results" />}
      {search !== '' && sections.length > 0 && (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          stickySectionHeadersEnabled={false}
          renderSectionHeader={({ section }) => <SectionTitle title={section.title} />}
          renderItem={({ item }) => (
            <ListRow
              title={item.chat.title}
              subtitle={item.text}
              color={item.chat.color}
              image={item.chat.image}
              onPress={() => openChat(item.chat)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1 } });
