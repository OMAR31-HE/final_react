import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton } from '@/components/icon-button';
import { useApp } from '@/context/app-context';

// The message field at the bottom of a chat.
export function Composer({ chatId }: { chatId: string }) {
  const { colors, textSize, sendMessage } = useApp();
  const insets = useSafeAreaInsets();
  const [text, setText] = useState('');
  const trimmedText = text.trim();

  function send() {
    sendMessage(chatId, trimmedText);
    setText('');
  }

  return (
    <View style={[styles.row, { backgroundColor: colors.background, paddingBottom: insets.bottom }]}>
      <TextInput
        multiline
        placeholder="Message"
        placeholderTextColor={colors.textSecondary}
        value={text}
        onChangeText={setText}
        style={[styles.input, { color: colors.text, fontSize: textSize }]}
      />
      <IconButton icon="send" label="Send" color={colors.accent} disabled={!trimmedText} onPress={send} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 6 },
  input: { flex: 1, minWidth: 0, minHeight: 48, maxHeight: 120, paddingHorizontal: 12, paddingVertical: 12 },
});
