---
name: Mechanical Academy pattern
description: How Mechanical Academy lessons are structured and integrated — color scheme, unlock strategy, MissionControl hub card wiring.
---

# Mechanical Academy pattern

## Color scheme
Orange (`text-orange-400`, `border-orange-400/30`, `bg-orange-400/10`, button `bg-orange-500`) distinguishes Mechanical from cyan (Programming) and amber (Rookie).

## Standalone unlock strategy
Mechanical Academy is independently accessible — not gated behind completing Rookie or Programming.

**Implementation:**
- `ALWAYS_UNLOCKED = ['MSN-001', 'MSN-024']` constant in `ProgressContext.tsx`
- `DEFAULT_STATE.unlockedMissions` includes both
- `load()` merges `ALWAYS_UNLOCKED` into any loaded state: `[...new Set([...parsed.unlockedMissions, ...ALWAYS_UNLOCKED])]`
- Future standalone academy starting missions → add their ID to `ALWAYS_UNLOCKED`

**Why:** Mechanical (and future Electrical/Strategy) are parallel tracks, not sequential gatekeepers. Students should access them from day one without completing prior tracks.

## How to add a new lesson (e.g. M2)
1. Create `studioLessonM2.ts` with `STUDIO_LESSON_M2` export
2. Create `MechanicalM2Challenge.tsx` wrapping `<StudioRunner lesson={STUDIO_LESSON_M2} />`
3. Add MSN-025 to `missions.ts`
4. Add `'MSN-024': 'MSN-025'` to `MISSION_UNLOCKS` (M1 unlocks M2)
5. Add `'MSN-025': ['new-badge']` to `MISSION_BADGES` + badge to `BADGE_CATALOG`
6. Add `'MSN-024'` to `isStudio` and challenge switch in `MissionPlayer.tsx`
7. Add `'MSN-025'` to `MECHANICAL_IDS` in `MissionControl.tsx` and `MECHANICAL_IDS` array in `MechanicalAcademy.tsx`
8. `BADGE_MISSION_ORDER` in MissionControl if the badge should appear in "next badge" tracking

## MissionControl hub card
The "coming soon" Mechanical placeholder was replaced with a live card at lines ~578 in `MissionControl.tsx`. It uses the same pattern as the Programming Academy card: unlock state, per-lesson list, XP total, and "Enter Academy" button navigating to `/mechanical-academy`.

**How to apply:** When adding Electrical or Strategy academies, follow the same pattern — add an `*_IDS` Set, compute stats, and replace the "coming soon" card with the live card block.
