import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_M5 }        from '@/data/studioLessonM5';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-028 — Power Transmission ────────────────────────────────────────────
// Challenge shell for Mechanical Lesson M5.
// All lesson logic lives in studioLessonM5.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const M5_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Intro read-only: sprocket, timing belt, and pulley are introduced as
  // the three main power-transfer mechanisms in FTC
  'm5-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Power transmission components introduced here">
      <FTCInlineIllustration name="sprocket"    label="Sprocket"    size={24} />
      <FTCInlineIllustration name="timing-belt" label="Timing Belt" size={24} />
      <FTCInlineIllustration name="pulley"      label="Pulley"      size={24} />
    </div>
  ),

  // Fill-blanks: chain & sprocket system — sprocket is the key component
  'm5-ex-2': (
    <div className="flex flex-wrap gap-1.5" aria-label="Components for this exercise">
      <FTCInlineIllustration name="sprocket" label="Sprocket" size={24} />
      <FTCInlineIllustration name="shaft"    label="Shaft"    size={24} />
    </div>
  ),

};

export function MechanicalPowerTransmissionChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_M5} exercisePanels={M5_EXERCISE_PANELS} />
    </div>
  );
}
