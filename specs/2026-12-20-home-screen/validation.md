# Phase 1 validation — Home screen

Status: dependencies installed; TypeScript and web export pass; device and visual checks pending.

## Automated checks after implementation

- [x] `npx tsc --noEmit` exits successfully.
- [x] `npx expo export --platform web` exits successfully.
- [ ] If the generated template has a lint script, `npm run lint` passes.

## Manual checks

Start with `npx expo start`. Scan the QR code with Expo Go on Android or the
iPhone Camera app; use `w` for the browser. Record each tested platform and any
unavailable device. Browser checks do not establish native device correctness.

- [ ] App opens on Bosh sahifa without a runtime error.
- [ ] Name, introduction, restaurant photo and 11:00–23:00 hours are visible.
- [ ] Photo source is recorded; a placeholder is explicitly reported as pending.
- [ ] All three tabs open their matching screens and show the selected state.
- [ ] Menyuni ko'rish selects the Menu tab.
- [ ] Stol band qilish opens its placeholder; Back returns to Home.
- [ ] Placeholder screens explain that features will arrive later.
- [ ] No placeholder claims a booking or order has succeeded.
- [ ] On a 360-pixel-wide viewport, content has no horizontal overflow and
      both Home actions remain reachable by scrolling.
- [ ] With increased system text size, labels wrap without covering controls.
- [ ] Action styles specify at least 56-pixel height and 18-point button text.
- [ ] Controls have accessible labels and appropriate roles.
- [ ] Colours and layout match the constitution and the Home drawing guide.
- [ ] Android checked; record device and result.
- [ ] iPhone checked; record device and result.

## Review and completion

- [x] User approved plan.md, requirements.md and this file before coding.
- [ ] Actual commands, manual results and remaining limitations are recorded.
- [x] User has seen the web Home screen, reported that it works, and requested the next phase.

Do not mark this feature complete while required checks remain unverified.
Hand-drawn photos and the final eClass submission are tracked separately in
the roadmap and must be present before claiming the lab is finished.

## Actual results — 2026-12-20

Latest results after the user installed dependencies:

- User reported that everything works in the web app and requested Phase 2.
  This records web acceptance only; Android/iPhone and photo checks remain open.

- TypeScript compiler exits 0; no source type errors.
- `npx expo export --platform web` exits 0 and generates `dist/`.
- Metro is serving http://localhost:8081; `/`, `/menu`, `/bookings`, `/booking`
  all return HTTP 200. Browser interaction and visual layout have not been tested.
- Expo commands use EXPO_NO_TELEMETRY=1 and EXPO_OFFLINE=1 in this environment
  to avoid writing telemetry settings outside the writable workspace.
- Offline compatibility check reports React Native 0.86.3 expected versus 0.86.2
  installed; npm ls also reports a transitive reanimated/worklets peer mismatch.
  Resolve compatibility before native acceptance; web compilation succeeds.
- Device checks, photo and user acceptance remain pending. Phase is not complete.

Earlier attempts before installation (historical):

- User approved the existing three feature specs before implementation.
- `create-expo-app` failed with `ENOTCACHED`. A registry connectivity attempt
  also failed with `ECONNREFUSED`; package installation is blocked in this environment.
- `npx tsc --noEmit` attempted: blocked with `ENOTCACHED`, no compiler installed.
- `npx expo export --platform web` attempted: blocked with `ENOTCACHED`, no Expo installed.
- No lint script or lint dependencies were added to the minimal setup.
- Source contains the requested tab routes, actions, accessible button labels,
  56-pixel minimum action heights, 18-point action text, scrolling and safe areas.
  These are code-review observations, not successful device checks.
- Passed a Node-based static check: three JSON configuration files parse,
  all local imports resolve across 11 source files, and expected route files exist.
  This does not replace TypeScript compilation or navigation testing.
- No browser, Android or iPhone runtime checks were possible without dependencies.
- Restaurant photo remains a labelled placeholder; no external image was used.
- Phase remains incomplete and has not been merged. Follow `docs/development.md`
  to install dependencies in a network-enabled terminal and resume validation.
