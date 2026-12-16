import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useState } from 'react';

import { SessionProvider, useSession } from '@/auth/session';
import { initSentry, Sentry, sentryEnabled } from '@/lib/sentry';
import { Brand } from '@/theme/colors';
import { ThemePreferenceProvider, useThemePreference } from '@/theme/theme-preference';

// Start crash reporting as early as possible (does nothing until a Sentry DSN is configured).
initSentry();

function RootNavigator() {
  const { session } = useSession();
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Brand.primary },
        headerTintColor: Brand.primaryText,
      }}>
      {/* Signed in: tabs + generator detail */}
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="device/[id]" options={{ title: 'Generator' }} />
      </Stack.Protected>
      {/* Signed out: sign-in only */}
      <Stack.Protected guard={!session}>
        <Stack.Screen name="sign-in" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

/** Applies the chosen light/dark theme to navigation (headers, screen backgrounds). */
function ThemedApp() {
  const { scheme } = useThemePreference();
  return (
    <ThemeProvider value={scheme === 'dark' ? DarkTheme : DefaultTheme}>
      <RootNavigator />
    </ThemeProvider>
  );
}

function RootLayout() {
  // One query cache for the app's lifetime. Retries off: a failed poll should show, not hide behind retries.
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { retry: false, refetchOnWindowFocus: true } } }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider>
        <ThemePreferenceProvider>
          <ThemedApp />
        </ThemePreferenceProvider>
      </SessionProvider>
    </QueryClientProvider>
  );
}

// Sentry.wrap catches crashes in any screen and reports them (only when Sentry is configured).
export default sentryEnabled ? Sentry.wrap(RootLayout) : RootLayout;
