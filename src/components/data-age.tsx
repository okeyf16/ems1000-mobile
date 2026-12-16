import { StyleSheet, Text } from 'react-native';

import { formatAge, isStale } from '@/lib/format';
import { useColors } from '@/theme/use-colors';

/**
 * "updated X ago". Greys out after 150 s. Never disables commands (contract v0.3).
 * P2: also counts up on the phone between successful polls, so a hung API can't look live.
 */
export function DataAge({ ageS }: { ageS: number }) {
  const c = useColors();
  const stale = isStale(ageS);
  return (
    <Text style={[styles.text, { color: c.textSecondary }, stale && styles.stale]}>
      {stale ? '🕒 ' : ''}
      {formatAge(ageS)}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: 13 },
  stale: { fontStyle: 'italic', opacity: 0.6 },
});
