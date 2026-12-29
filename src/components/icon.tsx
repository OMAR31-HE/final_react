import { SymbolView, type SymbolViewProps } from 'expo-symbols';

// Each icon has an iOS name and an Android/web name.
const icons = {
  send: { ios: 'paperplane.fill', android: 'send', web: 'send' },
  arrowDown: { ios: 'chevron.down', android: 'keyboard_arrow_down', web: 'keyboard_arrow_down' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
  back: { ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' },
  previous: { ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' },
  next: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  contacts: { ios: 'person.2', android: 'group', web: 'group' },
  person: { ios: 'person', android: 'person', web: 'person' },
  settings: { ios: 'gearshape', android: 'settings', web: 'settings' },
  edit: { ios: 'pencil', android: 'edit', web: 'edit' },
  pin: { ios: 'pin.fill', android: 'keep', web: 'keep' },
  muted: { ios: 'bell.slash', android: 'notifications_off', web: 'notifications_off' },
  bell: { ios: 'bell', android: 'notifications', web: 'notifications' },
  checkDouble: { ios: 'checkmark.circle', android: 'done_all', web: 'done_all' },
  group: { ios: 'person.3', android: 'group_add', web: 'group_add' },
  channel: { ios: 'megaphone', android: 'campaign', web: 'campaign' },
  chat: { ios: 'bubble.left', android: 'chat', web: 'chat' },
  photos: { ios: 'photo.on.rectangle', android: 'photo_library', web: 'photo_library' },
  camera: { ios: 'camera', android: 'photo_camera', web: 'photo_camera' },
  views: { ios: 'eye', android: 'visibility', web: 'visibility' },
  file: { ios: 'doc', android: 'description', web: 'description' },
  link: { ios: 'link', android: 'link', web: 'link' },
  phone: { ios: 'phone', android: 'call', web: 'call' },
  username: { ios: 'at', android: 'alternate_email', web: 'alternate_email' },
  info: { ios: 'info.circle', android: 'info', web: 'info' },
  palette: { ios: 'paintpalette', android: 'palette', web: 'palette' },
} satisfies Record<string, SymbolViewProps['name']>;

export type IconName = keyof typeof icons;

type Props = {
  name: IconName;
  color: string;
  size?: number;
};

export function Icon({ name, color, size = 24 }: Props) {
  return <SymbolView name={icons[name]} tintColor={color} size={size} />;
}
