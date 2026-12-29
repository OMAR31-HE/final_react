import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { PrimaryButton } from '@/components/primary-button';
import { useApp } from '@/context/app-context';

// Screen 1: Welcome
export default function WelcomeScreen() {
  const { colors } = useApp();

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.center}>
        <View style={[styles.logo, { backgroundColor: colors.accent }]}>
          <View style={styles.plane}>
            <Icon name="send" color="#FFFFFF" size={64} />
          </View>
        </View>
        <Text style={[styles.title, { color: colors.text }]}>Telegram</Text>
        <Text style={[styles.intro, { color: colors.textSecondary }]}>
          Fast and simple messaging.{'\n'}Chat with friends, groups and channels.
        </Text>
      </View>

      <PrimaryButton title="Start Messaging" onPress={() => router.push('/phone')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 24 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: {
    width: 128,
    height: 128,
    borderRadius: 64,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  plane: { transform: [{ rotate: '-25deg' }], marginLeft: 6 },
  title: { fontSize: 28, fontWeight: '600', marginBottom: 10 },
  intro: { fontSize: 16, lineHeight: 23, textAlign: 'center' },
});
