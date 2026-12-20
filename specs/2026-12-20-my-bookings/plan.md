# Phase 5 plan — My Bookings and persistence

Status: authorized and implemented. AsyncStorage is installed; 44 tests, TypeScript
and web export pass. Manual browser/native review remains pending.
Branch: `phase-5-my-bookings`, based on Phase 4 checkpoint `b9de363`.

## 1. Review and setup

1. Read mission.md, tech-stack.md, roadmap.md and the design guides in docs/.
2. Obtain approval of this plan, requirements.md and validation.md before coding.
3. Install the already-approved AsyncStorage dependency using the installed
   Expo SDK's compatible version; retain the lockfile. Add no other library.

## 2. Add a persistent booking store

1. Keep domain validation testable without AsyncStorage, React or native modules.
2. Define a versioned JSON snapshot and validate its structure before hydration.
3. Load on the client once, with loading/error/ready states; block mutations
   until existing bookings are successfully restored.
4. Preserve IDs, references, status, customer and pre-order/ticket snapshots.
5. Serialize confirmation/cancellation writes. Prepare the next state, persist it,
   then publish it to memory/UI. Failed writes leave committed state unchanged.
6. Keep retryable errors and preserve corrupt/unsupported data without overwriting it.

## 3. Build My Bookings

1. Replace the placeholder with loading, error, empty and populated states.
2. Show upcoming bookings first, history separately, with reference, time, party,
   status and dish summary. Add expandable details and existing local ticket summary.
3. Add an explicit cancellation confirmation, busy state and retryable save error.
4. After a successful save, retain cancelled history and release its local table.

## 4. Integrate existing flows

1. Await durable saving before showing a new booking as confirmed.
2. Disable duplicate submissions while a write is pending; preserve the draft
   on failure and use the same attempt identity for retries.
3. Add Buyurtmalarimni ko'rish to confirmation. All consumers must reflect
   committed state, including a booking cancelled after its confirmation screen.
4. Replace obsolete reload-deletes-bookings copy with accurate device-local wording.

## 5. Validate and present

1. Keep the existing 27 rule tests passing and add storage/restart/cancellation
   tests with an injected fake storage adapter, fixed clock and failure injection.
2. Run TypeScript and web export, then review actual browser persistence and UI.
3. Re-run the lab scenario through confirmation, reload, My Bookings and cancellation.
4. Record native checks and remaining lab evidence separately. Do not publish,
   merge or claim the entire lab complete from source/unit checks alone.
