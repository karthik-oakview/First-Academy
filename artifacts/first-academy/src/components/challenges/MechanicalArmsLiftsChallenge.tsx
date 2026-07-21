import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_M6 }        from '@/data/studioLessonM6';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-029 — Arms & Lifts ───────────────────────────────────────────────────
// Challenge shell for Mechanical Lesson M6.
// All lesson logic lives in studioLessonM6.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const M6_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Intro read-only: arm and linear slide are the two primary lift mechanisms
  'm6-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Lift mechanism components introduced here">
      <FTCInlineIllustration name="arm"          label="Arm"          size={24} />
      <FTCInlineIllustration name="linear-slide" label="Linear Slide" size={24} />
    </div>
  ),

};

export function MechanicalArmsLiftsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_M6} exercisePanels={M6_EXERCISE_PANELS} />
    </div>
  );
}
