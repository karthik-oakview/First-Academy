// ─── CAD Academy C8 — Complete Robot Integration ──────────────────────────────
// Wraps StudioRunner with the MSN-053 lesson data.

import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_C8 } from '@/data/studioLessonC8';

export function CadIntegrationChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_C8} />;
}
