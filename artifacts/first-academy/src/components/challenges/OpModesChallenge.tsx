import { StudioRunner }          from '@/components/studio/StudioRunner';
import { STUDIO_LESSON_P10 }      from '@/data/studioLessonP10';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-016 — FTC SDK & OpModes ─────────────────────────────────────────────
// Challenge shell for Lesson P10. All lesson logic lives in studioLessonP10.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P10_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Read-only intro: SDK overview lists DcMotor, Servo, Gamepad, DistanceSensor
  // as the four hardware classes the SDK provides
  'p10-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware classes provided by the SDK">
      <FTCInlineIllustration name="dc-motor"        label="DC Motor"        size={24} />
      <FTCInlineIllustration name="servo"           label="Servo"           size={24} />
      <FTCInlineIllustration name="controller"      label="Gamepad"         size={24} />
      <FTCInlineIllustration name="distance-sensor" label="Distance Sensor" size={24} />
    </div>
  ),

};

export function OpModesChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P10} exercisePanels={P10_EXERCISE_PANELS} />
    </div>
  );
}
