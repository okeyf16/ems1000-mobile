import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useMyDevices } from '@/api/queries';
import { DataAge } from '@/components/data-age';
import { PlaceholderNote } from '@/components/placeholder-note';
import { Screen } from '@/components/screen';
import { StateChip } from '@/components/state-chip';
import { StateColors } from '@/theme/colors';
import { useColors } from '@/theme/use-colors';

export default function MyGeneratorsScreen() {
  const c = useColors();
  const { data, isLoading } = useMyDevices();

  return (
    <Screen underTabs>
      <Text style={[styles.h1, { color: c.text }]}>My generators</Text>
      <PlaceholderNote>Skeleton: sample data. Live data from the API arrives in P2.</PlaceholderNote>

      {isLoading ? <Text style={{ color: c.textSecondary }}>Loading…</Text> : null}

      {data?.devices.map((d) => (
        <Link key={d.device_id} href={{ pathname: '/device/[id]', params: { id: d.device_id } }} asChild>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.card,
              { backgroundColor: c.card, borderColor: c.border },
              pressed && { opacity: 0.8 },
            ]}>
            <View style={styles.row}>
              <Text style={[styles.name, { color: c.text }]}>{d.nickname}</Text>
              {d.faults.length > 0 ? <Text style={styles.faultDot}>⚠</Text> : null}
            </View>
            <View style={styles.row}>
              <StateChip state={d.run_state} connection={d.connection_status} />
              <Text style={[styles.fuel, { color: c.text }]}>⛽ {d.fuel ?? '–'} %</Text>
            </View>
            <DataAge ageS={d.age_s} />
          </Pressable>
        </Link>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 26, fontWeight: '800' },
  card: { borderWidth: 1, borderRadius: 12, padding: 14, gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { fontSize: 18, fontWeight: '700' },
  faultDot: { color: StateColors.fault, fontSize: 18 },
  fuel: { fontSize: 15, fontWeight: '600' },
});
