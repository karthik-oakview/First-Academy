import { StudioRunner } from '@/components/studio';
import { STUDIO_LESSON_M4 } from '@/data/studioLessonM4';

// ─── MSN-027 — Gears & Gear Ratios ───────────────────────────────────────────
// Challenge shell for Mechanical Lesson M4.
// All lesson logic lives in studioLessonM4.ts.

export function MechanicalGearsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_M4} />
    </div>
  );
}
