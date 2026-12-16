import { StyleSheet, Text, View } from 'react-native';

import { StateColors } from '@/theme/colors';

/** Yellow banner marking parts of the skeleton that aren't real yet. */
export function PlaceholderNote({ children }: { children: string }) {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>🚧 {children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderColor: StateColors.transition,
    backgroundColor: '#FFF4E0',
    borderRadius: 8,
    padding: 10,
  },
  text: { color: '#6B4000', fontSize: 13 },
});
