import { StudioRunner } from '@/components/studio';
import { STUDIO_LESSON_P2 } from '@/data/studioLessonP2';

// ─── MSN-008 — Commands & Sequences ──────────────────────────────────────────
// Challenge shell for Lesson P2. All lesson logic lives in studioLessonP2.ts.

export function CommandsAndSequencesChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P2} />
    </div>
  );
}
