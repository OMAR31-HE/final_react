# Telegram UI Clone

A university final project: a UI prototype of Telegram for Android with 20
connected screens. Built with React Native, Expo SDK 58, Expo Router and TypeScript.

There is no backend. All people, chats and messages are fictional, and
everything is kept in memory, so the app resets when it restarts.

## Setup

You need [Node.js](https://nodejs.org) and a phone or an emulator.

```bash
npm install
```

## Run

```bash
npx expo start
```

- **Phone:** install Expo Go and scan the QR code.
- **Android emulator:** press `a` in the terminal.
- **Browser:** press `w` in the terminal.

## Demo sign-in

1. Choose any country and type any number with at least 7 digits.
2. The verification code is **12345**.

## Screens

| # | Screen | File in `src/app` |
| --- | --- | --- |
| 1 | Welcome | `index.tsx` |
| 2 | Phone Number | `phone.tsx` |
| 3 | Verification Code | `code.tsx` |
| 4 | Chat List | `chats.tsx` |
| 5 | Global Search | `search.tsx` |
| 6 | Contacts | `contacts.tsx` |
| 7 | New Message | `new-message.tsx` |
| 8 | Private Chat | `private/[id].tsx` |
| 9 | Contact Profile | `contact/[id].tsx` |
| 10 | Shared Media | `media/[chatId].tsx` |
| 11 | Media Viewer | `photo/[id].tsx` |
| 12 | Group Chat | `group/[id].tsx` |
| 13 | Group Info | `group-info/[id].tsx` |
| 14 | New Group: Select Members | `new-group/index.tsx` |
| 15 | New Group: Details | `new-group/details.tsx` |
| 16 | Channel Feed | `channel/[id].tsx` |
| 17 | Channel Info | `channel-info/[id].tsx` |
| 18 | New Channel | `new-channel.tsx` |
| 19 | Settings | `settings.tsx` |
| 20 | Chat Appearance | `appearance.tsx` |

## Folders in `src`

- `app`: the screens. Each file is one screen.
- `components`: small parts used by the screens.
- `context`: the shared state. Any screen reads it with `useApp()`.
- `data`: the mock data.
- `constants`: the colors.
- `hooks`, `types`, `utils`: small helpers and TypeScript types.

## Checks

```bash
npx tsc --noEmit
npx expo lint
```

## Credits

Sample photos are from [Lorem Picsum](https://picsum.photos). This project is
for learning only and is not connected to Telegram.
