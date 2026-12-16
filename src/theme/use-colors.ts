import { useColorScheme } from 'react-native';

import { Palette } from './colors';

/** Current light/dark palette. */
export function useColors() {
  const scheme = useColorScheme();
  return Palette[scheme === 'dark' ? 'dark' : 'light'];
}
