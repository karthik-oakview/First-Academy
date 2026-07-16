import { StudioRunner } from '@/components/studio';
import { STUDIO_LESSON_P6 } from '@/data/studioLessonP6';

// ─── MSN-011 — Loops: Making Robots Repeat Actions ───────────────────────────
// Challenge shell for Lesson P6. All lesson logic lives in studioLessonP6.ts.

export function LoopsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P6} />
    </div>
  );
}
