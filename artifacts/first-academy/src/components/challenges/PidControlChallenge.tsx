import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_P21 } from '@/data/studioLessonP21';

/**
 * P21 — PID/PIDF & Feedback Control (MSN-060)
 * Thin shell: all lesson logic lives in studioLessonP21.ts.
 */
export function PidControlChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_P21} />;
}
