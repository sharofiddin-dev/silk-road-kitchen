# Phase 3 validation — Book a table

Status: implemented; TypeScript, web export and 14 rule tests pass. Manual browser
and native interactions remain pending.

## Approval

- [x] User agrees to duration, slots, table capacities, phone rules and demo saving.
- [x] User approves these existing plan, requirements and validation files.

## Automated checks after implementation

- [x] `npx tsc --noEmit` exits 0.
- [x] `npx expo export --platform web` exits 0.
- [x] Focused booking-rule tests run using existing tooling, with a fixed clock.

Rule test cases:

- [x] Two guests get table 1; four get table 3; six get table 5 when all are free.
- [x] Reject zero, fractional and seven-person parties; do not combine tables.
- [x] Reject malformed dates, nonexistent calendar days and times outside slots.
- [x] Accept a real leap day; reject a nonexistent non-leap February 29.
- [x] Reject past dates/times and a start equal to now; accept a future start.
- [x] 11:00 and 21:00 are valid slot boundaries; 10:30, 21:30 and 19:15 are not.
- [x] A 19:00–21:00 booking blocks 18:30, 19:00, 19:30 and 20:30 for that table.
- [x] Adjacent 17:00–19:00 and 21:00–23:00 bookings do not overlap it.
- [x] Different tables/dates and cancelled bookings do not create false conflicts.
- [x] With every suitable table occupied, reject confirmation and offer only
      same-day, future, capacity-valid, available alternative starts.
- [x] No alternatives remains a clear unavailable state with a date-change path.
- [x] Reject empty name and invalid/missing +998 phone; normalize readable input.
- [x] Rechecking at confirmation handles a table occupied after the initial check.
- [x] Successful creation has a unique reference and correct summary fields;
      failed creation leaves no partial booking/customer record.
- [x] Repeated confirmation does not accidentally create duplicate bookings.

## Manual web checks

- [ ] Home's Stol band qilish opens the form; Orqaga returns correctly.
- [ ] For a future Friday at 19:00, enter four guests, a name and valid phone;
      check availability and confirm. Verify reference, table and two-hour duration.
- [ ] Errors appear next to the relevant fields and preserve other entries.
- [ ] Changing a slot/party clears stale availability before confirmation.
- [ ] An occupied selection offers alternatives; selecting one rechecks availability.
- [ ] Book another table in the same app session; prior bookings still block overlaps.
- [ ] Reload explains the demo limitation and starts with empty in-memory bookings.
- [ ] At 360 pixels wide and with increased text size, all inputs, slots and actions
      remain readable and reachable; keyboard does not cover the last action.
- [ ] Keyboard/screen-reader labels, error messages and button roles are usable.
- [ ] Home, Menu, dish photos/details and existing tabs still work.

## Results and acceptance

- [ ] Record actual command/test results; distinguish HTTP from interaction checks.
- [ ] Record Android and iPhone results separately or mark untested.
- [x] User reports that the booking flow works and requests the next phase.

Leave unchecked results unclaimed. Native dependency warnings, missing hand-drawn
photos and final lab submission remain separately tracked. Do not merge or claim
the full lab complete before those checks and required acceptance are resolved.

## Actual results — 2026-12-20

- User approved the existing three feature files and requested smaller images.
- `npx tsc --noEmit`: exit 0 after source implementation.
- `npx expo export --platform web`: exit 0; booking form and existing dish routes export.
- `node --test --test-isolation=none tests/booking.test.cjs`: 14 tests passed.
  The initial process-isolated test invocation hit spawn EPERM; the npm script
  now runs the Node test runner in one process. No new test library was added.
- Tests use a fixed clock and cover every checked rule case above, including
  duplicate submission IDs, stale availability and failed creation atomicity.
- HTTP checks passed for `/booking`, `/menu`, `/dish/palov` and all seven JPEGs.
  The first cold booking request timed out during a 36-second Metro rebuild;
  the warmed retry returned 200 with the expected form labels.
- Every image is now 960×640 JPEG at quality 82 and below 200 KB. Combined size
  is 1,125,369 bytes, down from 21,102,102 bytes; large PNG app assets were removed.
  Menu/Home/detail display heights are 156/220/240 logical pixels respectively.
- Client click/keyboard/layout testing and Android/iPhone testing were not performed.
  A previous headless-browser attempt was blocked by OS IPC access restrictions.
- Records intentionally remain in memory; no persistence, pre-orders or backend
  notification is claimed. User review of the booking flow is still pending.

User review update: the user reports everything works and requests Phase 4.
This records web acceptance; the detailed unobserved manual cases, native
compatibility and final design evidence remain open.
