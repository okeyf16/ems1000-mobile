import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useColors } from '@/theme/use-colors';

/**
 * Standard page wrapper: safe area, background colour, scrolling, padding.
 * `underTabs`: web preview only, leaves room for the tab bar that floats at the top on web.
 */
export function Screen({ children, underTabs = false }: { children: ReactNode; underTabs?: boolean }) {
  const c = useColors();
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['left', 'right']}>
      <ScrollView contentContainerStyle={[styles.content, underTabs && Platform.OS === 'web' && styles.webTabs]}>{children}</ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 12 },
  webTabs: { paddingTop: 72 },
});
