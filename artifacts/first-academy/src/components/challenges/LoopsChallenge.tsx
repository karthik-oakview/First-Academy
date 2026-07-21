import { StudioRunner }          from '@/components/studio';
import { STUDIO_LESSON_P6 }       from '@/data/studioLessonP6';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-011 — Loops: Making Robots Repeat Actions ───────────────────────────
// Challenge shell for Lesson P6. All lesson logic lives in studioLessonP6.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P6_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Read-only intro: motor.setPower() used inside a for loop to drive the robot
  'p6-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware introduced in this exercise">
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
    </div>
  ),

  // Drag-blocks: build a while loop that drives until the touch sensor is pressed
  'p6-ex-4': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware used in this sensor loop">
      <FTCInlineIllustration name="dc-motor"     label="DC Motor"     size={24} />
      <FTCInlineIllustration name="touch-sensor" label="Touch Sensor" size={24} />
    </div>
  ),

};

export function LoopsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P6} exercisePanels={P6_EXERCISE_PANELS} />
    </div>
  );
}
