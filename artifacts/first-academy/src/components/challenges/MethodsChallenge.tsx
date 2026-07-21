import { StudioRunner }          from '@/components/studio';
import { STUDIO_LESSON_P8 }       from '@/data/studioLessonP8';
import { FTCInlineIllustration }  from '@/components/ftc';

// ─── MSN-014 — Methods: Reusable Robot Actions ───────────────────────────────
// Challenge shell for Lesson P8. All lesson logic lives in studioLessonP8.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const P8_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Read-only intro: leftMotor and rightMotor are the hardware that driveForward() controls
  'p8-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="FTC hardware controlled by these methods">
      <FTCInlineIllustration name="dc-motor" label="DC Motor" size={24} />
    </div>
  ),

};

export function MethodsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_P8} exercisePanels={P8_EXERCISE_PANELS} />
    </div>
  );
}
