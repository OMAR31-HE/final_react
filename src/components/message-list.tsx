import type { ReactElement } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { DatePill } from '@/components/date-pill';
import { EmptyState } from '@/components/empty-state';
import { useApp } from '@/context/app-context';
import type { Message } from '@/types';

type Props = {
  chatId: string;
  renderMessage: (message: Message) => ReactElement;
};


export function MessageList({ chatId, renderMessage }: Props) {
  const { colors, messages } = useApp();

 
  const newestFirst = messages.filter((message) => message.chatId === chatId).reverse();

  function renderItem({ item, index }: { item: Message; index: number }) {
    const olderMessage = newestFirst[index + 1];
    const isNewDay = item.day !== olderMessage?.day;

    return (
      <View>
        {isNewDay && <DatePill text={item.day} />}
        {item.senderId === 'system' ? <DatePill text={item.text} /> : renderMessage(item)}
      </View>
    );
  }

  return (
    <View style={[styles.list, { backgroundColor: colors.chatBackground }]}>
      {newestFirst.length === 0 ? (
        <EmptyState text="No messages here yet" />
      ) : (
        <FlatList
          inverted
          data={newestFirst}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { flex: 1 },
  content: { paddingVertical: 8 },
});
