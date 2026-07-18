import { StudioRunner } from '@/components/studio';
import { STUDIO_LESSON_M1 } from '@/data/studioLessonM1';

// ─── MSN-024 — Robot Structure & Chassis ─────────────────────────────────────
// Challenge shell for Mechanical Lesson M1.
// All lesson logic lives in studioLessonM1.ts.

export function MechanicalChassisChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_M1} />
    </div>
  );
}
