# Phase 4 plan — Pre-order

Status: user approved these files before coding; implementation and automated
web/rule checks pass. Manual checks and user acceptance remain pending.
Branch: `phase-4-preorder`, based on booking checkpoint `1a62bc9`.

## 1. Review

1. Read mission.md, tech-stack.md, roadmap.md and both design guides in docs/.
2. Review requirements.md and validation.md with the user; obtain approval of
   these existing files before implementation.

## 2. Define rules and types

1. Add draft quantities, OrderItem, PreOrder and a local kitchen ticket type.
2. Reuse approved menu IDs, prices and preparation times; keep business rules
   testable without loading image assets.
3. Implement quantity validation, subtotals, total UZS, the two-hour deadline
   and cooking start based on the longest preparation duration.

## 3. Extend confirmation

1. Accept optional dishes in BookingService. Recheck customer, slot, table,
   dish IDs, quantities and deadline against the current clock.
2. Create booking, optional pre-order and local ticket together in memory.
   Failed validation must create no partial records.
3. Preserve duplicate-submission protection and defensive nested copies.

## 4. Build the selection flow

1. Keep a shared in-app booking draft; do not put personal data in URLs.
2. Add Taom tanlash and Taomsiz tasdiqlash after finding a free table.
3. Add `/preorder` with compact images, plus/minus controls, selected rows,
   line subtotals, total and deadline messaging.
4. Preserve input/selection on back navigation; recheck edited slot/party.
5. Handle missing drafts and expired deadlines with clear recovery actions.
6. Extend confirmation with dishes, total and an explicitly local kitchen summary.

## 5. Validate and present

1. Add focused pre-order/integration tests and retain all existing booking tests.
2. Run TypeScript, web export and the Friday 19:00 acceptance scenario.
3. Present the flow and record actual browser/native results separately.
4. Keep persistence, My Bookings and cancellation in Phase 5; no new packages.
