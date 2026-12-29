import { createContext, useContext, useState, type ReactNode } from 'react';

import { accentColors, getColors, type ThemeMode } from '@/constants/colors';
import { initialChats, initialMessages } from '@/data/chats';
import { countries } from '@/data/countries';
import type { Chat, Message } from '@/types';

function createMessage(chatId: string, senderId: string, text: string): Message {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return { id: `m-${now.getTime()}`, chatId, senderId, text, day: 'Today', time: `${hours}:${minutes}` };
}


function useAppState() {
  
  const [country, setCountry] = useState(countries[0]);
  const [phone, setPhone] = useState('');

 
  const [chats, setChats] = useState(initialChats);
  const [messages, setMessages] = useState(initialMessages);

 
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [accent, setAccent] = useState(accentColors[0]);
  const [textSize, setTextSize] = useState(16);

  function updateChat(chatId: string, changes: Partial<Chat>) {
    setChats((old) => old.map((chat) => (chat.id === chatId ? { ...chat, ...changes } : chat)));
  }

  function sendMessage(chatId: string, text: string) {
    setMessages((old) => [...old, createMessage(chatId, 'me', text)]);
    
    setChats((old) => [
      ...old.filter((chat) => chat.id === chatId),
      ...old.filter((chat) => chat.id !== chatId),
    ]);
  }

  function addChat(chat: Chat, note: string) {
    setChats((old) => [chat, ...old]);
    setMessages((old) => [...old, createMessage(chat.id, 'system', note)]);
  }

  
  function createGroup(title: string, contactIds: string[]) {
    const id = `group-${Date.now()}`;
    const memberIds = ['me', ...contactIds];
    addChat(
      { id, type: 'group', title, color: '#A695E7', memberIds, adminId: 'me', description: 'A new group.' },
      'You created the group',
    );
    return id;
  }

  function createChannel(title: string, description: string) {
    const id = `channel-${Date.now()}`;
    const link = `t.me/${id}`;
    addChat(
      { id, type: 'channel', title, color: '#6EC9CB', description, link, subscribers: 1, isMine: true },
      'Channel created',
    );
    return id;
  }

  function toggleReaction(messageId: string, emoji: string) {
    setMessages((old) =>
      old.map((message) => {
        if (message.id !== messageId) return message;
        const reactions = message.reactions?.map((reaction) => {
          if (reaction.emoji !== emoji) return reaction;
          const count = reaction.count + (reaction.selected ? -1 : 1);
          return { ...reaction, count, selected: !reaction.selected };
        });
        return { ...message, reactions };
      }),
    );
  }

  return {
    country, setCountry,
    phone, setPhone,
    chats, updateChat,
    messages, sendMessage,
    createGroup, createChannel,
    toggleReaction,
    themeMode, setThemeMode,
    accent, setAccent,
    textSize, setTextSize,
    colors: getColors(themeMode, accent),
  };
}

const AppContext = createContext<ReturnType<typeof useAppState> | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const state = useAppState();
  return <AppContext.Provider value={state}>{children}</AppContext.Provider>;
}

export function useApp() {
  const state = useContext(AppContext);
  if (!state) throw new Error('useApp must be used inside AppProvider');
  return state;
}
