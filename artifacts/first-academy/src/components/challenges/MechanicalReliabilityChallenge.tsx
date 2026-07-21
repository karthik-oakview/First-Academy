import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_M8 }        from '@/data/studioLessonM8';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-031 — Reliability & Maintenance ─────────────────────────────────────
// Challenge shell for Mechanical Lesson M8.
// All lesson logic lives in studioLessonM8.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const M8_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Intro read-only: common maintenance items listed — bearings, shafts,
  // sprockets, and wheels are the primary hardware discussed
  'm8-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Maintenance components discussed here">
      <FTCInlineIllustration name="bearing"  label="Bearing"  size={24} />
      <FTCInlineIllustration name="shaft"    label="Shaft"    size={24} />
      <FTCInlineIllustration name="sprocket" label="Sprocket" size={24} />
      <FTCInlineIllustration name="wheel"    label="Wheel"    size={24} />
    </div>
  ),

  // Drag-blocks: maintenance procedure orders — sprocket, shaft, spacer, wheel
  'm8-ex-5': (
    <div className="flex flex-wrap gap-1.5" aria-label="Components in this maintenance task">
      <FTCInlineIllustration name="sprocket" label="Sprocket" size={24} />
      <FTCInlineIllustration name="shaft"    label="Shaft"    size={24} />
      <FTCInlineIllustration name="spacer"   label="Spacer"   size={24} />
      <FTCInlineIllustration name="wheel"    label="Wheel"    size={24} />
    </div>
  ),

};

export function MechanicalReliabilityChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_M8} exercisePanels={M8_EXERCISE_PANELS} />
    </div>
  );
}
