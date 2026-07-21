import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_E8 }        from '@/data/studioLessonE8';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-041 — Electrical Reliability & Inspection (E8) ──────────────────────
// Illustration chips added via exercisePanels; no lesson content is modified.

const E8_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Fill-blanks: battery, motor cable, servo, wire — the four items
  // students inspect for damage and reliability issues
  'e8-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Inspection items introduced here">
      <FTCInlineIllustration name="battery"  label="Battery"  size={24} />
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
      <FTCInlineIllustration name="servo"    label="Servo"    size={24} />
      <FTCInlineIllustration name="wire"     label="Wire"     size={24} />
    </div>
  ),

  // Fill-blanks: full pre-match inspection — all electrical components checked
  'e8-ex-3': (
    <div className="flex flex-wrap gap-1.5" aria-label="Components in full inspection checklist">
      <FTCInlineIllustration name="battery"         label="Battery"         size={24} />
      <FTCInlineIllustration name="dc-motor"        label="DC Motor"        size={24} />
      <FTCInlineIllustration name="servo"           label="Servo"           size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
      <FTCInlineIllustration name="color-sensor"    label="Color Sensor"    size={24} />
      <FTCInlineIllustration name="imu"             label="IMU"             size={24} />
    </div>
  ),

};

export function ElectricalInspectorChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_E8} exercisePanels={E8_EXERCISE_PANELS} />
    </div>
  );
}
