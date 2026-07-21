import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_M9 }        from '@/data/studioLessonM9';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-032 — Robot Design Strategy ─────────────────────────────────────────
// Challenge shell for Mechanical Lesson M9.
// All lesson logic lives in studioLessonM9.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const M9_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Intro read-only: four main robot subsystems are introduced together
  'm9-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Robot subsystems introduced here">
      <FTCInlineIllustration name="drivetrain"   label="Drivetrain"   size={24} />
      <FTCInlineIllustration name="arm"          label="Arm"          size={24} />
      <FTCInlineIllustration name="linear-slide" label="Linear Slide" size={24} />
      <FTCInlineIllustration name="claw"         label="Claw"         size={24} />
    </div>
  ),

  // Fill-blanks: students choose specific drivetrain and mechanism types
  // for a given game strategy — mecanum vs tank, slides vs pivot arm
  'm9-ex-2': (
    <div className="flex flex-wrap gap-1.5" aria-label="Components compared in this exercise">
      <FTCInlineIllustration name="mecanum-wheel" label="Mecanum Wheel" size={24} />
      <FTCInlineIllustration name="wheel"         label="Traction Wheel" size={24} />
      <FTCInlineIllustration name="linear-slide"  label="Linear Slide"  size={24} />
      <FTCInlineIllustration name="arm"           label="Pivot Arm"     size={24} />
    </div>
  ),

};

export function MechanicalDesignStrategyChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_M9} exercisePanels={M9_EXERCISE_PANELS} />
    </div>
  );
}
