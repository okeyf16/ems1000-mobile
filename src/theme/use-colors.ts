import { Palette } from './colors';
import { useThemePreference } from './theme-preference';

/** Current light/dark palette, after the user's Appearance setting. */
export function useColors() {
  return Palette[useThemePreference().scheme];
}
