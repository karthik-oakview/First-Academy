import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_FINAL_CHALLENGE } from '@/data/studioLessonFinalChallenge';

export function FinalChallengeChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_FINAL_CHALLENGE} />;
}
