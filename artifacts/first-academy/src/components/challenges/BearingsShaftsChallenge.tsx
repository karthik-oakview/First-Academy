import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_M10 } from '@/data/studioLessonM10';

/**
 * M10 — Bearings, Shafts & Mechanical Alignment (MSN-062)
 * Thin shell: all lesson logic lives in studioLessonM10.ts.
 */
export function BearingsShaftsChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_M10} />;
}
