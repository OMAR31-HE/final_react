import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { EmptyState } from '@/components/empty-state';
import { Header } from '@/components/header';
import { IconButton } from '@/components/icon-button';
import { getPerson } from '@/data/contacts';
import { photos } from '@/data/media';

// Screen 11: Media Viewer
export default function PhotoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [photoId, setPhotoId] = useState(id);
  const photo = photos.find((item) => item.id === photoId);

  if (!photo) return <EmptyState text="Photo not found" />;

  // Move only between the photos of the same conversation.
  const gallery = photos.filter((item) => item.chatId === photo.chatId);
  const index = gallery.indexOf(photo);

  return (
    <View style={styles.screen}>
      <Header title={getPerson(photo.senderId)?.name} subtitle={photo.date} color="#000000" />
      <Image source={photo.image as number} contentFit="contain" style={styles.image} />

      <SafeAreaView edges={['bottom']}>
        {photo.caption && (
          <AppText color="#FFFFFF" style={styles.caption}>
            {photo.caption}
          </AppText>
        )}
        <View style={styles.controls}>
          <IconButton
            icon="previous"
            label="Previous photo"
            disabled={index === 0}
            onPress={() => setPhotoId(gallery[index - 1].id)}
          />
          <AppText color="#FFFFFF">
            {index + 1} of {gallery.length}
          </AppText>
          <IconButton
            icon="next"
            label="Next photo"
            disabled={index === gallery.length - 1}
            onPress={() => setPhotoId(gallery[index + 1].id)}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000000' },
  image: { flex: 1 },
  caption: { textAlign: 'center', padding: 14 },
  controls: { height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
});
