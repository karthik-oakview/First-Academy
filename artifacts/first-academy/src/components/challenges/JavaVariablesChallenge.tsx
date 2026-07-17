import { StudioRunner } from '@/components/studio';
import { STUDIO_LESSON_P7 } from '@/data/studioLessonP7';

// ─── MSN-013 — Java Variables and Data Types ─────────────────────────────────
// Challenge shell for Lesson P7. All lesson logic lives in studioLessonP7.ts.

export function JavaVariablesChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P7} />
    </div>
  );
}
