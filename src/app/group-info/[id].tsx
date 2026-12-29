import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { EmptyState } from '@/components/empty-state';
import { Header } from '@/components/header';
import { ListRow } from '@/components/list-row';
import { MenuRow } from '@/components/menu-row';
import { NotificationRow } from '@/components/notification-row';
import { ProfileTop } from '@/components/profile-top';
import { SectionTitle } from '@/components/section-title';
import { useApp } from '@/context/app-context';
import { contacts, me } from '@/data/contacts';
import { countLabel } from '@/utils/count-label';

// Screen 13: Group Info
export default function GroupInfoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, chats } = useApp();
  const group = chats.find((item) => item.id === id);

  if (!group) return <EmptyState text="Group not found" />;

  const members = [me, ...contacts].filter((person) => group.memberIds?.includes(person.id));

  return (
    <View style={styles.screen}>
      <Header title="Group Info" />
      <ScrollView>
        <ProfileTop title={group.title} subtitle={countLabel(members.length, 'member')} color={group.color} />

        <SectionTitle title="Info" />
        <MenuRow icon="info" title={group.description ?? ''} subtitle="Description" />
        <NotificationRow chat={group} />
        <MenuRow icon="photos" title="Shared Media" onPress={() => router.push(`/media/${group.id}`)} />

        <SectionTitle title="Members" />
        {members.map((person) => (
          <ListRow
            key={person.id}
            title={person.id === 'me' ? `${person.name} (you)` : person.name}
            subtitle={person.status}
            color={person.color}
            onPress={person.id === 'me' ? undefined : () => router.push(`/contact/${person.id}`)}>
            {person.id === group.adminId && (
              <AppText size={13} color={colors.accent}>
                admin
              </AppText>
            )}
          </ListRow>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1 } });
