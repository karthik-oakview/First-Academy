import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_E1 }        from '@/data/studioLessonE1';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-034 — Electrical Safety & Robot Power (E1) ──────────────────────────
// Illustration chips added via exercisePanels; no lesson content is modified.

const E1_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Fill-blanks: battery, motor port, servo port — first intro to the three
  // powered components students will connect to the Control Hub
  'e1-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Powered components introduced here">
      <FTCInlineIllustration name="battery"  label="Battery"  size={24} />
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
      <FTCInlineIllustration name="servo"    label="Servo"    size={24} />
    </div>
  ),

  // Read-only: safety rules around battery cables and exposed wire
  'e1-ex-5': (
    <div className="flex flex-wrap gap-1.5" aria-label="Safety components discussed here">
      <FTCInlineIllustration name="battery" label="Battery" size={24} />
      <FTCInlineIllustration name="wire"    label="Wire"    size={24} />
    </div>
  ),

};

export function ElectricalSafetyChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_E1} exercisePanels={E1_EXERCISE_PANELS} />
    </div>
  );
}
