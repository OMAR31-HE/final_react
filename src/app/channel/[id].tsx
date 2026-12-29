import { router, useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { Avatar } from '@/components/avatar';
import { ChannelPost } from '@/components/channel-post';
import { Composer } from '@/components/composer';
import { EmptyState } from '@/components/empty-state';
import { Header } from '@/components/header';
import { MessageList } from '@/components/message-list';
import { useApp } from '@/context/app-context';
import { countLabel } from '@/utils/count-label';

// Screen 16: Channel Feed
export default function ChannelScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, chats, updateChat } = useApp();
  const insets = useSafeAreaInsets();
  const channel = chats.find((item) => item.id === id);

  if (!channel) return <EmptyState text="Channel not found" />;

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <Header
        title={channel.title}
        subtitle={countLabel(channel.subscribers ?? 0, 'subscriber')}
        avatar={<Avatar title={channel.title} color={channel.color} image={channel.image} size={40} />}
        onPressTitle={() => router.push(`/channel-info/${channel.id}`)}
      />
      <MessageList chatId={channel.id} renderMessage={(message) => <ChannelPost post={message} />} />

      {/* Only the owner can write. Other people can mute the channel. */}
      {channel.isMine ? (
        <Composer chatId={channel.id} />
      ) : (
        <Pressable
          accessibilityRole="button"
          onPress={() => updateChat(channel.id, { muted: !channel.muted })}
          style={[styles.mute, { paddingBottom: insets.bottom + 14 }]}>
          <AppText bold color={colors.accent}>
            {channel.muted ? 'Unmute' : 'Mute'}
          </AppText>
        </Pressable>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  mute: { alignItems: 'center', paddingTop: 14 },
});
