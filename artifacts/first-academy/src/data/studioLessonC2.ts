import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-047 — "Sketches & Constraints – The Foundation of Every CAD Model" (C2)
// CAD Academy lesson 2 — what a sketch is, why sketches matter, dimensions,
// constraints, and fully vs under-constrained sketches.
// 100 XP · Sketch Master badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_C2: StudioLesson = {
  missionId:  'MSN-047',
  title:      'Sketches & Constraints',
  subtitle:
    'Every CAD model starts as a 2D sketch. A sketch that is fully constrained is a sketch that ' +
    'can be built exactly — no guessing, no ambiguity, no manufacturing errors.',
  xp:            100,
  badge:         'sketch-master',
  badgeEmoji:    '✏️',
  badgeLabel:    'Sketch Master',
  passThreshold: 4,

  completionMessage:
    'Excellent precision, Engineer! You now understand what a CAD sketch is, why constraints ' +
    'are essential, and how to tell the difference between a fully constrained sketch and one ' +
    'that still has degrees of freedom. Every FTC part you will design in the coming lessons ' +
    'starts exactly the way you practiced here — with a clean, fully constrained 2D sketch. ' +
    'The arm bracket is ready for the next step: adding features and depth in C3.',

  exercises: [

    // ── 1. Fill-Blanks — Start with a Sketch ─────────────────────────────────
    {
      id:    'c2-ex-1',
      title: 'Activity 1 — Start with a Sketch',
      kind:  'fill-blanks',
      description:
        'Not every drawing is an engineering sketch. A proper CAD sketch has specific properties ' +
        'that make it usable by manufacturing software and other engineers. ' +
        'Complete each statement below to learn what separates a proper sketch from a rough drawing.',
      codeTemplate:
`// ── WHAT IS A CAD SKETCH? ────────────────────────────────────────────────────
//    A CAD sketch is the starting point for almost every 3D model.
//    It is a 2D drawing placed on a flat plane, made of geometric elements
//    (lines, arcs, circles) connected by constraints and driven by dimensions.

// ── Engineering Sketch vs Rough Drawing ──────────────────────────────────────

// ┌─ Rough Drawing ─────────────────────────────────────────────────────────┐
// │  A quick freehand concept drawing.                                      │
// │  Proportions are approximate.   Lines are estimated.                    │
// │  No precise dimensions.          No enforced geometric relationships.   │
// │  Useful for brainstorming — NOT for manufacturing.                      │
// └─────────────────────────────────────────────────────────────────────────┘

// ┌─ Proper Engineering Sketch ──────────────────────────────────────────────┐
// │  Created in CAD software on a defined plane.                            │
// │  Every line has an exact length or angle.                               │
// │  All geometric relationships are enforced by constraints.               │
// │  The sketch is %%BLANK_constrained%% — zero degrees of freedom.        │
// └─────────────────────────────────────────────────────────────────────────┘

// ── Why Sketches Come First ───────────────────────────────────────────────────
//    In parametric CAD, the 3D model is built on top of the 2D sketch.
//    If the sketch is wrong, %%BLANK_propagate%%.
//    If the sketch is right, every derived feature inherits that accuracy.

// ── FTC Application ──────────────────────────────────────────────────────────
//    Arm Bracket Sketch — Session Goal:
//    This lesson begins the arm bracket for your FTC robot.
//    The bracket mounts the linear slide to the chassis frame.
//    %%BLANK_starts%% before the team orders any metal or plastic.`,
      blanks: {
        constrained: {
          options: [
            'fully constrained',
            'visually complete',
            'approved by the team captain',
            'rendered in 3D',
          ],
          correct: 'fully constrained',
        },
        propagate: {
          options: [
            'every 3D feature built from that sketch will also be wrong — errors in the sketch propagate through the entire model',
            'the CAD software automatically corrects the sketch errors before generating the 3D geometry, so small mistakes in the sketch do not affect the final part',
            'only the dimensions are affected — geometric constraints in the sketch are independent of the 3D model and will not cause any downstream errors',
            'the sketch is discarded and replaced with an automatically generated baseline sketch derived from the robot\'s overall size envelope',
          ],
          correct:
            'every 3D feature built from that sketch will also be wrong — errors in the sketch propagate through the entire model',
        },
        starts: {
          options: [
            'The bracket design starts as a properly constrained 2D sketch',
            'The bracket is ordered directly from a supplier catalog without a sketch, since standard mounting plates do not require custom CAD design',
            'The bracket is 3D-printed from a template file — no sketch is needed because the template already encodes all required dimensions',
            'The bracket design starts with a 3D scan of an existing bracket, which the software converts to a sketch automatically without any manual input',
          ],
          correct:
            'The bracket design starts as a properly constrained 2D sketch',
        },
      },
      hint:
        'Think about what "fully constrained" means — a sketch where no geometry can move or change ' +
        'without explicitly editing a dimension or constraint. ' +
        'Errors in the sketch become errors in the 3D model.',
      explanation:
        '**Fully constrained** means the sketch has zero degrees of freedom — no line, point, or arc ' +
        'can be moved, stretched, or rotated without editing a constraint or dimension. ' +
        'This is the goal of every production CAD sketch.\n\n' +
        '**Error propagation** is why sketch accuracy matters so much. In parametric CAD, ' +
        'the 3D model is built on top of the sketch. If a hole is 1mm off-center in the sketch, ' +
        'the hole in the 3D model — and every part manufactured from it — will also be 1mm off-center.\n\n' +
        '**Starting with a sketch** is the universal CAD workflow. Even simple brackets that could ' +
        'be ordered off-the-shelf are often custom-sketched in FTC because the mounting geometry ' +
        'must match the exact spacing of the robot\'s frame and slide components.\n\n' +
        '✏️ FTC Insight: Top FTC teams maintain a sketch library. When a part needs to be modified, ' +
        'they edit the sketch — the 3D model and drawings update automatically.',
    },

    // ── 2. Variable-Match — Add Constraints ───────────────────────────────────
    {
      id:    'c2-ex-2',
      title: 'Activity 2 — Add Constraints',
      kind:  'variable-match',
      description:
        'Constraints are rules applied to sketch geometry that control how lines, arcs, and points ' +
        'relate to each other. Match each constraint name to what it enforces in the sketch.',
      variableMatch: {
        pairs: [
          {
            label: 'Horizontal',
            value: 'Forces a line to be exactly parallel to the X-axis — 0° regardless of how the sketch was drawn',
          },
          {
            label: 'Vertical',
            value: 'Forces a line to be exactly parallel to the Y-axis — 90° regardless of how the sketch was drawn',
          },
          {
            label: 'Parallel',
            value: 'Forces two lines to always point in the same direction — they will never intersect no matter how the sketch changes',
          },
          {
            label: 'Perpendicular',
            value: 'Forces two lines to meet at exactly 90° — the most common constraint for rectangular bracket geometry',
          },
          {
            label: 'Equal',
            value: 'Forces two lines or arcs to always have the same length or radius — changing one automatically updates the other',
          },
          {
            label: 'Coincident',
            value: 'Forces a point to sit exactly on another point or on a line — used to connect lines at corners without leaving gaps',
          },
        ],
        values: [
          'Forces a line to be exactly parallel to the X-axis — 0° regardless of how the sketch was drawn',
          'Forces a line to be exactly parallel to the Y-axis — 90° regardless of how the sketch was drawn',
          'Forces two lines to always point in the same direction — they will never intersect no matter how the sketch changes',
          'Forces two lines to meet at exactly 90° — the most common constraint for rectangular bracket geometry',
          'Forces two lines or arcs to always have the same length or radius — changing one automatically updates the other',
          'Forces a point to sit exactly on another point or on a line — used to connect lines at corners without leaving gaps',
        ],
      },
      hint:
        'Think about what each constraint word means literally. ' +
        'Horizontal = flat, Vertical = upright, Parallel = same direction, ' +
        'Perpendicular = right angle, Equal = same size, Coincident = same position.',
      explanation:
        '**Horizontal / Vertical**: These lock a line\'s orientation to the sketch axes. ' +
        'A bracket edge that should be perfectly flat along the top gets a Horizontal constraint — ' +
        'it will remain flat even if the sketch is otherwise modified.\n\n' +
        '**Parallel / Perpendicular**: These define angular relationships between two lines. ' +
        'The four sides of a rectangular bracket slot use Parallel (top/bottom, left/right) ' +
        'and Perpendicular (adjacent sides) constraints to stay rectangular as dimensions change.\n\n' +
        '**Equal**: Powerful for symmetric geometry. Two mounting holes that must always be the ' +
        'same size get an Equal constraint — the designer only needs to change one diameter.\n\n' +
        '**Coincident**: The "glue" of sketch geometry. Without Coincident constraints on corner ' +
        'points, a rectangle made of four lines has gaps at each corner — the sketch looks closed ' +
        'but the geometry is open, causing extrude failures.\n\n' +
        '✏️ Each constraint removes one degree of freedom from the sketch, moving it closer to fully constrained.',
    },

    // ── 3. Fill-Blanks — Fully Constrained? ──────────────────────────────────
    {
      id:    'c2-ex-3',
      title: 'Activity 3 — Fully Constrained?',
      kind:  'fill-blanks',
      description:
        'A sketch can be in one of three states: fully constrained, under-constrained, or over-constrained. ' +
        'Read each scenario and determine which state applies — then understand what must be done to fix it.',
      codeTemplate:
`// ── SKETCH CONSTRAINT STATE ANALYSIS ─────────────────────────────────────────
//    Three possible states: Fully Constrained · Under-Constrained · Over-Constrained

// ── Scenario A: The Floating Rectangle ───────────────────────────────────────
//    Sketch: A 60mm × 40mm rectangle
//    Constraints applied: all four corners are Coincident (lines connected)
//    Dimensions applied: width = 60mm, height = 40mm
//    Problem: No dimension or constraint anchors the rectangle to the sketch origin.
//             The entire rectangle can slide freely along the plane.
//    State: %%BLANK_scenario_a%%

// ── Scenario B: The Perfect Bracket Profile ───────────────────────────────────
//    Sketch: An L-shaped bracket outline (6 line segments)
//    Constraints: all corners Coincident, all horizontal edges Horizontal,
//                 all vertical edges Vertical, origin point fixed to sketch origin
//    Dimensions: all 6 edge lengths specified
//    The sketch cannot move, stretch, rotate, or deform in any direction.
//    State: %%BLANK_scenario_b%%

// ── Scenario C: The Conflicting Hole ─────────────────────────────────────────
//    Sketch: A circle representing a mounting hole
//    Constraints applied: center is Coincident with sketch origin
//    Dimensions applied: diameter = 5.0mm AND diameter = 4.8mm (added twice)
//    The software cannot satisfy both diameter values simultaneously.
//    State: %%BLANK_scenario_c%%

// ── Fix Plan ──────────────────────────────────────────────────────────────────
//    Scenario A fix: %%BLANK_fix_a%%
//    Scenario B fix: No fix needed — this is the target state.
//    Scenario C fix: Delete the duplicate dimension; keep the correct value.`,
      blanks: {
        scenario_a: {
          options: [
            'Under-Constrained — the shape is defined but its position on the plane is free; it has remaining degrees of freedom',
            'Fully Constrained — the width, height, and corner connections are all specified; the sketch is complete',
            'Over-Constrained — specifying both width and height on the same rectangle creates a conflict that CAD software cannot resolve',
          ],
          correct:
            'Under-Constrained — the shape is defined but its position on the plane is free; it has remaining degrees of freedom',
        },
        scenario_b: {
          options: [
            'Fully Constrained — every line is oriented, every corner is connected, the origin is fixed, and all lengths are defined; zero degrees of freedom remain',
            'Under-Constrained — L-shaped profiles always require additional symmetry constraints to be fully defined; six line segments are never enough for a complete bracket profile',
            'Over-Constrained — applying both Horizontal and Vertical constraints to adjacent edges conflicts because they share corner points that cannot satisfy both rules simultaneously',
          ],
          correct:
            'Fully Constrained — every line is oriented, every corner is connected, the origin is fixed, and all lengths are defined; zero degrees of freedom remain',
        },
        scenario_c: {
          options: [
            'Over-Constrained — two conflicting diameter values cannot both be true; the sketch solver has no valid solution and will display an error',
            'Under-Constrained — a circle with its center fixed to the origin still needs its diameter specified; the two dimension values indicate the sketch is attempting to fill this requirement',
            'Fully Constrained — specifying the diameter twice confirms the value and removes the last degree of freedom, making the circle fully defined',
          ],
          correct:
            'Over-Constrained — two conflicting diameter values cannot both be true; the sketch solver has no valid solution and will display an error',
        },
        fix_a: {
          options: [
            'Add a Fix or Anchor constraint to one corner, or add dimensions from the origin point to two adjacent edges, to lock the rectangle\'s position on the plane',
            'Add more dimensions to the rectangle\'s edges until the software accepts the sketch as complete — position is determined automatically once all edge lengths are specified',
            'Delete and redraw the rectangle starting from the sketch origin — a rectangle redrawn from the origin is automatically fully constrained without needing a Fix constraint',
          ],
          correct:
            'Add a Fix or Anchor constraint to one corner, or add dimensions from the origin point to two adjacent edges, to lock the rectangle\'s position on the plane',
        },
      },
      hint:
        'Under-constrained = geometry can still move (missing dimensions or constraints). ' +
        'Fully constrained = zero degrees of freedom. ' +
        'Over-constrained = conflicting rules the solver cannot satisfy simultaneously.',
      explanation:
        '**Scenario A — Under-Constrained**: The size of the rectangle is defined, but not its ' +
        'position. Two degrees of freedom remain (X and Y translation). Fix: anchor the origin, ' +
        'or add X/Y dimensions from origin to one corner.\n\n' +
        '**Scenario B — Fully Constrained**: This is the target state. Every line has an orientation ' +
        'constraint, every corner is connected, the sketch is anchored to the origin, and every ' +
        'length has a dimension. The solver turns the sketch black (not blue) indicating fully defined.\n\n' +
        '**Scenario C — Over-Constrained**: Two different diameter values are mathematically ' +
        'impossible to satisfy simultaneously. The solver highlights the conflicting dimension in red. ' +
        'Fix: delete the incorrect duplicate dimension.\n\n' +
        '✏️ CAD software color-codes constraint state: Blue geometry = under-constrained (free to move). ' +
        'Black geometry = fully constrained. Red geometry = over-constrained (conflict).',
    },

    // ── 4. Read-Only — Complete the Bracket Sketch ────────────────────────────
    {
      id:    'c2-ex-4',
      title: 'Activity 4 — Complete the Bracket Sketch',
      kind:  'read-only',
      description:
        'Review the completed FTC arm mounting bracket sketch below. ' +
        'The sketch has been built from scratch following the principles from this lesson. ' +
        'Every dimension and constraint that was missing has been added — the sketch is now fully constrained.',
      code:
`// ── FTC ARM MOUNTING BRACKET — SKETCH COMPLETION RECORD ──────────────────────
//    Part: Arm Slide Mounting Bracket · Material: 1/8" 6061 Aluminum
//    Sketch Plane: Front Plane (XY)
//    Units: Millimeters

// ── Outer Profile ─────────────────────────────────────────────────────────────
//    Rectangle: 80mm wide × 60mm tall
//    Constraints applied:
//      [✓] Bottom-left corner: Coincident with sketch origin (0, 0)
//      [✓] Bottom edge: Horizontal
//      [✓] Left edge: Vertical
//      [✓] All corners: Coincident (no gaps between lines)
//    Dimensions applied:
//      [✓] Width: 80mm (from origin)
//      [✓] Height: 60mm (from origin)

// ── Slot Cutout (for weight reduction) ───────────────────────────────────────
//    Rectangle: 50mm wide × 30mm tall, centered on the outer profile
//    Constraints applied:
//      [✓] Slot center: Symmetric about vertical centerline of outer profile
//      [✓] Slot center: Symmetric about horizontal centerline of outer profile
//      [✓] All slot corners: Coincident (closed profile)
//      [✓] Slot edges: Parallel to corresponding outer edges
//    Dimensions applied:
//      [✓] Slot width: 50mm
//      [✓] Slot height: 30mm

// ── Mounting Holes (×4, corner-mounted) ──────────────────────────────────────
//    Hole pattern: 4 circles, 5.0mm diameter (M5 bolt clearance)
//    Constraints applied:
//      [✓] All holes: Equal diameter
//      [✓] Hole centers: Symmetric about both centerlines
//    Dimensions applied:
//      [✓] Hole diameter: 5.0mm
//      [✓] Hole center offset from edges: 8mm horizontal, 8mm vertical (×4)

// ── Sketch Quality Score ──────────────────────────────────────────────────────
//    Constraint completeness: ████████████  100%  (all geometry constrained)
//    Dimension completeness:  ████████████  100%  (all features dimensioned)
//    Origin anchoring:        ████████████  100%  (profile fixed to sketch origin)
//    Symmetry enforcement:    ████████████  100%  (slot and holes are symmetric)
//    Constraint conflicts:    ████████████  100%  (zero over-constrained elements)
//
//    Overall Sketch Quality:  100% — FULLY CONSTRAINED ✓
//
//    Status: Ready for extrusion in C3.
//    Next step: Add 5mm thickness to create the 3D solid model.

// Press Continue to begin the Mission Challenge.`,
      highlightLines: [37, 38],
    },

    // ── 5. Read-Only — Mission Challenge ──────────────────────────────────────
    {
      id:    'c2-ex-5',
      title: 'Mission Challenge — Bracket Sketch Review',
      kind:  'read-only',
      description:
        'Your team is preparing the first CAD sketch for the FTC arm bracket. ' +
        'Review the complete sketch validation report below — then complete the Knowledge Check ' +
        'to earn your Sketch Master badge.',
      code:
`// ── BRACKET SKETCH VALIDATION REPORT ─────────────────────────────────────────
//    Team: FIRST Spark · Part: Arm Slide Mount · Checker: Lead Designer
//    Validation type: Pre-Extrusion Sketch Audit

// ── Required Dimensions Check ─────────────────────────────────────────────────
//    [ ✅ ] Outer width: 80mm                   ← matches frame slot spacing
//    [ ✅ ] Outer height: 60mm                  ← clears chassis cross-member
//    [ ✅ ] Weight-reduction slot: 50mm × 30mm  ← passes structural analysis
//    [ ✅ ] Hole diameter: 5.0mm × 4 holes      ← correct M5 bolt clearance
//    [ ✅ ] Hole inset from edges: 8mm          ← minimum edge distance met

// ── Constraint Verification ───────────────────────────────────────────────────
//    [ ✅ ] Origin anchor on bottom-left corner (sketch is positioned)
//    [ ✅ ] Horizontal constraint on all horizontal edges (4 outer + 2 slot)
//    [ ✅ ] Vertical constraint on all vertical edges (4 outer + 2 slot)
//    [ ✅ ] Coincident constraints at all 12 profile corners (no open loops)
//    [ ✅ ] Equal constraint across all 4 hole diameters
//    [ ✅ ] Symmetric constraints for slot and holes about both centerlines
//    [ ✅ ] Zero conflicting constraints (no red geometry)

// ── Fully Constrained Verification ───────────────────────────────────────────
//    Solver status:  FULLY CONSTRAINED
//    Degrees of freedom remaining: 0
//    Under-constrained elements:   0  (no blue geometry)
//    Over-constrained elements:    0  (no red geometry)

// ── Sketch Scores ─────────────────────────────────────────────────────────────
//    Accuracy Score:
//      All 9 required dimensions present and correct   ████████████  100%
//
//    Constraint Score:
//      All geometric relationships enforced            ████████████  100%
//      Origin properly anchored                        ████████████  100%
//      Symmetry constraints applied                    ████████████  100%
//
//    Design Readiness:
//      Sketch fully constrained — ready for extrude    ████████████  100%
//      No open sketch loops — safe to extrude          ████████████  100%
//      Dimensions match assembly requirements          ████████████  100%
//
//    Overall Design Readiness: 100% — CLEARED FOR EXTRUSION ⚡
//
//    Milestone: Arm bracket sketch complete.
//    Next lesson (C3): Add depth, fillets, and chamfers to create the 3D part.

// CAD Academy C2 complete — proceed to the Knowledge Check.`,
      highlightLines: [33],
    },

  ],

  // ── Knowledge Check — 5 Questions ────────────────────────────────────────────
  quiz: [
    {
      question:
        'What is a CAD sketch, and why does almost every 3D model start with one?',
      choices: [
        'A CAD sketch is a 2D drawing on a defined plane, made of geometric elements controlled by constraints and dimensions — 3D models are built on top of sketches, so a correct sketch guarantees correct 3D geometry',
        'A CAD sketch is a hand-drawn concept drawing that is scanned into the software — it provides a visual reference for the designer but does not directly affect the 3D model geometry',
        'A CAD sketch is a completed 3D model saved in a lightweight format for sharing with teammates — it contains full geometry but without the rendering data needed to produce engineering drawings',
        'A CAD sketch is the final manufacturing drawing exported from CAD software — it includes all dimensions and tolerances needed for machinists to fabricate the part without referencing the 3D model',
      ],
      correctIndex: 0,
      explanation:
        'A CAD sketch is a 2D drawing placed on a flat plane inside the CAD software. ' +
        'It consists of geometric elements (lines, arcs, circles) controlled by constraints ' +
        '(rules about orientation and relationships) and driven by dimensions (exact measurements). ' +
        '3D features like extrudes and cuts are built directly on top of sketches — ' +
        'which is why a correct, fully constrained sketch is essential before creating any 3D geometry.',
    },
    {
      question:
        'A designer applies a Perpendicular constraint between two lines in a sketch. ' +
        'What does this constraint enforce?',
      choices: [
        'The two lines will always meet at exactly 90°, regardless of how other dimensions or constraints in the sketch are changed',
        'The two lines will always be the same length, so changing one dimension automatically updates the other to match',
        'The two lines will always point in the same direction and will never intersect, no matter how the sketch is modified',
        'The endpoint of one line will always touch exactly on the other line, ensuring there are no gaps between connected geometry',
      ],
      correctIndex: 0,
      explanation:
        'A Perpendicular constraint enforces a 90° angle between two lines. ' +
        'This is one of the most frequently used constraints in bracket and frame design, ' +
        'where corners must be exactly square. ' +
        'If other dimensions change and the sketch re-solves, the Perpendicular constraint ' +
        'guarantees the 90° relationship is maintained automatically — ' +
        'without the designer needing to re-check or re-dimension the angle.',
    },
    {
      question:
        'What does it mean when CAD software displays sketch geometry highlighted in blue?',
      choices: [
        'The geometry is under-constrained — it still has degrees of freedom and can be moved or reshaped without editing a constraint or dimension',
        'The geometry is fully constrained — blue indicates that every dimension and constraint has been applied and the sketch is ready for extrusion',
        'The geometry is over-constrained — blue highlights indicate a conflict between two constraints or dimensions that the solver cannot resolve simultaneously',
        'The geometry is selected for editing — blue is the standard selection highlight color in most CAD systems and does not indicate any constraint state',
      ],
      correctIndex: 0,
      explanation:
        'In most parametric CAD systems, blue geometry means under-constrained — ' +
        'the element still has one or more degrees of freedom (it can slide, rotate, or resize). ' +
        'Black geometry means fully constrained (zero degrees of freedom). ' +
        'Red geometry means over-constrained (a conflict that has no valid solution). ' +
        'The goal is to turn all sketch geometry black before extruding.',
    },
    {
      question:
        'An FTC student creates a rectangle in a sketch, adds a width dimension and a height dimension, ' +
        'and connects all four corners with Coincident constraints. The software still shows the rectangle ' +
        'in blue. What is most likely missing?',
      choices: [
        'The rectangle\'s position on the sketch plane is not defined — a Fix constraint or origin-referenced dimensions are needed to anchor the rectangle so it cannot translate freely',
        'The rectangle needs Horizontal and Vertical constraints on its edges — without them, the rectangle can rotate freely even though its size is fully defined',
        'The Coincident constraints at the corners are conflicting with the width and height dimensions — removing one Coincident constraint will resolve the over-constrained state',
        'The rectangle needs an Equal constraint applied between the width and height dimensions — without it, the solver cannot determine the correct aspect ratio for the geometry',
      ],
      correctIndex: 0,
      explanation:
        'The shape of the rectangle is defined (width and height), and the corners are connected. ' +
        'But the sketch has two remaining degrees of freedom: ' +
        'it can slide left/right (X translation) and up/down (Y translation). ' +
        'A Fix or Anchor constraint on one corner, or dimensions from the origin to two adjacent edges, ' +
        'removes those last two degrees of freedom and makes the sketch fully constrained.',
    },
    {
      question:
        'Why do accurate, fully constrained sketches reduce manufacturing errors in FTC?',
      choices: [
        'Because parametric CAD builds 3D features directly on top of the sketch — any error in the sketch propagates into the 3D model and every part manufactured from it, so a correct sketch guarantees correct parts',
        'Because CAD software automatically sends fully constrained sketches to the FTC inspection system, which pre-approves the part geometry before the team manufactures anything',
        'Because fully constrained sketches cannot be modified after they are saved — this prevents any team member from accidentally changing the design before the part is manufactured',
        'Because manufacturing machines read sketch files directly — a fully constrained sketch removes the need for engineering drawings or any intermediate manufacturing documentation',
      ],
      correctIndex: 0,
      explanation:
        'Parametric CAD uses the sketch as the mathematical foundation for every 3D feature above it. ' +
        'An extrude operation turns the sketch profile into a solid. ' +
        'A cut operation removes material in the shape of the sketch. ' +
        'If the sketch has an error — a hole 2mm off-center, an edge at 89° instead of 90° — ' +
        'that error propagates into the 3D model and into every part manufactured from that model. ' +
        'Fully constrained, accurate sketches are the single most effective way to prevent manufacturing errors ' +
        'before any material is cut.',
    },
  ],
};
