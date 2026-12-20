import { preparePreOrder, type KitchenTicket, type PreOrder, type SelectedDish } from './preorder';

export type Customer = { id: string; name: string; phone: string };
export type Table = { id: string; number: number; seats: number };
export type Booking = {
  id: string;
  reference: string;
  customer: Customer;
  tableId: string;
  date: string;
  time: string;
  guests: number;
  status: 'requested' | 'confirmed' | 'cancelled';
  submissionId?: string;
  preOrder?: PreOrder;
  kitchenTicket?: KitchenTicket;
};
export type Slot = { date: string; time: string; guests: number };
export type BookingInput = Slot & { name: string; phone: string };
export type FormErrors = Partial<Record<keyof BookingInput | 'preOrder' | 'storage', string>>;

export const tables: Table[] = [2, 2, 4, 4, 6, 6].map((seats, i) => ({
  id: `table-${i + 1}`, number: i + 1, seats,
}));

export const bookingTimes = Array.from({ length: 21 }, (_, i) => {
  const minutes = 11 * 60 + i * 30;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
});

export function localDateText(date: Date): string {
  return `${String(date.getFullYear()).padStart(4, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function slotStart(date: string, time: string): Date | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !bookingTimes.includes(time)) return;
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const value = new Date(0);
  value.setFullYear(year, month - 1, day);
  value.setHours(hour, minute, 0, 0);
  if (value.getFullYear() !== year || value.getMonth() !== month - 1 || value.getDate() !== day) return;
  return value;
}

export function endTime(time: string): string {
  return `${String(Number(time.slice(0, 2)) + 2).padStart(2, '0')}:${time.slice(3)}`;
}

export function normalizePhone(phone: string): string {
  return phone.replace(/[\s()\-]/g, '');
}

export function validateSlot(slot: Slot, now = new Date()): FormErrors {
  const errors: FormErrors = {};
  if (!bookingTimes.includes(slot.time)) errors.time = '11:00–21:00 oralig‘idagi vaqtni tanlang.';
  // Check the date independently so an empty time does not hide a date error.
  if (!slotStart(slot.date, '11:00')) errors.date = 'Sanani YYYY-MM-DD shaklida to‘g‘ri kiriting.';
  const start = slotStart(slot.date, slot.time);
  if (start && start.getTime() <= now.getTime()) errors.time = 'Kelajakdagi sana va vaqtni tanlang.';
  if (!Number.isInteger(slot.guests) || slot.guests < 1 || slot.guests > 6) {
    errors.guests = 'Mehmonlar soni 1 dan 6 gacha bo‘lishi kerak.';
  }
  return errors;
}

export function validateBooking(input: BookingInput, now = new Date()): FormErrors {
  const errors = validateSlot(input, now);
  if (!input.name.trim()) errors.name = 'Ismingizni kiriting.';
  if (!/^\+998\d{9}$/.test(normalizePhone(input.phone))) errors.phone = '+998 va undan keyin 9 ta raqam kiriting.';
  return errors;
}

export function isTableFree(tableId: string, slot: Slot, records: readonly Booking[]): boolean {
  const start = slotStart(slot.date, slot.time);
  if (!start) return false;
  const startMs = start.getTime();
  const endMs = startMs + 2 * 60 * 60 * 1000;
  return !records.some((booking) => {
    if (booking.tableId !== tableId || booking.date !== slot.date || booking.status === 'cancelled') return false;
    const existingStart = slotStart(booking.date, booking.time)?.getTime();
    return existingStart !== undefined && startMs < existingStart + 2 * 60 * 60 * 1000 && existingStart < endMs;
  });
}

export function findFreeTable(slot: Slot, records: readonly Booking[], now = new Date()): Table | undefined {
  if (Object.keys(validateSlot(slot, now)).length) return;
  return tables.find((table) => table.seats >= slot.guests && isTableFree(table.id, slot, records));
}

export function alternativeTimes(slot: Slot, records: readonly Booking[], now = new Date()): string[] {
  const target = slotStart(slot.date, slot.time)?.getTime();
  if (target === undefined) return [];
  return bookingTimes.filter((time) => time !== slot.time && findFreeTable({ ...slot, time }, records, now))
    .sort((a, b) => {
      const aMs = slotStart(slot.date, a)!.getTime();
      const bMs = slotStart(slot.date, b)!.getTime();
      return Math.abs(aMs - target) - Math.abs(bMs - target) || aMs - bMs;
    }).slice(0, 3);
}

export type Availability = { table?: Table; alternatives: string[]; errors: FormErrors };
export type Confirmation =
  | { ok: true; booking: Booking }
  | { ok: false; errors: FormErrors; alternatives: string[]; unavailable: boolean };

export type BookingState = { nextId: number; bookings: Booking[] };
export type Cancellation = { ok: true; booking: Booking } | { ok: false; error: string };

export function copyBooking(booking: Booking): Booking {
  return { ...booking, customer: { ...booking.customer },
    ...(booking.preOrder ? { preOrder: { ...booking.preOrder, items: booking.preOrder.items.map(item => ({ ...item })) } } : {}),
    ...(booking.kitchenTicket ? { kitchenTicket: { ...booking.kitchenTicket, items: booking.kitchenTicket.items.map(item => ({ ...item })) } } : {}),
  };
}

// This store lasts for this JS application session only. No backend is contacted.
export function createBookingService(clock: () => Date = () => new Date(), initial?: BookingState) {
  const records: Booking[] = initial?.bookings.map(copyBooking) ?? [];
  const submissions = new Map<string, Booking>();
  for (const record of records) if (record.submissionId) submissions.set(record.submissionId, record);
  let nextId = initial?.nextId ?? 0;

  return {
    check(slot: Slot): Availability {
      const now = clock();
      const errors = validateSlot(slot, now);
      if (Object.keys(errors).length) return { errors, alternatives: [] };
      const table = findFreeTable(slot, records, now);
      return { errors, table, alternatives: table ? [] : alternativeTimes(slot, records, now) };
    },
    confirm(input: BookingInput, submissionId: string, selection: readonly SelectedDish[] = []): Confirmation {
      const previous = submissions.get(submissionId);
      if (previous) return { ok: true, booking: copyBooking(previous) };
      const now = clock();
      const errors = validateBooking(input, now);
      if (Object.keys(errors).length) return { ok: false, errors, alternatives: [], unavailable: false };
      const prepared = preparePreOrder(`booking-${nextId + 1}`, selection, slotStart(input.date, input.time)!, now);
      if (prepared.error) return { ok: false, errors: { preOrder: prepared.error }, alternatives: [], unavailable: false };
      const table = findFreeTable(input, records, now);
      if (!table) return { ok: false, errors: {}, alternatives: alternativeTimes(input, records, now), unavailable: true };
      if (nextId >= Number.MAX_SAFE_INTEGER) return { ok: false, errors: { storage: 'Yangi bandlov raqamini yaratib bo‘lmadi.' }, alternatives: [], unavailable: false };
      // Validation, selection and insertion are synchronous: no partial record exists.
      const id = ++nextId;
      const reference = `SRK-${now.getTime().toString(36).toUpperCase()}-${id}`;
      const booking: Booking = {
        id: `booking-${id}`, reference, submissionId,
        customer: { id: `customer-${id}`, name: input.name.trim(), phone: normalizePhone(input.phone) },
        tableId: table.id, date: input.date, time: input.time, guests: input.guests, status: 'confirmed',
        ...(prepared.order ? { preOrder: prepared.order, kitchenTicket: {
          bookingReference: reference, arrival: slotStart(input.date, input.time)!.toISOString(),
          cookingStart: prepared.order.cookingStart,
          items: prepared.order.items.map(item => ({ name: item.name, quantity: item.quantity })),
        } } : {}),
      };
      records.push(booking);
      submissions.set(submissionId, booking);
      return { ok: true, booking: copyBooking(booking) };
    },
    // Return copies so callers cannot accidentally alter availability records.
    list(): Booking[] {
      return records.map(copyBooking);
    },
    snapshot(): BookingState { return { nextId, bookings: records.map(copyBooking) }; },
    cancel(id: string): Cancellation {
      const booking = records.find(record => record.id === id);
      if (!booking) return { ok: false, error: 'Bandlov topilmadi.' };
      booking.status = 'cancelled';
      return { ok: true, booking: copyBooking(booking) };
    },
  };
}

export const bookingService = createBookingService();
