import { StudioRunner }          from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_P9 }       from '@/data/studioLessonP9';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-015 — Classes & Objects: Your Robot in Code ─────────────────────────
// Challenge shell for Lesson P9. All lesson logic lives in studioLessonP9.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P9_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Read-only intro: DcMotor class is introduced as the blueprint for motor objects
  'p9-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware introduced in this exercise">
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
    </div>
  ),

  // Drag-blocks: assemble declarations for leftMotor, rightMotor, claw servo, distance sensor
  'p9-ex-4': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware declared in the hardware map">
      <FTCInlineIllustration name="dc-motor"        label="DC Motor"        size={24} />
      <FTCInlineIllustration name="servo"           label="Servo"           size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
    </div>
  ),

};

export function ClassesChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P9} exercisePanels={P9_EXERCISE_PANELS} />
    </div>
  );
}
