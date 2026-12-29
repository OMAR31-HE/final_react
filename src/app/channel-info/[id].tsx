import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/empty-state';
import { Header } from '@/components/header';
import { MenuRow } from '@/components/menu-row';
import { NotificationRow } from '@/components/notification-row';
import { ProfileTop } from '@/components/profile-top';
import { SectionTitle } from '@/components/section-title';
import { useApp } from '@/context/app-context';
import { countLabel } from '@/utils/count-label';

// Screen 17: Channel Info
export default function ChannelInfoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { chats } = useApp();
  const channel = chats.find((item) => item.id === id);

  if (!channel) return <EmptyState text="Channel not found" />;

  return (
    <View style={styles.screen}>
      <Header title="Channel Info" />
      <ScrollView>
        <ProfileTop
          title={channel.title}
          subtitle={countLabel(channel.subscribers ?? 0, 'subscriber')}
          color={channel.color}
          image={channel.image}
        />

        <SectionTitle title="Info" />
        <MenuRow icon="info" title={channel.description || 'No description'} subtitle="Description" />
        <MenuRow icon="link" title={channel.link ?? ''} subtitle="Public link" />
        <NotificationRow chat={channel} />

        <SectionTitle title="Actions" />
        <MenuRow icon="channel" title="Back to Channel" onPress={() => router.dismissTo(`/channel/${channel.id}`)} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1 } });
