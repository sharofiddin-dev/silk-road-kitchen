# Phase 5 validation — My Bookings and persistence

Status: installed and compiled; 44 tests and web export pass. Manual browser/native review pending.

## Approval

- [x] User accepts the proposed loading, history/cancellation and storage-error choices.
- [x] User authorizes starting Phase 5 after these three files were presented.

## Automated checks after implementation

- [x] `npx tsc --noEmit` exits 0.
- [x] `npx expo export --platform web` exits 0 without server-side storage access.
- [x] Existing 27 booking/pre-order tests pass.
- [x] Focused async storage/cancellation tests pass using existing Node tooling.

Use fake storage and a fixed clock for these cases:

- [x] Missing storage restores an empty ready state; no write before hydration completes.
- [x] Save a table-only booking; a fresh store instance restores identical fields.
- [x] Save the Friday 19:00 order; reload preserves 85,000 UZS, item quantities,
      reference and the 18:00 kitchen schedule. Its table is still occupied.
- [x] Stored past dates/deadlines and valid old price snapshots still restore.
- [x] New IDs/references after restart do not collide with existing records.
- [x] Malformed JSON, unsupported versions, invalid/duplicate IDs, bad tables,
      capacity mismatches and inconsistent nested totals are rejected without overwrite.
- [x] A read error remains an error, not a false empty state; retry can recover.
- [x] Failed confirmation writes preserve the prior history, availability and draft.
- [x] Retry/double-submit creates one booking/pre-order/ticket.
- [x] Overlapping asynchronous operations are serialized with no lost updates;
      confirmation revalidates availability/deadline when its turn starts.
- [x] Cancellation saves cancelled history and releases its table, including after reload.
- [x] Failed cancellation saves leave status/table unchanged; retries work.
- [x] Cancelling an already-cancelled record is harmless and creates no duplicate record.
- [x] Returned records remain defensive copies; sorting produces the agreed groups/order.

## Manual web checks

- [ ] Loading state appears before My Bookings and availability are enabled.
- [ ] Empty My Bookings offers a working Stol band qilish action.
- [ ] Create a booking/pre-order and open Buyurtmalarimni ko'rish.
- [ ] Cards show correct time, table, guests, reference, status and optional dish total.
- [ ] Expanded details show customer, stored items and the explicitly local kitchen summary.
- [ ] Reload the same browser: records remain and availability respects them.
- [ ] Bekor qilish shows the reference; declining leaves the booking unchanged.
- [ ] Confirm cancellation: cancelled record remains in Tarix and its table becomes free.
- [ ] Reload again: cancellation persists and old confirmation/details show current status.
- [ ] Save/read error states offer retry without a false success or data reset.
- [ ] Controls work at 360 px, with increased text size, keyboard and accessible labels.
- [ ] Home, Menu, dish details, compact images and pre-order flows still work.

## Evidence and acceptance

- [x] Record actual test counts, command outputs and HTTP findings separately from browser interactions.
- [x] Record Android and iPhone as untested.
- [ ] User reviews and accepts My Bookings, persistence and cancellation.
- [ ] Track hand-drawn design photos, app screenshot and GitHub link honestly.

No unobserved browser/native result should be marked passed. Passing this phase's
source tests alone does not establish the full lab submission is complete.

## Actual results - 2026-12-20

- Installed: AsyncStorage 2.2.0, React Native 0.86.3, Reanimated 4.5.1,
  Worklets 0.10.1. Package lockfile is updated.
- npx tsc --noEmit: exit 0.
- npm test: 44 passed (27 booking/pre-order plus 17 persistence/cancellation).
- Expo install --check in offline mode: dependencies up to date. This validates
  installed SDK recommendations, not actual native-device compatibility.
- npx expo export --platform web: exit 0, all 17 routes exported without SSR storage access.
- HTTP 200 with expected content: Home, Menu, dish/palov, booking, preorder and bookings.
- Installed AsyncStorage web API passed an integration probe using isolated
  localStorage backing: save, recreate store, restore 85,000 UZS pre-order,
  cancel, recreate/restore cancelled status and verify table release. This was
  a Node adapter probe, not a browser-profile reload or client click test.
- All fake-storage rule cases checked above passed, including old prices/dates,
  corrupt state rejection, read retries, failed/delayed writes and write serialization.
- No actual browser click/keyboard/layout/reload tests were performed. Android
  and iPhone remain untested; previous headless browser launch hit OS IPC restrictions.
- Missing hand-drawn photos, screenshots, GitHub submission and user acceptance
  remain open. No claim that the entire lab has been submitted.
