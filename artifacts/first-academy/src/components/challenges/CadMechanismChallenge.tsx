// ─── CAD Academy C7 — Designing an FTC Mechanism ─────────────────────────────
// Wraps StudioRunner with the MSN-052 lesson data.

import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_C7 } from '@/data/studioLessonC7';

export function CadMechanismChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_C7} />;
}
