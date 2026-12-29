import { router, useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView, StyleSheet } from 'react-native';

import { Avatar } from '@/components/avatar';
import { Composer } from '@/components/composer';
import { EmptyState } from '@/components/empty-state';
import { Header } from '@/components/header';
import { MessageBubble } from '@/components/message-bubble';
import { MessageList } from '@/components/message-list';
import { useApp } from '@/context/app-context';
import { countLabel } from '@/utils/count-label';

// Screen 12: Group Chat
export default function GroupChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { chats } = useApp();
  const group = chats.find((item) => item.id === id);

  if (!group) return <EmptyState text="Group not found" />;

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <Header
        title={group.title}
        subtitle={countLabel(group.memberIds?.length ?? 0, 'member')}
        avatar={<Avatar title={group.title} color={group.color} size={40} />}
        onPressTitle={() => router.push(`/group-info/${group.id}`)}
      />
      <MessageList chatId={group.id} renderMessage={(message) => <MessageBubble message={message} showSender />} />
      <Composer chatId={group.id} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1 } });
