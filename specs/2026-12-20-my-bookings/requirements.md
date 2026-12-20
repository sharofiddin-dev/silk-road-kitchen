# Phase 5 requirements — My Bookings and persistence

Language amendment explicitly requested by the user: all interface copy,
categories, dish descriptions, validation/storage messages and accessibility
labels are now English. Original dish names, prices, IDs, booking data and
business rules are preserved. Display currency uses UZS. This supersedes the
earlier Uzbek interface labels/examples below; no data migration is required.


Status: user authorized implementation of these prepared feature files.
Sources: `../mission.md`, `../tech-stack.md`, `../roadmap.md`,
`../../docs/wireframes/design-guide.md`, `../../docs/uml/design-guide.md`.

## Local storage and loading

- Use the previously approved `@react-native-async-storage/async-storage` package.
  Store a single versioned JSON snapshot under a dedicated application key.
- Version 1 includes booking records and the state needed to generate new unique
  local IDs. Preserve reference, customer, date/time, party, table, status and
  optional pre-order/item/kitchen-ticket snapshots. Do not store image binaries.
- Hydrate on client startup before enabling availability checks or mutations.
  Server rendering does not access browser/native storage and initially shows loading.
- No stored snapshot means a genuine empty list. An empty UI must not be shown
  as a successful load when reading or parsing the existing snapshot failed.
- Validate the version, field types, unique IDs/references, known table IDs,
  real calendar slots, party capacity, status and consistent nested snapshots.
  Reject malformed JSON and unsupported versions as recoverable load errors.
- Historical bookings remain valid after their dates or pre-order deadlines pass.
  Do not apply new-booking future/deadline checks to stored history, or recalculate
  old prices from today's menu; use the stored price/preparation snapshots.
- Load/read errors show Qayta urinish and block writes to prevent overwriting history.
  Never automatically delete or reset damaged/unsupported data. No delete-all
  action is introduced by this phase.
- Restored noncancelled bookings participate in local table availability immediately.
  IDs/references created after restart must not collide with restored records.

## Durable mutations and errors

- Confirmation and cancellation are asynchronous. Serialize their writes so a
  slower request cannot overwrite a newer booking or cancellation.
- Compute a candidate state without publishing it, await successful storage,
  then update the committed in-memory/UI state and show success.
- A failed write creates no confirmed UI record, removes no history and releases
  no table. Preserve the form/selection and show a retryable error.
- Revalidate current booking rules, deadline and availability when a queued
  confirmation actually runs, rather than using an old availability result.
- Prevent duplicate taps during pending operations; retries of the same submission
  create only one booking/pre-order/ticket. Existing records remain intact.
- Keep prior committed records readable after a write error; block only conflicting
  actions while busy. Failed hydration blocks all mutation until a successful retry.
- Do not log customer names/phones or include them in storage-error messages.

## My Bookings screen

- Replace Buyurtmalarim's placeholder with clear loading/error/empty/list states.
- When successfully loaded and empty, show Hozircha bandlovlar yo'q and Stol band
  qilish, opening a new draft without affecting saved history.
- Show upcoming noncancelled bookings by arrival ascending. Show past/cancelled
  records under Tarix by arrival descending; break ties consistently by reference.
- Cards show reference, date, start/end time, table, guests, written Uzbek status,
  and optional dish quantities/total. Status must not rely on colour alone.
- Tafsilotlar expands customer data and stored dish subtotals/local kitchen summary.
  For a cancelled booking, identify the ticket as historical rather than active.
- Keep all existing tabs, compact images, accessible controls and shared styling.
  At 360 px and increased text size, cards, details and actions remain reachable.
- A successful confirmation offers Buyurtmalarimni ko'rish.

## Cancellation

- Any noncancelled record can be cancelled; this version introduces no extra
  cancellation cutoff. Already-cancelled records cannot be cancelled again.
- Bekor qilish first displays an explicit confirmation with the booking reference.
  Declining makes no state or storage change; accepting starts the durable write.
- On success, set status to cancelled, retain the record and pre-order/ticket
  snapshots for history, and release its table in the local availability model.
- On failure, show the error and keep the previous status and availability.
- Returning to an old confirmation/details view must reflect the committed
  cancelled status, not display stale confirmed data.
- Cancellation only changes this local demo; no real restaurant/kitchen message
  or payment/refund is claimed.

## Scope and final evidence

- Bookings survive full reload/restart on the same device/browser profile. Draft
  form/quantities need not persist. Clearing application/browser storage removes them.
- This is still a local demo, with no account, cross-device sync or backend.
- Replace obsolete temporary-storage messages across booking/pre-order screens.
- No new dependency beyond the already-approved AsyncStorage. Preserve all prior
  booking/pre-order rules, totals, photos and navigation.
- Hand-drawn wireframe/UML photographs, native tests, app screenshot and GitHub
  submission remain tracked separately; do not fabricate or mark missing evidence complete.
