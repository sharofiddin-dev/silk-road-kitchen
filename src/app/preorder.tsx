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
    else setMessage(result.unavailable ? 'Mos bo‘sh stol qolmadi. Orqaga qaytib, boshqa vaqtni tanlang.' : '');
  }

  if (draft.storage.status !== 'ready') return <Screen><StorageStatus /></Screen>;

  if (!draft.hasDraft) {
    return (
      <Screen>
        <Text accessibilityRole="header" style={styles.title}>Avval bandlov ma'lumotlarini kiriting</Text>
        <Text style={styles.body}>Sana, vaqt va mehmonlar sonini tanlab, bo‘sh stolni tekshiring.</Text>
        <ActionButton label="Stol band qilish" onPress={() => { draft.reset(); router.replace('/booking'); }} />
      </Screen>
    );
  }

  return (
    <Screen>
      <StorageStatus />
      <ActionButton secondary label="Orqaga" onPress={goBack} />
      <View style={styles.section}>
        <Text accessibilityRole="header" style={styles.title}>Taom tanlash</Text>
        <Text style={styles.body}>{draft.form.date} · {draft.form.time} · {draft.form.guests} kishi</Text>
        <Text style={styles.note}>Taom buyurtmasi ixtiyoriy. Narxlar namuna sifatida berilgan.</Text>
      </View>

      {!allowed && <Text accessibilityRole="alert" style={styles.error}>Taomlarni kamida 2 soat oldin buyurtma qilish kerak. Orqaga qaytib vaqtni o‘zgartiring yoki taomsiz tasdiqlang.</Text>}
      {allowed && menuItems.map(item => {
        const quantity = draft.quantities[item.id] ?? 0;
        return (
          <View key={item.id} style={styles.card}>
            <DishImage source={item.image.source} label={item.image.label} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.body}>{formatPrice(item.priceUZS)} · {item.preparationMinutes} daqiqa</Text>
            <View style={styles.controls}>
              <Pressable accessibilityRole="button" accessibilityLabel={`${item.name} sonini kamaytirish`}
                accessibilityState={{ disabled: quantity === 0 || draft.storage.busy }} disabled={quantity === 0 || draft.storage.busy}
                onPress={() => changeQuantity(item.id, -1)} style={[styles.quantityButton, quantity === 0 && styles.disabled]}>
                <Text style={styles.symbol}>−</Text>
              </Pressable>
              <Text accessibilityLiveRegion="polite" style={styles.count}>{quantity} ta</Text>
              <Pressable accessibilityRole="button" accessibilityLabel={`${item.name} sonini oshirish`}
                disabled={draft.storage.busy} accessibilityState={{ disabled: draft.storage.busy }}
                onPress={() => changeQuantity(item.id, 1)} style={styles.quantityButton}>
                <Text style={styles.symbol}>+</Text>
              </Pressable>
            </View>
          </View>
        );
      })}

      <View style={styles.card} accessibilityLiveRegion="polite">
        <Text accessibilityRole="header" style={styles.name}>Tanlangan taomlar</Text>
        {!priced.items.length && <Text style={styles.note}>Taom tanlanmagan. Taomsiz bandlov qilishingiz mumkin.</Text>}
        {priced.items.map(item => <Text key={item.menuItemId} style={styles.body}>{item.name} × {item.quantity} — {formatPrice(item.subtotalUZS)}</Text>)}
        <Text style={styles.total}>Jami: {formatPrice(priced.totalUZS)}</Text>
      </View>

      {!!(message || priced.error) && <Text accessibilityRole="alert" style={styles.error}>{message || priced.error}</Text>}
      {Object.entries(draft.errors).filter(([, value]) => value).map(([key, value]) => <Text key={key} accessibilityRole="alert" style={styles.error}>{value}</Text>)}
      {allowed && priced.items.length > 0 && <ActionButton disabled={draft.storage.busy} label="Taomlar bilan tasdiqlash" onPress={() => { void confirm(true); }} />}
      <ActionButton disabled={draft.storage.busy} secondary label="Taomsiz tasdiqlash" onPress={() => { void confirm(false); }} />
      <Text style={styles.note}>Demo: bandlov va mahalliy oshxona xulosasi shu qurilmada saqlanadi.</Text>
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
