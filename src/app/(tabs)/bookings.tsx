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
  requested: 'So‘ralgan', confirmed: 'Tasdiqlangan', cancelled: 'Bekor qilingan',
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
    if (result.ok) { setAskCancel(undefined); setNotice('Bandlov bekor qilindi.'); }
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
        <Text style={styles.body}>{booking.guests} mehmon · {table.number}-stol</Text>
        {booking.preOrder ? (
          <>
            <Text style={styles.body}>{booking.preOrder.items.map(item => `${item.name} × ${item.quantity}`).join(', ')}</Text>
            <Text style={styles.total}>Jami: {formatPrice(booking.preOrder.totalUZS)}</Text>
          </>
        ) : <Text style={styles.note}>Taomsiz bandlov</Text>}
        <ActionButton secondary label={open ? 'Tafsilotlarni yopish' : 'Tafsilotlar'} expanded={open}
          accessibilityLabel={`${booking.reference}: tafsilotlar`}
          onPress={() => setExpanded(open ? undefined : booking.id)} />
        {open && (
          <View style={styles.details}>
            <Text style={styles.body}>Ism: {booking.customer.name}</Text>
            <Text style={styles.body}>Telefon: {booking.customer.phone}</Text>
            <Text style={styles.body}>Stol sig‘imi: {table.seats} kishi</Text>
            <ConfirmedPreorder booking={booking} />
          </View>
        )}
        {booking.status !== 'cancelled' && (askCancel === booking.id ? (
          <View style={styles.confirmation} accessibilityLiveRegion="polite">
            <Text style={styles.body}>{booking.reference} bandlovini bekor qilmoqchimisiz?</Text>
            <ActionButton disabled={storage.busy} label="Ha, bekor qilish" onPress={() => { void cancel(booking.id); }} />
            <ActionButton disabled={storage.busy} secondary label="Yo‘q, saqlab qolish" onPress={() => setAskCancel(undefined)} />
          </View>
        ) : <ActionButton disabled={storage.busy} secondary label="Bekor qilish"
          accessibilityLabel={`${booking.reference} bandlovini bekor qilish`}
          onPress={() => { setNotice(''); setAskCancel(booking.id); }} />)}
      </View>
    );
  }

  return (
    <Screen>
      <Text accessibilityRole="header" style={styles.title}>Buyurtmalarim</Text>
      <StorageStatus />
      {!!notice && <Text accessibilityLiveRegion="polite" style={styles.body}>{notice}</Text>}
      {storage.status === 'ready' && (storage.bookings.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.body}>Hozircha bandlovlar yo'q</Text>
          <ActionButton disabled={storage.busy} label="Stol band qilish" onPress={startBooking} />
        </View>
      ) : (
        <>
          <Text accessibilityRole="header" style={styles.heading}>Yaqin bandlovlar</Text>
          {groups.upcoming.length ? groups.upcoming.map(card) : <Text style={styles.note}>Yaqin bandlovlar yo‘q.</Text>}
          {groups.history.length > 0 && <Text accessibilityRole="header" style={styles.heading}>Tarix</Text>}
          {groups.history.map(card)}
          <ActionButton disabled={storage.busy} label="Yangi stol band qilish" onPress={startBooking} />
        </>
      ))}
      <Text style={styles.note}>Bandlovlar faqat shu qurilma yoki brauzerda saqlanadi. Restoran bilan haqiqiy aloqa o‘rnatilmagan.</Text>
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
