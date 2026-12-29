import { Switch } from 'react-native';

import { MenuRow } from '@/components/menu-row';
import { useApp } from '@/context/app-context';
import type { Chat } from '@/types';

// Turning notifications off mutes the chat, also in the chat list.
export function NotificationRow({ chat }: { chat: Chat }) {
  const { colors, updateChat } = useApp();

  return (
    <MenuRow icon={chat.muted ? 'muted' : 'bell'} title="Notifications" subtitle={chat.muted ? 'Off' : 'On'}>
      <Switch
        accessibilityLabel="Notifications"
        value={!chat.muted}
        onValueChange={(isOn) => updateChat(chat.id, { muted: !isOn })}
        trackColor={{ true: colors.accent, false: colors.border }}
        thumbColor="#FFFFFF"
      />
    </MenuRow>
  );
}
