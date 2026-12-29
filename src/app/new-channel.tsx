import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DetailsForm } from '@/components/details-form';
import { Header } from '@/components/header';
import { PrimaryButton } from '@/components/primary-button';
import { useApp } from '@/context/app-context';

// Screen 18: New Channel
export default function NewChannelScreen() {
  const { colors, createChannel } = useApp();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  function create() {
    const channelId = createChannel(name.trim(), description.trim());
    // Close the "new channel" screens, then open the channel above the chat list.
    router.dismissAll();
    router.push(`/channel/${channelId}`);
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <Header title="New Channel" />
      <ScrollView keyboardShouldPersistTaps="handled">
        <DetailsForm placeholder="Channel name" name={name} onChangeName={setName}>
          <TextInput
            multiline
            maxLength={150}
            placeholder="Description"
            placeholderTextColor={colors.textSecondary}
            value={description}
            onChangeText={setDescription}
            style={[styles.description, { color: colors.text, borderColor: colors.border }]}
          />
        </DetailsForm>
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <PrimaryButton title="Create Channel" disabled={name.trim() === ''} onPress={create} />
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  description: { minHeight: 48, fontSize: 16, borderBottomWidth: 1, paddingVertical: 10 },
  footer: { padding: 16 },
});
