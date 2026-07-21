import { StudioRunner }          from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_P11 }      from '@/data/studioLessonP11';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-017 — Controlling Motors: Making the Robot Move ─────────────────────
// Challenge shell for Lesson P11. All lesson logic lives in studioLessonP11.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P11_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Read-only intro: DcMotor object, hardwareMap, and setPower() are introduced
  'p11-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware covered in this lesson">
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
    </div>
  ),

};

export function MotorsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P11} exercisePanels={P11_EXERCISE_PANELS} />
    </div>
  );
}
