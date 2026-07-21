import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_E4 }        from '@/data/studioLessonE4';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-037 — Sensors – Giving Robots Awareness (E4) ────────────────────────
// Illustration chips added via exercisePanels; no lesson content is modified.

const E4_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Fill-blanks: all five sensor types introduced together in the first exercise
  'e4-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Sensor types introduced here">
      <FTCInlineIllustration name="touch-sensor"    label="Touch Sensor"    size={24} />
      <FTCInlineIllustration name="color-sensor"    label="Color Sensor"    size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
      <FTCInlineIllustration name="imu"             label="IMU"             size={24} />
      <FTCInlineIllustration name="encoder"         label="Encoder"         size={24} />
    </div>
  ),

  // Variable-match: students match each sensor to its detection method
  'e4-ex-3': (
    <div className="flex flex-wrap gap-1.5" aria-label="Sensors matched in this exercise">
      <FTCInlineIllustration name="touch-sensor"    label="Touch Sensor"    size={24} />
      <FTCInlineIllustration name="color-sensor"    label="Color Sensor"    size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
      <FTCInlineIllustration name="imu"             label="IMU"             size={24} />
      <FTCInlineIllustration name="encoder"         label="Encoder"         size={24} />
    </div>
  ),

};

export function SensorAwarenessChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_E4} exercisePanels={E4_EXERCISE_PANELS} />
    </div>
  );
}
