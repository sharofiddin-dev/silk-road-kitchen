import { createContext, type PropsWithChildren, useContext, useRef, useState } from 'react';
import {
  type Availability, type Booking, type BookingInput, type Confirmation, type FormErrors,
  bookingService, slotStart, validateBooking,
} from '../services/booking';
import type { SelectedDish } from '../services/preorder';

const emptyForm: BookingInput = { date: '', time: '', guests: 2, name: '', phone: '+998' };
let sequence = 0;

function useDraftState() {
  const [form, setForm] = useState<BookingInput>({ ...emptyForm });
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [availability, setAvailability] = useState<Availability>();
  const [confirmed, setConfirmed] = useState<Booking>();
  const [entered, setEntered] = useState(false);
  const submission = useRef('');
  const settled = useRef<Booking | undefined>(undefined);

  function updateForm(change: Partial<BookingInput>) {
    setForm(previous => ({ ...previous, ...change }));
    setErrors({});
    if ('date' in change || 'time' in change || 'guests' in change) {
      setAvailability(undefined);
      setEntered(false);
    }
  }

  function check(nextForm = form) {
    const result = bookingService.check(nextForm);
    setErrors(result.errors);
    setAvailability(Object.keys(result.errors).length ? undefined : result);
    if (!result.table) setEntered(false);
    return result;
  }

  function beginPreorder() {
    const validation = validateBooking(form);
    if (Object.keys(validation).length) { setErrors(validation); return false; }
    const result = check();
    if (!result.table) return false;
    setEntered(true);
    return true;
  }

  function finish(selection: readonly SelectedDish[]): Confirmation {
    if (settled.current) return { ok: true, booking: settled.current };
    if (!submission.current) submission.current = `form-${Date.now()}-${++sequence}`;
    const result = bookingService.confirm(form, submission.current, selection);
    if (result.ok) {
      settled.current = result.booking;
      setConfirmed(result.booking);
      setQuantities({});
      setErrors({});
      setEntered(false);
    } else {
      setErrors(result.errors);
      if (result.unavailable) setAvailability({ errors: {}, alternatives: result.alternatives });
      else if (result.errors.date || result.errors.time || result.errors.guests) setAvailability(undefined);
    }
    return result;
  }

  function reset() {
    setForm({ ...emptyForm }); setQuantities({}); setErrors({});
    setAvailability(undefined); setConfirmed(undefined); setEntered(false);
    submission.current = ''; settled.current = undefined;
  }

  return { form, updateForm, quantities, setQuantities, errors, availability, check,
    confirmed, beginPreorder, finish, reset,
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
