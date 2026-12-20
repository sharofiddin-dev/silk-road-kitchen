import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '../../components/action-button';
import { ConfirmedPreorder } from '../../components/confirmed-preorder';
import { Screen } from '../../components/screen';
import { StorageStatus } from '../../components/storage-status';
import { type Booking, endTime, tables } from '../../services/booking';
import { groupBookings } from '../../services/booking-storage';
import { useBookingDraft } from '../../state/booking-draft';
import { colors, headingFont } from '../../theme';
import { formatPrice } from '../../utils/format-price';

const statusText: Record<Booking['status'], string> = {
  requested: 'Requested', confirmed: 'Confirmed', cancelled: 'Cancelled',
};

export default function BookingsScreen() {
  const router = useRouter();
  const draft = useBookingDraft();
  const { storage } = draft;
  const [expanded, setExpanded] = useState<string>();
  const [askCancel, setAskCancel] = useState<string>();
  const [notice, setNotice] = useState('');
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  const groups = groupBookings(storage.bookings, now);

  function startBooking() { draft.reset(); router.push('/booking'); }

  async function cancel(id: string) {
    const result = await draft.cancelBooking(id);
    if (result.ok) { setAskCancel(undefined); setNotice('Booking cancelled.'); }
    else setNotice(result.error);
  }

  function card(booking: Booking) {
    const table = tables.find(table => table.id === booking.tableId)!;
    const open = expanded === booking.id;
    return (
      <View key={booking.id} style={styles.card}>
        <Text selectable style={styles.reference}>{booking.reference}</Text>
        <Text style={styles.status}>{statusText[booking.status]}</Text>
        <Text style={styles.body}>{booking.date} · {booking.time}–{endTime(booking.time)}</Text>
        <Text style={styles.body}>{booking.guests} {booking.guests === 1 ? 'guest' : 'guests'} · Table {table.number}</Text>
        {booking.preOrder ? (
          <>
            <Text style={styles.body}>{booking.preOrder.items.map(item => `${item.name} × ${item.quantity}`).join(', ')}</Text>
            <Text style={styles.total}>Total: {formatPrice(booking.preOrder.totalUZS)}</Text>
          </>
        ) : <Text style={styles.note}>Table only</Text>}
        <ActionButton secondary label={open ? 'Hide details' : 'Details'} expanded={open}
          accessibilityLabel={`${booking.reference}: details`}
          onPress={() => setExpanded(open ? undefined : booking.id)} />
        {open && (
          <View style={styles.details}>
            <Text style={styles.body}>Name: {booking.customer.name}</Text>
            <Text style={styles.body}>Phone: {booking.customer.phone}</Text>
            <Text style={styles.body}>Table capacity: {table.seats} guests</Text>
            <ConfirmedPreorder booking={booking} />
          </View>
        )}
        {booking.status !== 'cancelled' && (askCancel === booking.id ? (
          <View style={styles.confirmation} accessibilityLiveRegion="polite">
            <Text style={styles.body}>Cancel booking {booking.reference}?</Text>
            <ActionButton disabled={storage.busy} label="Yes, cancel booking" onPress={() => { void cancel(booking.id); }} />
            <ActionButton disabled={storage.busy} secondary label="No, keep booking" onPress={() => setAskCancel(undefined)} />
          </View>
        ) : <ActionButton disabled={storage.busy} secondary label="Cancel booking"
          accessibilityLabel={`Cancel booking ${booking.reference}`}
          onPress={() => { setNotice(''); setAskCancel(booking.id); }} />)}
      </View>
    );
  }

  return (
    <Screen>
      <Text accessibilityRole="header" style={styles.title}>My Bookings</Text>
      <StorageStatus />
      {!!notice && <Text accessibilityLiveRegion="polite" style={styles.body}>{notice}</Text>}
      {storage.status === 'ready' && (storage.bookings.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.body}>You have no bookings yet</Text>
          <ActionButton disabled={storage.busy} label="Book a table" onPress={startBooking} />
        </View>
      ) : (
        <>
          <Text accessibilityRole="header" style={styles.heading}>Upcoming bookings</Text>
          {groups.upcoming.length ? groups.upcoming.map(card) : <Text style={styles.note}>No upcoming bookings.</Text>}
          {groups.history.length > 0 && <Text accessibilityRole="header" style={styles.heading}>History</Text>}
          {groups.history.map(card)}
          <ActionButton disabled={storage.busy} label="Book another table" onPress={startBooking} />
        </>
      ))}
      <Text style={styles.note}>Bookings are saved only on this device or browser. This demo is not connected to the restaurant.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.primary, fontFamily: headingFont, fontSize: 34 },
  heading: { color: colors.primary, fontFamily: headingFont, fontSize: 26 },
  card: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 22, padding: 18, gap: 14 },
  details: { gap: 14 },
  confirmation: { backgroundColor: colors.soft, borderRadius: 16, padding: 16, gap: 12 },
  reference: { fontSize: 18, color: colors.primary, fontWeight: '700' },
  status: { fontSize: 17, color: colors.primary, fontWeight: '600' },
  body: { fontSize: 17, lineHeight: 27, color: colors.text },
  note: { fontSize: 16, lineHeight: 25, color: colors.muted },
  total: { fontSize: 20, color: colors.primary, fontWeight: '600' },
});
