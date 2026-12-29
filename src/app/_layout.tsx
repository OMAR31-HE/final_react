import { DarkTheme, DefaultTheme, Stack, ThemeProvider, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AppProvider, useApp } from '@/context/app-context';

export default function RootLayout() {
  return (
    <AppProvider>
      <AppStack />
    </AppProvider>
  );
}

function AppStack() {
  const { colors, themeMode } = useApp();
  const pathname = usePathname();
  const isDark = themeMode === 'dark';

  // Sign-in screens have a white top, all the others have a colored header.
  const isSignIn = ['/', '/phone', '/code'].includes(pathname);

  const signInHeader = {
    headerShown: true,
    title: '',
    headerShadowVisible: false,
    headerStyle: { backgroundColor: colors.background },
    headerTintColor: colors.text,
  };

  return (
    <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <StatusBar style={isSignIn && !isDark ? 'dark' : 'light'} />
      {/* The other screens draw their own top bar with the Header component. */}
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="phone" options={signInHeader} />
        <Stack.Screen name="code" options={signInHeader} />
      </Stack>
    </ThemeProvider>
  );
}
