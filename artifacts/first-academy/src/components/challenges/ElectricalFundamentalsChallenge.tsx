import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_E10 } from '@/data/studioLessonE10';

/**
 * E10 — Electrical Fundamentals (MSN-064)
 * Thin shell: all lesson logic lives in studioLessonE10.ts.
 */
export function ElectricalFundamentalsChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_E10} />;
}
