import { StudioRunner } from '@/components/studio';
import { STUDIO_LESSON_P1 } from '@/data/studioLessonP1';

// ─── MSN-007 — Think Like a Programmer ───────────────────────────────────────
// Challenge shell for Lesson P1. All lesson logic lives in studioLessonP1.ts.

export function ThinkLikeAProgrammerChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P1} />
    </div>
  );
}
