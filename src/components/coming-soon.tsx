import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { colors, headingFont } from '../theme';
import { ActionButton } from './action-button';
import { Screen } from './screen';

type Props = { title: string; message: string; booking?: boolean };

export function ComingSoon({ title, message, booking = false }: Props) {
  const router = useRouter();

  function goHome() {
    if (booking && router.canGoBack()) router.back();
    else router.replace('/');
  }

  return (
    <Screen>
      <Text style={styles.brand}>SILK ROAD KITCHEN</Text>
      <View style={styles.card}>
        <Text accessibilityRole="header" style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
      </View>
      <ActionButton
        secondary
        label={booking ? 'Orqaga' : 'Bosh sahifaga qaytish'}
        onPress={goHome}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  brand: { color: colors.primary, fontSize: 13, fontWeight: '700', letterSpacing: 2 },
  card: { padding: 24, backgroundColor: colors.soft, borderRadius: 24, gap: 16 },
  title: { fontFamily: headingFont, fontSize: 32, color: colors.primary },
  message: { fontSize: 18, lineHeight: 28, color: colors.muted },
});
