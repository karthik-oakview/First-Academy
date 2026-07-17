import { StudioRunner }       from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_P15 } from '@/data/studioLessonP15';

export function TeleOpChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_P15} />;
}
