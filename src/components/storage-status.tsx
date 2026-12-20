import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useBookingDraft } from '../state/booking-draft';
import { colors } from '../theme';
import { ActionButton } from './action-button';

export function StorageStatus() {
  const { storage, retryLoad } = useBookingDraft();
  if (storage.status === 'ready' && !storage.error && !storage.busy) return null;
  return (
    <View style={styles.panel} accessibilityLiveRegion="polite">
      {(storage.status === 'loading' || storage.busy) && <ActivityIndicator color={colors.primary} accessibilityLabel="Loading" />}
      {storage.status === 'loading' && <Text style={styles.text}>Loading bookings…</Text>}
      {storage.busy && <Text style={styles.text}>Saving changes…</Text>}
      {!!storage.error && <Text accessibilityRole="alert" style={styles.error}>{storage.error}</Text>}
      {storage.status === 'error' && <ActionButton label="Try again" onPress={() => { void retryLoad(); }} />}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { backgroundColor: colors.soft, borderRadius: 18, padding: 18, gap: 12 },
  text: { color: colors.primary, fontSize: 17, lineHeight: 26 },
  error: { color: '#9C2929', fontSize: 17, lineHeight: 26 },
});
