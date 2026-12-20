# Phase 4 requirements — Pre-order

Language amendment explicitly requested by the user: all interface copy,
categories, dish descriptions, validation/storage messages and accessibility
labels are now English. Original dish names, prices, IDs, booking data and
business rules are preserved. Display currency uses UZS. This supersedes the
earlier Uzbek interface labels/examples below; no data migration is required.


Status: user approved these existing files before implementation.
Sources: `../mission.md`, `../tech-stack.md`, `../roadmap.md`,
`../../docs/wireframes/design-guide.md`, `../../docs/uml/design-guide.md`.

## Entry and draft

- After finding a free table, offer Taom tanlash and Taomsiz tasdiqlash.
  Checking availability alone does not reserve a table.
- Taom tanlash opens a separate `/preorder` screen. Keep customer, slot and
  dish quantities in an in-app draft, never in URL parameters.
- A direct URL without a valid draft shows Avval bandlov ma'lumotlarini kiriting
  and a recovery action to the booking form. It creates no records.
- Back preserves form and selection. Editing slot/party invalidates availability;
  check it again before proceeding and at confirmation.
- Taomsiz tasdiqlash ignores/clears draft dishes and creates a booking without
  a pre-order or ticket. An empty selection follows the same table-only flow.

## Selection and prices

- Use all six approved dishes and the existing compact images, prices and times.
- Each dish has labelled +/− controls, at least 56 px high, with its name in the
  accessible label. Zero means unselected; decreasing to zero removes its row.
- Selected quantities are positive safe integers. Reject negative, fractional
  or unsafe quantities. Never permit a negative UI quantity.
- Show selected names, quantities, line subtotals and total UZS with the shared
  formatter; update them immediately on changes.
- Keep one selected row per menu ID. The service rejects unknown IDs, duplicate
  rows and unsafe-integer subtotals/totals without creating records.
- Calculate prices from the trusted mock menu, not caller-supplied prices.
  Snapshot names, unit prices and preparation minutes in confirmed OrderItems.
- A stored PreOrder has at least one item and belongs to exactly one Booking;
  at most one PreOrder belongs to a Booking. A draft is not a confirmed order.

## Deadline

- A nonempty selection requires at least 120 minutes before arrival. Exactly
  two hours is allowed; one millisecond less is rejected.
- Check at selection entry and again in BookingService at final confirmation.
- If too late at entry, explain the restriction and offer changing the booking
  slot or confirming without dishes.
- If time expires while choosing dishes, preserve the draft and show an error.
  Never silently drop dishes and confirm a table-only booking.
- An empty/table-only booking only requires a future start, as in Phase 3.

## Confirmation and local kitchen summary

- Recheck customer fields, future slot, capacity and current table availability.
- On success create one confirmed Booking, optional PreOrder/OrderItems and one
  local kitchen ticket as one in-memory operation. Failed validation leaves none.
- A repeated submission returns the same booking/ticket, not duplicates.
  Starting another booking clears the draft but preserves existing records.
- Show the existing booking reference, table, slot and party, plus selected
  dishes, quantities, subtotals and total when a pre-order exists.
- Label the ticket Mahalliy oshxona xulosasi. Include reference, arrival date/time,
  dish names/quantities and cooking start. It is a local demo, not a real delivery.
- Cooking start = arrival minus the longest selected preparation time. Dishes
  cook in parallel for this model; quantities do not multiply cooking duration.
- Acceptance example: four people on a future Friday at 19:00, confirmed no
  later than 17:00, one Palov (45,000) and two Achchiq-chuchuk (20,000 each),
  total `85 000 so'm`, cooking start that date at 18:00.

## Presentation and boundaries

- Uzbek text, existing colours, safe areas and scrolling; body at least 16 pt,
  button text 18 pt, system text scaling and written error messages.
- At 360 px wide, photos, quantities and total remain within the viewport.
- All records/tickets remain in memory and disappear on full reload/restart.
  Explain this limit; no persistence, payments, backend or staff dashboard.
- No new libraries or changes to menu prices, image sizing or booking rules.
- Phase 5 adds persistent My Bookings and cancellation separately.
