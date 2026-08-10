import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_P17 } from '@/data/studioLessonP17';

// ─── MSN-056 — Arrays & ArrayLists ───────────────────────────────────────────
// Challenge shell for Lesson P17. All lesson logic lives in studioLessonP17.ts.

export function ArraysChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P17} />
    </div>
  );
}
