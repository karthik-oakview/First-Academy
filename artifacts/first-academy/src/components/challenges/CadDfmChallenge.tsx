// ─── CAD Academy C6 — Design for Manufacturing (DFM) ─────────────────────────
// Wraps StudioRunner with the MSN-051 lesson data.

import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_C6 } from '@/data/studioLessonC6';

export function CadDfmChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_C6} />;
}
