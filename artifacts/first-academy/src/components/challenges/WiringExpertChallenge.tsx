import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_E5 }        from '@/data/studioLessonE5';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-038 — Wiring & Cable Management (E5) ────────────────────────────────
// Illustration chips added via exercisePanels; no lesson content is modified.

const E5_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Fill-blanks: motor cable, servo cable, battery cable, exposed wire —
  // the four cable types students learn to identify and route safely
  'e5-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Cable types introduced here">
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
      <FTCInlineIllustration name="servo"    label="Servo"    size={24} />
      <FTCInlineIllustration name="battery"  label="Battery"  size={24} />
      <FTCInlineIllustration name="wire"     label="Wire"     size={24} />
    </div>
  ),

  // Variable-match: students identify each cable by its connector and gauge
  'e5-ex-2': (
    <div className="flex flex-wrap gap-1.5" aria-label="Cables identified in this exercise">
      <FTCInlineIllustration name="battery"         label="Battery"         size={24} />
      <FTCInlineIllustration name="dc-motor"        label="DC Motor"        size={24} />
      <FTCInlineIllustration name="servo"           label="Servo"           size={24} />
      <FTCInlineIllustration name="color-sensor"    label="Color Sensor"    size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
      <FTCInlineIllustration name="touch-sensor"    label="Touch Sensor"    size={24} />
    </div>
  ),

};

export function WiringExpertChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_E5} exercisePanels={E5_EXERCISE_PANELS} />
    </div>
  );
}
