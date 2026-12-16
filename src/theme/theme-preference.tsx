/**
 * Appearance setting: System (follow the phone), Light or Dark.
 * Saved on the phone (AsyncStorage: not secret, so not SecureStore) and restored at start-up.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Appearance, Platform, useColorScheme } from 'react-native';

import type { Scheme } from './colors';

export type ThemePreference = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'ems1000.themePreference';

interface ThemeContextValue {
  preference: ThemePreference;
  /** The scheme actually in use after applying the preference. */
  scheme: Scheme;
  setPreference: (p: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemePreferenceProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>('system');
  const systemScheme = useColorScheme();

  // Restore the saved choice once at start-up.
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((v) => {
        if (v === 'light' || v === 'dark' || v === 'system') setPreferenceState(v);
      })
      .catch(() => {});
  }, []);

  // On phones, also tell the OS layer so native parts (tab bar, system dialogs) match.
  useEffect(() => {
    if (Platform.OS !== 'web') Appearance.setColorScheme(preference === 'system' ? 'auto' : preference);
  }, [preference]);

  const value = useMemo<ThemeContextValue>(() => {
    const scheme: Scheme = preference === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : preference;
    return {
      preference,
      scheme,
      setPreference: (p) => {
        setPreferenceState(p);
        AsyncStorage.setItem(STORAGE_KEY, p).catch(() => {});
      },
    };
  }, [preference, systemScheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemePreference(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemePreference must be used inside <ThemePreferenceProvider>');
  return ctx;
}
