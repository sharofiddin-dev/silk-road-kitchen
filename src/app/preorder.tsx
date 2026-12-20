import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '../components/action-button';
import { DishImage } from '../components/dish-image';
import { Screen } from '../components/screen';
import { StorageStatus } from '../components/storage-status';
import { menuItems } from '../data/menu';
import { slotStart } from '../services/booking';
import { canPreOrder, priceSelection } from '../services/preorder';
import { useBookingDraft } from '../state/booking-draft';
import { colors, headingFont } from '../theme';
import { formatPrice } from '../utils/format-price';

export default function PreorderScreen() {
  const router = useRouter();
  const draft = useBookingDraft();
  const [message, setMessage] = useState('');
  const selection = Object.entries(draft.quantities).map(([menuItemId, quantity]) => ({ menuItemId, quantity }));
  const priced = priceSelection(selection);
  const arrival = slotStart(draft.form.date, draft.form.time);
  const allowed = !!arrival && canPreOrder(arrival);

  function goBack() { router.dismissTo('/booking'); }

  function changeQuantity(id: string, delta: number) {
    if (draft.storage.busy) return;
    const next = { ...draft.quantities };
    const quantity = (next[id] ?? 0) + delta;
    if (quantity < 0) return;
    if (quantity === 0) delete next[id]; else next[id] = quantity;
    const result = priceSelection(Object.entries(next).map(([menuItemId, count]) => ({ menuItemId, quantity: count })));
    if (result.error) { setMessage(result.error); return; }
    draft.setQuantities(next);
    setMessage('');
  }

  async function confirm(withDishes: boolean) {
    const result = await draft.finish(withDishes ? selection : []);
    if (result.ok) router.dismissTo('/booking');
    else setMessage(result.unavailable ? 'No suitable table is available. Go back and choose another time.' : '');
  }

  if (draft.storage.status !== 'ready') return <Screen><StorageStatus /></Screen>;

  if (!draft.hasDraft) {
    return (
      <Screen>
        <Text accessibilityRole="header" style={styles.title}>Enter your booking details first</Text>
        <Text style={styles.body}>Choose a date, time and party size, then check table availability.</Text>
        <ActionButton label="Book a table" onPress={() => { draft.reset(); router.replace('/booking'); }} />
      </Screen>
    );
  }

  return (
    <Screen>
      <StorageStatus />
      <ActionButton secondary label="Back" onPress={goBack} />
      <View style={styles.section}>
        <Text accessibilityRole="header" style={styles.title}>Choose dishes</Text>
        <Text style={styles.body}>{draft.form.date} · {draft.form.time} · {draft.form.guests} {draft.form.guests === 1 ? 'guest' : 'guests'}</Text>
        <Text style={styles.note}>Pre-ordering food is optional. Prices are sample prices.</Text>
      </View>

      {!allowed && <Text accessibilityRole="alert" style={styles.error}>Pre-orders require at least 2 hours of notice. Go back to change the time or confirm without food.</Text>}
      {allowed && menuItems.map(item => {
        const quantity = draft.quantities[item.id] ?? 0;
        return (
          <View key={item.id} style={styles.card}>
            <DishImage source={item.image.source} label={item.image.label} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.body}>{formatPrice(item.priceUZS)} · {item.preparationMinutes} minutes</Text>
            <View style={styles.controls}>
              <Pressable accessibilityRole="button" accessibilityLabel={`${item.name}: decrease quantity`}
                accessibilityState={{ disabled: quantity === 0 || draft.storage.busy }} disabled={quantity === 0 || draft.storage.busy}
                onPress={() => changeQuantity(item.id, -1)} style={[styles.quantityButton, quantity === 0 && styles.disabled]}>
                <Text style={styles.symbol}>−</Text>
              </Pressable>
              <Text accessibilityLiveRegion="polite" style={styles.count}>{quantity} selected</Text>
              <Pressable accessibilityRole="button" accessibilityLabel={`${item.name}: increase quantity`}
                disabled={draft.storage.busy} accessibilityState={{ disabled: draft.storage.busy }}
                onPress={() => changeQuantity(item.id, 1)} style={styles.quantityButton}>
                <Text style={styles.symbol}>+</Text>
              </Pressable>
            </View>
          </View>
        );
      })}

      <View style={styles.card} accessibilityLiveRegion="polite">
        <Text accessibilityRole="header" style={styles.name}>Selected dishes</Text>
        {!priced.items.length && <Text style={styles.note}>No dishes selected. You can book a table without food.</Text>}
        {priced.items.map(item => <Text key={item.menuItemId} style={styles.body}>{item.name} × {item.quantity} — {formatPrice(item.subtotalUZS)}</Text>)}
        <Text style={styles.total}>Total: {formatPrice(priced.totalUZS)}</Text>
      </View>

      {!!(message || priced.error) && <Text accessibilityRole="alert" style={styles.error}>{message || priced.error}</Text>}
      {Object.entries(draft.errors).filter(([, value]) => value).map(([key, value]) => <Text key={key} accessibilityRole="alert" style={styles.error}>{value}</Text>)}
      {allowed && priced.items.length > 0 && <ActionButton disabled={draft.storage.busy} label="Confirm with food" onPress={() => { void confirm(true); }} />}
      <ActionButton disabled={draft.storage.busy} secondary label="Confirm without food" onPress={() => { void confirm(false); }} />
      <Text style={styles.note}>Demo bookings and local kitchen summaries are saved on this device.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { gap: 12 },
  title: { color: colors.primary, fontFamily: headingFont, fontSize: 34 },
  card: { padding: 16, borderRadius: 20, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, gap: 14 },
  name: { color: colors.primary, fontSize: 21, fontWeight: '600' },
  body: { color: colors.text, fontSize: 17, lineHeight: 27 },
  note: { color: colors.muted, fontSize: 16, lineHeight: 25 },
  controls: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 14 },
  quantityButton: { minWidth: 56, minHeight: 56, padding: 14, borderRadius: 14, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  symbol: { fontSize: 22, color: colors.white, fontWeight: '600' },
  count: { color: colors.primary, fontSize: 20, flexShrink: 1 },
  disabled: { opacity: 0.4 },
  total: { color: colors.primary, fontSize: 23, fontWeight: '700' },
  error: { color: '#9C2929', fontSize: 17, lineHeight: 27 },
});
