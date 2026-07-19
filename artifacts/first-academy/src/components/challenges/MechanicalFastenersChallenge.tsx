import { StudioRunner } from '@/components/studio';
import { STUDIO_LESSON_M2 } from '@/data/studioLessonM2';

// ─── MSN-025 — Fasteners & Hardware ──────────────────────────────────────────
// Challenge shell for Mechanical Lesson M2.
// All lesson logic lives in studioLessonM2.ts.

export function MechanicalFastenersChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_M2} />
    </div>
  );
}
