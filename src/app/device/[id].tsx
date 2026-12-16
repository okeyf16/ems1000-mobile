import { Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useDeviceState } from '@/api/queries';
import type { DeviceStateResponse } from '@/api/types';
import { DataAge } from '@/components/data-age';
import { PlaceholderNote } from '@/components/placeholder-note';
import { ReadingTile } from '@/components/reading-tile';
import { Screen } from '@/components/screen';
import { StateChip } from '@/components/state-chip';
import { sampleDevices } from '@/mocks/devices';
import { Brand, StateColors } from '@/theme/colors';
import { useColors } from '@/theme/use-colors';

/** Which command button to show, per contract rules (P2 makes them work). */
function primaryAction(s: DeviceStateResponse): { label: string; enabled: boolean } {
  if (s.link.connection_status === 'Offline') return { label: 'Start', enabled: false };
  switch (s.status.run_state) {
    case 'Fault':
      return { label: 'Reset fault', enabled: true };
    case 'Running':
      return { label: 'Stop', enabled: true };
    case 'Off':
      return { label: 'Start', enabled: true };
    default:
      return { label: 'Please wait…', enabled: false };
  }
}

export default function GeneratorDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const c = useColors();
  const { data: s, isLoading, error } = useDeviceState(id);
  const nickname = sampleDevices.find((d) => d.device_id === id)?.nickname ?? id;

  if (isLoading) return <Screen><Text style={{ color: c.textSecondary }}>Loading…</Text></Screen>;
  if (error || !s) return <Screen><Text style={{ color: StateColors.fault }}>Couldn&apos;t load this generator.</Text></Screen>;

  const r = s.readings;
  const action = primaryAction(s);
  const oilTone = r.oil_state === 'critical' ? StateColors.fault : r.oil_state === 'low' ? StateColors.transition : undefined;
  const fuelTone = r.fuel < 10 ? StateColors.fault : r.fuel < 25 ? StateColors.transition : undefined;

  return (
    <Screen>
      <Stack.Screen options={{ title: nickname }} />

      <View style={styles.header}>
        <StateChip state={s.status.run_state} connection={s.link.connection_status} />
        <DataAge ageS={s.age_s} />
      </View>

      {s.status.faults.length > 0 ? (
        <View style={[styles.faultBox, { borderColor: StateColors.fault }]}>
          <Text style={styles.faultText}>⚠ Fault: {s.status.faults.join(', ')}. Generator is locked out until reset.</Text>
        </View>
      ) : null}

      <View style={styles.tiles}>
        <ReadingTile icon="⚡" label="Voltage" value={r.v.toFixed(0)} unit="V" />
        <ReadingTile icon="🔌" label="Current" value={r.i.toFixed(1)} unit="A" />
        <ReadingTile icon="〰️" label="Frequency" value={r.f.toFixed(1)} unit="Hz" />
        <ReadingTile icon="📊" label="Load" value={r.load_pct?.toFixed(0) ?? '–'} unit="%" />
        <ReadingTile icon="⛽" label="Fuel" value={r.fuel.toFixed(0)} unit="%" tone={fuelTone} />
        <ReadingTile icon="🛢️" label="Oil" value={r.oil_state} tone={oilTone} />
        <ReadingTile icon="🌡️" label="Temperature" value={r.t.toFixed(0)} unit="°C" />
        <ReadingTile
          icon="🔋"
          label="Starter battery"
          value={r.soc_reliable && r.soc_pct != null ? r.soc_pct.toFixed(0) : r.vb.toFixed(1)}
          unit={r.soc_reliable ? '%' : 'V'}
        />
        <ReadingTile icon="📶" label="Signal" value={s.link.rssi?.toString() ?? '–'} unit="dBm" />
      </View>

      <Pressable
        accessibilityRole="button"
        disabled
        style={[styles.action, { backgroundColor: action.enabled ? Brand.primary : c.border }]}>
        <Text style={styles.actionText}>{action.label}</Text>
      </Pressable>
      <PlaceholderNote>Skeleton: sample data, and buttons don&apos;t send commands yet. Commands and the 24 h chart arrive in P2 and P4.</PlaceholderNote>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  faultBox: { borderWidth: 1, borderRadius: 10, padding: 12, backgroundColor: '#FDECEC' },
  faultText: { color: StateColors.fault, fontWeight: '700' },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
  action: { borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  actionText: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
});
