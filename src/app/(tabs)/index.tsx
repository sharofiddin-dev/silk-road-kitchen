import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '../../components/action-button';
import { Screen } from '../../components/screen';
import { colors, headingFont } from '../../theme';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>TOSHKENT · O'ZBEK TAOMLARI</Text>
        <Text accessibilityRole="header" style={styles.name}>Silk Road{ '\n' }Kitchen</Text>
        <Text style={styles.tagline}>Bir dasturxon atrofida.</Text>
      </View>

      <View accessibilityLabel="Restoran rasmi uchun vaqtinchalik joy" style={styles.photo}>
        <View accessible={false} style={styles.arch}>
          <Text style={styles.monogram}>SR</Text>
          <View style={styles.line} />
          <Text style={styles.archText}>SILK ROAD KITCHEN</Text>
        </View>
        <Text style={styles.photoLabel}>Restoran rasmi uchun joy</Text>
      </View>

      <View style={styles.welcome}>
        <Text accessibilityRole="header" style={styles.title}>Dasturxonimizga marhamat</Text>
        <Text style={styles.description}>
          Oilangiz va do'stlaringiz bilan sevimli o'zbek taomlaridan bahramand bo'ling.
        </Text>
        <View style={styles.hours}>
          <View accessible={false} style={styles.dot} />
          <Text style={styles.hoursText}>Har kuni 11:00–23:00</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <ActionButton label="Stol band qilish" onPress={() => router.push('/booking')} />
        <ActionButton secondary label="Menyuni ko'rish" onPress={() => router.push('/menu')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: 10 },
  eyebrow: { color: colors.primary, fontSize: 12, fontWeight: '700', letterSpacing: 1.6 },
  name: { fontFamily: headingFont, color: colors.primary, fontSize: 52, lineHeight: 58 },
  tagline: { color: colors.muted, fontSize: 17, lineHeight: 26 },
  photo: {
    minHeight: 236, backgroundColor: colors.soft, borderRadius: 24,
    padding: 24, gap: 18, alignItems: 'center', justifyContent: 'center',
  },
  arch: {
    borderColor: '#A8B9A0', borderWidth: 1, borderTopLeftRadius: 80,
    borderTopRightRadius: 80, paddingHorizontal: 24, paddingTop: 24,
    paddingBottom: 18, alignItems: 'center', gap: 10, maxWidth: '100%',
  },
  monogram: { fontFamily: headingFont, color: colors.primary, fontSize: 42 },
  line: { width: 48, height: 1, backgroundColor: '#A8B9A0' },
  archText: { color: colors.primary, fontSize: 10, letterSpacing: 1.5, textAlign: 'center' },
  photoLabel: { color: colors.muted, fontSize: 14, textAlign: 'center' },
  welcome: { gap: 12 },
  title: { fontFamily: headingFont, color: colors.text, fontSize: 28, lineHeight: 36 },
  description: { color: colors.muted, fontSize: 17, lineHeight: 27 },
  hours: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.primary },
  hoursText: { flex: 1, color: colors.primary, fontSize: 16, lineHeight: 24, fontWeight: '500' },
  actions: { gap: 12, paddingBottom: 8 },
});
