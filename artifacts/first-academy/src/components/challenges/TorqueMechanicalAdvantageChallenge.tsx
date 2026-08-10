import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_M11 } from '@/data/studioLessonM11';

/**
 * M11 — Torque & Mechanical Advantage (MSN-063)
 * Thin shell: all lesson logic lives in studioLessonM11.ts.
 */
export function TorqueMechanicalAdvantageChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_M11} />;
}
