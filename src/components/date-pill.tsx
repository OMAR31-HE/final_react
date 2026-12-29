import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';

// The small label in the middle of a chat: a date or a note.
export function DatePill({ text }: { text: string }) {
  return (
    <View style={styles.pill}>
      <AppText bold size={13} color="#FFFFFF">
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'center',
    backgroundColor: '#4A6A80B3',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginVertical: 8,
  },
});
