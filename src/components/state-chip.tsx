import { StyleSheet, Text, View } from 'react-native';

import type { ConnectionStatus, RunState } from '@/api/types';
import { StateColors } from '@/theme/colors';

const LOOK: Record<RunState, { color: string; icon: string; label: string }> = {
  Running: { color: StateColors.running, icon: '●', label: 'Running' },
  Cranking: { color: StateColors.transition, icon: '◐', label: 'Starting' },
  Stopping: { color: StateColors.transition, icon: '◑', label: 'Stopping' },
  Fault: { color: StateColors.fault, icon: '⚠', label: 'Fault' },
  Off: { color: StateColors.off, icon: '○', label: 'Off' },
};

/** Run state shown as colour + symbol + word (never colour alone). Offline overrides the run state. */
export function StateChip({ state, connection }: { state: RunState; connection: ConnectionStatus }) {
  const look =
    connection === 'Offline' ? { color: StateColors.offline, icon: '⨯', label: 'Offline' } : LOOK[state];
  return (
    <View style={[styles.chip, { backgroundColor: look.color }]} accessibilityLabel={`Status: ${look.label}`}>
      <Text style={styles.text}>
        {look.icon} {look.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start' },
  text: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
});
