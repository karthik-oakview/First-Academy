import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_E6 }        from '@/data/studioLessonE6';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-039 — Power Distribution & Battery Management (E6) ──────────────────
// Illustration chips added via exercisePanels; no lesson content is modified.

const E6_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Fill-blanks: battery powers the Control Hub which distributes to motors,
  // servos, and all sensors — full power-distribution chain introduced
  'e6-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Power system components introduced here">
      <FTCInlineIllustration name="battery"         label="Battery"         size={24} />
      <FTCInlineIllustration name="dc-motor"        label="DC Motor"        size={24} />
      <FTCInlineIllustration name="servo"           label="Servo"           size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
      <FTCInlineIllustration name="color-sensor"    label="Color Sensor"    size={24} />
      <FTCInlineIllustration name="touch-sensor"    label="Touch Sensor"    size={24} />
    </div>
  ),

  // Fill-blanks: battery voltage management and motor/servo power budgeting
  'e6-ex-3': (
    <div className="flex flex-wrap gap-1.5" aria-label="Components in this power exercise">
      <FTCInlineIllustration name="battery"  label="Battery"  size={24} />
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
      <FTCInlineIllustration name="servo"    label="Servo"    size={24} />
    </div>
  ),

};

export function PowerSystemsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_E6} exercisePanels={E6_EXERCISE_PANELS} />
    </div>
  );
}
