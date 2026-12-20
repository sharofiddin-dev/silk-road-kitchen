import { createContext, type PropsWithChildren, useContext, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  type Availability, type BookingInput, type Confirmation, type FormErrors,
  slotStart, validateBooking,
} from '../services/booking';
import type { SelectedDish } from '../services/preorder';
import { persistentBookings } from '../services/persistent-bookings';

const emptyForm: BookingInput = { date: '', time: '', guests: 2, name: '', phone: '+998' };
let sequence = 0;

function useDraftState() {
  const storage = useSyncExternalStore(persistentBookings.subscribe, persistentBookings.getSnapshot, persistentBookings.getServerSnapshot);
  useEffect(() => { void persistentBookings.load(); }, []);
  const [form, setForm] = useState<BookingInput>({ ...emptyForm });
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [availability, setAvailability] = useState<Availability>();
  const [confirmedId, setConfirmedId] = useState<string>();
  const confirmed = storage.bookings.find(booking => booking.id === confirmedId);
  const [entered, setEntered] = useState(false);
  const submission = useRef('');
  const settled = useRef<string | undefined>(undefined);
  const saving = useRef<Promise<Confirmation> | undefined>(undefined);

  function updateForm(change: Partial<BookingInput>) {
    if (persistentBookings.getSnapshot().busy) return;
    setForm(previous => ({ ...previous, ...change }));
    setErrors({});
    if ('date' in change || 'time' in change || 'guests' in change) {
      setAvailability(undefined);
      setEntered(false);
    }
  }

  function check(nextForm = form) {
    const result = persistentBookings.check(nextForm);
    setErrors(result.errors);
    setAvailability(Object.keys(result.errors).length ? undefined : result);
    if (!result.table) setEntered(false);
    return result;
  }

  function beginPreorder() {
    if (storage.status !== 'ready' || storage.busy) return false;
    const validation = validateBooking(form);
    if (Object.keys(validation).length) { setErrors(validation); return false; }
    const result = check();
    if (!result.table) return false;
    setEntered(true);
    return true;
  }

  function finish(selection: readonly SelectedDish[]): Promise<Confirmation> {
    if (saving.current) return saving.current;
    const previous = persistentBookings.list().find(booking => booking.id === settled.current);
    if (previous) return Promise.resolve({ ok: true, booking: previous });
    if (!submission.current) submission.current = `form-${Date.now()}-${++sequence}`;
    const task = (async () => {
      const result = await persistentBookings.confirm(form, submission.current, selection);
      if (result.ok) {
        settled.current = result.booking.id;
        setConfirmedId(result.booking.id);
        setQuantities({});
        setErrors({});
        setEntered(false);
      } else {
        setErrors(result.errors);
        if (result.unavailable) setAvailability({ errors: {}, alternatives: result.alternatives });
        else if (result.errors.date || result.errors.time || result.errors.guests) setAvailability(undefined);
      }
      return result;
    })();
    saving.current = task;
    void task.finally(() => { saving.current = undefined; });
    return task;
  }

  function reset() {
    if (persistentBookings.getSnapshot().busy) return;
    setForm({ ...emptyForm }); setQuantities({}); setErrors({});
    setAvailability(undefined); setConfirmedId(undefined); setEntered(false);
    submission.current = ''; settled.current = undefined;
  }

  return { form, updateForm, quantities, setQuantities, errors, availability, check,
    confirmed, beginPreorder, finish, reset, storage,
    retryLoad: persistentBookings.load, cancelBooking: persistentBookings.cancel,
    hasDraft: entered && !!slotStart(form.date, form.time) && !confirmed };
}

const DraftContext = createContext<ReturnType<typeof useDraftState> | null>(null);

export function BookingDraftProvider({ children }: PropsWithChildren) {
  return <DraftContext.Provider value={useDraftState()}>{children}</DraftContext.Provider>;
}

export function useBookingDraft() {
  const draft = useContext(DraftContext);
  if (!draft) throw new Error('BookingDraftProvider is missing');
  return draft;
}
