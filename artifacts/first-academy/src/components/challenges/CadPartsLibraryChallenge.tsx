// ─── CAD Academy C5 — FTC Parts Library ──────────────────────────────────────
// Wraps StudioRunner with the MSN-050 lesson data.

import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_C5 } from '@/data/studioLessonC5';

export function CadPartsLibraryChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_C5} />;
}
