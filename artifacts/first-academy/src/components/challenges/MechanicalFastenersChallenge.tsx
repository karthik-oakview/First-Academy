import { StudioRunner }           from '@/components/studio';
import { STUDIO_LESSON_M2 }        from '@/data/studioLessonM2';
import { FTCInlineIllustration }   from '@/components/ftc';

// ─── MSN-025 — Fasteners & Hardware ──────────────────────────────────────────
// Challenge shell for Mechanical Lesson M2.
// All lesson logic lives in studioLessonM2.ts.
// Illustration chips are added via exercisePanels; no lesson content is modified.

const M2_EXERCISE_PANELS: Record<string, React.ReactNode> = {

  // Intro read-only: all core fastener types are introduced together
  'm2-ex-1': (
    <div className="flex flex-wrap gap-1.5" aria-label="Fastener types introduced here">
      <FTCInlineIllustration name="bolt"     label="Bolt"     size={24} />
      <FTCInlineIllustration name="nut"      label="Nut"      size={24} />
      <FTCInlineIllustration name="washer"   label="Washer"   size={24} />
      <FTCInlineIllustration name="spacer"   label="Spacer"   size={24} />
      <FTCInlineIllustration name="standoff" label="Standoff" size={24} />
      <FTCInlineIllustration name="bearing"  label="Bearing"  size={24} />
    </div>
  ),

  // Fill-blanks: students identify fasteners by role (bearing, shaft, nut, washer)
  'm2-ex-2': (
    <div className="flex flex-wrap gap-1.5" aria-label="Components discussed in this exercise">
      <FTCInlineIllustration name="bearing" label="Bearing" size={24} />
      <FTCInlineIllustration name="shaft"   label="Shaft"   size={24} />
      <FTCInlineIllustration name="nut"     label="Nut"     size={24} />
      <FTCInlineIllustration name="washer"  label="Washer"  size={24} />
    </div>
  ),

  // Fill-blanks: wheel-hub assembly — hub, bearing, shaft, wheel all discussed
  'm2-ex-5': (
    <div className="flex flex-wrap gap-1.5" aria-label="Wheel assembly components">
      <FTCInlineIllustration name="hub"     label="Hub"     size={24} />
      <FTCInlineIllustration name="bearing" label="Bearing" size={24} />
      <FTCInlineIllustration name="shaft"   label="Shaft"   size={24} />
      <FTCInlineIllustration name="wheel"   label="Wheel"   size={24} />
    </div>
  ),

};

export function MechanicalFastenersChallenge() {
  return (
    <div className="h-full">
      <StudioRunner lesson={STUDIO_LESSON_M2} exercisePanels={M2_EXERCISE_PANELS} />
    </div>
  );
}
