import { useRouter } from 'expo-router';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { ActionButton } from '../components/action-button';
import { Screen } from '../components/screen';
import { ConfirmedPreorder } from '../components/confirmed-preorder';
import { StorageStatus } from '../components/storage-status';
import { useBookingDraft } from '../state/booking-draft';
import {
  type BookingInput, bookingTimes, endTime, tables,
} from '../services/booking';
import { colors, headingFont } from '../theme';

function FieldError({ text }: { text?: string }) {
  return text ? <Text accessibilityRole="alert" style={styles.error}>{text}</Text> : null;
}

function Choice({ label, selected, onPress, disabled }: { label: string; selected: boolean; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable disabled={disabled} accessibilityRole="radio" accessibilityState={{ checked: selected, disabled }}
      accessibilityLabel={label} onPress={onPress}
      style={({ pressed }) => [styles.choice, selected && styles.selected, pressed && styles.pressed]}>
      <Text style={[styles.choiceText, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

export default function BookingScreen() {
  const router = useRouter();
  const draft = useBookingDraft();
  const { form, errors, availability, confirmed } = draft;
  const changeSlot = draft.updateForm;
  const checkAvailability = draft.check;
  const resetForm = draft.reset;

  function changeCustomer(key: 'name' | 'phone', value: string) {
    draft.updateForm({ [key]: value });
  }
  function chooseAlternative(time: string) {
    draft.updateForm({ time });
    draft.check({ ...form, time });
  }
  function confirm() { void draft.finish([]); }
  function chooseDishes() {
    if (draft.beginPreorder()) router.push('/preorder');
  }

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  if (draft.storage.status !== 'ready') return <Screen><StorageStatus /><ActionButton secondary label="Orqaga" onPress={goBack} /></Screen>;

  if (confirmed) {
    const table = tables.find((item) => item.id === confirmed.tableId)!;
    return (
      <Screen>
        <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
        <Text accessibilityRole="header" style={styles.title}>{confirmed.status === 'cancelled' ? 'Bandlov bekor qilingan' : 'Bandlov tasdiqlandi'}</Text>
        <View style={styles.panel}>
          <Text style={styles.label}>Bandlov raqami</Text>
          <Text selectable style={styles.reference}>{confirmed.reference}</Text>
          <Text style={styles.body}>Sana: {confirmed.date}</Text>
          <Text style={styles.body}>Vaqt: {confirmed.time}–{endTime(confirmed.time)}</Text>
          <Text style={styles.body}>Mehmonlar: {confirmed.guests} kishi</Text>
          <Text style={styles.body}>Stol: {table.number} ({table.seats} kishilik)</Text>
          <Text style={styles.body}>Ism: {confirmed.customer.name}</Text>
          <Text style={styles.body}>Telefon: {confirmed.customer.phone}</Text>
        </View>
        <ConfirmedPreorder booking={confirmed} />
        <Text style={styles.note}>Bandlov shu qurilmada saqlandi. Bu lokal demo; restoranga xabar yuborilmaydi.</Text>
        <ActionButton label="Buyurtmalarimni ko‘rish" onPress={() => router.replace('/bookings')} />
        <ActionButton label="Bosh sahifaga qaytish" onPress={() => router.replace('/')} />
        <ActionButton disabled={draft.storage.busy} secondary label="Yana stol band qilish" onPress={resetForm} />
      </Screen>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen>
        <StorageStatus />
        <FieldError text={errors.storage} />
        <ActionButton secondary label="Orqaga" onPress={goBack} />
        <View style={styles.field}>
          <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
          <Text accessibilityRole="header" style={styles.title}>Stol band qilish</Text>
          <Text style={styles.note}>Bandlov 2 soat davom etadi. Har kuni 11:00–23:00.</Text>
        </View>

        <View style={styles.field}>
          <Text nativeID="booking-date-label" style={styles.label}>Sana</Text>
          <TextInput editable={!draft.storage.busy} value={form.date} onChangeText={(date) => changeSlot({ date })}
            accessibilityLabel="Sana, YYYY-MM-DD shaklida" accessibilityLabelledBy="booking-date-label"
            placeholder="Masalan: 2027-01-15" placeholderTextColor={colors.muted}
            autoCapitalize="none" autoCorrect={false} maxLength={10} style={styles.input} />
          <Text style={styles.note}>Yil-oy-kun shaklida kiriting: YYYY-MM-DD.</Text>
          <FieldError text={errors.date} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Vaqt</Text>
          <View accessibilityRole="radiogroup" accessibilityLabel="Bandlov vaqti" style={styles.choices}>
            {bookingTimes.map((time) => <Choice disabled={draft.storage.busy} key={time} label={time} selected={form.time === time} onPress={() => changeSlot({ time })} />)}
          </View>
          <FieldError text={errors.time} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Mehmonlar soni</Text>
          <View accessibilityRole="radiogroup" accessibilityLabel="Mehmonlar soni" style={styles.choices}>
            {[1, 2, 3, 4, 5, 6].map((guests) => <Choice disabled={draft.storage.busy} key={guests} label={`${guests} kishi`} selected={form.guests === guests} onPress={() => changeSlot({ guests })} />)}
          </View>
          <FieldError text={errors.guests} />
        </View>

        <View style={styles.field}>
          <Text nativeID="booking-name-label" style={styles.label}>Ismingiz</Text>
          <TextInput editable={!draft.storage.busy} value={form.name} onChangeText={(value) => changeCustomer('name', value)}
            accessibilityLabel="Ismingiz" accessibilityLabelledBy="booking-name-label"
            placeholder="Ismingizni kiriting" placeholderTextColor={colors.muted}
            autoComplete="name" style={styles.input} />
          <FieldError text={errors.name} />
        </View>

        <View style={styles.field}>
          <Text nativeID="booking-phone-label" style={styles.label}>Telefon raqamingiz</Text>
          <TextInput editable={!draft.storage.busy} value={form.phone} onChangeText={(value) => changeCustomer('phone', value)}
            accessibilityLabel="Telefon raqamingiz, +998 bilan boshlanadi" accessibilityLabelledBy="booking-phone-label"
            placeholder="+998 90 123 45 67" placeholderTextColor={colors.muted}
            keyboardType="phone-pad" autoComplete="tel" style={styles.input} />
          <FieldError text={errors.phone} />
        </View>

        <ActionButton disabled={draft.storage.busy} label="Mavjudlikni tekshirish" onPress={() => checkAvailability()} />

        {availability && (
          <View style={styles.panel} accessibilityLiveRegion="polite">
            {availability.table ? (
              <>
                <Text accessibilityRole="header" style={styles.panelTitle}>Bo‘sh stol bor</Text>
                <Text style={styles.body}>{availability.table.number}-stol, {availability.table.seats} kishilik</Text>
                <Text style={styles.body}>{form.date} · {form.time}–{endTime(form.time)}</Text>
                <Text style={styles.note}>Stol tasdiqlash paytida yana tekshiriladi.</Text>
                <ActionButton disabled={draft.storage.busy} label="Taom tanlash" onPress={chooseDishes} />
                <ActionButton disabled={draft.storage.busy} secondary label="Taomsiz tasdiqlash" onPress={confirm} />
              </>
            ) : (
              <>
                <Text accessibilityRole="header" style={styles.panelTitle}>Bu vaqtda mos bo‘sh stol yo‘q</Text>
                <Text style={styles.body}>{availability.alternatives.length ? 'Quyidagi vaqtlardan birini tanlang:' : 'Boshqa sana yoki vaqtni tanlang.'}</Text>
                {availability.alternatives.map((time) => <ActionButton key={time} secondary label={`${time} ni tanlash`} onPress={() => chooseAlternative(time)} />)}
              </>
            )}
          </View>
        )}
        <Text style={styles.note}>Demo: bandlovlar shu qurilmada saqlanadi va qayta ochilganda tiklanadi.</Text>
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  eyebrow: { color: colors.primary, fontSize: 12, fontWeight: '700', letterSpacing: 2 },
  title: { color: colors.primary, fontFamily: headingFont, fontSize: 34 },
  field: { gap: 10 },
  label: { color: colors.text, fontSize: 18, fontWeight: '600' },
  input: { minHeight: 56, borderWidth: 1, borderColor: colors.muted, borderRadius: 14, backgroundColor: colors.white, color: colors.text, fontSize: 18, padding: 16 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  choice: { minHeight: 56, minWidth: 82, padding: 14, borderRadius: 14, borderWidth: 1, borderColor: colors.primary, justifyContent: 'center', alignItems: 'center' },
  selected: { backgroundColor: colors.primary },
  choiceText: { color: colors.primary, fontSize: 18 },
  selectedText: { color: colors.white, fontWeight: '700' },
  pressed: { opacity: 0.75 },
  error: { color: '#9C2929', fontSize: 16, lineHeight: 24 },
  note: { color: colors.muted, fontSize: 16, lineHeight: 25 },
  body: { color: colors.text, fontSize: 18, lineHeight: 28 },
  panel: { backgroundColor: colors.soft, padding: 20, borderRadius: 20, gap: 14 },
  panelTitle: { color: colors.primary, fontFamily: headingFont, fontSize: 25 },
  reference: { color: colors.primary, fontSize: 22, fontWeight: '700' },
});
