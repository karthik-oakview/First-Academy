---
name: Electrical lesson inventory
description: Complete list of Electrical Academy lessons, IDs, badge keys, and unlock chain status.
---

| ID | Title | Badge key |
|----|-------|-----------|
| MSN-034 | E1 — Electrical Safety & Robot Power | `power-safety-specialist` |
| MSN-035 | E2 — FTC Control System – The Robot's Brain | `control-system-specialist` |
| MSN-036 | E3 — Motors & Servos – Bringing Robots to Life | `motion-control-specialist` |
| MSN-037 | E4 — Sensors – Giving Robots Awareness | `e4-sensor-specialist` |
| MSN-038 | E5 — Wiring & Cable Management | `e5-wiring-expert` |
| MSN-039 | E6 — Power Distribution & Battery Management | `e6-power-systems-specialist` |
| MSN-040 | E7 — Electrical Troubleshooting – Think Like a Pit Technician | `e7-electrical-troubleshooter` |
| MSN-041 | E8 — Electrical Reliability & Inspection | `e8-electrical-inspector` |
| MSN-042 | E9 — Electrical System Design – Engineer for Reliability | `e9-electrical-systems-designer` |
| MSN-043 | E10 — Electrical Academy Final Challenge | `master-electrical-engineer` |

Unlock chain: MSN-034 → 035 → 036 → 037 → 038 → 039 → 040 → 041 → 042 → 043. **Electrical Academy is complete (E1–E10).**

Rookie Academy (separate track, amber color scheme):
| MSN-001 | R1 — Meet Your FTC Robot | `robot-explorer` |
| MSN-002 | R2 — Power Your Robot | `power-expert` |
| MSN-003 | R3 — Connect & Drive | `driver-ready` |
| MSN-004 | R4 — Driving Academy | `driver-operator` |
| MSN-044 | R5 — FTC Team Roles & The Engineering Process | `team-player` |
| MSN-045 | R6 — Your First FTC Competition | `rookie-graduate` |

Rookie unlock chain: MSN-001 → 002 → 003 → 004 → 044 → 045 → MSN-007 (Programming).
Rookie Academy page: /rookie-academy. ALWAYS_UNLOCKED includes MSN-001.
**Rookie Academy is complete (R1–R6).**

**Why badge keys are prefixed (e4-, e5-, e6-):** `sensor-specialist` already exists on MSN-020 (Programming track); prefixing avoids BADGE_CATALOG key collision.

**Known fixed bug:** E5 Exercise 1 Question 2 (`servo_slack`) — `correct` string was missing the word "putting" vs the option text. Fixed in studioLessonE5.ts.

**Wiring checklist for any new Electrical lesson:**
1. `src/data/studioLessonE*.ts` — lesson data
2. `src/components/challenges/*Challenge.tsx` — StudioRunner wrapper (3 lines)
3. `src/data/missions.ts` — mission entry (insert before MSN-005)
4. `src/context/ProgressContext.tsx` — badge in BADGE_CATALOG + MISSION_BADGES + MISSION_UNLOCKS
5. `src/pages/ElectricalAcademy.tsx` — add ID to ELECTRICAL_IDS array
6. `src/pages/MissionPlayer.tsx` — import + extend isStudio string + add challengeContent chain entry
7. `src/pages/MissionControl.tsx` — add ID to ELECTRICAL_IDS Set + BADGE_MISSION_ORDER
8. Restart workflow (ProgressContext.tsx edits trigger "BADGE_CATALOG incompatible" HMR warning — harmless, resolves on page reload)
