import type { Contact } from '@/types';

// All people here are fictional.
export const me: Contact = {
  id: 'me',
  name: 'Noor Taylor',
  username: '@noor_taylor',
  phone: '+1 555 0100',
  status: 'online',
  color: '#65AADD',
};

export const contacts: Contact[] = [
  { id: 'adam', name: 'Adam Rivers', username: '@adam_rivers', phone: '+1 555 0101', status: 'last seen recently', color: '#E17076' },
  { id: 'dana', name: 'Dana Frost', username: '@danafrost', phone: '+1 555 0102', status: 'online', color: '#7BC862' },
  { id: 'elias', name: 'Elias Stone', username: '@elias_stone', phone: '+1 555 0103', status: 'last seen at 11:20', color: '#65AADD' },
  { id: 'hana', name: 'Hana Miller', username: '@hanamiller', phone: '+1 555 0104', status: 'online', color: '#A695E7' },
  { id: 'karim', name: 'Karim Wells', username: '@karim_wells', phone: '+1 555 0105', status: 'last seen yesterday', color: '#EE7AAE' },
  { id: 'lina', name: 'Lina Brooks', username: '@linabrooks', phone: '+1 555 0106', status: 'last seen recently', color: '#6EC9CB' },
  { id: 'omar', name: 'Omar Hayes', username: '@omar_hayes', phone: '+1 555 0107', status: 'online', color: '#FAA774' },
  { id: 'sara', name: 'Sara Quinn', username: '@saraquinn', phone: '+1 555 0108', status: 'last seen at 09:45', color: '#E17076' },
];

export function getPerson(id: string) {
  return [me, ...contacts].find((person) => person.id === id);
}
