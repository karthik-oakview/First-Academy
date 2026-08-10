import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_P22 } from '@/data/studioLessonP22';

/**
 * P22 — Advanced Autonomous Integration (MSN-061)
 * Thin shell: all lesson logic lives in studioLessonP22.ts.
 */
export function AutonomousIntegrationChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_P22} />;
}
