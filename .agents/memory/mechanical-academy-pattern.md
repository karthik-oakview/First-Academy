---
name: Mechanical Academy pattern
description: How Mechanical Academy lessons are structured and wired; badge/unlock chain; M1–M8 complete.
---

# Mechanical Academy Pattern

## Academy entry point
`MSN-024` is M1 (always unlocked via `ALWAYS_UNLOCKED`). Orange color scheme throughout `MechanicalAcademy.tsx`.

## Lesson file pattern
Each lesson is a pure data file `src/data/studioLessonM{n}.ts` exporting `STUDIO_LESSON_M{n}: StudioLesson`.
The challenge component at `src/components/challenges/MechanicalXxxChallenge.tsx` is a 5-line wrapper:
```tsx
import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_MX } from '@/data/studioLessonMX';
export function MechanicalXxxChallenge() { return <StudioRunner lesson={STUDIO_LESSON_MX} />; }
```

## QuizQuestion type (important)
Fields: `question`, `choices` (NOT `options`), `correctIndex`, `explanation`. No `id` field.

## Wiring checklist for each new lesson (MSN-0XX)
1. `src/data/studioLessonM{n}.ts` — lesson data
2. `src/components/challenges/MechanicalXxxChallenge.tsx` — StudioRunner wrapper
3. `src/data/missions.ts` — add MSN entry after previous lesson
4. `src/context/ProgressContext.tsx`:
   - Add badge to `BADGE_CATALOG`
   - Add `'MSN-0XX': ['badge-id']` to `MISSION_BADGES`
   - Add `'MSN-0{prev}': 'MSN-0XX'` to `MISSION_UNLOCKS`
5. `src/pages/MechanicalAcademy.tsx` — add to `MECHANICAL_IDS` array; update coming-soon teaser to next lesson
6. `src/pages/MissionPlayer.tsx`:
   - Add import
   - Add `|| missionId === 'MSN-0XX'` to `isStudio` expression
   - Add `: missionId === 'MSN-0XX' ? <MechanicalXxxChallenge />` to challengeContent chain

## Lesson → MSN → Badge map (M1–M8)
| M# | MSN    | Badge ID             | Emoji |
|----|--------|----------------------|-------|
| M1 | MSN-024 | chassis-builder     | 🔩    |
| M2 | MSN-025 | hardware-hero       | 🛠️   |
| M3 | MSN-026 | drive-specialist    | 🛞    |
| M4 | MSN-027 | gear-master         | ⚙️    |
| M5 | MSN-028 | power-transfer-expert | 🔗  |
| M6 | MSN-029 | mechanism-builder   | 🦾    |
| M7 | MSN-030 | game-piece-handler  | 🤝    |
| M8 | MSN-031 | pit-crew-expert     | 🔧    |

## Shared ReliabilityScore widget
Created at `src/components/ui/ReliabilityScore.tsx`.
Props: `title`, `statusLabel`, `score` (0–100), `items` (ReliabilityItem[]), `accentClass`, `className`, `animate`.
Fully stateless — all data injected via props. Reusable for M9 Robot Design Simulator, M10 Certification, Coach Dashboard.

**Why:** Spec required a reusable widget not tied to M8-specific logic; component lives in `ui/` alongside other shared components.
