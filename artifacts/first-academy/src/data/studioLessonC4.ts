import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-049 — "Assemblies & Mates – Building Mechanisms" (C4) ───────────────
// CAD Academy lesson 4 — what an assembly is, parts vs assemblies,
// how components fit together, and why mates/constraints define movement.
// 100 XP · Assembly Builder badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_C4: StudioLesson = {
  missionId:  'MSN-049',
  title:      'Assemblies & Mates – Building Mechanisms',
  subtitle:
    'Individual parts are only the beginning. An assembly brings multiple parts together, ' +
    'defines how they touch, align, and move — turning a collection of brackets and motors ' +
    'into a working FTC robot mechanism.',
  xp:            100,
  badge:         'assembly-builder',
  badgeEmoji:    '⚙️',
  badgeLabel:    'Assembly Builder',
  passThreshold: 4,

  completionMessage:
    'Outstanding work, Engineer! You can now explain the difference between a part and an assembly, ' +
    'identify every component in a typical FTC arm mechanism, choose the correct mate for each ' +
    'assembly situation, and recognize the most common assembly mistakes before they reach the competition floor. ' +
    'The arm assembly is mated, aligned, and ready for robot integration. ' +
    'C5 will cover drawings and documentation — how to communicate your designs to the team and judges.',

  exercises: [

    // ── 1. Fill-Blanks — Part or Assembly? ───────────────────────────────────
    {
      id:    'c4-ex-1',
      title: 'Activity 1 — Part or Assembly?',
      kind:  'fill-blanks',
      description:
        'In CAD, a part is a single solid body with one continuous piece of geometry. ' +
        'An assembly is a file that brings two or more parts together and defines how they fit. ' +
        'Complete each statement to classify these common FTC examples.',
      codeTemplate:
`// ── PART vs ASSEMBLY ─────────────────────────────────────────────────────────
//    Part:     A single, continuous solid body — one CAD file, one piece of geometry.
//    Assembly: Two or more parts combined — separate files mated together.
//
//    Key insight: assemblies can contain other assemblies (sub-assemblies).
//    Example: the drivetrain sub-assembly plugs into the full robot assembly.

// ── Example 1: Motor Bracket ──────────────────────────────────────────────────
//    Description: A flat aluminum plate with mounting holes, machined from one piece.
//    One continuous solid body. No moving parts. No fastened joints.
//    Classification: %%BLANK_bracket%%

// ── Example 2: Gearbox ────────────────────────────────────────────────────────
//    Description: A motor housing, multiple gear stages, an output shaft,
//                 bearings, retaining clips, and an enclosure — all fastened together.
//    Multiple parts with defined rotational relationships between them.
//    Classification: %%BLANK_gearbox%%

// ── Example 3: Wheel ─────────────────────────────────────────────────────────
//    Description: An injection-molded omnidirectional wheel made as one piece.
//                 The rollers are molded in — they are not separate inserted parts.
//    One molded body with integral geometry. No separate fastened components.
//    Classification: %%BLANK_wheel%%

// ── Example 4: Complete Robot Arm ────────────────────────────────────────────
//    Description: A motor, gearbox, mounting bracket, linear slide extrusion,
//                 bearing blocks, end effector, and wiring harness — all mated together
//                 with defined range of motion and fixed mounting points.
//    Multiple parts and sub-assemblies with constrained degrees of freedom.
//    Classification: %%BLANK_arm%%`,
      blanks: {
        bracket: {
          options: [
            'Single Part — one continuous solid body created from a single sketch-extrude sequence; no separate components are joined together',
            'Assembly — the mounting holes create separate regions of geometry that must be tracked as individual components in an assembly file',
            'Assembly — even a single bracket is considered an assembly because it will eventually be bolted to other components on the robot',
          ],
          correct:
            'Single Part — one continuous solid body created from a single sketch-extrude sequence; no separate components are joined together',
        },
        gearbox: {
          options: [
            'Assembly — multiple distinct parts (housing, gears, shaft, bearings, fasteners) are joined together with defined rotational and translational relationships',
            'Single Part — a gearbox is manufactured as one unit by the supplier and therefore counts as a single part regardless of its internal complexity',
            'Single Part — because the gearbox is treated as a black box in FTC robot design, it is always represented as a single part file in the robot assembly',
          ],
          correct:
            'Assembly — multiple distinct parts (housing, gears, shaft, bearings, fasteners) are joined together with defined rotational and translational relationships',
        },
        wheel: {
          options: [
            'Single Part — the rollers are integral to the molded body; no separate components are fastened or mated — the entire wheel is one continuous piece of geometry',
            'Assembly — each roller on the wheel is a moving component that rotates independently, so they must each be separate parts in an assembly file',
            'Assembly — a wheel always counts as an assembly because it contacts the ground, creating a relationship between the wheel geometry and the field surface',
          ],
          correct:
            'Single Part — the rollers are integral to the molded body; no separate components are fastened or mated — the entire wheel is one continuous piece of geometry',
        },
        arm: {
          options: [
            'Assembly — it contains multiple distinct parts and sub-assemblies (motor, bracket, slide, bearings) each with defined positional and motion constraints',
            'Single Part — because the arm moves as one unit during robot operation, it is treated as a single part in the CAD model regardless of how many components it contains',
            'Single Part — only the structural components (bracket and slide) count toward the classification; motors and wiring are excluded from CAD assembly definitions',
          ],
          correct:
            'Assembly — it contains multiple distinct parts and sub-assemblies (motor, bracket, slide, bearings) each with defined positional and motion constraints',
        },
      },
      hint:
        'Ask: "Is this one piece of material, or multiple pieces joined together?" ' +
        'If it was made as a single continuous solid — it\'s a part. ' +
        'If separate pieces are fastened, mated, or move relative to each other — it\'s an assembly.',
      explanation:
        '**Part**: Any single, continuous piece of geometry. Brackets, spacers, gears, and custom-machined ' +
        'components are parts. The test: could a machinist make this from one piece of stock material ' +
        'without fastening anything together? If yes — it\'s a part.\n\n' +
        '**Assembly**: Any file that brings two or more parts (or sub-assemblies) together. ' +
        'Even just two bolted brackets form an assembly. Assemblies define position, orientation, ' +
        'and movement relationships between their components.\n\n' +
        '**Sub-assemblies**: Assemblies can nest inside other assemblies. A gearbox sub-assembly ' +
        'is itself an assembly of gears, housing, and bearings — but it plugs into the robot assembly ' +
        'as a single unit. This hierarchy keeps large robot assemblies manageable.\n\n' +
        '🔑 FTC Tip: REV and AndyMark publish STEP files for all their hardware. ' +
        'Download the motor, hub, and bearing files — drop them into your assembly as sub-assembly units.',
    },

    // ── 2. Variable-Match — Match the Components ──────────────────────────────
    {
      id:    'c4-ex-2',
      title: 'Activity 2 — Match the Components',
      kind:  'variable-match',
      description:
        'Every FTC arm mechanism uses a small set of standard mechanical components. ' +
        'Match each component to its role in the assembly.',
      variableMatch: {
        pairs: [
          { varId: 'motor',    varName: 'Motor',             valueId: 'val-motor' },
          { varId: 'bracket',  varName: 'Mounting Bracket',  valueId: 'val-bracket' },
          { varId: 'shaft',    varName: 'Shaft',             valueId: 'val-shaft' },
          { varId: 'bearing',  varName: 'Bearing',           valueId: 'val-bearing' },
          { varId: 'hub',      varName: 'Hub',               valueId: 'val-hub' },
          { varId: 'fastener', varName: 'Fasteners',         valueId: 'val-fastener' },
        ],
        values: [
          { id: 'val-motor',    display: 'Converts electrical energy into rotational motion' },
          { id: 'val-bracket',  display: 'Fixes the motor to the chassis at a defined position' },
          { id: 'val-shaft',    display: 'Transfers rotation from the motor output to the load' },
          { id: 'val-bearing',  display: 'Supports the shaft and allows it to spin with low friction' },
          { id: 'val-hub',      display: 'Clamps onto the shaft to mount a wheel, gear, or arm link' },
          { id: 'val-fastener', display: 'Bolts and screws that hold all components in place' },
        ],
      },
      hint:
        'Think about what each part does physically. ' +
        'The motor creates rotation. The shaft carries it. The bearing supports the shaft. ' +
        'The hub attaches things to the shaft. The bracket holds the motor still. ' +
        'Fasteners hold everything together.',
      explanation:
        '**Motor**: The power source. In FTC, REV HD Hex Motors and AndyMark NeveRest motors ' +
        'are common. The motor body is fixed to the bracket; the output shaft rotates.\n\n' +
        '**Mounting Bracket**: Fixes the motor body to the robot chassis. The bracket you designed ' +
        'in C2 and C3 is a mounting bracket. It must be rigid — any flex in the bracket causes ' +
        'misalignment between the motor shaft and the load.\n\n' +
        '**Shaft**: Transfers rotation. The motor output shaft (typically hex or D-profile) drives ' +
        'the load through the hub. Shaft alignment is critical — a bent or misaligned shaft ' +
        'causes vibration and bearing wear.\n\n' +
        '**Bearing**: Supports the shaft radially (side loads) and allows rotation with minimal friction. ' +
        'Without bearings, the shaft would rub against the bracket, create heat, and wear out quickly.\n\n' +
        '**Hub**: The clamp interface between shaft and load (wheel, gear, arm link). ' +
        'REV Through Bore bearings and hubs are designed to work together with hex shaft.\n\n' +
        '**Fasteners**: M3 and M4 bolts hold brackets to the chassis; M3 bolts mount motors to brackets. ' +
        'Every bolt should be thread-locked at competition to prevent vibration loosening.',
    },

    // ── 3. Fill-Blanks — Choose the Correct Mate ─────────────────────────────
    {
      id:    'c4-ex-3',
      title: 'Activity 3 — Choose the Correct Mate',
      kind:  'fill-blanks',
      description:
        'Assembly mates (also called constraints or relationships) define exactly how two components ' +
        'are positioned relative to each other. Read each assembly situation and choose ' +
        'the most appropriate mate or constraint type.',
      codeTemplate:
`// ── ASSEMBLY MATES — SELECTION GUIDE ─────────────────────────────────────────
//    The goal: every component in the assembly must be fully positioned.
//    Each mate removes one or more degrees of freedom (DOF) between two parts.

// ── Situation 1: Motor Face Against Bracket Face ──────────────────────────────
//    The flat mounting face of the motor must sit flush against the bracket plate.
//    The two flat surfaces must remain touching with no gap — surfaces stay coplanar.
//    Correct mate: %%BLANK_flush%%

// ── Situation 2: Motor Bolt Hole Aligned with Bracket Hole ───────────────────
//    Four M3 bolts will pass through the motor mounting holes and into the bracket.
//    Each motor hole and bracket hole must share the same centerline.
//    Correct mate: %%BLANK_align%%

// ── Situation 3: Output Shaft Through the Bearing ────────────────────────────
//    The hex output shaft must pass through the center of the bearing bore.
//    The shaft must be free to spin inside the bearing — rotation is allowed.
//    The shaft must NOT translate along its axis or wobble side to side.
//    Correct mate: %%BLANK_shaft%%

// ── Situation 4: Bracket Bolted to Chassis Rail ──────────────────────────────
//    Once the bracket is correctly positioned on the chassis rail and all four
//    bolts are tightened, the bracket must not move in any direction.
//    All six degrees of freedom (3 translation + 3 rotation) must be removed.
//    Correct mate: %%BLANK_fixed%%`,
      blanks: {
        flush: {
          options: [
            'Coincident / Flush mate — forces the two flat faces to share the same plane, keeping them touching with zero gap and zero angle between the surfaces',
            'Concentric mate — aligns the centerlines of the two parts so the motor shaft axis is co-linear with the bracket centerline, which is the primary requirement for surface contact',
            'Tangent mate — places the motor surface tangent to the bracket surface at a single line of contact, which is the correct relationship for flat surfaces in contact',
          ],
          correct:
            'Coincident / Flush mate — forces the two flat faces to share the same plane, keeping them touching with zero gap and zero angle between the surfaces',
        },
        align: {
          options: [
            'Concentric mate — aligns the cylindrical axes of the motor hole and bracket hole so they share the same centerline, allowing a bolt to pass through both cleanly',
            'Coincident mate — places the two hole faces on the same plane so the holes are touching, which is required before a bolt can pass through',
            'Parallel mate — makes the hole axes point in the same direction, which is necessary for bolt alignment but does not ensure the holes are co-located on the same centerline',
          ],
          correct:
            'Concentric mate — aligns the cylindrical axes of the motor hole and bracket hole so they share the same centerline, allowing a bolt to pass through both cleanly',
        },
        shaft: {
          options: [
            'Concentric mate with rotation allowed — aligns the shaft centerline with the bearing bore centerline and removes all translational DOF while preserving the single rotational DOF about the shaft axis',
            'Fixed mate — locks the shaft in position relative to the bearing so that both the bearing and shaft rotate together as a rigid unit inside the motor bracket',
            'Coincident mate — places the end face of the shaft flush with the bearing face, which correctly positions the shaft axially and prevents unwanted translation along the shaft axis',
          ],
          correct:
            'Concentric mate with rotation allowed — aligns the shaft centerline with the bearing bore centerline and removes all translational DOF while preserving the single rotational DOF about the shaft axis',
        },
        fixed: {
          options: [
            'Fixed / Grounded mate — removes all six degrees of freedom, locking the bracket in place relative to the chassis rail so it cannot translate or rotate in any direction',
            'Coincident mate — makes the bracket face flush with the chassis rail face, which removes one translational DOF but leaves five DOF free including all three rotational axes',
            'Concentric mate — aligns the bolt hole centerlines of the bracket with the chassis rail, removing two translational DOF but leaving the bracket free to slide along the rail axis',
          ],
          correct:
            'Fixed / Grounded mate — removes all six degrees of freedom, locking the bracket in place relative to the chassis rail so it cannot translate or rotate in any direction',
        },
      },
      hint:
        'Count the degrees of freedom you need to remove: ' +
        'Flush/Coincident = flat surfaces sharing a plane. ' +
        'Concentric = cylindrical axes sharing a centerline. ' +
        'Fixed = everything locked — no movement at all.',
      explanation:
        '**Coincident/Flush**: Used whenever two flat faces must be coplanar. Removes 1 translational DOF ' +
        '(the normal direction). The motor face needs this mate against the bracket to sit flat.\n\n' +
        '**Concentric**: Used whenever two cylindrical features (holes, shafts, bores) must share a centerline. ' +
        'Removes 2 translational DOF. Every bolt-hole alignment uses this mate.\n\n' +
        '**Concentric with rotation**: The standard shaft-in-bearing relationship. ' +
        'The shaft\'s axis is fixed (constrained concentrically) but it is free to spin about that axis — ' +
        'exactly one DOF remains: rotation about the shaft centerline.\n\n' +
        '**Fixed/Grounded**: Removes all 6 DOF. Used for the first component in an assembly (the chassis ' +
        'or frame) or for any component that must not move under any circumstances.\n\n' +
        '🔑 FTC Insight: A fully mated assembly should have exactly 0 unresolved DOF on structural components, ' +
        'and exactly 1 DOF (rotation) on each intended rotating joint.',
    },

    // ── 4. Read-Only — Build the Arm Assembly ─────────────────────────────────
    {
      id:    'c4-ex-4',
      title: 'Activity 4 — Build the Arm Assembly',
      kind:  'read-only',
      description:
        'Review the completed FTC arm assembly build sequence below. ' +
        'Each component has been inserted in the correct order, mated to the previous components, ' +
        'and verified for alignment and motion readiness.',
      code:
`// ── FTC ARM ASSEMBLY — BUILD SEQUENCE RECORD ─────────────────────────────────
//    Assembly: Arm Slide Mechanism v1.0
//    Components: 5 parts + fastener set
//    Mates applied: 12 total (8 positional + 4 alignment)

// ── Step 1: Ground the Chassis Rail ──────────────────────────────────────────
//    Component: 40mm × 40mm REV extrusion rail (chassis section)
//    Mate: Fixed / Grounded
//    Result: Origin of the assembly — all other components reference this.
//    DOF remaining: 0 (chassis is the reference frame)

// ── Step 2: Insert the Mounting Bracket ──────────────────────────────────────
//    Component: Arm Slide Mounting Bracket (designed in C2/C3)
//    Mates:
//      Coincident  → bracket bottom face to chassis top face       [1 DOF removed]
//      Concentric  → bracket bolt hole 1 to chassis T-nut 1        [2 DOF removed]
//      Concentric  → bracket bolt hole 2 to chassis T-nut 2        [1 DOF removed]
//      Coincident  → bracket side face flush with chassis end face  [1 DOF removed]
//    Total DOF removed: 6 → bracket is fully constrained (fixed to chassis)

// ── Step 3: Mount the Motor ───────────────────────────────────────────────────
//    Component: REV HD Hex Motor
//    Mates:
//      Coincident  → motor face flush to bracket face               [1 DOF removed]
//      Concentric  → motor hole 1 to bracket hole 1                 [2 DOF removed]
//      Concentric  → motor hole 2 to bracket hole 2                 [1 DOF removed]
//      Parallel    → motor body aligned to bracket vertical axis     [2 DOF removed]
//    Total DOF removed: 6 → motor is fully constrained

// ── Step 4: Insert Bearing and Shaft ─────────────────────────────────────────
//    Component: REV Through Bore Bearing + 5mm Hex Shaft
//    Mates:
//      Concentric  → bearing OD to bracket bearing bore             [2 DOF removed]
//      Coincident  → bearing face flush with bracket inner face     [1 DOF removed]
//      Concentric (rotate) → shaft through bearing bore             [5 DOF removed, 1 retained]
//    DOF remaining: 1 (shaft rotation) ← intended — this is the arm pivot

// ── Assembly Scores ───────────────────────────────────────────────────────────
//    Assembly Accuracy:   ████████████  100%  (all components fully mated)
//    Alignment Score:     ████████████  100%  (shaft axis perpendicular to bracket face)
//    Motion Readiness:    ████████████  100%  (exactly 1 DOF: shaft rotation only)
//
//    Status: Arm assembly complete. Ready for robot integration.
//    Next step (Mission Challenge): Inspect the assembly for common build errors.

// Press Continue to begin the Mission Challenge.`,
      highlightLines: [39, 40],
    },

    // ── 5. Read-Only — Mission Challenge ─────────────────────────────────────
    {
      id:    'c4-ex-5',
      title: 'Mission Challenge — Assembly Inspection',
      kind:  'read-only',
      description:
        'Before robot integration, the arm assembly must pass a quality inspection. ' +
        'Four issues were found and corrected during review. Read the inspection report, ' +
        'then complete the Knowledge Check to earn your Assembly Builder badge.',
      code:
`// ── ARM ASSEMBLY — QUALITY INSPECTION REPORT ─────────────────────────────────
//    Assembly: Arm Slide Mechanism v1.0
//    Inspector: Mechanical Lead · Type: Pre-Integration Check

// ── Issues Found and Corrected ────────────────────────────────────────────────

//  Issue 1: Missing Fastener on Motor Mount
//    Found:    3 of 4 M3 motor mounting bolts were placed. Bolt hole 4 was empty.
//    Risk:     Under competition vibration, a 3-bolt mount will develop play and
//              eventually allow the motor to rotate in the bracket.
//    Fix:      Added M3 × 8mm bolt + Loctite 243 to the fourth mounting hole.
//    Status:   [ ✅ ] Resolved — all 4 motor bolts present and thread-locked.

//  Issue 2: Misaligned Output Shaft
//    Found:    Shaft axis was 0.8mm off-center from the bearing bore centerline.
//    Risk:     Misalignment causes uneven bearing load, increased friction,
//              accelerated bearing wear, and potential shaft binding mid-match.
//    Fix:      Re-applied Concentric mate between shaft and bearing; re-verified
//              shaft runs true within ±0.1mm of bearing centerline.
//    Status:   [ ✅ ] Resolved — shaft concentric within tolerance.

//  Issue 3: Bearing Installed on Wrong Face
//    Found:    Bearing was flush with the outer bracket face instead of the inner face.
//    Risk:     With the bearing on the outer face, the shaft overhangs the support
//              point — all arm load is applied as a cantilever moment to the
//              bearing outer race, causing premature failure.
//    Fix:      Flipped bearing orientation; Coincident mate updated to inner face.
//    Status:   [ ✅ ] Resolved — bearing support point at correct load location.

//  Issue 4: Loose Motor Mount (Bracket Not Fully Constrained)
//    Found:    Bracket had 1 remaining translational DOF — it could slide 3mm
//              along the chassis rail axis before the bolts were fully tightened.
//    Risk:     During assembly, the bracket can shift before the bolts are locked,
//              resulting in the motor shaft being out of alignment with the arm pivot.
//    Fix:      Added a second Concentric mate to a T-nut to remove the remaining DOF.
//    Status:   [ ✅ ] Resolved — bracket is fully constrained (0 DOF).

// ── Final Assembly Scores ─────────────────────────────────────────────────────
//    Assembly Score:
//      All components present and correctly mated  ████████████  100%
//      Zero over/under-constrained joints          ████████████  100%
//
//    Reliability Score:
//      All fasteners present and thread-locked     ████████████  100%
//      No misaligned shafts or bearing surfaces    ████████████  100%
//      All inspection issues resolved              ████████████  100%
//
//    Build Readiness:
//      Motion DOF correct (1 rotation, 0 translation) ████████████  100%
//      Ready for wiring and robot integration          ████████████  100%
//
//    Overall Build Readiness: 100% — CLEARED FOR ROBOT INTEGRATION ⚡

// CAD Academy C4 complete — proceed to the Knowledge Check.`,
      highlightLines: [48],
    },

  ],

  // ── Knowledge Check — 5 Questions ────────────────────────────────────────────
  quiz: [
    {
      question:
        'What is the key difference between a CAD part and a CAD assembly?',
      choices: [
        'A part is a single continuous solid body; an assembly brings two or more parts together and defines their positional and motion relationships using mates',
        'A part can only be created by a machinist from raw material, while an assembly is anything designed entirely in CAD software regardless of how many pieces it contains',
        'A part contains only one feature in its Feature Tree, while an assembly contains two or more features — every part with multiple features is actually an assembly',
        'A part is a file that cannot be modified after it is saved, while an assembly is always editable because its components are linked by reference to their original part files',
      ],
      correctIndex: 0,
      explanation:
        'The fundamental distinction: a part is one continuous solid — one piece of geometry, ' +
        'even if it has many features (extrudes, cuts, holes, fillets). ' +
        'An assembly is a file that references two or more part files and defines how they relate ' +
        'to each other through mates (positional constraints). ' +
        'A bracket with 20 features is still a single part. ' +
        'Two brackets bolted together are an assembly.',
    },
    {
      question:
        'What is the role of a bearing in an FTC arm mechanism?',
      choices: [
        'A bearing supports the rotating shaft radially and allows it to spin with low friction, preventing the shaft from rubbing against the bracket and wearing out both components',
        'A bearing clamps onto the motor output shaft to fix the gear or wheel in position, transferring torque from the shaft to the attached mechanism without allowing any relative rotation',
        'A bearing locks the shaft in a fixed position relative to the bracket, preventing any rotation so that the full torque of the motor is transferred into linear force on the arm',
        'A bearing acts as a spacer that sets the correct axial gap between the motor face and the bracket, ensuring the motor shaft protrudes the exact distance needed to reach the hub',
      ],
      correctIndex: 0,
      explanation:
        'A bearing\'s job is to support a rotating shaft while minimizing friction. ' +
        'It has an outer race (fixed to the bracket) and an inner race (fixed to the shaft), ' +
        'separated by ball bearings that roll rather than slide. ' +
        'Without a bearing, the shaft would rub directly against the bracket hole — ' +
        'friction would quickly wear out both the shaft and the bracket, ' +
        'and the arm would become increasingly sloppy. ' +
        'REV Through Bore bearings are designed for use with REV hex shafts.',
    },
    {
      question:
        'A Concentric mate is applied between a shaft and a bearing bore. ' +
        'How many degrees of freedom remain after this mate is applied?',
      choices: [
        '1 — the shaft can still rotate about its own axis; all translational and off-axis rotational degrees of freedom have been removed by the Concentric mate',
        '0 — a Concentric mate fully constrains the shaft, preventing both translation and rotation; a separate "allow rotation" setting must be enabled if rotation is needed',
        '3 — the Concentric mate only removes the two side-to-side translational DOF; the shaft can still translate along its axis and rotate about all three axes freely',
        '6 — a Concentric mate is a reference constraint only and does not remove any degrees of freedom; the shaft position and orientation remain completely undefined',
      ],
      correctIndex: 0,
      explanation:
        'A Concentric mate aligns two cylindrical axes so they share the same centerline. ' +
        'This removes: X-translation, Y-translation, X-rotation, Y-rotation — four DOF total. ' +
        'What remains: Z-translation (along the shaft axis) and Z-rotation (spinning about the shaft axis). ' +
        'A second mate (Coincident on a face) removes the Z-translation, leaving exactly 1 DOF: ' +
        'rotation about the shaft axis — which is exactly what a bearing should allow.',
    },
    {
      question:
        'Why is thread-locking compound (such as Loctite 243) applied to motor mounting bolts on FTC robots?',
      choices: [
        'FTC robots experience significant vibration during matches — vibration causes threaded fasteners to gradually unscrew; thread-locking compound prevents this loosening without making removal impossible',
        'Thread-locking compound fills microscopic gaps between the bolt and bracket threads, increasing the cross-sectional area of the joint and significantly improving the shear strength of each bolt',
        'Thread-locking compound is required by FTC rules for all safety-critical bolts — any robot with loose bolts that were not treated with compound will fail the safety inspection at competition',
        'Thread-locking compound permanently bonds the bolt to the bracket, which is preferred over removable connections because FTC robots should not be disassembled between matches',
      ],
      correctIndex: 0,
      explanation:
        'Vibration is the enemy of threaded fasteners. Under repeated cyclic loading, ' +
        'a bolt will gradually work itself loose — a phenomenon called vibration loosening. ' +
        'Medium-strength thread-locking compound (Loctite 243, blue) fills the thread gaps ' +
        'with an anaerobic adhesive that cures in the absence of air. ' +
        'It prevents loosening under vibration but still allows the bolt to be removed ' +
        'with normal tools when the robot needs maintenance. ' +
        'High-strength (red) compound should be avoided — those bolts cannot be removed without heat.',
    },
    {
      question:
        'An FTC team checks their arm assembly and finds the bracket has one remaining translational ' +
        'degree of freedom — it can slide 3mm along the chassis rail. ' +
        'What is the most likely consequence if this is not corrected before competition?',
      choices: [
        'During assembly or the first match, the bracket will shift from its designed position, misaligning the motor shaft with the arm pivot and causing binding, increased current draw, and reduced arm accuracy',
        'The sliding degree of freedom will automatically lock when the robot is turned on because motor current creates a magnetic field that holds the bracket in position relative to the chassis',
        'A single translational DOF is acceptable in FTC assemblies because the bolt preload provides enough friction to prevent sliding under normal competition loads',
        'The bracket will slide to one extreme of its range before the first match and stay there permanently, so the team only needs to manually position it once before the robot is enabled',
      ],
      correctIndex: 0,
      explanation:
        'An unconstrained DOF in a structural assembly is a reliability risk. ' +
        'If the bracket can slide 3mm along the rail, it will: during tightening it may shift from the designed position, ' +
        'during the first hard impact it will move until it contacts a physical stop, ' +
        'or over multiple matches it will slowly creep. Any of these outcomes misaligns the motor ' +
        'shaft relative to the arm pivot, causing binding and increased motor current draw. ' +
        'The fix is simple — a second Concentric mate on a second T-nut removes the last translational DOF.',
    },
  ],
};
