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

  if (draft.storage.status !== 'ready') return <Screen><StorageStatus /><ActionButton secondary label="Back" onPress={goBack} /></Screen>;

  if (confirmed) {
    const table = tables.find((item) => item.id === confirmed.tableId)!;
    return (
      <Screen>
        <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
        <Text accessibilityRole="header" style={styles.title}>{confirmed.status === 'cancelled' ? 'Booking cancelled' : 'Booking confirmed'}</Text>
        <View style={styles.panel}>
          <Text style={styles.label}>Booking reference</Text>
          <Text selectable style={styles.reference}>{confirmed.reference}</Text>
          <Text style={styles.body}>Date: {confirmed.date}</Text>
          <Text style={styles.body}>Time: {confirmed.time}–{endTime(confirmed.time)}</Text>
          <Text style={styles.body}>Guests: {confirmed.guests}</Text>
          <Text style={styles.body}>Table: {table.number} ({table.seats} seats)</Text>
          <Text style={styles.body}>Name: {confirmed.customer.name}</Text>
          <Text style={styles.body}>Phone: {confirmed.customer.phone}</Text>
        </View>
        <ConfirmedPreorder booking={confirmed} />
        <Text style={styles.note}>Your booking is saved on this device. This is a local demo; no message is sent to the restaurant.</Text>
        <ActionButton label="View my bookings" onPress={() => router.replace('/bookings')} />
        <ActionButton label="Back to Home" onPress={() => router.replace('/')} />
        <ActionButton disabled={draft.storage.busy} secondary label="Book another table" onPress={resetForm} />
      </Screen>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen>
        <StorageStatus />
        <FieldError text={errors.storage} />
        <ActionButton secondary label="Back" onPress={goBack} />
        <View style={styles.field}>
          <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
          <Text accessibilityRole="header" style={styles.title}>Book a table</Text>
          <Text style={styles.note}>Each booking lasts 2 hours. Open daily 11:00–23:00.</Text>
        </View>

        <View style={styles.field}>
          <Text nativeID="booking-date-label" style={styles.label}>Date</Text>
          <TextInput editable={!draft.storage.busy} value={form.date} onChangeText={(date) => changeSlot({ date })}
            accessibilityLabel="Date in YYYY-MM-DD format" accessibilityLabelledBy="booking-date-label"
            placeholder="For example: 2027-01-15" placeholderTextColor={colors.muted}
            autoCapitalize="none" autoCorrect={false} maxLength={10} style={styles.input} />
          <Text style={styles.note}>Enter the date as year-month-day: YYYY-MM-DD.</Text>
          <FieldError text={errors.date} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Time</Text>
          <View accessibilityRole="radiogroup" accessibilityLabel="Booking time" style={styles.choices}>
            {bookingTimes.map((time) => <Choice disabled={draft.storage.busy} key={time} label={time} selected={form.time === time} onPress={() => changeSlot({ time })} />)}
          </View>
          <FieldError text={errors.time} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Number of guests</Text>
          <View accessibilityRole="radiogroup" accessibilityLabel="Number of guests" style={styles.choices}>
            {[1, 2, 3, 4, 5, 6].map((guests) => <Choice disabled={draft.storage.busy} key={guests} label={`${guests} ${guests === 1 ? 'guest' : 'guests'}`} selected={form.guests === guests} onPress={() => changeSlot({ guests })} />)}
          </View>
          <FieldError text={errors.guests} />
        </View>

        <View style={styles.field}>
          <Text nativeID="booking-name-label" style={styles.label}>Your name</Text>
          <TextInput editable={!draft.storage.busy} value={form.name} onChangeText={(value) => changeCustomer('name', value)}
            accessibilityLabel="Your name" accessibilityLabelledBy="booking-name-label"
            placeholder="Enter your name" placeholderTextColor={colors.muted}
            autoComplete="name" style={styles.input} />
          <FieldError text={errors.name} />
        </View>

        <View style={styles.field}>
          <Text nativeID="booking-phone-label" style={styles.label}>Phone number</Text>
          <TextInput editable={!draft.storage.busy} value={form.phone} onChangeText={(value) => changeCustomer('phone', value)}
            accessibilityLabel="Phone number, starting with +998" accessibilityLabelledBy="booking-phone-label"
            placeholder="+998 90 123 45 67" placeholderTextColor={colors.muted}
            keyboardType="phone-pad" autoComplete="tel" style={styles.input} />
          <FieldError text={errors.phone} />
        </View>

        <ActionButton disabled={draft.storage.busy} label="Check availability" onPress={() => checkAvailability()} />

        {availability && (
          <View style={styles.panel} accessibilityLiveRegion="polite">
            {availability.table ? (
              <>
                <Text accessibilityRole="header" style={styles.panelTitle}>A table is available</Text>
                <Text style={styles.body}>Table {availability.table.number}, {availability.table.seats} seats</Text>
                <Text style={styles.body}>{form.date} · {form.time}–{endTime(form.time)}</Text>
                <Text style={styles.note}>Table availability will be checked again when you confirm.</Text>
                <ActionButton disabled={draft.storage.busy} label="Choose dishes" onPress={chooseDishes} />
                <ActionButton disabled={draft.storage.busy} secondary label="Confirm without food" onPress={confirm} />
              </>
            ) : (
              <>
                <Text accessibilityRole="header" style={styles.panelTitle}>No suitable table is available at this time</Text>
                <Text style={styles.body}>{availability.alternatives.length ? 'Choose one of these available times:' : 'Choose another date or time.'}</Text>
                {availability.alternatives.map((time) => <ActionButton key={time} secondary label={`Choose ${time}`} onPress={() => chooseAlternative(time)} />)}
              </>
            )}
          </View>
        )}
        <Text style={styles.note}>Demo bookings are saved on this device and restored when you reopen the app.</Text>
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
