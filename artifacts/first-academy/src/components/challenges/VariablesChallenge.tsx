import { StudioRunner }          from '@/components/studio';
import { STUDIO_LESSON_P3 }       from '@/data/studioLessonP3';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-009 — Variables: Storing Information ────────────────────────────────
// Challenge shell for Lesson P3. All lesson logic lives in studioLessonP3.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P3_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Robot dashboard: displays Motor Power and Battery Voltage as live variables
  'p3-ex-5': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware shown on the dashboard">
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
      <FTCInlineIllustration name="battery"  label="Battery"  size={24} />
    </div>
  ),

};

export function VariablesChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P3} exercisePanels={P3_EXERCISE_PANELS} />
    </div>
  );
}
