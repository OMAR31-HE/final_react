import { router, useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView, StyleSheet } from 'react-native';

import { Avatar } from '@/components/avatar';
import { Composer } from '@/components/composer';
import { EmptyState } from '@/components/empty-state';
import { Header } from '@/components/header';
import { MessageBubble } from '@/components/message-bubble';
import { MessageList } from '@/components/message-list';
import { useApp } from '@/context/app-context';
import { contacts } from '@/data/contacts';

// Screen 8: Private Chat
export default function PrivateChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { chats } = useApp();
  const chat = chats.find((item) => item.id === id);
  const contact = contacts.find((item) => item.id === chat?.contactId);

  if (!chat || !contact) return <EmptyState text="Chat not found" />;

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <Header
        title={contact.name}
        subtitle={contact.status}
        avatar={<Avatar title={contact.name} color={contact.color} size={40} />}
        onPressTitle={() => router.push(`/contact/${contact.id}`)}
      />
      <MessageList chatId={chat.id} renderMessage={(message) => <MessageBubble message={message} />} />
      <Composer chatId={chat.id} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1 } });
