import { StyleSheet, Text, View } from 'react-native';

import { useColors } from '@/theme/use-colors';

/** One reading on the Generator detail screen, e.g. "⛽ Fuel 72 %". */
export function ReadingTile({
  icon,
  label,
  value,
  unit,
  tone,
}: {
  icon: string;
  label: string;
  value: string;
  unit?: string;
  tone?: string;
}) {
  const c = useColors();
  return (
    <View style={[styles.tile, { backgroundColor: c.card, borderColor: tone ?? c.border }]}>
      <Text style={[styles.label, { color: c.textSecondary }]}>
        {icon} {label}
      </Text>
      <Text style={[styles.value, { color: tone ?? c.text }]}>
        {value}
        {unit ? <Text style={styles.unit}> {unit}</Text> : null}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { width: '48%', borderWidth: 1, borderRadius: 10, padding: 12, gap: 4 },
  label: { fontSize: 13 },
  value: { fontSize: 22, fontWeight: '700' },
  unit: { fontSize: 14, fontWeight: '400' },
});
