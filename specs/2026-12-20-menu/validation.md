# Phase 2 validation — Menu and dish details

Status: implemented; TypeScript, data checks and web export pass. Browser interaction,
visual checks, native testing and user acceptance remain pending.

## Before coding

- [x] Ask the user about plan, requirements and validation decisions.
- [x] User accepts the proposed scope, six sample dishes and image placeholders.
- [x] User reviews and approves the existing three feature-spec files.

## Automated checks after implementation

- [x] `npx tsc --noEmit` exits 0.
- [x] `npx expo export --platform web` exits 0, including the six known dish paths.
- [x] Verify the shared data has unique IDs and matches every price and duration
      in requirements.md, with positive integer UZS values and preparation times.
- [x] Check formatting examples: 45000 → `45 000 so'm`, 8000 → `8 000 so'm`.

Use existing tooling for focused data checks; do not install a testing library.
Automated data and HTTP checks do not replace the browser interaction cases below.

## Manual browser checks

Start with `npx expo start --web` and use the local address printed by Expo.

- [ ] Home's Menyuni ko'rish action opens Menu.
- [ ] Menu has four category headings and six cards, with no duplicate dishes.
- [ ] Card prices match the table and use the same UZS format.
- [ ] Each temporary image area is visibly labelled, and prices are marked as demo data.
- [ ] Open each card; details show its matching name, price, description and minutes.
- [ ] Orqaga from details returns to Menu.
- [ ] Open `/dish/palov` directly in a new tab; refresh works and the return
      action goes to Menu when no in-app history exists.
- [ ] `/dish/unknown` shows Taom topilmadi and a working Menyuga qaytish action.
- [ ] Browser Back behaves normally after navigating from Menu to a dish.
- [ ] At 360 pixels wide, both screens scroll without horizontal overflow.
- [ ] Increased browser/system text size does not hide names, prices or actions.
- [ ] Cards and buttons expose accessible labels/roles and work with keyboard focus.
- [ ] Home, My Bookings and the booking placeholder still work.
- [ ] No ordering action or fake order success appears in this phase.

## Platform evidence and acceptance

- [ ] Record actual command outputs and browser observations.
- [ ] Record Android results or mark untested.
- [ ] Record iPhone results or mark untested.
- [ ] Record real photos and hand-drawn evidence as pending if still unavailable.
- [x] User reports the Menu works and requests the next phase; asks to add images.

Report web acceptance separately from full native/photo acceptance. Leave any
unverified check unchecked and do not claim the entire lab is finished.

## Actual results — 2026-12-20

- User approved all three feature files before code was written.
- `npx tsc --noEmit`: exit 0.
- `npx expo export --platform web`: exit 0; all six known dish pages exported.
- Node assertions using the existing TypeScript compiler passed: exact approved
  prices and preparation times, unique IDs, four categories, placeholder metadata,
  valid/unknown lookups and UZS formatting (including a million-UZS example).
- Exported HTML checks passed: menu links/prices and all six detail pages with
  matching prices, preparation labels and Orqaga controls.
- The existing server on localhost:8081 returned HTTP 200 and expected content
  for Menu, six dishes, `/dish/unknown`, Home, Bookings and the booking placeholder.
- A second server was not started because port 8081 is already serving the app.
- These are compilation, data and HTTP checks, not keyboard/click/visual tests.
  Manual cases above remain unchecked until observed. Android and iPhone untested.
- No dependencies changed. Labelled placeholder images remain per user agreement.
- Branch `phase-2-menu` has not been merged; user acceptance is pending.

User review update: the user reports that everything works and asks to proceed
to booking, while noting that images are missing. Menu web behaviour is accepted;
replacing placeholders is now requested. Image-source and Phase 3 business-rule
questions have been sent before changing their specifications or implementation.
Native and detailed accessibility/layout checks remain unverified.

Image follow-up: user approved AI sample photos. Seven 1536×1024 PNGs were
generated with the built-in image_gen tool, visually inspected, saved under
assets/images, and connected to Home, Menu and dish details. Full prompts and
provenance are in assets/images/README.md. TypeScript and web export passed;
all seven assets exist in the export, and Home/Menu/palov HTTP responses contain
the new sample-image labels. A headless Edge screenshot attempt was blocked by
OS IPC/access restrictions, so client-side rendering is not claimed as checked.
The original placeholder checks above are historical and superseded by the
approved image amendment in requirements.md. No package dependencies changed.
