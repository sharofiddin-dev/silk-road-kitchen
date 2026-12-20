import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useBookingDraft } from '../state/booking-draft';
import { colors } from '../theme';
import { ActionButton } from './action-button';

export function StorageStatus() {
  const { storage, retryLoad } = useBookingDraft();
  if (storage.status === 'ready' && !storage.error && !storage.busy) return null;
  return (
    <View style={styles.panel} accessibilityLiveRegion="polite">
      {(storage.status === 'loading' || storage.busy) && <ActivityIndicator color={colors.primary} accessibilityLabel="Yuklanmoqda" />}
      {storage.status === 'loading' && <Text style={styles.text}>Bandlovlar yuklanmoqda…</Text>}
      {storage.busy && <Text style={styles.text}>O‘zgarishlar saqlanmoqda…</Text>}
      {!!storage.error && <Text accessibilityRole="alert" style={styles.error}>{storage.error}</Text>}
      {storage.status === 'error' && <ActionButton label="Qayta urinish" onPress={() => { void retryLoad(); }} />}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { backgroundColor: colors.soft, borderRadius: 18, padding: 18, gap: 12 },
  text: { color: colors.primary, fontSize: 17, lineHeight: 26 },
  error: { color: '#9C2929', fontSize: 17, lineHeight: 26 },
});
