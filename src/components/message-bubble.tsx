import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Avatar } from '@/components/avatar';
import { Icon } from '@/components/icon';
import { useApp } from '@/context/app-context';
import { getPerson } from '@/data/contacts';
import type { Message } from '@/types';

type Props = {
  message: Message;
  showSender?: boolean; 
};

export function MessageBubble({ message, showSender = false }: Props) {
  const { colors } = useApp();
  const isMine = message.senderId === 'me';
  const sender = showSender && !isMine ? getPerson(message.senderId) : undefined;
  const timeColor = isMine ? colors.bubbleOutTime : colors.textSecondary;

  return (
    <View style={[styles.row, isMine && styles.rowMine]}>
      {sender && <Avatar title={sender.name} color={sender.color} size={34} />}
      <View
        style={[
          styles.bubble,
          isMine
            ? { backgroundColor: colors.bubbleOut, borderBottomRightRadius: 4 }
            : { backgroundColor: colors.bubbleIn, borderBottomLeftRadius: 4 },
        ]}>
        {sender && (
          <AppText bold size={14} color={sender.color}>
            {sender.name}
          </AppText>
        )}
        <View style={styles.content}>
          <AppText style={styles.text}>{message.text}</AppText>
          <View style={styles.time}>
            <AppText size={12} color={timeColor}>
              {message.time}
            </AppText>
            {isMine && <Icon name={message.read ? 'checkDouble' : 'check'} color={timeColor} size={16} />}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, paddingHorizontal: 8, marginVertical: 3 },
  rowMine: { justifyContent: 'flex-end' },
  bubble: { maxWidth: '80%', borderRadius: 16, paddingHorizontal: 11, paddingVertical: 6 },
  
  content: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'flex-end', columnGap: 8 },
  text: { flexGrow: 1, flexShrink: 1 },
  time: { flexDirection: 'row', alignItems: 'center', gap: 3 },
});
