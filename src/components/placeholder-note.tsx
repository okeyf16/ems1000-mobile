import { StyleSheet, Text, View } from 'react-native';

import { StateColors } from '@/theme/colors';
import { useColors } from '@/theme/use-colors';

/** Yellow banner marking parts of the skeleton that aren't real yet. */
export function PlaceholderNote({ children }: { children: string }) {
  const c = useColors();
  return (
    <View style={[styles.box, { backgroundColor: c.noteBg }]}>
      <Text style={[styles.text, { color: c.noteText }]}>🚧 {children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderColor: StateColors.transition,
    borderRadius: 8,
    padding: 10,
  },
  text: { fontSize: 13 },
});
