---
name: Programming Playground Framework
description: Reusable coding exercise system for First Academy programming missions. New lessons = data files only.
---

## File layout
`src/components/playground/`
- `types.ts` — all interfaces (Exercise, PlaygroundLesson, CodeBlock, BlankDef, RobotMove, QuizQuestion)
- `JavaHighlight.tsx` — regex tokenizer → CSSProperties colours; TOKEN_STYLE must be `Record<TokenKind, React.CSSProperties>` (not strings)
- `RobotPreviewCanvas.tsx` — canvas animation via refs + RAF, no per-frame setState; exposes `RobotPreviewHandle { run, reset }` via forwardRef
- `BlockWorkspace.tsx` — HTML5 DnD tray→slots with decoy support; slot colours cycle through BLOCK_COLORS array keyed by block index
- `FillBlanksEditor.tsx` — %%BLANK_id%% markers; per-blank dropdown reveals options; immediate correct/wrong feedback
- `EditableCodePanel.tsx` — line-array rendering; editable lines as `<input>`; validates full-code against regex
- `PlaygroundRunner.tsx` — orchestrates one full lesson; 2-column layout (code left, robot preview right); Hint/Reset/Next footer

## Data convention
Lesson data lives in `src/data/programming*.ts`. Export two constants:
- `PROGRAMMING_LESSON_N: PlaygroundLesson` (exercises array)
- `PROGRAMMING_QUIZ_N: QuizQuestion[]` (5 questions, PASS_THRESHOLD=4)

## Adding a new programming lesson
1. Create `src/data/programmingLessonN.ts` with exercises + quiz as plain data.
2. Create `src/components/challenges/NewChallenge.tsx` that wraps `PlaygroundRunner` + quiz UI (copy ProgrammingAcademyChallenge.tsx pattern).
3. Add mission to `missions.ts`, badge to `ProgressContext.tsx`, route to `MissionPlayer.tsx`.
   No new simulator/framework code required.

## Known quirks
- `ProgressContext.tsx` exports both a component and a hook → Vite fast refresh incompatibility. Resolved with `// @refresh reset` at top of file.
- `RobotPreviewCanvas` draws directly to canvas via refs (no per-frame React state) for performance. The `isRunning` boolean state is the only React state update during animation.
- `BlockWorkspace` tray is shuffled on every `resetKey` change via `makeTray()`.
