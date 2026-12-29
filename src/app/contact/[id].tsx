import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/empty-state';
import { Header } from '@/components/header';
import { MenuRow } from '@/components/menu-row';
import { NotificationRow } from '@/components/notification-row';
import { ProfileTop } from '@/components/profile-top';
import { SectionTitle } from '@/components/section-title';
import { useApp } from '@/context/app-context';
import { contacts } from '@/data/contacts';

// Screen 9: Contact Profile
export default function ContactScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { chats } = useApp();
  const contact = contacts.find((item) => item.id === id);
  const chat = chats.find((item) => item.contactId === id);

  if (!contact || !chat) return <EmptyState text="Contact not found" />;

  return (
    <View style={styles.screen}>
      <Header title="Info" />
      <ScrollView>
        <ProfileTop title={contact.name} subtitle={contact.status} color={contact.color} />

        <SectionTitle title="Info" />
        <MenuRow icon="phone" title={contact.phone} subtitle="Mobile" />
        <MenuRow icon="username" title={contact.username} subtitle="Username" />
        <NotificationRow chat={chat} />

        <SectionTitle title="Actions" />
        {/* dismissTo goes back to the chat if it is already open. */}
        <MenuRow icon="chat" title="Send Message" onPress={() => router.dismissTo(`/private/${chat.id}`)} />
        <MenuRow icon="photos" title="Shared Media" onPress={() => router.push(`/media/${chat.id}`)} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1 } });
