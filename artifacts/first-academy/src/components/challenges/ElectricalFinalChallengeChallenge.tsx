import { StudioRunner }                          from '@/components/studio';
import { STUDIO_LESSON_E10_FINAL_CHALLENGE }     from '@/data/studioLessonE10FinalChallenge';
import { FTCInlineIllustration }                 from '@/components/ftc';

// ─── MSN-043 — Electrical Academy Final Challenge (E10) ──────────────────────
// Illustration chips added via exercisePanels; no lesson content is modified.

const E10_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Fill-blanks: comprehensive wiring exercise — battery, motor, servo,
  // distance sensor, wire safety, encoder cable all appear together
  'e10-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Components in this wiring challenge">
      <FTCInlineIllustration name="battery"         label="Battery"         size={24} />
      <FTCInlineIllustration name="dc-motor"        label="DC Motor"        size={24} />
      <FTCInlineIllustration name="servo"           label="Servo"           size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
      <FTCInlineIllustration name="wire"            label="Wire"            size={24} />
      <FTCInlineIllustration name="encoder"         label="Encoder"         size={24} />
    </div>
  ),

  // Fill-blanks: full robot electrical strategy — battery, motors, servos, sensors
  'e10-ex-2': (
    <div className="flex flex-wrap gap-1.5" aria-label="Components in full robot challenge">
      <FTCInlineIllustration name="battery"         label="Battery"         size={24} />
      <FTCInlineIllustration name="dc-motor"        label="DC Motor"        size={24} />
      <FTCInlineIllustration name="servo"           label="Servo"           size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
    </div>
  ),

};

export function ElectricalFinalChallengeChallenge() {
  return (
    <div className="h-full">
      <StudioRunner
        lesson={STUDIO_LESSON_E10_FINAL_CHALLENGE}
        exercisePanels={E10_EXERCISE_PANELS}
      />
    </div>
  );
}
