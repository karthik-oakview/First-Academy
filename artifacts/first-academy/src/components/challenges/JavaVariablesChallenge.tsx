import { StudioRunner }          from '@/components/studio';
import { STUDIO_LESSON_P7 }       from '@/data/studioLessonP7';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-013 — Java Variables and Data Types ─────────────────────────────────
// Challenge shell for Lesson P7. All lesson logic lives in studioLessonP7.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P7_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Robot dashboard: shows Score (int), Motor Power (double), Touch Sensor (boolean),
  // and Team Name (String) — directly demonstrates the four Java data types on real hardware
  'p7-ex-7': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware shown on the live dashboard">
      <FTCInlineIllustration name="dc-motor"     label="DC Motor"     size={24} />
      <FTCInlineIllustration name="touch-sensor" label="Touch Sensor" size={24} />
    </div>
  ),

};

export function JavaVariablesChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P7} exercisePanels={P7_EXERCISE_PANELS} />
    </div>
  );
}
