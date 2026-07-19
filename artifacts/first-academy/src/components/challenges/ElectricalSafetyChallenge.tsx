import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_E1 } from '@/data/studioLessonE1';

export function ElectricalSafetyChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_E1} />;
}
