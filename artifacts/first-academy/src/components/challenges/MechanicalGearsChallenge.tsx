import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_M4 }        from '@/data/studioLessonM4';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-027 — Gears & Gear Ratios ───────────────────────────────────────────
// Challenge shell for Mechanical Lesson M4.
// All lesson logic lives in studioLessonM4.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const M4_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Intro read-only: spur gear, bevel gear types introduced
  'm4-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Gear types introduced here">
      <FTCInlineIllustration name="gear"      label="Gear"      size={24} />
      <FTCInlineIllustration name="spur-gear" label="Spur Gear" size={24} />
      <FTCInlineIllustration name="bevel-gear" label="Bevel Gear" size={24} />
    </div>
  ),

  // Drag-blocks: students assemble a spur gear train
  'm4-ex-4': (
    <div className="flex flex-wrap gap-1.5" aria-label="Components for this assembly">
      <FTCInlineIllustration name="spur-gear" label="Spur Gear" size={24} />
      <FTCInlineIllustration name="shaft"     label="Shaft"     size={24} />
    </div>
  ),

};

export function MechanicalGearsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_M4} exercisePanels={M4_EXERCISE_PANELS} />
    </div>
  );
}
