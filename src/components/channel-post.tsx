import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { useApp } from '@/context/app-context';
import type { Message } from '@/types';

export function ChannelPost({ post }: { post: Message }) {
  const { colors, toggleReaction } = useApp();

  return (
    <View style={[styles.card, { backgroundColor: colors.bubbleIn }]}>
      {post.image && <Image source={post.image as number} style={styles.image} />}
      <View style={styles.body}>
        <AppText>{post.text}</AppText>

        <View style={styles.reactions}>
          {post.reactions?.map((reaction) => (
            <Pressable
              key={reaction.emoji}
              accessibilityRole="button"
              onPress={() => toggleReaction(post.id, reaction.emoji)}
              style={[
                styles.reaction,
                { backgroundColor: reaction.selected ? colors.accent : `${colors.accent}22` },
              ]}>
              <AppText size={14} color={reaction.selected ? '#FFFFFF' : colors.accent}>
                {reaction.emoji} {reaction.count}
              </AppText>
            </Pressable>
          ))}
        </View>

        <View style={styles.info}>
          <Icon name="views" color={colors.textSecondary} size={16} />
          <AppText size={12} color={colors.textSecondary}>
            {post.views ?? 1}
          </AppText>
          <AppText size={12} color={colors.textSecondary}>
            {post.time}
          </AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 8, marginVertical: 4, marginRight: 40, borderRadius: 16, overflow: 'hidden' },
  image: { width: '100%', aspectRatio: 1.3 },
  body: { padding: 11, gap: 8 },
  reactions: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  reaction: { borderRadius: 16, paddingHorizontal: 10, paddingVertical: 5 },
  info: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 5 },
});
