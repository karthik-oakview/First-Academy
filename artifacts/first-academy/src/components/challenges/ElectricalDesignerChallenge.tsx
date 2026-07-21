import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_E9 }        from '@/data/studioLessonE9';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-042 — Electrical System Design (E9) ─────────────────────────────────
// Illustration chips added via exercisePanels; no lesson content is modified.

const E9_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Fill-blanks: students plan which motors, servos, and sensors to use
  // for a given robot design — core design-phase components
  'e9-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Components selected during design">
      <FTCInlineIllustration name="battery"         label="Battery"         size={24} />
      <FTCInlineIllustration name="dc-motor"        label="DC Motor"        size={24} />
      <FTCInlineIllustration name="servo"           label="Servo"           size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
      <FTCInlineIllustration name="color-sensor"    label="Color Sensor"    size={24} />
    </div>
  ),

  // Fill-blanks: cable routing plan — motor cables, battery, encoder
  'e9-ex-2': (
    <div className="flex flex-wrap gap-1.5" aria-label="Cables planned in this exercise">
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
      <FTCInlineIllustration name="battery"  label="Battery"  size={24} />
      <FTCInlineIllustration name="encoder"  label="Encoder"  size={24} />
    </div>
  ),

};

export function ElectricalDesignerChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_E9} exercisePanels={E9_EXERCISE_PANELS} />
    </div>
  );
}
