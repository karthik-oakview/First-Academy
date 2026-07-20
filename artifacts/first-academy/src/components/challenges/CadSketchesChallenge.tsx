// ─── CAD Academy C2 — Sketches & Constraints ─────────────────────────────────
// Wraps StudioRunner with the MSN-047 lesson data.

import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_C2 } from '@/data/studioLessonC2';

export function CadSketchesChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_C2} />;
}
