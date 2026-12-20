# Phase 2 plan — Menu and dish details

Status: user approved all three feature files on 2026-12-20; implemented and
automated web checks passed. Manual/browser/native checks and acceptance pending.
Branch: `phase-2-menu`, based on the Phase 1 web checkpoint `f74f60a`.
Phase 1 has not been merged; native checks and its real photo remain pending.

## 1. Review

1. Read mission.md, tech-stack.md, roadmap.md and the design guides in docs/.
2. Review this plan, requirements.md and validation.md with the user and obtain
   approval before implementing this phase.

## 2. Define the menu data

1. Add a small MenuItem type and one TypeScript mock data file with the six
   agreed dishes, stable IDs, Uzbek descriptions, categories, integer UZS
   prices, preparation minutes and explicit placeholder image metadata.
2. Add a shared UZS formatter used by both screens.
3. Use existing dependencies only. No cart, backend or persistence.

## 3. Build the Menu tab

1. Replace the Menu placeholder with a scrollable list grouped by category.
2. Show each dish's labelled image placeholder, name and UZS price.
3. Make each card an accessible link to its dish details; preserve existing tabs
   and the Home action leading to Menu.

## 4. Build dish details

1. Add an Expo Router dynamic detail route using the dish's stable ID.
2. Show the matching name, category, description, placeholder, price and
   preparation time, with an explicit Orqaga action.
3. Handle unknown IDs with a clear Uzbek message and a Menyuga qaytish action.
4. For directly opened detail URLs with no navigation history, return to Menu.

## 5. Validate and review

1. Run TypeScript and static web export.
2. Check the approved manual cases and record actual outcomes and platform limits.
3. Present Home → Menyu → dish details → Orqaga for user review.
4. Keep real photos, native compatibility checks and hand-drawn design evidence
   explicitly pending. Do not describe the lab as complete or merge without review.
