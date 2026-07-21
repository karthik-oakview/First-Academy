import { StudioRunner }          from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_P12 }      from '@/data/studioLessonP12';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-018 — Controlling Servos: Opening and Closing Robot Mechanisms ───────
// Challenge shell for Lesson P12. All lesson logic lives in studioLessonP12.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P12_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Read-only intro: Servo vs DcMotor comparison — both hardware types are introduced side by side
  'p12-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware compared in this exercise">
      <FTCInlineIllustration name="servo"    label="Servo"    size={24} />
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
    </div>
  ),

};

export function ServosChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P12} exercisePanels={P12_EXERCISE_PANELS} />
    </div>
  );
}
