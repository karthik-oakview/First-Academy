// ─── CAD Academy C9 — Engineering Design Review ───────────────────────────────
// Wraps StudioRunner with the MSN-054 lesson data.

import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_C9 } from '@/data/studioLessonC9';

export function CadReviewChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_C9} />;
}
