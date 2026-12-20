# Phase 4 validation — Pre-order

Status: implemented; automated checks pass. Manual browser/native checks and user review pending.

## Approval

- [x] Ask about plan, requirements and validation choices; user accepts them.
- [x] User approves these existing three feature files before coding.

## Automated checks after implementation

- [x] `npx tsc --noEmit` exits 0.
- [x] `npx expo export --platform web` exits 0, including `/preorder`.
- [x] Existing 14 booking tests still pass.
- [x] New focused pre-order/integration tests pass with fixed clocks and existing tooling.

Required rule cases:

- [x] One Palov + two Achchiq-chuchuk gives 85,000 UZS; subtotals are 45,000/40,000.
- [x] Service quantities are positive safe integers; removing a UI row at zero remains a manual check.
- [x] Reject unknown IDs, duplicate rows, invalid quantities and unsafe totals atomically.
- [x] Empty selection creates no PreOrder or kitchen ticket.
- [x] Exactly two hours before arrival is allowed; a millisecond later is rejected.
- [x] Expiry between entry and confirmation blocks a nonempty pre-order.
- [x] Table-only bookings less than two hours ahead still work for future starts.
- [x] 19:00 arrival with Palov/salad gives 18:00 cooking start, unaffected by quantities.
- [x] A table taken after checking causes revalidation and no partial records on failure.
- [x] Duplicate submission creates only one booking/pre-order/ticket.
- [x] Returned snapshots/copies cannot be mutated through the draft/list API.

## Manual web checks

- [ ] Home → Stol band qilish → valid customer/slot → availability → Taom tanlash.
- [ ] Add Palov once and Achchiq-chuchuk twice; rows and total are correct.
- [ ] Minus removes a selected row at zero and updates totals; empty flow works taomsiz.
- [ ] Back/return preserves the form and quantities; slot edits clear stale availability.
- [ ] Too-late entry explains the deadline and offers recovery.
- [ ] Expiry at confirmation shows an error without silently discarding dishes.
- [ ] Friday 19:00 confirmation shows reference, dishes, 85,000 UZS and local
      kitchen summary with cooking start 18:00.
- [ ] Taomsiz tasdiqlash from either flow creates no kitchen ticket.
- [ ] Direct `/preorder` without draft recovers to the booking form.
- [ ] At 360 px and increased text size, controls and totals are reachable.
- [ ] Distinct quantity accessibility labels and keyboard focus work.
- [ ] Home, Menu, dish details, compact photos and prior booking paths still work.

## Evidence and acceptance

- [ ] Record commands, test counts and HTTP checks separately from interaction results.
- [ ] Record Android and iPhone results separately or mark untested.
- [x] User requests proceeding to Phase 5 after the pre-order implementation.

Keep unverified checks open. Do not claim real kitchen delivery, persistence,
native compatibility or the full lab submission is complete from this phase.

## Actual results — 2026-12-20

- User approved all three existing feature files before implementation.
- `npm test`: 27 passed (14 existing booking tests plus 13 pre-order tests).
- `npx tsc --noEmit`: exit 0.
- `npx expo export --platform web`: exit 0, including `/preorder` and existing routes.
- Node tests cover the 85,000 UZS example, trusted price snapshots, safe integer
  quantities/totals, unknown/duplicate IDs, deadline boundaries and expiry,
  empty/table-only orders, cooking start at 18:00, occupied capacity, atomic
  creation, idempotency and defensive nested copies.
- HTTP 200 and expected content checked on `/preorder` without a draft,
  `/booking`, `/menu`, `/dish/palov` and Home. HTTP is not a client interaction test.
- Client draft/back/quantity controls, narrow-screen layout and keyboard behaviour
  remain for manual review. Headless browser execution was previously blocked by
  OS access restrictions. Android and iPhone are untested.
- Business catalog is now separate from image imports so rule tests use the same
  menu prices without mocking React Native or image files. No dependencies added.
- Pre-orders and explicitly local kitchen tickets remain in memory. User acceptance
  and final lab/native evidence are pending; the branch has not been merged.

Progress update: the user requested the next phase. This authorizes moving on
to Phase 5 planning; unobserved interaction/native checks remain unchecked.
