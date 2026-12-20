import {
  type Booking, type BookingState, type Cancellation, type Confirmation, type BookingInput,
  type Slot, copyBooking, createBookingService, isTableFree, slotStart, tables,
} from './booking';
import type { SelectedDish } from './preorder';

export const STORAGE_KEY = 'silk-road-kitchen.bookings.v1';
export type StorageAdapter = { getItem(key: string): Promise<string | null>; setItem(key: string, value: string): Promise<void> };
export type StoreView = { status: 'loading' | 'ready' | 'error'; bookings: Booking[]; busy: boolean; error?: string };

function object(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function text(value: unknown): value is string { return typeof value === 'string' && value.trim().length > 0; }
function positive(value: unknown): value is number { return typeof value === 'number' && Number.isSafeInteger(value) && value > 0; }
function requireValid(condition: unknown): asserts condition {
  if (!condition) throw new Error('Saved booking data is invalid or uses an unsupported version.');
}

// Validate stored history without applying today's new-booking deadline or prices.
export function decodeBookings(raw: string | null): BookingState {
  if (raw === null) return { nextId: 0, bookings: [] };
  const state: unknown = JSON.parse(raw);
  requireValid(object(state) && state.version === 1 && typeof state.nextId === 'number' && Number.isSafeInteger(state.nextId) && state.nextId >= 0 && Array.isArray(state.bookings));
  const ids = new Set<string>(), references = new Set<string>(), submissions = new Set<string>();
  let largestId = 0;
  for (const row of state.bookings) {
    requireValid(object(row) && text(row.id) && /^booking-[1-9]\d*$/.test(row.id) && text(row.reference) && text(row.submissionId));
    requireValid(!ids.has(row.id) && !references.has(row.reference) && !submissions.has(row.submissionId));
    ids.add(row.id); references.add(row.reference); submissions.add(row.submissionId);
    const numericId = Number(row.id.slice(8));
    requireValid(Number.isSafeInteger(numericId)); largestId = Math.max(largestId, numericId);
    requireValid(object(row.customer) && text(row.customer.id) && text(row.customer.name) && typeof row.customer.phone === 'string' && /^\+998\d{9}$/.test(row.customer.phone));
    requireValid(typeof row.date === 'string' && typeof row.time === 'string');
    const arrival = slotStart(row.date, row.time);
    const table = tables.find(table => table.id === row.tableId);
    requireValid(arrival && table && positive(row.guests) && row.guests <= table.seats);
    requireValid(typeof row.status === 'string' && ['requested', 'confirmed', 'cancelled'].includes(row.status));
    if (row.preOrder !== undefined) {
      const order = row.preOrder;
      requireValid(object(order) && text(order.id) && order.bookingId === row.id && Array.isArray(order.items) && order.items.length > 0 && positive(order.totalUZS));
      let total = 0, longest = 0;
      const menuIds = new Set<string>();
      for (const item of order.items) {
        requireValid(object(item) && text(item.menuItemId) && !menuIds.has(item.menuItemId) && text(item.name) && positive(item.quantity) && positive(item.unitPriceUZS) && positive(item.preparationMinutes));
        menuIds.add(item.menuItemId);
        const subtotal = item.quantity * item.unitPriceUZS;
        total += subtotal; longest = Math.max(longest, item.preparationMinutes);
        requireValid(Number.isSafeInteger(subtotal) && Number.isSafeInteger(total) && item.subtotalUZS === subtotal);
      }
      const cookingMs = arrival.getTime() - longest * 60000;
      requireValid(Number.isFinite(cookingMs) && Math.abs(cookingMs) <= 8.64e15);
      requireValid(total === order.totalUZS && order.cookingStart === new Date(cookingMs).toISOString());
      const orderItems = order.items;
      const ticket = row.kitchenTicket;
      requireValid(object(ticket) && ticket.bookingReference === row.reference && ticket.arrival === arrival.toISOString() && ticket.cookingStart === order.cookingStart && Array.isArray(ticket.items) && ticket.items.length === order.items.length);
      ticket.items.forEach((item: unknown, index: number) => {
        const original = orderItems[index];
        requireValid(object(item) && item.name === original.name && item.quantity === original.quantity);
      });
    } else requireValid(row.kitchenTicket === undefined);
  }
  requireValid(state.nextId >= largestId);
  const bookings = state.bookings as Booking[];
  for (const booking of bookings) {
    if (booking.status !== 'cancelled') requireValid(isTableFree(booking.tableId, booking, bookings.filter(other => other.id !== booking.id)));
  }
  return { nextId: state.nextId, bookings: bookings.map(copyBooking) };
}

export function groupBookings(bookings: readonly Booking[], now = new Date()) {
  const upcoming = bookings.filter(b => b.status !== 'cancelled' && slotStart(b.date, b.time)!.getTime() >= now.getTime());
  const history = bookings.filter(b => !upcoming.includes(b));
  const compare = (a: Booking, b: Booking) => slotStart(a.date, a.time)!.getTime() - slotStart(b.date, b.time)!.getTime();
  upcoming.sort((a, b) => compare(a, b) || a.reference.localeCompare(b.reference));
  history.sort((a, b) => compare(b, a) || a.reference.localeCompare(b.reference));
  return { upcoming: upcoming.map(copyBooking), history: history.map(copyBooking) };
}

export function createPersistentBookingStore(storage: StorageAdapter, clock: () => Date = () => new Date()) {
  let state: BookingState = { nextId: 0, bookings: [] };
  let status: StoreView['status'] = 'loading';
  let error: string | undefined;
  let pending = 0;
  const initialView: StoreView = { status: 'loading', bookings: [], busy: false };
  let view = initialView;
  const listeners = new Set<() => void>();
  let loading: Promise<boolean> | undefined;
  let queue: Promise<unknown> = Promise.resolve();
  const inFlight = new Map<string, Promise<Confirmation>>();

  function publish() {
    view = { status, bookings: state.bookings.map(copyBooking), busy: pending > 0, error };
    listeners.forEach(listener => listener());
  }
  function enqueue<T>(work: () => Promise<T>): Promise<T> {
    pending++; error = undefined; publish();
    const operation = queue.then(work);
    queue = operation.catch(() => undefined);
    return operation.finally(() => { pending--; publish(); });
  }
  async function save(next: BookingState) {
    await storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, ...next }));
    state = next; error = undefined; publish();
  }

  return {
    getSnapshot: () => view,
    getServerSnapshot: () => initialView,
    subscribe(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; },
    list: () => state.bookings.map(copyBooking),
    load(): Promise<boolean> {
      if (loading) return loading;
      if (status === 'ready') return Promise.resolve(true);
      status = 'loading'; error = undefined; publish();
      const task = (async () => {
        try { state = decodeBookings(await storage.getItem(STORAGE_KEY)); status = 'ready'; error = undefined; publish(); return true; }
        catch { status = 'error'; error = 'Bookings could not be loaded. Your saved data has not been deleted. Please try again.'; publish(); return false; }
      })();
      loading = task;
      void task.finally(() => { loading = undefined; });
      return task;
    },
    check(slot: Slot) {
      if (status !== 'ready') return { errors: { storage: 'Please wait for your saved bookings to load.' }, alternatives: [] };
      return createBookingService(clock, state).check(slot);
    },
    confirm(input: BookingInput, submissionId: string, selection: readonly SelectedDish[] = []): Promise<Confirmation> {
      if (!submissionId.trim()) return Promise.resolve({ ok: false, errors: { storage: 'The booking attempt ID is invalid.' }, unavailable: false, alternatives: [] });
      const existing = inFlight.get(submissionId);
      if (existing) return existing;
      if (status !== 'ready') return Promise.resolve({ ok: false, errors: { storage: 'Bookings have not loaded yet. Please try again.' }, unavailable: false, alternatives: [] });
      const captured = { ...input }, dishes = selection.map(item => ({ ...item }));
      const task = enqueue<Confirmation>(async () => {
        const previous = state.bookings.find(b => b.submissionId === submissionId);
        if (previous) return { ok: true, booking: copyBooking(previous) };
        const candidate = createBookingService(clock, state);
        const result = candidate.confirm(captured, submissionId, dishes);
        if (!result.ok) return result;
        try { await save(candidate.snapshot()); return result; }
        catch {
          error = 'Your booking could not be saved. Your selections are still here; please try confirming again.'; publish();
          return { ok: false, errors: { storage: error }, unavailable: false, alternatives: [] };
        }
      });
      inFlight.set(submissionId, task);
      void task.finally(() => { inFlight.delete(submissionId); });
      return task;
    },
    cancel(id: string): Promise<Cancellation> {
      if (status !== 'ready') return Promise.resolve({ ok: false, error: 'Please wait for bookings to load.' });
      return enqueue<Cancellation>(async () => {
        const existing = state.bookings.find(b => b.id === id);
        if (existing?.status === 'cancelled') return { ok: true, booking: copyBooking(existing) };
        const candidate = createBookingService(clock, state);
        const result = candidate.cancel(id);
        if (!result.ok) return result;
        try { await save(candidate.snapshot()); return result; }
        catch { error = 'The booking could not be cancelled. Please try again.'; publish(); return { ok: false, error }; }
      });
    },
  };
}
