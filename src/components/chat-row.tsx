import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Avatar } from '@/components/avatar';
import { Icon } from '@/components/icon';
import { useApp } from '@/context/app-context';
import { getPerson } from '@/data/contacts';
import type { Chat, Message } from '@/types';

type Props = {
  chat: Chat;
  lastMessage: Message;
  onPress: () => void;
};

export function ChatRow({ chat, lastMessage, onPress }: Props) {
  const { colors } = useApp();
  const isMyMessage = lastMessage.senderId === 'me';

  // In groups the preview starts with the name of the sender.
  let preview = lastMessage.text;
  if (chat.type === 'group' && lastMessage.senderId !== 'system') {
    const sender = isMyMessage ? 'You' : getPerson(lastMessage.senderId)?.name.split(' ')[0];
    preview = `${sender}: ${preview}`;
  }

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.border }]}>
      <Avatar title={chat.title} color={chat.color} image={chat.image} size={54} />
      <View style={[styles.content, { borderColor: colors.border }]}>
        <View style={styles.line}>
          <AppText bold numberOfLines={1} style={styles.shrink}>
            {chat.title}
          </AppText>
          {chat.muted && <Icon name="muted" color={colors.textSecondary} size={16} />}
          <View style={styles.space} />
          {isMyMessage && (
            <Icon name={lastMessage.read ? 'checkDouble' : 'check'} color={colors.accent} size={16} />
          )}
          <AppText size={13} color={colors.textSecondary}>
            {lastMessage.day === 'Today' ? lastMessage.time : lastMessage.day}
          </AppText>
        </View>

        <View style={styles.line}>
          <AppText size={15} color={colors.textSecondary} numberOfLines={1} style={styles.preview}>
            {preview}
          </AppText>
          {!!chat.unread && (
            <View style={[styles.badge, { backgroundColor: chat.muted ? colors.textSecondary : colors.accent }]}>
              <AppText bold size={12} color="#FFFFFF">
                {chat.unread}
              </AppText>
            </View>
          )}
          {chat.pinned && !chat.unread && <Icon name="pin" color={colors.textSecondary} size={18} />}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingLeft: 12 },
  content: { flex: 1, minHeight: 74, justifyContent: 'center', gap: 5, paddingRight: 14, borderBottomWidth: StyleSheet.hairlineWidth },
  line: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  shrink: { flexShrink: 1 },
  space: { flex: 1 },
  preview: { flex: 1 },
  badge: { minWidth: 23, height: 23, borderRadius: 12, paddingHorizontal: 6, alignItems: 'center', justifyContent: 'center' },
});
