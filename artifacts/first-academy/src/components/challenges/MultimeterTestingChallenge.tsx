import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_E11 } from '@/data/studioLessonE11';

/**
 * E11 — Multimeter & Electrical Testing (MSN-065)
 * Thin shell: all lesson logic lives in studioLessonE11.ts.
 */
export function MultimeterTestingChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_E11} />;
}
