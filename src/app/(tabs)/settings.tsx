import Constants from 'expo-constants';
import { useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { useSession } from '@/auth/session';
import { sendTestError, sentryEnabled } from '@/lib/sentry';
import { PlaceholderNote } from '@/components/placeholder-note';
import { Screen } from '@/components/screen';
import { StateColors } from '@/theme/colors';
import { type ThemePreference, useThemePreference } from '@/theme/theme-preference';
import { useColors } from '@/theme/use-colors';

/** Default push settings from the contract (faults on, warnings off). */
const ALERT_TOGGLES = [
  { key: 'low_oil', label: '🛢️ Low / critical oil', on: true },
  { key: 'low_fuel', label: '⛽ Low fuel', on: true },
  { key: 'over_temperature', label: '🌡️ Over-temperature', on: true },
  { key: 'low_battery', label: '🔋 Low battery / start failed', on: true },
  { key: 'device_offline', label: '📶 Generator offline', on: true },
  { key: 'voltage', label: '⚡ Voltage out of range', on: false },
  { key: 'frequency', label: '〰️ Frequency out of range', on: false },
];

const APPEARANCE: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: '📱 System' },
  { value: 'light', label: '☀️ Light' },
  { value: 'dark', label: '🌙 Dark' },
];

export default function SettingsScreen() {
  const c = useColors();
  const { session, signOut } = useSession();
  const { preference, setPreference } = useThemePreference();
  const [testSent, setTestSent] = useState(false);

  return (
    <Screen underTabs>
      <Text style={[styles.h1, { color: c.text }]}>Settings</Text>

      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <Text style={[styles.section, { color: c.textSecondary }]}>SIGNED IN AS</Text>
        <Text style={{ color: c.text, fontSize: 16 }}>{session?.name}</Text>
        <Text style={{ color: c.textSecondary }}>{session?.email}</Text>
      </View>

      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <Text style={[styles.section, { color: c.textSecondary }]}>APPEARANCE</Text>
        <View style={[styles.segment, { borderColor: c.border }]} accessibilityRole="radiogroup">
          {APPEARANCE.map((o) => {
            const selected = preference === o.value;
            return (
              <Pressable
                key={o.value}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                onPress={() => setPreference(o.value)}
                style={[styles.segmentItem, selected && { backgroundColor: c.accent }]}>
                <Text style={[styles.segmentText, { color: selected ? c.card : c.text }]}>{o.label}</Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={{ color: c.textSecondary, fontSize: 12 }}>System follows your phone&apos;s dark mode setting.</Text>
      </View>

      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <Text style={[styles.section, { color: c.textSecondary }]}>PUSH ALERTS</Text>
        {ALERT_TOGGLES.map((t) => (
          <View key={t.key} style={styles.toggleRow}>
            <Text style={{ color: c.text, flex: 1 }}>{t.label}</Text>
            <Switch value={t.on} disabled />
          </View>
        ))}
        <PlaceholderNote>Skeleton: toggles are display only. They save to the server in P3.</PlaceholderNote>
      </View>

      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <Text style={[styles.section, { color: c.textSecondary }]}>DIAGNOSTICS (PILOT)</Text>
        <Text style={{ color: c.text }}>
          Crash reporting: {sentryEnabled ? '✅ on' : '⏸ off (no Sentry DSN configured)'}
        </Text>
        <Pressable
          accessibilityRole="button"
          disabled={!sentryEnabled}
          onPress={() => {
            sendTestError();
            setTestSent(true);
          }}
          style={({ pressed }) => [
            styles.diagButton,
            { borderColor: c.border, opacity: sentryEnabled ? (pressed ? 0.7 : 1) : 0.4 },
          ]}>
          <Text style={{ color: c.text, fontWeight: '600' }}>
            {testSent ? '✅ Test error sent. Check Sentry' : 'Send test error to Sentry'}
          </Text>
        </Pressable>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={signOut}
        style={({ pressed }) => [styles.signOut, pressed && { opacity: 0.8 }]}>
        <Text style={styles.signOutText}>Sign out</Text>
      </Pressable>

      <Text style={[styles.version, { color: c.textSecondary }]}>
        EMS-1000 app v{Constants.expoConfig?.version ?? '?'}
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 26, fontWeight: '800' },
  card: { borderWidth: 1, borderRadius: 12, padding: 14, gap: 8 },
  section: { fontSize: 12, fontWeight: '700', letterSpacing: 0.5 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  segment: { flexDirection: 'row', borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  segmentItem: { flex: 1, paddingVertical: 10, alignItems: 'center' },
  segmentText: { fontWeight: '600' },
  diagButton: { borderWidth: 1, borderRadius: 10, padding: 12, alignItems: 'center' },
  signOut: { borderWidth: 1, borderColor: StateColors.fault, borderRadius: 10, padding: 14, alignItems: 'center' },
  signOutText: { color: StateColors.fault, fontWeight: '700', fontSize: 16 },
  version: { textAlign: 'center', fontSize: 12 },
});
