import { StudioRunner } from '@/components/studio';
import { STUDIO_LESSON_P4 } from '@/data/studioLessonP4';

// ─── MSN-010 — Decisions: Teaching Robots to Make Choices ────────────────────
// Challenge shell for Lesson P4. All lesson logic lives in studioLessonP4.ts.

export function DecisionsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P4} />
    </div>
  );
}
