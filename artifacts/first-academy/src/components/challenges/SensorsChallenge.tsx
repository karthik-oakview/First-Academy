import { StudioRunner }          from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_P14 }      from '@/data/studioLessonP14';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-020 — Sensors: Helping the Robot Make Decisions ─────────────────────
// Challenge shell for Lesson P14. All lesson logic lives in studioLessonP14.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P14_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Read-only intro: all four FTC sensor types are introduced (TouchSensor, ColorSensor,
  // DistanceSensor, IMU) as the robot's primary inputs
  'p14-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC sensors introduced in this lesson">
      <FTCInlineIllustration name="touch-sensor"    label="Touch Sensor"    size={24} />
      <FTCInlineIllustration name="color-sensor"    label="Color Sensor"    size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
      <FTCInlineIllustration name="imu"             label="IMU"             size={24} />
    </div>
  ),

};

export function SensorsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P14} exercisePanels={P14_EXERCISE_PANELS} />
    </div>
  );
}
