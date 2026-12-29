import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { EmptyState } from '@/components/empty-state';
import { Header } from '@/components/header';
import { MenuRow } from '@/components/menu-row';
import { useApp } from '@/context/app-context';
import { photos, sharedFiles, sharedLinks } from '@/data/media';

const tabs = ['Media', 'Files', 'Links'] as const;

// Screen 10: Shared Media
export default function SharedMediaScreen() {
  const { chatId } = useLocalSearchParams<{ chatId: string }>();
  const { colors, chats } = useApp();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>('Media');
  const chat = chats.find((item) => item.id === chatId);

  return (
    <View style={styles.screen}>
      <Header title="Shared Media" subtitle={chat?.title} />

      <View style={[styles.tabs, { borderColor: colors.border }]}>
        {tabs.map((tab) => {
          const isActive = tab === activeTab;
          return (
            <Pressable
              key={tab}
              accessibilityRole="tab"
              onPress={() => setActiveTab(tab)}
              style={[styles.tab, isActive && { borderBottomColor: colors.accent }]}>
              <AppText bold size={15} color={isActive ? colors.accent : colors.textSecondary}>
                {tab}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      {activeTab === 'Media' && <PhotoGrid chatId={chatId} />}
      {activeTab === 'Files' && <FileList chatId={chatId} />}
      {activeTab === 'Links' && <LinkList chatId={chatId} />}
    </View>
  );
}

function PhotoGrid({ chatId }: { chatId: string }) {
  const chatPhotos = photos.filter((photo) => photo.chatId === chatId);
  if (chatPhotos.length === 0) return <EmptyState text="No media yet" />;

  return (
    <FlatList
      data={chatPhotos}
      numColumns={3}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={item.caption ?? 'Photo'}
          onPress={() => router.push(`/photo/${item.id}`)}
          style={styles.thumbnail}>
          <Image source={item.image as number} style={styles.image} />
        </Pressable>
      )}
    />
  );
}

function FileList({ chatId }: { chatId: string }) {
  const chatFiles = sharedFiles.filter((file) => file.chatId === chatId);
  if (chatFiles.length === 0) return <EmptyState text="No files yet" />;

  return (
    <FlatList
      data={chatFiles}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MenuRow icon="file" title={item.name} subtitle={`${item.size}, ${item.date}`} />}
    />
  );
}

function LinkList({ chatId }: { chatId: string }) {
  const { colors } = useApp();
  const chatLinks = sharedLinks.filter((link) => link.chatId === chatId);
  if (chatLinks.length === 0) return <EmptyState text="No links yet" />;

  return (
    <FlatList
      data={chatLinks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={[styles.link, { borderColor: colors.accent }]}>
          <AppText bold>{item.title}</AppText>
          <AppText size={14} color={colors.textSecondary}>
            {item.description}
          </AppText>
          <AppText size={14} color={colors.accent}>
            {item.url}
          </AppText>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  tabs: { flexDirection: 'row', borderBottomWidth: 1 },
  tab: { flex: 1, height: 48, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 3, borderBottomColor: 'transparent' },
  thumbnail: { width: '33.33%', aspectRatio: 1, padding: 1 },
  image: { flex: 1 },
  link: { margin: 16, marginBottom: 0, paddingLeft: 12, borderLeftWidth: 3, gap: 3 },
});
