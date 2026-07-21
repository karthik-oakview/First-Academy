import { StudioRunner }          from '@/components/studio';
import { STUDIO_LESSON_P4 }       from '@/data/studioLessonP4';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-010 — Decisions: Teaching Robots to Make Choices ────────────────────
// Challenge shell for Lesson P4. All lesson logic lives in studioLessonP4.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P4_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // if-simulator: Battery Voltage and Distance Sensor sliders drive the two if/else rules
  'p4-ex-3': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware used in this sensor simulator">
      <FTCInlineIllustration name="battery"         label="Battery"         size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
    </div>
  ),

  // if-branch: distance sensor reads 10 cm — motor stops when obstacle is detected
  'p4-ex-5': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware referenced in this exercise">
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
      <FTCInlineIllustration name="dc-motor"        label="DC Motor"        size={24} />
    </div>
  ),

};

export function DecisionsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P4} exercisePanels={P4_EXERCISE_PANELS} />
    </div>
  );
}
