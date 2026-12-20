# Phase 1 requirements — Home screen

Language amendment explicitly requested by the user: all interface copy,
categories, dish descriptions, validation/storage messages and accessibility
labels are now English. Original dish names, prices, IDs, booking data and
business rules are preserved. Display currency uses UZS. This supersedes the
earlier Uzbek interface labels/examples below; no data migration is required.


Status: approved by the user on 2026-12-20; implementation awaits runtime validation.

Image amendment approved after Menu review: replace the Home placeholder with
a locally bundled AI-generated sample restaurant interior. It does not depict
the real restaurant. Provenance and prompt: `../../assets/images/README.md`.

User-requested sizing update: use the 960×640 JPEG derivative, 220 px high with
responsive width and centered cropping.

## Context

Follow `../mission.md`, `../tech-stack.md`, `../roadmap.md` and
`../../docs/wireframes/design-guide.md`. The initial folder has no application
code. This phase includes scaffolding and the Home screen only.

## Visible behaviour

- The app starts on Bosh sahifa with the restaurant name Silk Road Kitchen.
- Show a bundled restaurant photo, a short Uzbek introduction and
  `Har kuni 11:00–23:00`. The hours are prototype data from the lab example.
- Use a locally bundled image with recorded provenance. If a suitable restaurant
  photo is unavailable, show a neutral labelled image placeholder and explicitly
  report that the photo acceptance check remains pending.
- Primary action: `Stol band qilish`; opens a booking placeholder screen.
- Secondary action: `Menyuni ko'rish`; opens the Menu tab.
- Tabs: `Bosh sahifa`, `Menyu`, `Buyurtmalarim`. Each shows its selected state.
- Menu placeholder: `Menyu keyingi bosqichda qo'shiladi.`
- Bookings placeholder: `Bandlovlaringiz keyingi bosqichda shu yerda ko'rinadi.`
- Booking placeholder: `Stol band qilish keyingi bosqichda qo'shiladi.`
  Include a clear back action. Never claim a table has been reserved.
- All visible screen text is Uzbek; use ordinary words and short sentences.
- Use the cream/dark-green palette, at least 56-pixel action heights and
  18-point button text. Main content scrolls on small screens and with large text.
- Respect safe areas; actions must remain reachable and text must wrap.
- Controls expose accessible names and roles; colour is not the sole indicator
  of which tab is selected.

## Scope boundaries

No menu data, dish details, booking form, availability, cart, persistence or
kitchen notifications in this phase. Do not install AsyncStorage until needed.
Do not show fake successful interactions or dummy customer bookings.

## Design evidence

The text drawing guide is ready. Required hand-drawn photos remain pending;
do not represent them as submitted or the lab as complete.
