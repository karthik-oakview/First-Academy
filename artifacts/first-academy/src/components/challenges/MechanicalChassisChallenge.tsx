import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_M1 }        from '@/data/studioLessonM1';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-024 — Robot Structure & Chassis ─────────────────────────────────────
// Challenge shell for Mechanical Lesson M1.
// All lesson logic lives in studioLessonM1.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const M1_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Intro read-only: chassis components are introduced (frame, brackets, plates, drivetrain)
  'm1-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Chassis components introduced here">
      <FTCInlineIllustration name="bracket"   label="Bracket"   size={24} />
      <FTCInlineIllustration name="plate"     label="Plate"     size={24} />
      <FTCInlineIllustration name="channel"   label="Channel"   size={24} />
      <FTCInlineIllustration name="drivetrain" label="Drivetrain" size={24} />
    </div>
  ),

  // Drag-blocks assembly: students place brackets, plates, and wheel mounts
  'm1-ex-2': (
    <div className="flex flex-wrap gap-1.5" aria-label="Structural components for this exercise">
      <FTCInlineIllustration name="bracket" label="Bracket" size={24} />
      <FTCInlineIllustration name="plate"   label="Plate"   size={24} />
      <FTCInlineIllustration name="hub"     label="Hub"     size={24} />
    </div>
  ),

};

export function MechanicalChassisChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_M1} exercisePanels={M1_EXERCISE_PANELS} />
    </div>
  );
}
