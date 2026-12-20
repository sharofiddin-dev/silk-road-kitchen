# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Bundled mock menu items and tables in TypeScript files | Repeatable local demonstration, no server |
| Saving bookings | `@react-native-async-storage/async-storage` | Keep bookings after restarting the app |
| Styling | React Native `StyleSheet` | Simple shared colours and large controls |

## Interface decisions

- User-facing language: English. Preserve the original dish names (Palov,
  Lag'mon, Somsa, Achchiq-chuchuk, Suzma, Ko'k choy), prices and saved records.
  Translate categories, descriptions, controls, messages and accessibility labels.
  This explicit user-requested language amendment supersedes Uzbek copy in the
  earlier phase specifications; it does not change booking or storage rules.
- Background: cream `#FFF8ED`; primary: dark green `#184D3B`;
  main text: `#182D24`; secondary text: `#526258`; white on primary buttons.
- Buttons are at least 56 logical pixels high with text at least 18 points.
- Body text is at least 16 points; allow system text scaling and scrolling.
- Every input has a visible label; errors are written in text, not colour alone.
- Prices are whole UZS values, displayed consistently, for example `45 000 UZS`.
- Restaurant hours in the lab's example are 11:00–23:00 daily. Treat these as
  prototype data, not verified real restaurant hours.
- Photos must be bundled locally, with a source recorded. A neutral placeholder
  may be used during development and must be labelled in review notes.

## Dependency policy

Use the standard Expo template dependencies for Expo Router and platform support.
Use AsyncStorage when the persistence phase begins. Do not add UI kits, state
management, date-picker or testing libraries without first asking the user.
Choose package versions compatible with the generated Expo SDK and retain the
lockfile. Consult https://docs.expo.dev/llms.txt before implementing Expo APIs.

Current setup exception (2026-12-20): registry access prevented scaffolding.
The minimal package manifest uses versions from the official default template;
the source has been written but packages are not installed and no lockfile
exists yet. Run `npm install` and `npx expo install --check` when registry access
is available, then perform the feature validation. Do not treat compatibility
as verified until those commands and TypeScript checks pass.

Update after user installation: packages and lockfile now exist, and TypeScript
and web export pass. Expo's offline check expects React Native 0.86.3 instead of
the installed 0.86.2; reanimated/worklets also have a transitive peer mismatch.
Native compatibility has not been validated. See the feature validation log.

## Data model
The planned model is documented in `docs/uml/design-guide.md`. Its Mermaid
diagram is a drawing guide; the hand-drawn photos required by the lab are pending.
IDs below are local string IDs. Use TypeScript types and small functions rather
than an inheritance hierarchy.

| Type | Fields / operations |
|---|---|
| Customer | id, name, phone |
| Table | id, number, seats; isFree(date, time) |
| Booking | id, reference, embedded customer, tableId, date, time, guests, status, optional preOrder and kitchenTicket |
| PreOrder | id, bookingId, items, totalUZS, cookingStart; prepared by pure functions |
| OrderItem | menuItemId, quantity, snapshot name/unitPriceUZS/preparationMinutes, subtotalUZS |
| KitchenTicket | bookingReference, arrival, cookingStart, dish names and quantities; local demo |
| MenuItem | id, name, description, category, priceUZS, preparationMinutes, image |

- Booking status is `requested`, `confirmed` or `cancelled`.
- Store dates as `YYYY-MM-DD`, times as `HH:mm`, money as whole-number UZS.
- MVP uses the device's local date/time; a restaurant timezone policy is needed
  before use outside the classroom. Test with the device set to Tashkent time.
- A booking has zero or one pre-order; a pre-order owns one or more order items.
- Subtotal = menu price × quantity; total = sum of subtotals.
- For the demo, dishes can cook in parallel: cooking start = arrival minus the
  longest preparation time. This models a schedule, not kitchen capacity.
- The two-hour pre-order deadline is separate from preparation duration.
- Kitchen notification is an on-device demo ticket, never a real delivery claim.
- Persist customer data only as needed for local bookings; do not log phone numbers.

## Phase 3 decisions

The user agreed to two-hour bookings, 30-minute start slots from 11:00–21:00,
table capacities 2/2/4/4/6/6, +998 phone validation and same-day alternatives.
Phase 3 uses in-memory session data; persistence remains Phase 5. Detailed
interval and input rules are in `specs/2026-12-20-booking/requirements.md`.
Phase 2 sample prices and preparation times were agreed on 2026-12-20 and are
listed in `specs/2026-12-20-menu/requirements.md`. The user subsequently approved
seven locally bundled AI-generated sample photographs to replace placeholders.
Full prompts and provenance: `assets/images/README.md`.
The user requested smaller images: the app now bundles 960×640 JPEG derivatives
at quality 82, with compact display heights. No image library was added.

## Phase 4 decisions

Choices are agreed: a separate pre-order screen, optional table-only confirmation,
plus/minus quantities with zero removing a row, and the two-hour deadline checked
at entry and final confirmation. Confirmed orders include price/preparation
snapshots and an explicitly local kitchen ticket. Details are in
`specs/2026-12-20-preorder/requirements.md`. The user approved the files and the
feature is implemented with an in-app React context draft and pure rule helpers.
27 tests, TypeScript and web export pass; interaction/native checks remain pending.
No new package was added. The test loader uses the existing TypeScript compiler.

## Phase 5 decisions

Dependency repair during Phase 5 validation: the user's npm log showed ERESOLVE
from automatically selected Reanimated 4.8.1 requiring a newer React Native.
The manifest now pins existing SDK dependencies to the installed Expo manifest:
React Native 0.86.3, Reanimated 4.5.1 and Worklets 0.10.1. AsyncStorage is 2.2.0.
These are compatibility constraints, not a completed installation. Run
`npm install` in a network-enabled project terminal to update modules/lockfile,
then repeat TypeScript, Expo compatibility and web checks.

The user approved device-local persistent history with initial loading, explicit
cancellation confirmation, retained cancelled records and retryable storage errors.
Use the previously selected AsyncStorage, a versioned snapshot and serialized
save-before-success updates. Do not overwrite corrupt data or treat read errors
as empty history. Details: `specs/2026-12-20-my-bookings/requirements.md`.
The user authorized starting the prepared feature files. Source is implemented
and 44 pure/domain/fake-storage tests pass. AsyncStorage 2.2.0 installation is
blocked in this environment; full TypeScript/web/runtime checks remain pending.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using
- No backend server or database in the first version
- No payment SDK, authentication provider, external restaurant API or analytics

## Latest verification

AsyncStorage 2.2.0, React Native 0.86.3, Reanimated 4.5.1 and Worklets 0.10.1
are now installed with the lockfile updated. TypeScript, all 44 tests and static
web export pass. Offline Expo SDK version checks pass. The AsyncStorage web API
passed an isolated adapter integration probe. Real browser click/reload and
Android/iPhone tests remain pending. Earlier installation-blocker notes above
are historical, not the current dependency state.
