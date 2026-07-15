---
name: Programming Studio Framework
description: Reusable multi-phase lesson environment in src/components/studio/. New lessons are pure data files — no new framework code needed.
---

## What it is
A 10-file framework under `src/components/studio/` that handles the full programming-lesson lifecycle:
exercises → quiz → results → review → complete

## File map
| File | Role |
|---|---|
| `types.ts` | `StudioLesson`, `StudioPhase`, `StudioSavedProgress`; re-exports playground primitives |
| `useStudioProgress.ts` | localStorage persistence hook; key = `fa_studio_<missionId>` |
| `ExerciseContent.tsx` | Switches on exercise kind → BlockWorkspace / FillBlanksEditor / EditableCodePanel / JavaHighlight |
| `ExerciseRunner.tsx` | Full exercise UI: progress dots header, 2-col body (exercise + robot preview), hint/explanation/footer |
| `QuizModule.tsx` | A/B/C/D quiz card with per-answer feedback; one question at a time |
| `ResultsCard.tsx` | Score, per-Q dots, badge/XP preview, Review/Retake/Complete buttons |
| `ReviewPanel.tsx` | Expandable per-question review with correct answer + explanation |
| `CompletionScreen.tsx` | Animated badge orb, XP counter tick-up, Mission Control link |
| `StudioRunner.tsx` | Main orchestrator: phase pipeline UI, AnimatePresence, completeMission() call |
| `index.ts` | Barrel: `StudioRunner` + `StudioLesson` are the two primary exports |

## How to add a new lesson (zero framework changes needed)
1. Create `src/data/studioLesson<N>.ts` — export one `StudioLesson` object
2. Create `src/components/challenges/<Name>Challenge.tsx` — render `<StudioRunner lesson={...} />`
3. Add mission to `missions.ts`, badge in `ProgressContext.tsx`, routing in `MissionPlayer.tsx`

## Key design decisions
- `qIndex` is **derived** from `answers.length` — never stored separately
- `quizKey` is local `useState` (not persisted) — increment to re-mount QuestionCard on retake
- `passedSet` + `answers` + `phase` + `exIdx` are all persisted to localStorage on every change
- localStorage key cleared when phase = 'complete' (ProgressContext owns the permanent record)
- `useStudioProgress` uses lazy `useState` initialisers (not an effect) so the saved state is read synchronously before first render — no flash

**Why:**
Progressive save prevents students losing long-lesson progress on a refresh. Clearing on complete keeps localStorage tidy.

## Relationship to playground/
The studio **reuses** all playground exercise components (BlockWorkspace, FillBlanksEditor, etc.) and types.
`ExerciseContent.tsx` is the bridge: it imports from `@/components/playground/*` and is used by `ExerciseRunner`.
The old `PlaygroundRunner` + `ProgrammingAcademyChallenge` are **untouched** — they continue to serve MSN-006.
