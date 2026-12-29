import { router } from 'expo-router';

import { useApp } from '@/context/app-context';
import type { Chat } from '@/types';

export function useOpenChat() {
  const { updateChat } = useApp();

  return (chat: Chat) => {
    updateChat(chat.id, { unread: 0 });
    if (chat.type === 'private') router.push(`/private/${chat.id}`);
    if (chat.type === 'group') router.push(`/group/${chat.id}`);
    if (chat.type === 'channel') router.push(`/channel/${chat.id}`);
  };
}
