# Phase 3 plan — Book a table

Status: user approved all three files; implementation and rule tests are ready
for web review. Native and interaction checks remain pending.
Branch: `phase-3-booking`, based on Menu/image checkpoint `e8029e1`.
Prior branches are preserved; native validation and final lab evidence remain open.

## 1. Review the feature

1. Read mission.md, tech-stack.md, roadmap.md and both guides under docs/.
2. Review requirements.md and validation.md and obtain user approval before code.

## 2. Define tables and booking rules

1. Add small TypeScript types for Customer, Table and Booking, and six mock tables.
2. Implement date/time validation, capacity selection and two-hour interval
   overlap checks as testable functions, using an explicit clock for tests.
3. Add same-day alternative times based on actual local availability.

## 3. Build the local BookingService

1. Keep confirmed bookings in memory, shared for the running application session.
2. Find the smallest suitable free table and recheck when confirming.
3. Create the booking and its customer/reference together only after validation.
4. Prevent repeated confirmation taps from creating duplicate records.
5. Use focused tests for overlap, capacity, time boundaries and confirmation.

## 4. Build the booking flow

1. Replace the booking placeholder with labelled date, time, guests, name and
   phone inputs, retaining the Home entry point and an explicit back action.
2. Show availability and suitable alternatives without clearing other inputs.
3. Show a review/confirmation action only for the current valid selection.
4. Show the confirmation reference, selected table, date/time, guests and customer.
5. Clearly explain that bookings are demo data and disappear after a full reload.

## 5. Validate and present

1. Run TypeScript, rule checks and web export, then the manual cases.
2. Present Home → Stol band qilish → check availability → confirm.
3. Record web and native results separately; do not mark unobserved checks passed.
4. Do not add pre-orders, persistence, new packages or later-phase screens yet.
