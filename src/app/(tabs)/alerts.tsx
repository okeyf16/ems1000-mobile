import { StyleSheet, Text, View } from 'react-native';

import { PlaceholderNote } from '@/components/placeholder-note';
import { Screen } from '@/components/screen';
import { StateColors } from '@/theme/colors';
import { useColors } from '@/theme/use-colors';

const SAMPLE_ALERTS = [
  { id: '1', icon: '🛢️', title: 'Critical oil level', device: 'Wokwi test unit', when: '5 min ago', critical: true },
  { id: '2', icon: '⛽', title: 'Low fuel', device: 'Wokwi test unit', when: '1 h ago', critical: true },
  { id: '3', icon: '📶', title: 'Generator offline', device: 'Office backup', when: '2 h ago', critical: false },
];

export default function AlertsScreen() {
  const c = useColors();
  return (
    <Screen underTabs>
      <Text style={[styles.h1, { color: c.text }]}>Alerts</Text>
      <PlaceholderNote>Skeleton: sample alerts. Real alerts and push notifications arrive in P3.</PlaceholderNote>
      {SAMPLE_ALERTS.map((a) => (
        <View
          key={a.id}
          style={[
            styles.card,
            { backgroundColor: c.card, borderColor: a.critical ? StateColors.fault : c.border },
          ]}>
          <Text style={[styles.title, { color: a.critical ? StateColors.fault : c.text }]}>
            {a.icon} {a.title}
          </Text>
          <Text style={{ color: c.textSecondary }}>
            {a.device} · {a.when}
          </Text>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 26, fontWeight: '800' },
  card: { borderWidth: 1, borderLeftWidth: 5, borderRadius: 10, padding: 12, gap: 4 },
  title: { fontSize: 16, fontWeight: '700' },
});
