import { StudioRunner }                        from '@/components/studio';
import { STUDIO_LESSON_M10_FINAL_CHALLENGE }   from '@/data/studioLessonM10FinalChallenge';
import { FTCInlineIllustration }               from '@/components/ftc';

// ─── MSN-033 — Mechanical Final Challenge ────────────────────────────────────
// Challenge shell for Mechanical Lesson M10.
// All lesson logic lives in studioLessonM10FinalChallenge.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const M10_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Fill-blanks #1: comprehensive assembly — bolt, wheel, hub, sprocket, arm
  'm10-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Assembly components in this challenge">
      <FTCInlineIllustration name="bolt"     label="Bolt"     size={24} />
      <FTCInlineIllustration name="hub"      label="Hub"      size={24} />
      <FTCInlineIllustration name="wheel"    label="Wheel"    size={24} />
      <FTCInlineIllustration name="sprocket" label="Sprocket" size={24} />
      <FTCInlineIllustration name="arm"      label="Arm"      size={24} />
    </div>
  ),

  // Fill-blanks #3: full robot strategy — mecanum, arm, linear slide, claw
  'm10-ex-3': (
    <div className="flex flex-wrap gap-1.5" aria-label="Robot subsystems for strategy planning">
      <FTCInlineIllustration name="mecanum-wheel" label="Mecanum Wheel" size={24} />
      <FTCInlineIllustration name="arm"           label="Arm"           size={24} />
      <FTCInlineIllustration name="linear-slide"  label="Linear Slide"  size={24} />
      <FTCInlineIllustration name="claw"          label="Claw"          size={24} />
    </div>
  ),

};

export function MechanicalFinalChallengeChallenge() {
  return (
    <div className="h-full">
      <StudioRunner
        lesson={STUDIO_LESSON_M10_FINAL_CHALLENGE}
        exercisePanels={M10_EXERCISE_PANELS}
      />
    </div>
  );
}
