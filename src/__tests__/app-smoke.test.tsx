/**
 * Smoke test: start the whole app AS ANDROID (jest-expo/android preset), sign in, and render the
 * generator list inside the native tab bar. Catches problems that only appear on Android at
 * runtime, such as the missing tab-icon library (expo-symbols) found on a real phone on 2026-12-16.
 *
 * Known gap: navigating to a generator doesn't happen inside this test tool (the tap works in the
 * app). The generator screen's button rules are covered by src/lib/__tests__/command-rules.test.ts.
 */
import { describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, renderRouter, screen } from 'expo-router/testing-library';
import { Platform } from 'react-native';

jest.mock('@react-native-async-storage/async-storage', () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports -- jest.mock factories must use require
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

describe('app smoke test (Android)', () => {
  it('runs as Android', () => {
    expect(Platform.OS).toBe('android');
  });

  it('opens on sign-in, then shows the generator list inside the tab bar', async () => {
    const app = await renderRouter('./src/app', { initialUrl: '/' });

    await act(async () => {
      fireEvent.press(screen.getByText('Sign in with Microsoft'));
    });

    expect(await screen.findByText('My generators')).toBeTruthy();
    expect(await screen.findByText('Sim generator')).toBeTruthy();
    expect(screen.getByText('Wokwi test unit')).toBeTruthy();
    expect(screen.getByText('Office backup')).toBeTruthy();

    app.unmount();
    // Whole-app start is slow the first time on GitHub's machines (cold cache), so allow 60 s.
  }, 60_000);
});
