import { StyleSheet, View } from 'react-native';

import { ContactList } from '@/components/contact-list';
import { Header } from '@/components/header';

// Screen 6: Contacts
export default function ContactsScreen() {
  return (
    <View style={styles.screen}>
      <Header title="Contacts" />
      <ContactList />
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1 } });
