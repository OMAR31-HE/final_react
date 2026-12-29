import type { Photo, SharedFile, SharedLink } from '@/types';

export const photos: Photo[] = [
  { id: 'p1', chatId: 'chat-dana', senderId: 'dana', image: require('@/assets/images/media/photo5.jpg'), date: 'December 20', caption: 'Our usual table' },
  { id: 'p2', chatId: 'chat-dana', senderId: 'me', image: require('@/assets/images/media/photo6.jpg'), date: 'December 18' },
  { id: 'p3', chatId: 'chat-dana', senderId: 'dana', image: require('@/assets/images/media/photo7.jpg'), date: 'December 15', caption: 'Found this old bike' },
  { id: 'p4', chatId: 'group-project', senderId: 'omar', image: require('@/assets/images/media/photo8.jpg'), date: 'December 22', caption: 'Ready to work' },
  { id: 'p5', chatId: 'group-project', senderId: 'hana', image: require('@/assets/images/media/photo5.jpg'), date: 'December 21' },
  { id: 'p6', chatId: 'chat-elias', senderId: 'elias', image: require('@/assets/images/media/photo2.jpg'), date: 'December 10', caption: 'Weekend walk' },
  { id: 'p7', chatId: 'chat-elias', senderId: 'elias', image: require('@/assets/images/media/photo3.jpg'), date: 'December 10' },
  { id: 'p8', chatId: 'chat-sara', senderId: 'sara', image: require('@/assets/images/media/photo1.jpg'), date: 'December 5', caption: 'Sea view' },
];

export const sharedFiles: SharedFile[] = [
  { id: 'f1', chatId: 'chat-dana', name: 'design_notes.pdf', size: '1.2 MB', date: 'December 19' },
  { id: 'f2', chatId: 'chat-dana', name: 'colors.zip', size: '640 KB', date: 'December 14' },
  { id: 'f3', chatId: 'group-project', name: 'project_plan.docx', size: '320 KB', date: 'December 21' },
  { id: 'f4', chatId: 'group-project', name: 'slides_v1.pptx', size: '4.8 MB', date: 'December 22' },
  { id: 'f5', chatId: 'chat-elias', name: 'lecture_notes.pdf', size: '2.1 MB', date: 'December 9' },
  { id: 'f6', chatId: 'chat-sara', name: 'schedule.xlsx', size: '88 KB', date: 'December 3' },
];

export const sharedLinks: SharedLink[] = [
  { id: 'l1', chatId: 'chat-dana', title: 'Color ideas', url: 'https://example.com/colors', description: 'Simple color palettes for apps.' },
  { id: 'l2', chatId: 'group-project', title: 'Project checklist', url: 'https://example.com/checklist', description: 'Everything to check before we submit.' },
  { id: 'l3', chatId: 'chat-elias', title: 'Study tips', url: 'https://example.com/study', description: 'Short tips for exam week.' },
  { id: 'l4', chatId: 'chat-sara', title: 'City events', url: 'https://example.com/events', description: 'Events near you this month.' },
];
