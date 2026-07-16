import { StudioRunner } from '@/components/studio';
import { STUDIO_LESSON_P3 } from '@/data/studioLessonP3';

// ─── MSN-009 — Variables: Storing Information ────────────────────────────────
// Challenge shell for Lesson P3. All lesson logic lives in studioLessonP3.ts.

export function VariablesChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P3} />
    </div>
  );
}
