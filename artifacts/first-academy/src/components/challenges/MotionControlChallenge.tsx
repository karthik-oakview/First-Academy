import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_E3 }        from '@/data/studioLessonE3';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-036 — Motors & Servos – Bringing Robots to Life (E3) ────────────────
// Illustration chips added via exercisePanels; no lesson content is modified.

const E3_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Fill-blanks: DC motor, servo, and encoder introduced as the three core
  // motion components students will use throughout the academy
  'e3-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Motion components introduced here">
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
      <FTCInlineIllustration name="servo"    label="Servo"    size={24} />
      <FTCInlineIllustration name="encoder"  label="Encoder"  size={24} />
    </div>
  ),

  // Variable-match: students identify motor vs servo vs encoder by function
  'e3-ex-3': (
    <div className="flex flex-wrap gap-1.5" aria-label="Components matched in this exercise">
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
      <FTCInlineIllustration name="servo"    label="Servo"    size={24} />
      <FTCInlineIllustration name="encoder"  label="Encoder"  size={24} />
    </div>
  ),

};

export function MotionControlChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_E3} exercisePanels={E3_EXERCISE_PANELS} />
    </div>
  );
}
