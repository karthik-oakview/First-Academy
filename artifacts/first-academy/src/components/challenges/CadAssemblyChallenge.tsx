// ─── CAD Academy C4 — Assemblies & Mates ─────────────────────────────────────
// Wraps StudioRunner with the MSN-049 lesson data.

import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_C4 } from '@/data/studioLessonC4';

export function CadAssemblyChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_C4} />;
}
