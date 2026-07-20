// ─── CAD Academy C10 — CAD Engineering Certification Challenge ────────────────
// Wraps StudioRunner with the MSN-055 final certification lesson data.

import { StudioRunner } from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_C10_FINAL_CHALLENGE } from '@/data/studioLessonC10FinalChallenge';

export function CadFinalChallengeChallenge() {
  return <StudioRunner lesson={STUDIO_LESSON_C10_FINAL_CHALLENGE} />;
}
