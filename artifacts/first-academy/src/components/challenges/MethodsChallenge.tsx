import { StudioRunner } from '@/components/studio';
import { STUDIO_LESSON_P8 } from '@/data/studioLessonP8';

// ─── MSN-014 — Methods: Reusable Robot Actions ───────────────────────────────
// Challenge shell for Lesson P8. All lesson logic lives in studioLessonP8.ts.

export function MethodsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P8} />
    </div>
  );
}
