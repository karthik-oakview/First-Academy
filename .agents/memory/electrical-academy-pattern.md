---
name: Electrical Academy pattern
description: Color scheme, ID assignment, unlock rules, and wiring checklist for the Electrical Academy track.
---

# Electrical Academy Pattern

## Color scheme
- Primary accent: `yellow-400` / `yellow-500` (button bg uses `bg-yellow-500 text-black`)
- Border: `border-yellow-400/30`, background tint: `bg-yellow-400/10`
- Distinct from: Rookie (amber-400), Programming (cyan/primary), Mechanical (orange-400)
- Icon: `Zap` from lucide-react

## ID assignments
- MSN-034 = E1 (Electrical Safety & Robot Power) — DONE
- MSN-035 = E2 (FTC Control System – The Robot's Brain) — DONE
- MSN-036 = E3 (Motors & Servos – Bringing Robots to Life) — DONE
- MSN-037 = E4 (Sensors – Giving Robots Awareness) — DONE
- MSN-038 = E5 (Wiring & Cable Management – Building Reliable Electrical Systems) — DONE
- MSN-039 = E6 (not yet built — next ID to assign)

## Unlock rules
- MSN-034 is in `ALWAYS_UNLOCKED` in ProgressContext.tsx (standalone academy)
- MSN-034 → MSN-035 → MSN-036 → MSN-037 → MSN-038 in MISSION_UNLOCKS
- Badges: `power-safety-specialist` (⚡ E1), `control-system-specialist` (🧠 E2), `motion-control-specialist` (⚙️ E3), `e4-sensor-specialist` (🔬 E4), `e5-wiring-expert` (🔌 E5)
- Note: E4+ badge keys are prefixed (e4-, e5-) to avoid collision with Programming track badges
- Next: add `'MSN-038': 'MSN-039'` to MISSION_UNLOCKS when E6 is built

## Wiring checklist (same 7-step pattern as Mechanical)
1. `src/data/studioLessonE*.ts` — lesson data file
2. `src/components/challenges/Electrical*Challenge.tsx` — StudioRunner wrapper
3. `src/data/missions.ts` — mission entry (under Electrical Academy comment)
4. `src/context/ProgressContext.tsx` — badge in BADGE_CATALOG, MISSION_BADGES, ALWAYS_UNLOCKED for E1
5. `src/pages/ElectricalAcademy.tsx` — add to ELECTRICAL_IDS array
6. `src/pages/MissionPlayer.tsx` — import + isStudio + challengeContent chain
7. `src/pages/MissionControl.tsx` — ELECTRICAL_IDS Set + electrical stats + BADGE_MISSION_ORDER

**Why:** Each new lesson must be registered in all 7 places or it will not appear in the hub, will not unlock correctly, and will not award the badge. The ALWAYS_UNLOCKED entry only applies to the first lesson (MSN-034) — subsequent lessons unlock via MISSION_UNLOCKS chain.

**How to apply:** Copy the E1 files as templates for E2+. The hub card in MissionControl auto-renders from `electricalMissions` — just add the new ID to ELECTRICAL_IDS Set and the lesson appears automatically.
