import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Header } from '@/components/header';
import { MenuRow } from '@/components/menu-row';
import { ProfileTop } from '@/components/profile-top';
import { SectionTitle } from '@/components/section-title';
import { useApp } from '@/context/app-context';
import { me } from '@/data/contacts';

// Screen 19: Settings
export default function SettingsScreen() {
  const { country, phone, themeMode } = useApp();

  // Show the number from sign-in, or the sample number if there is none.
  const myPhone = phone ? `${country.dialCode} ${phone}` : me.phone;

  return (
    <View style={styles.screen}>
      <Header title="Settings" />
      <ScrollView>
        <ProfileTop title={me.name} subtitle={me.status} color={me.color} />

        <SectionTitle title="Account" />
        <MenuRow icon="phone" title={myPhone} subtitle="Phone number" />
        <MenuRow icon="username" title={me.username} subtitle="Username" />

        <SectionTitle title="Settings" />
        <MenuRow
          icon="palette"
          title="Chat Appearance"
          subtitle={themeMode === 'dark' ? 'Dark theme' : 'Light theme'}
          onPress={() => router.push('/appearance')}
        />

        <SectionTitle title="About" />
        <MenuRow icon="info" title="Telegram UI clone" subtitle="University project, version 1.0.0" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1 } });
