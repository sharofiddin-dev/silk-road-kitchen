# Mission

## Why
Silk Road Kitchen loses money every busy evening: some guests book and do not
come, and others wait too long for dishes that take an hour to cook.
The app lets guests reserve a table and send dish quantities in advance, so the
kitchen can plan preparation and guests can see and cancel their bookings.
This prototype demonstrates the flow; a reduction in no-shows must be measured
in a future restaurant trial, not claimed from mock data.

## What the app does
A mobile app where guests browse the menu, book a table, and pre-order their
dishes so the food is ready when they arrive.

## Who it serves
- **Guests** — people booking a meal with family or friends, including older
  guests who need large controls, clear prices and few steps.
- **Kitchen staff** — need each dish, its quantity, arrival time and cooking
  start time. Pre-orders must arrive at least two hours before the booking.
- **Owner and manager** — need clear booking confirmations and cancellations.
  A staff dashboard is outside this first guest-facing version.

## Scope of the first version (MVP)
- Browse the menu with photos and prices in UZS
- View dish details, including preparation time
- Choose a future date, time and guest count, and find a suitable free table
- Show a clear unavailable state and let the guest choose another time
- Enter customer name and phone number without creating an account
- Optionally pre-order dishes with positive whole-number quantities
- Show the total in UZS and reject pre-orders less than two hours in advance
- Confirm a booking with a reference number and a summary
- Save bookings on the device; view them after restarting and cancel them
- Simulate the kitchen notification locally with item quantities and timings

## Not in the first version
- Online payment
- Backend, shared availability between devices and real kitchen notifications
- Accounts, SMS, deposits, reviews, loyalty points and a staff dashboard
- App Store / Google Play publication

## What success looks like
The guest can book for four people on a future Friday at 19:00, add one plov
and two salads at least two hours beforehand, and receive a reference number.
The correct UZS total and dish quantities appear in the confirmation and local
kitchen ticket. The booking survives an app restart and can be cancelled.

An occupied slot offers a recovery path, and invalid or late pre-orders cannot
be confirmed. The same flow must be checked on Android and iPhone. This is
functional acceptance, not evidence of a real-world change in revenue or waits.
