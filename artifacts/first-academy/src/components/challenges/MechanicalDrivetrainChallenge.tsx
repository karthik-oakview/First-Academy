// ─── MSN-026 — Drivetrains – How FTC Robots Move (M3) ────────────────────────
// Visual enhancement pilot: illustrations added at five structural points.
// All educational content, quiz questions, XP, badges, and progression
// are unchanged — only illustrations have been added.

import { StudioRunner }         from '@/components/studio';
import { STUDIO_LESSON_M3 }     from '@/data/studioLessonM3';
import {
  FTCPartCard,
  FTCIllustrationGrid,
  FTCInlineIllustration,
  FTCComparisonCard,
} from '@/components/ftc';

// ── Section 1 — Introduction grid ─────────────────────────────────────────────
// Shown before StudioRunner, giving students a visual preview of the
// three main wheel types they will study in M3.

function IntroGrid() {
  return (
    <FTCIllustrationGrid
      heading="Components in this lesson"
      cols={{ sm: 1, md: 3, lg: 3 }}
      className="pb-1"
    >
      <FTCPartCard
        icon="mecanum-wheel"
        title="Mecanum Wheel"
        iconSize={48}
        description="Angled rollers at 45° let the robot strafe in any direction without turning."
        uses={['Holonomic drivetrains', 'Precise alignment', 'Fast-cycle scoring']}
      />
      <FTCPartCard
        icon="omni-wheel"
        title="Omni Wheel"
        iconSize={48}
        description="Perpendicular rollers allow free lateral movement in X-drive and H-drive configurations."
        uses={['X-drive (4-wheel)', 'H-drive (5-wheel)', 'Lightweight holonomic builds']}
      />
      <FTCPartCard
        icon="wheel"
        title="Traction Wheel"
        iconSize={48}
        description="Solid rubber surface grips the floor directly for maximum pushing power."
        uses={['Tank drive', 'Defensive robots', 'Slippery or debris-covered fields']}
      />
    </FTCIllustrationGrid>
  );
}

// ── Section 2 — Inline illustrations (exercise m3-ex-1) ───────────────────────
// Displayed beside the drivetrain-type headings in the "Meet the Four
// Drivetrains" read-only exercise. One chip per drivetrain type.

function DrivetrainTypeStrip() {
  return (
    <div
      className="flex flex-wrap gap-2"
      aria-label="Drivetrain types covered in this exercise"
    >
      <FTCInlineIllustration name="drivetrain"    label="Tank Drive"     size={28} />
      <FTCInlineIllustration name="mecanum-wheel" label="Mecanum Drive"  size={28} />
      <FTCInlineIllustration name="omni-wheel"    label="Omni Drive"     size={28} />
      <FTCInlineIllustration name="wheel"         label="Traction Drive" size={28} />
    </div>
  );
}

// ── Section 3 — Comparison card (exercise m3-ex-3) ────────────────────────────
// Replaces the need for plain-text comparison by showing Mecanum vs Tank
// side-by-side before the "Choose the Best Drivetrain" fill-blanks exercise.

function MecanumVsTankComparison() {
  return (
    <FTCComparisonCard
      heading="Drivetrain comparison"
      left={{
        icon: 'mecanum-wheel',
        title: 'Mecanum Drive',
        attributes: [
          { label: 'Motion direction', value: 'Any direction — forward, backward, strafe, diagonal' },
          { label: 'Typical FTC uses', value: 'Fast cycling, precise endgame alignment, tight-space navigation' },
          { label: 'Advantage',        value: 'Holonomic: moves sideways without turning, saving cycle time' },
        ],
      }}
      right={{
        icon: 'wheel',
        title: 'Tank / Traction Drive',
        attributes: [
          { label: 'Motion direction', value: 'Forward / backward and turns via differential steering' },
          { label: 'Typical FTC uses', value: 'Defensive play, heavy-load lifting, beginner builds' },
          { label: 'Advantage',        value: 'Maximum grip and pushing force — solid wheels cannot slip sideways' },
        ],
      }}
    />
  );
}

// ── Section 4 — Pre-challenge reference (exercise m3-ex-5) ────────────────────
// Compact reference panel shown before "Build the Drivetrain" (drag-blocks).
// Reminds students of the three wheel types before they assemble the robot.

function PreChallengeReference() {
  return (
    <FTCIllustrationGrid
      heading="Engineering reference — wheel types"
      cols={{ sm: 3, md: 3, lg: 3 }}
    >
      <FTCPartCard
        icon="mecanum-wheel"
        iconSize={36}
        title="Mecanum Wheel"
        description="Rollers at 45° — mount in X-pattern for correct strafing."
      />
      <FTCPartCard
        icon="omni-wheel"
        iconSize={36}
        title="Omni Wheel"
        description="Rollers at 90° — used in X-drive and H-drive configurations."
      />
      <FTCPartCard
        icon="wheel"
        iconSize={36}
        title="Traction Wheel"
        description="No rollers — solid rubber for maximum grip and pushing force."
      />
    </FTCIllustrationGrid>
  );
}

// ── Section 5 — Summary grid (exercise m3-ex-7c, last exercise) ───────────────
// Visual review of all four drivetrain components covered in M3.
// Shown before the quiz so students can consolidate what they learned.

function LessonSummaryGrid() {
  return (
    <FTCIllustrationGrid
      heading="Lesson summary — components covered"
      cols={{ sm: 2, md: 4, lg: 4 }}
    >
      <FTCPartCard
        icon="drivetrain"
        iconSize={36}
        title="Tank Drive"
        description="Differential steering. High pushing power. Cannot strafe."
      />
      <FTCPartCard
        icon="mecanum-wheel"
        iconSize={36}
        title="Mecanum Drive"
        description="Holonomic — strafes in any direction. Rollers at 45°."
      />
      <FTCPartCard
        icon="omni-wheel"
        iconSize={36}
        title="Omni Drive"
        description="Holonomic — rollers at 90°. Lightweight. Lower torque."
      />
      <FTCPartCard
        icon="wheel"
        iconSize={36}
        title="Traction Drive"
        description="Maximum grip. Resists pushing. No strafing."
      />
    </FTCIllustrationGrid>
  );
}

// ── Exercise panel map ─────────────────────────────────────────────────────────
// Maps exercise IDs → illustration panels rendered between the question card
// and the exercise widget. No other lesson is affected.

const M3_EXERCISE_PANELS: Record<string, React.ReactNode> = {
  // Section 2: inline drivetrain-type chips on the intro read-only exercise
  'm3-ex-1': <DrivetrainTypeStrip />,

  // Section 3: Mecanum vs Tank comparison on the "Choose the Best" exercise
  'm3-ex-3': <MecanumVsTankComparison />,

  // Section 4: compact wheel-type reference before the Build exercise
  'm3-ex-5': <PreChallengeReference />,

  // Section 5: full summary grid on the last knowledge-check exercise
  'm3-ex-7c': <LessonSummaryGrid />,
};

// ── Challenge component ────────────────────────────────────────────────────────

export function MechanicalDrivetrainChallenge() {
  return (
    <div className="h-full flex flex-col gap-4 overflow-y-auto">

      {/* Section 1 — Introduction illustration grid */}
      <div className="shrink-0 px-1 pt-1">
        <IntroGrid />
      </div>

      {/* Studio runner with per-exercise illustration panels injected */}
      <div className="flex-1 min-h-0">
        <StudioRunner
          lesson={STUDIO_LESSON_M3}
          exercisePanels={M3_EXERCISE_PANELS}
        />
      </div>

    </div>
  );
}
