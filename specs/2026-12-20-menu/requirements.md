# Phase 2 requirements — Menu and dish details

Language amendment explicitly requested by the user: all interface copy,
categories, dish descriptions, validation/storage messages and accessibility
labels are now English. Original dish names, prices, IDs, booking data and
business rules are preserved. Display currency uses UZS. This supersedes the
earlier Uzbek interface labels/examples below; no data migration is required.


Status: user approved these requirements on 2026-12-20.

Image amendment approved after web review: replace the original temporary areas
with six locally bundled AI-generated food photographs; Home also receives a
generated sample interior. Image metadata records kind `generated`, a local
source and accessible label. This supersedes placeholder references below.
Provenance and exact prompts: `../../assets/images/README.md`. These illustrative
images do not document the real restaurant.

User-requested image sizing update: bundle 960×640 quality-82 JPEG derivatives
instead of the large PNG originals. Card images are 156 px high; detail images
240 px. Source provenance remains in the image README.

## Context and agreed decisions

Follow `../mission.md`, `../tech-stack.md`, `../roadmap.md`,
`../../docs/wireframes/design-guide.md` and `../../docs/uml/design-guide.md`.
The user agreed to grouped menu cards, a separate details page, these sample
prices/timings and labelled temporary image areas. All data is classroom mock
data, not verified restaurant prices, recipes or kitchen timings.

## Menu data

| ID | Name | Category | Price UZS | Preparation minutes |
|---|---|---|---:|---:|
| palov | Palov | Asosiy taomlar | 45000 | 60 |
| lagmon | Lag'mon | Asosiy taomlar | 40000 | 30 |
| somsa | Somsa | Pishiriqlar | 12000 | 25 |
| achchiq-chuchuk | Achchiq-chuchuk | Salatlar | 20000 | 10 |
| suzma | Suzma | Salatlar | 15000 | 5 |
| kok-choy | Ko'k choy | Ichimliklar | 8000 | 5 |

Each MenuItem has id, name, a short Uzbek description, category, priceUZS,
preparationMinutes and image metadata. The image metadata explicitly denotes a
placeholder and carries an accessible label; do not invent missing file paths.
Descriptions are illustrative, with no allergy, dietary or nutritional claims.

## Menu screen

- The Menyu tab shows all six dishes exactly once, under the category headings
  and in the order in the table. No filtering or search is required.
- Show the heading Menyu and a short note that prices are demo data.
- Each card includes name, formatted price and a labelled temporary image area.
- Format whole UZS values consistently, for example `45 000 so'm`, with the
  same formatter on cards and details.
- The full card is a press target with an accessible name including dish and
  price. Touch targets are at least 56 logical pixels high.
- Keep all three existing tabs and Home's Menyuni ko'rish action working.

## Dish details screen

- Route: `/dish/[id]`. A valid ID opens the matching record from the same dataset.
- Show a large labelled image placeholder, dish name, category, short Uzbek
  description, price and `Tayyorlash vaqti: … daqiqa`.
- Provide a visible Orqaga action at least 56 pixels high with 18-point text.
- A dish opened from Menu returns to Menu. With no history, the action opens
  Menu instead of exiting the app. Browser Back should work normally.
- Opening a known dish URL directly must work; do not depend on a selected-item
  variable from the previous screen. Export the known paths for static web use.
- Unknown IDs show `Taom topilmadi` and a Menyuga qaytish action.
- Do not include quantity controls, Taomni qo'shish, cart or ordering actions yet.

## Layout and limits

- Keep Uzbek text, cream/dark-green palette, safe areas, scrolling and text scaling.
- Body text is at least 16 points. Prices are readable and do not overlap names.
- At 360 pixels wide the page has no horizontal overflow; cards and detail
  content remain reachable with increased system text size.
- No new libraries or package-version changes in this feature.
- Real photos are deferred by the user's choice. Label placeholders honestly;
  the lab's photo-based menu goal remains pending until actual assets are added.
- Existing native dependency warnings and missing hand-drawn photos remain
  separately tracked; this feature does not certify Android/iPhone compatibility.
