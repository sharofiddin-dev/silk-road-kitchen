# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Working agreement and current state

- Phase 1 source and minimal Expo configuration are written. Packages are installed;
  TypeScript and web export pass. The user accepted the web app and requested
  Phase 2. Native checks and the restaurant photo remain open; full cross-platform
  Phase 1 acceptance is pending. Phase 2 specs were approved; its menu and detail
  source, data checks, TypeScript and web export are ready. Phase 2 manual checks
  remain pending for native/accessibility evidence. The user accepted Menu web
  behaviour and approved AI sample photos, which are now bundled locally.
- Constitution and drawing guides were prepared on 2026-12-20 using the
  recommended options after the user asked to continue.
- Hand-drawn design photos remain pending. Guides are under `docs/`.
- Before coding a phase, create and review its plan, requirements and validation;
  obtain the user's approval of those existing files.
- Use a separate branch for each phase. Validate before marking it complete.
- Keep future phases unimplemented while working on the current phase.

## Phase 1 — Home screen
- [x] Review `specs/2026-12-20-home-screen/` and approve it before coding
- [x] Create the Expo TypeScript app while preserving the starter documents
- [x] Keep app free of template examples (manual scaffold; no reset script needed)
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, approved sample photo, opening
      hours, "Book a table" and "View menu" buttons
- [x] English interface (user-requested amendment), shared colours and large buttons
- [x] TypeScript and web export
- [ ] Remaining device/layout acceptance checks

## Phase 2 — Menu
- [x] Review and approve `specs/2026-12-20-menu/` before implementation
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with local sample photos, name and price in UZS
- [x] Dish details screen; known paths exported and unknown-ID message checked
- [ ] User browser review, accessibility/layout checks and native testing
- [x] Replace temporary image areas with user-approved AI sample photos
- [ ] Final lab design evidence and native checks

## Phase 3 — Book a table
- [x] Agree booking duration, slot intervals, table data and phone validation
- [x] Review `specs/2026-12-20-booking/`
- [x] Write and approve this phase's three feature spec files
- [x] Build date, time, guests, customer name and phone inputs
- [x] Implement mock BookingService and capacity/availability checks
- [x] Follow sequence diagram branches for available and unavailable tables
- [x] Offer another time and allow retry without losing other form entries
- [x] Create a confirmed booking with a unique local reference, without pre-order
- [x] Validate past times, invalid inputs, capacity and occupied slots (14 rule tests)
- [x] User accepts booking web behaviour and requests Phase 4
- [ ] Remaining detailed browser/device checks

## Phase 4 — Pre-order
- [x] Review `specs/2026-12-20-preorder/`
- [x] Write and approve this phase's three feature spec files
- [x] Implement dish quantities and UZS total (manual UI checks pending)
- [x] Keep pre-order optional; require at least one item when one is attached
- [x] Enforce the two-hour deadline at entry and again at confirmation
- [x] Create the booking and pre-order together without partial saved records
- [x] Generate a local kitchen ticket with quantities and cooking start time
- [x] Implement confirmation summary and test Friday 19:00 totals/timing in service
- [ ] Manual browser/native checks and user acceptance

## Phase 5 — My Bookings
- [x] Review `specs/2026-12-20-my-bookings/`
- [x] Write and approve this phase's three feature spec files
- [x] Install AsyncStorage 2.2.0 and align existing Expo SDK dependency versions
- [x] Add AsyncStorage persistence with loading and storage-error states
- [x] Display saved bookings and their references, status and dish summaries
- [x] Show a helpful empty state and a route to booking
- [x] Cancel a booking and release its table in the local availability model
- [x] Validate restore, cancellation and write failures in storage/adapter tests
- [ ] Real browser reload/click checks and user acceptance
- [ ] Run the full lab scenario on Android and iPhone; record actual results
- [ ] Add required hand-drawn photos, app screenshot and GitHub submission link

Later (not planned yet): online payment, reviews, loyalty points.
