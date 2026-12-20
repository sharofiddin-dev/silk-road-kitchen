# Phase 3 requirements — Book a table

Language amendment explicitly requested by the user: all interface copy,
categories, dish descriptions, validation/storage messages and accessibility
labels are now English. Original dish names, prices, IDs, booking data and
business rules are preserved. Display currency uses UZS. This supersedes the
earlier Uzbek interface labels/examples below; no data migration is required.


Status: user approved all three feature files before implementation.
Sources: `../mission.md`, `../tech-stack.md`, `../roadmap.md`,
`../../docs/wireframes/design-guide.md`, `../../docs/uml/design-guide.md`.

## Agreed rules

- Six mock tables numbered 1–6, with capacities 2, 2, 4, 4, 6, 6 respectively.
- One booking reserves exactly one table. Guest count is an integer from 1–6;
  combining tables is outside this version.
- Each booking lasts two hours. Start times run from 11:00 through 21:00,
  inclusive, at 30-minute intervals, so the last booking ends at 23:00.
- A valid calendar date and start strictly after the current device time are
  required. Use local date/time with the device set to Tashkent for the demo.
- Prefer the smallest available table with enough seats; break capacity ties
  by table number. Never allocate a smaller table than the party requires.
- Two intervals conflict when newStart < existingEnd and existingStart < newEnd
  on the same table. Adjacent 17:00–19:00 and 19:00–21:00 bookings are allowed.
- Requested/confirmed bookings occupy a table; cancelled bookings do not.
- No preset customer bookings are needed. Availability starts empty each session.
- If unavailable, suggest up to three free start times on the same date, ordered
  by distance from the requested time, earlier first for ties, excluding past
  starts. If none are free, explicitly ask the guest to choose another date.

## Form and customer data

- Visible Uzbek labels: Sana, Vaqt, Mehmonlar soni, Ismingiz, Telefon raqamingiz.
- Date input uses `YYYY-MM-DD` with a visible example/hint; reject invalid dates
  such as February 30 rather than letting JavaScript roll them forward.
- Time selection uses the allowed slots and wraps on narrow screens.
- Trim the name and require nonempty text. Phone numbers must normalize to
  `+998` followed by nine digits. Permit spaces, hyphens and parentheses in input
  for readability, strip those before validation and store the normalized value.
- Show field-specific errors without erasing valid entries. Accessible labels
  and written messages must accompany errors.
- Availability is checked for the selected slot/party; customer fields must be
  valid before confirmation. Changing the date, time or party invalidates the
  previous availability result and hides/disables its confirmation action.
- Selecting a suggested time preserves date, guest count, name and phone and
  performs a new availability check.
- Buttons are at least 56 logical pixels high with 18-point text, body text at
  least 16. Retain shared colours, safe areas, scrolling and system text scaling.

## Confirmation and local state

- Availability checks do not reserve a table. Revalidate inputs, future start
  and table availability at confirmation against the latest in-memory records.
- If the originally shown table became busy, select another suitable free table
  if available; otherwise show unavailable/alternatives, not a success message.
- Create a confirmed Booking with a unique session ID/reference and one customer.
  Record tableId, date, time, guests and status. Do not log customer phone numbers.
- Confirmation displays reference, date, start/end time, guests, table, customer
  name and normalized phone. Only display success after creation succeeds.
- Prevent duplicate submissions; after success offer Bosh sahifaga qaytish and
  Yana stol band qilish, which starts a new form without erasing existing bookings.
- Clearly label this as a demo: bookings stay while navigating inside the app
  but disappear after a full reload/restart. No real restaurant is notified.
- Keep My Bookings as its existing later-phase placeholder; do not direct guests
  there as though this phase already provides a saved-booking list.

## Boundaries

- No new library. Use built-in React Native controls and TypeScript functions.
- No AsyncStorage until Phase 5; no backend or cross-device availability guarantee.
- No pre-order/cart, kitchen ticket or two-hour pre-order deadline until Phase 4.
  A table alone can be booked less than two hours ahead if its start is still future.
- Menu, image assets and Home navigation continue working unchanged.
