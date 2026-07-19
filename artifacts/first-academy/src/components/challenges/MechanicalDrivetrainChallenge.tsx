import { StudioRunner } from '@/components/studio';
import { STUDIO_LESSON_M3 } from '@/data/studioLessonM3';

// ─── MSN-026 — Drivetrains – How FTC Robots Move ─────────────────────────────
// Challenge shell for Mechanical Lesson M3.
// All lesson logic lives in studioLessonM3.ts.

export function MechanicalDrivetrainChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_M3} />
    </div>
  );
}
