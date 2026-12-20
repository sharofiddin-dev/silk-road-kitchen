import { StyleSheet, Text, View } from 'react-native';
import type { Booking } from '../services/booking';
import { localDateText } from '../services/booking';
import { colors, headingFont } from '../theme';
import { formatPrice } from '../utils/format-price';

function localTime(iso: string) {
  const value = new Date(iso);
  return `${localDateText(value)} ${String(value.getHours()).padStart(2, '0')}:${String(value.getMinutes()).padStart(2, '0')}`;
}

export function ConfirmedPreorder({ booking }: { booking: Booking }) {
  if (!booking.preOrder) return null;
  return (
    <>
      <View style={styles.panel}>
        <Text accessibilityRole="header" style={styles.heading}>Selected dishes</Text>
        {booking.preOrder.items.map(item => (
          <Text key={item.menuItemId} style={styles.body}>{item.name} × {item.quantity} — {formatPrice(item.subtotalUZS)}</Text>
        ))}
        <Text style={styles.total}>Total: {formatPrice(booking.preOrder.totalUZS)}</Text>
      </View>
      {booking.kitchenTicket && (
        <View style={styles.panel}>
          <Text accessibilityRole="header" style={styles.heading}>Local kitchen summary</Text>
          {booking.status === 'cancelled' && <Text style={styles.body}>Historical summary for a cancelled booking.</Text>}
          <Text style={styles.body}>Booking: {booking.kitchenTicket.bookingReference}</Text>
          <Text style={styles.body}>Arrival: {localTime(booking.kitchenTicket.arrival)}</Text>
          {booking.kitchenTicket.items.map((item, index) => <Text key={index} style={styles.body}>{item.name}: {item.quantity}</Text>)}
          <Text style={styles.body}>Cooking starts: {localTime(booking.kitchenTicket.cookingStart)}</Text>
          <Text style={styles.body}>This is an on-device demo summary. No message was sent to a real kitchen.</Text>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  panel: { backgroundColor: colors.soft, borderRadius: 20, padding: 20, gap: 14 },
  heading: { fontFamily: headingFont, color: colors.primary, fontSize: 25 },
  body: { color: colors.text, fontSize: 17, lineHeight: 27 },
  total: { color: colors.primary, fontSize: 20, fontWeight: '700' },
});
