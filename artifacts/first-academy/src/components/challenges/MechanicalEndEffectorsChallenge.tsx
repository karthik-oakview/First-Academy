import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_M7 }        from '@/data/studioLessonM7';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-030 — End Effectors ──────────────────────────────────────────────────
// Challenge shell for Mechanical Lesson M7.
// All lesson logic lives in studioLessonM7.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const M7_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Intro read-only: claw and intake are the two end-effector families introduced
  'm7-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="End effector types introduced here">
      <FTCInlineIllustration name="claw"   label="Claw"   size={24} />
      <FTCInlineIllustration name="intake" label="Intake" size={24} />
    </div>
  ),

  // Drag-blocks: students assemble a claw from bracket, bearing, and servo
  'm7-ex-3': (
    <div className="flex flex-wrap gap-1.5" aria-label="Claw assembly components">
      <FTCInlineIllustration name="claw"    label="Claw"    size={24} />
      <FTCInlineIllustration name="bracket" label="Bracket" size={24} />
      <FTCInlineIllustration name="bearing" label="Bearing" size={24} />
    </div>
  ),

};

export function MechanicalEndEffectorsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_M7} exercisePanels={M7_EXERCISE_PANELS} />
    </div>
  );
}
