import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useSession } from '@/auth/session';
import { PlaceholderNote } from '@/components/placeholder-note';
import { Brand } from '@/theme/colors';

export default function SignInScreen() {
  const { signIn } = useSession();
  return (
    <View style={styles.page}>
      <View style={styles.top}>
        <Text style={styles.logo}>⚡</Text>
        <Text style={styles.title}>EMS-1000</Text>
        <Text style={styles.subtitle}>Generator monitoring & control</Text>
      </View>

      <View style={styles.bottom}>
        <Pressable
          accessibilityRole="button"
          onPress={signIn}
          style={({ pressed }) => [styles.button, pressed && { opacity: 0.8 }]}>
          <Text style={styles.buttonText}>Sign in with Microsoft</Text>
        </Pressable>
        <PlaceholderNote>Skeleton: this button skips sign-in. Real Microsoft sign-in arrives in P2.</PlaceholderNote>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Brand.primary, padding: 24, justifyContent: 'space-between' },
  top: { marginTop: 120, alignItems: 'center', gap: 8 },
  logo: { fontSize: 56 },
  title: { color: '#FFFFFF', fontSize: 34, fontWeight: '800' },
  subtitle: { color: '#CFE0EC', fontSize: 16 },
  bottom: { gap: 16, marginBottom: 48 },
  button: { backgroundColor: '#FFFFFF', borderRadius: 10, paddingVertical: 16, alignItems: 'center' },
  buttonText: { color: Brand.primary, fontSize: 17, fontWeight: '700' },
});
