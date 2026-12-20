# Phase 1 plan — Home screen

Status: approved by the user on 2026-12-20; source written, TypeScript and web export pass.
Branch: `phase-1-home`.

Setup deviation: npm registry access is blocked, and create-expo-app could not
run. A minimal Expo configuration was written using the official default
template's dependency versions. Package installation, lockfile generation and
runtime checks remain pending. See `../../docs/development.md`.

## 1. Review the foundation

1. Read the mission, tech stack, roadmap and both design guides in `docs/`.
2. Obtain approval of this plan, requirements and validation before coding.
3. Note that hand-drawn photographs are pending; compare against the guide
   during development and record this limitation during review.

## 2. Set up Expo

1. Scaffold the default Expo TypeScript / Expo Router template without replacing
   the project's existing AGENTS.md, README.md, specs or design guides.
2. Keep the generated compatible dependency versions and package lockfile.
3. Remove example screens and unused demo code; inspect reset-project behaviour
   before running it so project documents are preserved.

## 3. Build the navigation shell and Home screen

1. Define shared colours and basic readable spacing with StyleSheet.
2. Add Bosh sahifa, Menyu and Buyurtmalarim tabs.
3. Build Home with name, restaurant image, short introduction, hours and two
   large actions as described in requirements.md.
4. Add honest placeholder destinations for Menu, My Bookings and booking.
   Leave later-phase business logic unimplemented.

## 4. Validate and present

1. Run the commands and manual checks in validation.md.
2. Record actual results and any untested platforms without marking them passed.
3. Present the screen and launch instructions for user review.
4. Mark Phase 1 complete only after acceptance. Do not merge or delete the
   branch before validation and approval.
