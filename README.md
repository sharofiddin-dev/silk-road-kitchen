# Silk Road Kitchen — mobile app

## Development

Phase 1 source is in `src/`. See [docs/development.md](docs/development.md) for
installation, launch commands and current validation blockers. TypeScript and
web export pass; device and visual checks remain pending.

The app now includes menu browsing, local table booking, optional pre-orders,
persistent My Bookings and cancellation. AsyncStorage saves bookings on the same
device/browser; kitchen tickets are local demo summaries. All 44 tests pass.
For final screenshots, hand-drawn design evidence and eClass submission, follow
[the submission checklist](docs/submission.md).

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."
