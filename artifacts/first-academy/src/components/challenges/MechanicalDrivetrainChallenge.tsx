// ─── MSN-026 — Drivetrains – How FTC Robots Move (M3) ────────────────────────
// Illustrations are subtle and supportive: small FTCInlineIllustration chips
// (24 px) injected per-exercise via panelMap. No large sections, no cards,
// no intro grid. All lesson content, quiz, XP, badges, and progression
// are completely unchanged.

import { StudioRunner }        from '@/components/studio';
import { STUDIO_LESSON_M3 }    from '@/data/studioLessonM3';
import { FTCInlineIllustration } from '@/components/ftc';

// ── m3-ex-1 — "Meet the Four Drivetrains" (read-only intro) ──────────────────
// One small chip per drivetrain type, shown beside the exercise heading.

const Ex1Icons = (
  <div
    className="flex flex-wrap gap-1.5"
    aria-label="Drivetrain types covered in this exercise"
  >
    <FTCInlineIllustration name="drivetrain"    label="Tank Drive"     size={24} />
    <FTCInlineIllustration name="mecanum-wheel" label="Mecanum Drive"  size={24} />
    <FTCInlineIllustration name="omni-wheel"    label="Omni Drive"     size={24} />
    <FTCInlineIllustration name="wheel"         label="Traction Drive" size={24} />
  </div>
);

// ── m3-ex-3 — "Choose the Best Drivetrain" (fill-blanks comparison) ───────────
// Small icons beside each option name so students can visually identify
// drivetrains while reading the scenario.

const Ex3Icons = (
  <div
    className="flex flex-wrap gap-2"
    aria-label="Drivetrain options"
  >
    <FTCInlineIllustration name="mecanum-wheel" label="Mecanum Drive"   size={24} />
    <FTCInlineIllustration name="wheel"         label="Tank Drive"      size={24} />
    <FTCInlineIllustration name="omni-wheel"    label="Omni Drive"      size={24} />
    <FTCInlineIllustration name="drivetrain"    label="H-Drive"         size={24} />
  </div>
);

// ── m3-ex-5 — "Build the Drivetrain" (drag-blocks Mission Challenge) ──────────
// Compact horizontal row of three wheel-type icons, max height 50 px, as a
// quick visual reference before students begin the assembly exercise.

const Ex5Icons = (
  <div
    className="flex gap-2"
    aria-label="Wheel types — reference"
    style={{ maxHeight: 50 }}
  >
    <FTCInlineIllustration name="mecanum-wheel" label="Mecanum" size={24} />
    <FTCInlineIllustration name="omni-wheel"    label="Omni"    size={24} />
    <FTCInlineIllustration name="wheel"         label="Traction" size={24} />
  </div>
);

// ── Exercise panel map ─────────────────────────────────────────────────────────

const M3_EXERCISE_PANELS: Record<string, React.ReactNode> = {
  'm3-ex-1': Ex1Icons,
  'm3-ex-3': Ex3Icons,
  'm3-ex-5': Ex5Icons,
};

// ── Challenge component ────────────────────────────────────────────────────────

export function MechanicalDrivetrainChallenge() {
  return (
    <StudioRunner
      lesson={STUDIO_LESSON_M3}
      exercisePanels={M3_EXERCISE_PANELS}
    />
  );
}
