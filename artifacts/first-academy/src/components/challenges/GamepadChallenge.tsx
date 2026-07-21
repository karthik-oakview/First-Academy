import { StudioRunner }          from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_P13 }      from '@/data/studioLessonP13';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-019 — Gamepads & Driver Controls: Driving Your FTC Robot ─────────────
// Challenge shell for Lesson P13. All lesson logic lives in studioLessonP13.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P13_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Read-only intro: gamepad1 and gamepad2 feed values into motors and servos
  'p13-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware controlled by gamepad input">
      <FTCInlineIllustration name="controller" label="Gamepad"   size={24} />
      <FTCInlineIllustration name="dc-motor"   label="DC Motor"  size={24} />
      <FTCInlineIllustration name="servo"      label="Servo"     size={24} />
    </div>
  ),

};

export function GamepadChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P13} exercisePanels={P13_EXERCISE_PANELS} />
    </div>
  );
}
