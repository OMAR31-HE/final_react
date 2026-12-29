import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ContactList } from '@/components/contact-list';
import { Header } from '@/components/header';
import { MenuRow } from '@/components/menu-row';
import { SectionTitle } from '@/components/section-title';

// Screen 7: New Message
export default function NewMessageScreen() {
  return (
    <View style={styles.screen}>
      <Header title="New Message" />
      <ContactList
        header={
          <View>
            <MenuRow icon="group" title="New Group" onPress={() => router.push('/new-group')} />
            <MenuRow icon="channel" title="New Channel" onPress={() => router.push('/new-channel')} />
            <SectionTitle title="Contacts" />
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1 } });
