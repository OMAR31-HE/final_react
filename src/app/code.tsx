import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { CodeInput } from '@/components/code-input';
import { useApp } from '@/context/app-context';

const DEMO_CODE = '12345';

// Screen 3: Verification Code
export default function CodeScreen() {
  const { colors, country, phone } = useApp();
  const [code, setCode] = useState('');

  // The code is checked as soon as all the digits are typed.
  const hasError = code.length === DEMO_CODE.length && code !== DEMO_CODE;

  function changeCode(newCode: string) {
    setCode(newCode);
    if (newCode === DEMO_CODE) {
      // Close the sign-in screens so the back button does not return to them.
      router.dismissAll();
      router.replace('/chats');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={[styles.title, { color: colors.text }]}>Enter code</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        We sent a code to{'\n'}
        <Text style={{ color: colors.text }}>
          {country.dialCode} {phone}
        </Text>
      </Text>

      <CodeInput value={code} onChange={changeCode} hasError={hasError} />

      {hasError && (
        <Text style={[styles.message, { color: colors.danger }]}>Wrong code. Please try again.</Text>
      )}

      <Pressable accessibilityRole="button" hitSlop={10} onPress={() => router.back()}>
        <Text style={[styles.link, { color: colors.accent }]}>Edit phone number</Text>
      </Pressable>
      <Text style={[styles.message, { color: colors.textSecondary }]}>Demo code: {DEMO_CODE}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 20, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '600' },
  subtitle: { fontSize: 15, lineHeight: 22, textAlign: 'center' },
  message: { fontSize: 14 },
  link: { fontSize: 16, fontWeight: '500' },
});
