import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_E2 }        from '@/data/studioLessonE2';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-035 — FTC Control System – The Robot's Brain (E2) ───────────────────
// Illustration chips added via exercisePanels; no lesson content is modified.

const E2_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Fill-blanks: every major electrical subsystem introduced together —
  // controller, motors, servos, all sensor types, encoder, battery
  'e2-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Control system components introduced here">
      <FTCInlineIllustration name="controller"      label="Controller"      size={24} />
      <FTCInlineIllustration name="battery"         label="Battery"         size={24} />
      <FTCInlineIllustration name="dc-motor"        label="DC Motor"        size={24} />
      <FTCInlineIllustration name="servo"           label="Servo"           size={24} />
      <FTCInlineIllustration name="encoder"         label="Encoder"         size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
      <FTCInlineIllustration name="touch-sensor"    label="Touch Sensor"    size={24} />
      <FTCInlineIllustration name="color-sensor"    label="Color Sensor"    size={24} />
      <FTCInlineIllustration name="imu"             label="IMU"             size={24} />
    </div>
  ),

  // Variable-match: students match each device to its port type
  'e2-ex-3': (
    <div className="flex flex-wrap gap-1.5" aria-label="Devices matched in this exercise">
      <FTCInlineIllustration name="dc-motor"        label="DC Motor"        size={24} />
      <FTCInlineIllustration name="servo"           label="Servo"           size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
      <FTCInlineIllustration name="touch-sensor"    label="Touch Sensor"    size={24} />
    </div>
  ),

};

export function ControlSystemChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_E2} exercisePanels={E2_EXERCISE_PANELS} />
    </div>
  );
}
