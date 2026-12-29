import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Header } from '@/components/header';
import { Icon } from '@/components/icon';
import { MessageBubble } from '@/components/message-bubble';
import { SectionTitle } from '@/components/section-title';
import { accentColors, type ThemeMode } from '@/constants/colors';
import { useApp } from '@/context/app-context';
import type { Message } from '@/types';

const themes: { label: string; mode: ThemeMode }[] = [
  { label: 'Light', mode: 'light' },
  { label: 'Dark', mode: 'dark' },
];

const textSizes = [
  { label: 'Small', size: 14 },
  { label: 'Normal', size: 16 },
  { label: 'Large', size: 18 },
  { label: 'Huge', size: 20 },
];

const previewMessages: Message[] = [
  { id: 'a', chatId: 'preview', senderId: 'dana', text: 'How does it look now?', day: 'Today', time: '10:00' },
  { id: 'b', chatId: 'preview', senderId: 'me', text: 'Much better!', day: 'Today', time: '10:01', read: true },
];

// Screen 20: Chat Appearance
export default function AppearanceScreen() {
  const { colors, themeMode, setThemeMode, accent, setAccent, textSize, setTextSize } = useApp();

  return (
    <View style={styles.screen}>
      <Header title="Chat Appearance" />
      <ScrollView>
        <SectionTitle title="Preview" />
        <View style={[styles.preview, { backgroundColor: colors.chatBackground }]}>
          {previewMessages.map((message) => (
            <MessageBubble key={message.id} message={message} showSender />
          ))}
        </View>

        <SectionTitle title="Theme" />
        <View style={styles.row}>
          {themes.map(({ label, mode }) => (
            <Option key={mode} label={label} selected={mode === themeMode} onPress={() => setThemeMode(mode)} />
          ))}
        </View>

        <SectionTitle title="Accent color" />
        <View style={styles.row}>
          {accentColors.map((color, index) => (
            <Pressable
              key={color}
              accessibilityRole="button"
              accessibilityLabel={`Accent color ${index + 1}`}
              onPress={() => setAccent(color)}
              style={[styles.color, { backgroundColor: color }]}>
              {color === accent && <Icon name="check" color="#FFFFFF" />}
            </Pressable>
          ))}
        </View>

        <SectionTitle title="Text size" />
        <View style={styles.row}>
          {textSizes.map(({ label, size }) => (
            <Option key={size} label={label} selected={size === textSize} onPress={() => setTextSize(size)} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

type OptionProps = { label: string; selected: boolean; onPress: () => void };

function Option({ label, selected, onPress }: OptionProps) {
  const { colors } = useApp();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.option,
        { borderColor: colors.border },
        selected && { backgroundColor: colors.accent, borderColor: colors.accent },
      ]}>
      <AppText size={15} color={selected ? '#FFFFFF' : colors.text}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  preview: { paddingVertical: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingHorizontal: 16 },
  color: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  option: { borderWidth: 1, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 9 },
});
