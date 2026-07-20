// ─── CAD Academy C1 — Introduction to CAD & Design Thinking ──────────────────
// Wraps StudioRunner with the MSN-046 lesson data.

import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_C1 } from '@/data/studioLessonC1';

export function CadIntroChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_C1} />;
}
