// ─── CAD Academy C3 — Parts & Features ───────────────────────────────────────
// Wraps StudioRunner with the MSN-048 lesson data.

import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_C3 } from '@/data/studioLessonC3';

export function CadPartsChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_C3} />;
}
