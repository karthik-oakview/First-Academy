import { StudioRunner }          from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_P15 }      from '@/data/studioLessonP15';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-021 — Build Your First TeleOp Robot ─────────────────────────────────
// Challenge shell for Lesson P15. All lesson logic lives in studioLessonP15.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P15_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Read-only: the complete TeleOp program — DcMotor (×3), Servo, TouchSensor, and gamepads
  // are all declared and used together in one OpMode for the first time
  'p15-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware in this TeleOp program">
      <FTCInlineIllustration name="dc-motor"     label="DC Motor"     size={24} />
      <FTCInlineIllustration name="servo"        label="Servo"        size={24} />
      <FTCInlineIllustration name="touch-sensor" label="Touch Sensor" size={24} />
      <FTCInlineIllustration name="controller"   label="Gamepad"      size={24} />
    </div>
  ),

};

export function TeleOpChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P15} exercisePanels={P15_EXERCISE_PANELS} />
    </div>
  );
}
