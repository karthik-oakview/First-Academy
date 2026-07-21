import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_E7 }        from '@/data/studioLessonE7';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-040 — Electrical Troubleshooting (E7) ───────────────────────────────
// Illustration chips added via exercisePanels; no lesson content is modified.

const E7_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Fill-blanks: battery, motor, servo, distance sensor — the components
  // students diagnose for common failure modes in this lesson
  'e7-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Components diagnosed in this lesson">
      <FTCInlineIllustration name="battery"         label="Battery"         size={24} />
      <FTCInlineIllustration name="dc-motor"        label="DC Motor"        size={24} />
      <FTCInlineIllustration name="servo"           label="Servo"           size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
    </div>
  ),

};

export function ElectricalTroubleshooterChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_E7} exercisePanels={E7_EXERCISE_PANELS} />
    </div>
  );
}
