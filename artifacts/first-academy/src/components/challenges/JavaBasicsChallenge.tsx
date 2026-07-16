import { StudioRunner } from '@/components/studio';
import { STUDIO_LESSON_JAVA_BASICS } from '@/data/studioLessonJavaBasics';

// ─── MSN-012 — Java Basics: Writing Your First FTC Program ───────────────────
// Challenge shell for Lesson P6. All lesson logic lives in studioLessonJavaBasics.ts.

export function JavaBasicsChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_JAVA_BASICS} />
    </div>
  );
}
