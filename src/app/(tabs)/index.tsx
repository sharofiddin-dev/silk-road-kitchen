import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '../../components/action-button';
import { Screen } from '../../components/screen';
import { colors, headingFont } from '../../theme';
import { useBookingDraft } from '../../state/booking-draft';

export default function HomeScreen() {
  const router = useRouter();
  const draft = useBookingDraft();

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>TOSHKENT · O'ZBEK TAOMLARI</Text>
        <Text accessibilityRole="header" style={styles.name}>Silk Road{ '\n' }Kitchen</Text>
        <Text style={styles.tagline}>Bir dasturxon atrofida.</Text>
      </View>

      <Image source={require('../../../assets/images/restaurant.jpg')}
        accessible accessibilityLabel="Restoran interyerining namuna rasmi"
        resizeMode="cover" style={styles.photo} />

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
        <ActionButton disabled={draft.storage.busy} label="Stol band qilish" onPress={() => { draft.reset(); router.push('/booking'); }} />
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
  photo: { width: '100%', height: 220, borderRadius: 24 },
  welcome: { gap: 12 },
  title: { fontFamily: headingFont, color: colors.text, fontSize: 28, lineHeight: 36 },
  description: { color: colors.muted, fontSize: 17, lineHeight: 27 },
  hours: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.primary },
  hoursText: { flex: 1, color: colors.primary, fontSize: 16, lineHeight: 24, fontWeight: '500' },
  actions: { gap: 12, paddingBottom: 8 },
});
