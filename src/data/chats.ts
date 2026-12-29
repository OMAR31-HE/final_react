import type { Chat, Message } from '@/types';

export const initialChats: Chat[] = [
  { id: 'chat-dana', type: 'private', title: 'Dana Frost', color: '#7BC862', contactId: 'dana', pinned: true },
  {
    id: 'group-project',
    type: 'group',
    title: 'Final Project Team',
    color: '#65AADD',
    unread: 3,
    memberIds: ['me', 'adam', 'hana', 'omar'],
    adminId: 'hana',
    description: 'Planning and updates for our final project.',
  },
  {
    id: 'channel-travel',
    type: 'channel',
    title: 'Quiet Places',
    color: '#FAA774',
    image: require('@/assets/images/media/photo1.jpg'),
    muted: true,
    description: 'One calm place every day. Photos and short travel notes.',
    link: 't.me/quiet_places_demo',
    subscribers: 12480,
  },
  { id: 'chat-elias', type: 'private', title: 'Elias Stone', color: '#65AADD', contactId: 'elias', unread: 1 },
  { id: 'chat-sara', type: 'private', title: 'Sara Quinn', color: '#E17076', contactId: 'sara' },

  // These chats have no messages yet, so the chat list hides them.
  { id: 'chat-adam', type: 'private', title: 'Adam Rivers', color: '#E17076', contactId: 'adam' },
  { id: 'chat-hana', type: 'private', title: 'Hana Miller', color: '#A695E7', contactId: 'hana' },
  { id: 'chat-karim', type: 'private', title: 'Karim Wells', color: '#EE7AAE', contactId: 'karim' },
  { id: 'chat-lina', type: 'private', title: 'Lina Brooks', color: '#6EC9CB', contactId: 'lina' },
  { id: 'chat-omar', type: 'private', title: 'Omar Hayes', color: '#FAA774', contactId: 'omar' },
];

// Messages are written from oldest to newest inside each chat.
export const initialMessages: Message[] = [
  { id: 'm1', chatId: 'chat-dana', senderId: 'dana', text: 'Hi! Did you finish the design?', day: 'Yesterday', time: '18:02' },
  { id: 'm2', chatId: 'chat-dana', senderId: 'me', text: 'Almost, two screens left.', day: 'Yesterday', time: '18:05', read: true },
  { id: 'm3', chatId: 'chat-dana', senderId: 'dana', text: 'Great. Coffee tomorrow?', day: 'Today', time: '09:12' },
  { id: 'm4', chatId: 'chat-dana', senderId: 'me', text: 'Sure, at 4 in the usual place ☕', day: 'Today', time: '09:15', read: true },

  { id: 'm5', chatId: 'group-project', senderId: 'hana', text: 'Good morning team!', day: 'Today', time: '08:30' },
  { id: 'm6', chatId: 'group-project', senderId: 'me', text: 'Morning! I will start on the slides.', day: 'Today', time: '08:34', read: true },
  { id: 'm7', chatId: 'group-project', senderId: 'omar', text: 'I tested the app on my phone.', day: 'Today', time: '08:41' },
  { id: 'm8', chatId: 'group-project', senderId: 'adam', text: 'Any bugs?', day: 'Today', time: '08:42' },
  { id: 'm9', chatId: 'group-project', senderId: 'omar', text: 'Only a small one, already fixed 👍', day: 'Today', time: '08:44' },

  {
    id: 'm10', chatId: 'channel-travel', senderId: 'channel-travel',
    text: 'New week, new places. Which one would you visit first: the sea or the mountains?',
    day: 'Today', time: '07:00', views: 3200,
    reactions: [{ emoji: '👍', count: 84 }, { emoji: '❤️', count: 51 }],
  },
  {
    id: 'm11', chatId: 'channel-travel', senderId: 'channel-travel',
    text: 'Snow on the high peaks this morning.',
    day: 'Today', time: '08:15', views: 2750,
    image: require('@/assets/images/media/photo4.jpg'),
    reactions: [{ emoji: '🔥', count: 120 }, { emoji: '❤️', count: 97 }],
  },

  { id: 'm12', chatId: 'chat-elias', senderId: 'me', text: 'Can you send me the notes?', day: 'Yesterday', time: '20:10', read: true },
  { id: 'm13', chatId: 'chat-elias', senderId: 'elias', text: 'Yes, I will send them tonight.', day: 'Yesterday', time: '20:25' },

  { id: 'm14', chatId: 'chat-sara', senderId: 'sara', text: 'Thanks for your help!', day: 'Yesterday', time: '15:40' },
  { id: 'm15', chatId: 'chat-sara', senderId: 'me', text: 'Any time 🙂', day: 'Yesterday', time: '15:43' },
];
