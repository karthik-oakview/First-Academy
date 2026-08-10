---
name: Programming series lesson map
description: Mission IDs, XP totals, and unlock chain for the Programming Academy track.
---

## Section structure

**Core Programming** (P1–P16 + Final Challenge)
| Lesson | Mission ID | Title                                                     | XP  |
|--------|------------|-----------------------------------------------------------|-----|
| P1     | MSN-007    | Think Like a Programmer                                   | 100 |
| P2     | MSN-008    | Commands & Sequences                                      | 100 |
| P3     | MSN-009    | Variables                                                 | 100 |
| P4     | MSN-010    | Decisions                                                 | 100 |
| P5     | MSN-011    | Loops                                                     | 100 |
| P6     | MSN-012    | Java Basics                                               | 100 |
| P7     | MSN-013    | Java Variables & Data Types                               | 100 |
| P8     | MSN-014    | Methods: Reusable Robot Actions                           | 100 |
| P9     | MSN-015    | Classes & Objects: Your Robot in Code                     | 100 |
| P10    | MSN-016    | FTC SDK & OpModes                                         | 100 |
| P11    | MSN-017    | Controlling Motors – Making the Robot Move                | 100 |
| P12    | MSN-018    | Controlling Servos – Opening and Closing Robot Mechanisms | 100 |
| P13    | MSN-019    | Gamepads & Driver Controls – Driving Your FTC Robot       | 100 |
| P14    | MSN-020    | Sensors – Helping the Robot Make Decisions                | 100 |
| P15    | MSN-021    | Build Your First TeleOp Robot                             | 150 |
| P16    | MSN-022    | Build Your First Autonomous Program                       | 200 |
| Final  | MSN-023    | Programming Academy Final Challenge                       | 500 |

**Advanced Programming** (unlocks after Final Challenge, in order)
| Lesson | Mission ID | Title               | XP  | Badge              |
|--------|------------|---------------------|-----|--------------------|
| A1/P17 | MSN-056    | Arrays & ArrayLists | 100 | arrays-expert 📦   |
| A2/P18 | MSN-057    | State Machines      | 100 | state-machine-pro 🔄|

## Unlock chain

MSN-007 → … → MSN-022 → MSN-023 (Final Challenge) → MSN-056 (P17) → MSN-057 (P18) → MSN-005

MSN-005 ("Engineering Notebook 101") is the terminal mission after the programming chain.

## Constants that must all stay in sync

When adding a new programming mission, update ALL of these:
1. `missions.ts` — insert mission entry in correct position (after MSN-057 for next Advanced lesson, before MSN-024)
2. `ProgressContext.tsx` — MISSION_UNLOCKS chain, MISSION_BADGES, BADGE_CATALOG
3. `MissionPlayer.tsx` — PROGRAMMING_IDS Set + isStudio check + challengeContent chain + import
4. `ProgrammingAcademy.tsx` — CORE_PROG_IDS or ADVANCED_PROG_IDS array
5. `MissionControl.tsx` — PROGRAMMING_IDS Set + BADGE_MISSION_ORDER

## Next available Mission ID

**MSN-058** (MSN-057 = P18 State Machines just used)

## Watch out: apostrophes in subtitle strings

Single-quoted TS strings must escape apostrophes (`robot\'s`) — bare apostrophes silently break the esbuild transform (P14 bug).
