/**
 * Sign-in tokens live in the phone's secure storage (Android Keystore), never in plain storage.
 * Used from P2 when real Entra sign-in is added.
 */
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const KEYS = {
  accessToken: 'ems1000.accessToken',
  refreshToken: 'ems1000.refreshToken',
} as const;

type TokenKey = keyof typeof KEYS;

// SecureStore has no web implementation; the web build is only for previews, so tokens are not kept there.
const supported = Platform.OS !== 'web';

export async function saveToken(key: TokenKey, value: string): Promise<void> {
  if (!supported) return;
  await SecureStore.setItemAsync(KEYS[key], value);
}

export async function readToken(key: TokenKey): Promise<string | null> {
  if (!supported) return null;
  return SecureStore.getItemAsync(KEYS[key]);
}

export async function clearTokens(): Promise<void> {
  if (!supported) return;
  await Promise.all(Object.values(KEYS).map((k) => SecureStore.deleteItemAsync(k)));
}
