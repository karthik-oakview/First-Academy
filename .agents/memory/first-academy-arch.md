---
name: First Academy architecture
description: Key design decisions and file layout for the First Academy FTC learning app.
---

## Project layout
- Monorepo, artifact at `artifacts/first-academy/` (Vite + React + Tailwind + shadcn/ui + Framer Motion + Wouter)
- Routes: `/` → Home, `/mission-control` → MissionControl, `/mission-player?id=MSN-XXX` → MissionPlayer

## Key decisions

**Single source of truth for missions**
`src/data/missions.ts` owns the full `Mission[]` including `category` and `objectives`. MissionPlayer reads from it via `.find(m => m.id === missionId)`. There is no duplicate data map anywhere.

**Why:** The previous codebase had a duplicate `MISSIONS` map inside MissionPlayer — caused sync bugs when mission data changed.

**Progress context**
`ProgressContext.tsx` exports both `ProgressProvider` and `useProgress()` from the same file. This causes a Vite Fast Refresh "incompatible export" warning on every save — this is a known limitation, not a bug. The full module reloads instead of hot-patching, which is fine.

**Why:** Co-locating the provider and hook in one file reduces boilerplate; the HMR trade-off is acceptable.

**storageError flag**
`ProgressContext` validates the shape of localStorage data with `isValidProgressState()`. If data exists but fails validation, it resets to defaults and exposes `storageError: true` through context. MissionControl shows a dismissable amber banner. `dismissStorageError()` clears it in state only (no re-persist needed).

**Shared UI components**
- `PageTransition.tsx` — fade+slide-up entrance wrapper; used at the root of every page
- `CornerCard.tsx` — Card with four corner-bracket accents; `size='sm'|'lg'`, `accent='primary'|'muted'`
- `SectionDivider.tsx` — `>_ LABEL` horizontal rule divider

**Keyboard accessibility**
- `gProps()` in ComponentIdentificationChallenge adds `tabIndex=0`, `role="button"`, `aria-label`, and `onKeyDown` (Enter/Space → click) to every SVG group
- SequenceBoard items in PowerYourRobotChallenge are `role="listitem"` with `tabIndex=0`; ↑/↓ arrow keys reorder them via `handleItemKeyDown`; `PowerButtonVisual` has `aria-label` and `aria-pressed`
- Mobile menu in Home.tsx has `aria-expanded`, `aria-controls`, and an Escape-key `useEffect`

**Missions 3–5 have no challenge components** — MissionPlayer falls through to the ComponentIdentificationChallenge as default. A "Coming Soon" placeholder was noted but not yet built.

**STORAGE_KEY** is `fa_progress_v2`.
