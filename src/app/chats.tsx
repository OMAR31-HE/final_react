import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChatRow } from '@/components/chat-row';
import { Header } from '@/components/header';
import { Icon } from '@/components/icon';
import { IconButton } from '@/components/icon-button';
import { useApp } from '@/context/app-context';
import { useOpenChat } from '@/hooks/use-open-chat';

// Screen 4: Chat List
export default function ChatsScreen() {
  const { colors, chats, messages } = useApp();
  const openChat = useOpenChat();
  const insets = useSafeAreaInsets();

  // Pinned chats come first.
  const sortedChats = [...chats.filter((chat) => chat.pinned), ...chats.filter((chat) => !chat.pinned)];

  // Add the last message to each chat, and skip the chats that are still empty.
  const rows = sortedChats.flatMap((chat) => {
    const lastMessage = messages.findLast((message) => message.chatId === chat.id);
    return lastMessage ? [{ chat, lastMessage }] : [];
  });

  return (
    <View style={styles.screen}>
      <Header title="Telegram" showBack={false}>
        <IconButton icon="search" label="Search" onPress={() => router.push('/search')} />
        <IconButton icon="contacts" label="Contacts" onPress={() => router.push('/contacts')} />
        <IconButton icon="settings" label="Settings" onPress={() => router.push('/settings')} />
      </Header>

      <FlatList
        data={rows}
        keyExtractor={(row) => row.chat.id}
        contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
        renderItem={({ item }) => (
          <ChatRow chat={item.chat} lastMessage={item.lastMessage} onPress={() => openChat(item.chat)} />
        )}
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="New message"
        onPress={() => router.push('/new-message')}
        style={[styles.compose, { backgroundColor: colors.accent, bottom: insets.bottom + 18 }]}>
        <Icon name="edit" color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  compose: {
    position: 'absolute',
    right: 18,
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
});
