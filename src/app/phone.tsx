import { router } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CountryPicker } from '@/components/country-picker';
import { Icon } from '@/components/icon';
import { PrimaryButton } from '@/components/primary-button';
import { useApp } from '@/context/app-context';
import type { Country } from '@/types';

const MIN_PHONE_LENGTH = 7;

// Screen 2: Phone Number
export default function PhoneScreen() {
  const { colors, country, setCountry, phone, setPhone } = useApp();
  const [pickerOpen, setPickerOpen] = useState(false);
  const headerHeight = useHeaderHeight();

  function selectCountry(newCountry: Country) {
    setCountry(newCountry);
    setPickerOpen(false);
  }

  return (
    <KeyboardAvoidingView behavior="padding" keyboardVerticalOffset={headerHeight} style={styles.flex}>
      <SafeAreaView edges={['bottom']} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={[styles.title, { color: colors.text }]}>Your phone number</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Please confirm your country code and enter your phone number.
          </Text>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Choose a country"
            onPress={() => setPickerOpen(true)}
            style={[styles.field, { borderColor: colors.border }]}>
            <Text style={styles.flag}>{country.flag}</Text>
            <Text style={[styles.fieldText, styles.flex, { color: colors.text }]}>{country.name}</Text>
            <Icon name="arrowDown" color={colors.textSecondary} />
          </Pressable>

          <View style={[styles.field, { borderColor: colors.accent }]}>
            <Text style={[styles.fieldText, { color: colors.text }]}>{country.dialCode}</Text>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <TextInput
              autoFocus
              keyboardType="phone-pad"
              maxLength={12}
              placeholder="Phone number"
              placeholderTextColor={colors.textSecondary}
              value={phone}
              onChangeText={(text) => setPhone(text.replace(/\D/g, ''))}
              style={[styles.fieldText, styles.input, { color: colors.text }]}
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <PrimaryButton
            title="Continue"
            disabled={phone.length < MIN_PHONE_LENGTH}
            onPress={() => router.push('/code')}
          />
        </View>
      </SafeAreaView>

      <CountryPicker
        visible={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={selectCountry}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 24, gap: 18 },
  title: { fontSize: 24, fontWeight: '600', textAlign: 'center' },
  subtitle: { fontSize: 15, lineHeight: 21, textAlign: 'center', marginBottom: 12 },
  field: {
    height: 56,
    borderWidth: 1.5,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
  },
  flag: { fontSize: 22 },
  fieldText: { fontSize: 17 },
  divider: { width: 1, height: 26 },
  input: { flex: 1, minWidth: 0, height: '100%' },
  footer: { padding: 24, paddingTop: 8 },
});
