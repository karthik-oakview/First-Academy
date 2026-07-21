import { StudioRunner }          from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_P16 }      from '@/data/studioLessonP16';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-022 — Build Your First Autonomous Program ───────────────────────────
// Challenge shell for Lesson P16. All lesson logic lives in studioLessonP16.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P16_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Read-only intro: TeleOp vs Autonomous comparison — both programs control
  // leftMotor, rightMotor (DcMotor) and clawServo (Servo)
  'p16-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware used in autonomous programs">
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
      <FTCInlineIllustration name="servo"    label="Servo"    size={24} />
    </div>
  ),

};

export function AutonomousChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P16} exercisePanels={P16_EXERCISE_PANELS} />
    </div>
  );
}
