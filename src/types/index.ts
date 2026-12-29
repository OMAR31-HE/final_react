import type { ImageSourcePropType } from 'react-native';

export type Country = {
  name: string;
  dialCode: string;
  flag: string;
};

export type Contact = {
  id: string;
  name: string;
  username: string;
  phone: string;
  status: string;
  color: string; // avatar background
};

// One type for private chats, groups and channels.
export type Chat = {
  id: string;
  type: 'private' | 'group' | 'channel';
  title: string;
  color: string;
  image?: ImageSourcePropType;
  pinned?: boolean;
  muted?: boolean;
  unread?: number;
  contactId?: string; // private chats only
  memberIds?: string[]; // groups only
  adminId?: string; // groups only
  description?: string; // groups and channels
  link?: string; // channels only
  subscribers?: number; // channels only
  isMine?: boolean; // channels created by the user
};

export type Reaction = {
  emoji: string;
  count: number;
  selected?: boolean; // true when the user picked this reaction
};

export type Message = {
  id: string;
  chatId: string;
  senderId: string; // 'me', a contact id, a channel id, or 'system' for notes
  text: string;
  day: string; // for example "Today"
  time: string; // for example "14:32"
  read?: boolean;
  image?: ImageSourcePropType;
  views?: number; // channel posts only
  reactions?: Reaction[]; // channel posts only
};

export type Photo = {
  id: string;
  chatId: string;
  senderId: string;
  image: ImageSourcePropType;
  date: string;
  caption?: string;
};

export type SharedFile = {
  id: string;
  chatId: string;
  name: string;
  size: string;
  date: string;
};

export type SharedLink = {
  id: string;
  chatId: string;
  title: string;
  url: string;
  description: string;
};
