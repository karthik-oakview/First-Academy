import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-048 — "Parts & Features – From Sketch to 3D Model" (C3) ─────────────
// CAD Academy lesson 3 — what a CAD part is, how sketches become 3D models,
// common CAD features, and why feature order matters.
// 100 XP · Part Designer badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_C3: StudioLesson = {
  missionId:  'MSN-048',
  title:      'Parts & Features – From Sketch to 3D Model',
  subtitle:
    'A fully constrained sketch is the foundation — but it is still flat. ' +
    'CAD features are the operations that transform that 2D profile into a real, manufacturable 3D part.',
  xp:            100,
  badge:         'part-designer',
  badgeEmoji:    '🧱',
  badgeLabel:    'Part Designer',
  passThreshold: 4,

  completionMessage:
    'Excellent work, Engineer! You can now explain how a sketch becomes a 3D part, ' +
    'identify all six core CAD features, choose the right feature for each design task, ' +
    'and build a bracket in the correct feature sequence. ' +
    'The FTC arm mounting bracket is now a complete 3D solid — ready for a drawing, ' +
    'a material choice, and eventually a machine or a 3D printer. ' +
    'C4 will cover assemblies: how individual parts come together into a robot subsystem.',

  exercises: [

    // ── 1. Fill-Blanks — From 2D to 3D ───────────────────────────────────────
    {
      id:    'c3-ex-1',
      title: 'Activity 1 — From 2D to 3D',
      kind:  'fill-blanks',
      description:
        'A sketch by itself has no thickness, no volume, and no mass. ' +
        'CAD features are operations that add, remove, or modify geometry to turn a flat sketch ' +
        'into a solid 3D model. Complete the statements below to understand how this transformation works.',
      codeTemplate:
`// ── FROM SKETCH TO SOLID PART ─────────────────────────────────────────────────
//    The arm mounting bracket from C2 is still a 2D sketch.
//    To become a real bracket, it needs to gain depth and detail.

// ── Step 1: The Sketch ────────────────────────────────────────────────────────
//    The bracket sketch is drawn on the Front Plane (XY).
//    It is fully constrained: 80mm × 60mm profile, slot, 4 hole positions.
//    The sketch defines the %%BLANK_profile%% of the part.

// ── Step 2: The First Feature ────────────────────────────────────────────────
//    The most common first feature in parametric CAD is an Extrude.
//    Extrude pushes the sketch profile %%BLANK_depth%%.
//    The bracket sketch extruded 5mm creates a flat aluminum plate.

// ── Step 3: Additional Features ──────────────────────────────────────────────
//    After the base extrude, features are added one at a time.
//    Each feature references either a %%BLANK_reference%%.
//    This chain of features is called the Feature Tree (or Model Tree).

// ── Why Feature Order Matters ────────────────────────────────────────────────
//    Sketch → Extrude → Hole → Fillet  ✓ correct sequence
//    Sketch → Fillet → Extrude → Hole  ✗ Fillet has no solid geometry to round yet
//
//    If you apply a Fillet before the solid exists, the operation fails.
//    Features must be ordered so each one has the geometry it needs to operate on.

// ── FTC Application ──────────────────────────────────────────────────────────
//    Bracket C3 build plan:
//      1. Extrude bracket profile 5mm → creates the solid plate
//      2. Cut slot cutout through the plate → reduces weight
//      3. Add 4 mounting holes (5mm dia) → enables M5 bolt attachment
//      4. Fillet all sharp outer edges (R1mm) → removes stress concentrations`,
      blanks: {
        profile: {
          options: [
            '2D shape — the outline that the feature will use to create or remove geometry in the 3D model',
            '3D volume — the sketch already contains depth information encoded in its constraint values',
            'material thickness — every sketch automatically encodes the part\'s wall thickness based on line weight',
          ],
          correct:
            '2D shape — the outline that the feature will use to create or remove geometry in the 3D model',
        },
        depth: {
          options: [
            'perpendicular to the sketch plane to a specified depth, adding volume and mass to the design',
            'parallel to the sketch plane to create a surface model, which is then shelled into a solid automatically',
            'in all six directions simultaneously at equal distances to create a symmetric 3D shape from the 2D profile',
          ],
          correct:
            'perpendicular to the sketch plane to a specified depth, adding volume and mass to the design',
        },
        reference: {
          options: [
            'face of the existing solid or a construction plane — all features after the base extrude need existing geometry to attach to',
            'new sketch plane created automatically by the CAD software — later features always use auto-generated planes, never the original sketch plane',
            'imported coordinate from the assembly environment — parts cannot generate their own reference geometry without being placed into an assembly first',
          ],
          correct:
            'face of the existing solid or a construction plane — all features after the base extrude need existing geometry to attach to',
        },
      },
      hint:
        'A sketch is always 2D — it defines shape but not depth. ' +
        'Features add the third dimension and detail. ' +
        'Each feature needs something to work on — which is why order matters.',
      explanation:
        '**The sketch defines the profile** — the 2D cross-section or outline that a feature uses. ' +
        'Without a valid sketch, there is nothing to extrude, cut, or reference.\n\n' +
        '**Extrude adds depth** perpendicular to the sketch plane. The direction is normal (90°) to ' +
        'the plane the sketch was drawn on. A 5mm extrude of the bracket profile creates a ' +
        '5mm-thick aluminum plate with the exact shape of the sketch.\n\n' +
        '**Later features reference existing geometry** — a Hole feature needs a face to drill into, ' +
        'a Fillet needs an edge to round. This is why the Feature Tree must be ordered correctly.\n\n' +
        '🔑 FTC Insight: Most FTC custom parts follow the same flow: ' +
        'Sketch → Extrude → Holes → Fillets. Master this sequence and you can design most brackets, ' +
        'spacers, and adapters your team needs.',
    },

    // ── 2. Variable-Match — Identify the Feature ──────────────────────────────
    {
      id:    'c3-ex-2',
      title: 'Activity 2 — Identify the Feature',
      kind:  'variable-match',
      description:
        'Every CAD feature has a specific purpose. Match each feature name to what it does to the 3D model.',
      variableMatch: {
        pairs: [
          { varId: 'extrude',  varName: 'Extrude',  valueId: 'val-extrude' },
          { varId: 'cut',      varName: 'Cut',      valueId: 'val-cut' },
          { varId: 'hole',     varName: 'Hole',     valueId: 'val-hole' },
          { varId: 'fillet',   varName: 'Fillet',   valueId: 'val-fillet' },
          { varId: 'chamfer',  varName: 'Chamfer',  valueId: 'val-chamfer' },
          { varId: 'mirror',   varName: 'Mirror',   valueId: 'val-mirror' },
        ],
        values: [
          { id: 'val-extrude', display: 'Pushes a sketch profile into a 3D solid' },
          { id: 'val-cut',     display: 'Removes material using a sketch profile' },
          { id: 'val-hole',    display: 'Adds a precision cylindrical bore to a face' },
          { id: 'val-fillet',  display: 'Rounds a sharp edge with a specified radius' },
          { id: 'val-chamfer', display: 'Bevels a sharp edge at a specified angle' },
          { id: 'val-mirror',  display: 'Duplicates features symmetrically across a plane' },
        ],
      },
      hint:
        'Think about what each word means in everyday language. ' +
        'Extrude = push out. Cut = remove. Fillet = round off. ' +
        'Chamfer = cut at an angle. Mirror = reflect a copy.',
      explanation:
        '**Extrude**: The foundation feature. Turns a 2D sketch into a 3D solid by adding thickness. ' +
        'Every solid part starts with at least one extrude.\n\n' +
        '**Cut**: Removes material in the shape of a sketch. ' +
        'Used for slots, pockets, and cutouts. The bracket\'s weight-reduction slot is a Cut.\n\n' +
        '**Hole**: Specialized for cylindrical bores. More accurate than a Cut because it enforces ' +
        'standard drill sizes and can encode thread specifications.\n\n' +
        '**Fillet**: Rounds sharp edges. Critical for FTC parts — sharp edges concentrate stress, ' +
        'cause fatigue cracking, and create sharp points that can cut wires or hands.\n\n' +
        '**Chamfer**: Bevels edges at an angle (typically 45°). Used on hole entrances to guide bolts, ' +
        'and on part edges for appearance and deburring.\n\n' +
        '**Mirror**: Reflects one or more features across a plane. Essential for symmetric parts — ' +
        'design one half correctly, mirror it, and both sides update together when you make changes.',
    },

    // ── 3. Fill-Blanks — Choose the Best Feature ─────────────────────────────
    {
      id:    'c3-ex-3',
      title: 'Activity 3 — Choose the Best Feature',
      kind:  'fill-blanks',
      description:
        'Choosing the right CAD feature for each design task is a core engineering skill. ' +
        'Read each FTC bracket design situation and select the best feature to use.',
      codeTemplate:
`// ── FTC BRACKET FEATURE SELECTION GUIDE ──────────────────────────────────────
//    For each design task, choose the most appropriate CAD feature.

// ── Task 1: Add Thickness to the Bracket Profile ─────────────────────────────
//    The bracket sketch is fully constrained (80mm × 60mm, 5mm target thickness).
//    The sketch needs to become a solid aluminum plate.
//    Best feature: %%BLANK_thickness%%

// ── Task 2: Create Four Mounting Holes ───────────────────────────────────────
//    The bracket needs four 5mm clearance holes for M5 bolts.
//    The holes must be cylindrical, perpendicular to the face, and precisely sized.
//    Best feature: %%BLANK_holes%%

// ── Task 3: Remove the Weight-Reduction Slot ─────────────────────────────────
//    A 50mm × 30mm rectangular opening needs to pass completely through the bracket.
//    The shape of the opening is already drawn as a sketch on the top face.
//    Best feature: %%BLANK_slot%%

// ── Task 4: Remove Stress Concentration on Outer Edges ───────────────────────
//    Sharp outer edges on aluminum parts can crack under repeated vibration loads.
//    A smooth transition between faces reduces stress concentration at FTC impacts.
//    Best feature: %%BLANK_edges%%

// ── Task 5: Duplicate the Left-Side Hole Pattern on the Right Side ───────────
//    The left half of the bracket has two correctly placed and sized mounting holes.
//    The bracket is symmetric — the right side must be an exact copy.
//    Best feature: %%BLANK_pattern%%`,
      blanks: {
        thickness: {
          options: [
            'Extrude — pushes the sketch profile 5mm perpendicular to the sketch plane to create the solid base of the bracket',
            'Fillet — applies a radius along the sketch boundary to smooth the transition between the 2D profile and the third dimension',
            'Mirror — reflects the 2D sketch across the midplane to generate both faces of the bracket simultaneously',
          ],
          correct:
            'Extrude — pushes the sketch profile 5mm perpendicular to the sketch plane to create the solid base of the bracket',
        },
        holes: {
          options: [
            'Hole — creates precision cylindrical bores with exact diameter control and the ability to specify clearance, tap, or counterbore fit',
            'Cut — removes material in a cylindrical path, but cannot enforce standard bolt clearance tolerances without additional manual dimension work',
            'Chamfer — bevels the top of each hole entrance to guide bolts into place, but does not create the hole itself',
          ],
          correct:
            'Hole — creates precision cylindrical bores with exact diameter control and the ability to specify clearance, tap, or counterbore fit',
        },
        slot: {
          options: [
            'Cut — removes material in the shape of the rectangular slot sketch, passing completely through the bracket to create the weight-reduction opening',
            'Extrude — pushes the slot sketch in the opposite direction to carve out the material from the inside of the plate',
            'Mirror — duplicates the slot sketch across the bracket centerline to automatically create the symmetric slot on both sides',
          ],
          correct:
            'Cut — removes material in the shape of the rectangular slot sketch, passing completely through the bracket to create the weight-reduction opening',
        },
        edges: {
          options: [
            'Fillet — applies a smooth radius (R1mm) to sharp outer edges, distributing stress over a curved surface rather than concentrating it at a geometric corner',
            'Chamfer — removes a small triangle of material at a 45° angle from each outer edge, which reduces sharp points but does not provide the curved stress distribution of a fillet',
            'Cut — removes a narrow strip along each outer edge using a sketch, which eliminates the sharp corner but creates two new sharp edges in its place',
          ],
          correct:
            'Fillet — applies a smooth radius (R1mm) to sharp outer edges, distributing stress over a curved surface rather than concentrating it at a geometric corner',
        },
        pattern: {
          options: [
            'Mirror — reflects the two left-side holes across the bracket\'s vertical centerplane, creating an exact symmetric copy that updates automatically if the original holes change',
            'Hole — adding two new holes manually on the right side using the same dimensions; both sides will be correct but the right side will not update automatically if the left side changes',
            'Extrude — extruding the hole sketch in the opposite direction duplicates the cylindrical geometry on the right side of the bracket without needing a separate mirror operation',
          ],
          correct:
            'Mirror — reflects the two left-side holes across the bracket\'s vertical centerplane, creating an exact symmetric copy that updates automatically if the original holes change',
        },
      },
      hint:
        'Match the operation to what it adds or removes: ' +
        'Extrude = add solid volume. Cut = remove volume with a sketch. ' +
        'Hole = precision cylindrical bore. Fillet = round edge for stress relief. ' +
        'Mirror = symmetric copy that stays linked.',
      explanation:
        '**Extrude for thickness**: the only feature that creates volume from a flat sketch. ' +
        'This is always the first operation on a new part.\n\n' +
        '**Hole for bolts**: the Hole feature enforces standard clearance fits. ' +
        'A 5mm Clearance Hole for an M5 bolt is slightly larger (5.3mm) than the bolt shank — ' +
        'the Hole feature knows this; a manual Cut does not.\n\n' +
        '**Cut for the slot**: a Cut removes material in any shape. Rectangles, polygons, and ' +
        'custom profiles all work as Cut sketches. Through-All depth ensures the slot cuts completely.\n\n' +
        '**Fillet for edges**: curved transitions reduce stress concentration by a factor of 2–3× ' +
        'compared to sharp corners. FTC robots experience vibration and impact — fillets keep parts intact.\n\n' +
        '**Mirror for symmetry**: the key advantage is that mirrored features are parametrically linked. ' +
        'Change the left hole diameter → the right hole updates automatically.',
    },

    // ── 4. Drag-Blocks — Complete the Bracket ────────────────────────────────
    {
      id:    'c3-ex-4',
      title: 'Activity 4 — Complete the Bracket',
      kind:  'drag-blocks',
      description:
        'Feature order determines whether the CAD model succeeds or fails. ' +
        'Arrange the four operations below in the correct sequence to complete the FTC arm bracket. ' +
        'Two extra blocks are decoys — real CAD features, but not part of this bracket\'s build plan.',
      blocks: [
        {
          id:    'feat-sketch',
          code:  '// 1. Sketch\n// Draw and constrain the 80×60mm\n// bracket profile on the Front Plane.',
          label: 'Sketch',
        },
        {
          id:    'feat-extrude',
          code:  '// 2. Extrude\n// Push the bracket profile 5mm\n// to create the solid base plate.',
          label: 'Extrude',
        },
        {
          id:    'feat-hole',
          code:  '// 3. Hole\n// Add four 5.0mm M5-clearance holes\n// on the bracket face corners.',
          label: 'Hole',
        },
        {
          id:    'feat-fillet',
          code:  '// 4. Fillet\n// Round all sharp outer edges\n// with R1mm to prevent stress cracks.',
          label: 'Fillet',
        },
        // Decoys
        {
          id:    'feat-chamfer',
          code:  '// Chamfer\n// Bevel hole entrances at 45°\n// to guide bolts during assembly.',
          label: 'Chamfer',
        },
        {
          id:    'feat-mirror',
          code:  '// Mirror\n// Reflect all features across\n// the bracket centerplane.',
          label: 'Mirror',
        },
      ],
      solution: ['feat-sketch', 'feat-extrude', 'feat-hole', 'feat-fillet'],
      hint:
        'You must have a sketch before you can extrude. ' +
        'You must have a solid before you can add holes. ' +
        'You can only fillet edges that already exist on the solid.',
      explanation:
        '**Sketch → Extrude → Hole → Fillet** is the correct sequence.\n\n' +
        '**Sketch first**: the sketch defines the shape. Without it, Extrude has no profile to work with.\n\n' +
        '**Extrude second**: creates the solid base. Hole and Fillet both require an existing solid — ' +
        'they cannot operate on a sketch alone.\n\n' +
        '**Hole third**: adds the mounting holes to the existing solid face. ' +
        'Running Hole before Extrude would fail — there is no face to place the holes on.\n\n' +
        '**Fillet last**: rounds the edges of the completed solid. ' +
        'If Fillet ran before Extrude, there would be no edges to round.\n\n' +
        '**Chamfer and Mirror** are real features but not part of this bracket\'s build plan. ' +
        'Chamfer would bevel the hole entrances (optional). Mirror would be needed if the holes ' +
        'were defined only on one side — but all four holes are placed individually in this design.\n\n' +
        '🔑 Rule: A feature can only act on geometry that already exists.',
    },

    // ── 5. Read-Only — Mission Challenge ─────────────────────────────────────
    {
      id:    'c3-ex-5',
      title: 'Mission Challenge — Bracket Manufacturing Review',
      kind:  'read-only',
      description:
        'The arm bracket feature tree is complete. Review the manufacturing readiness report ' +
        'below — then complete the Knowledge Check to earn your Part Designer badge.',
      code:
`// ── ARM BRACKET — MANUFACTURING READINESS REPORT ─────────────────────────────
//    Part: Arm Slide Mounting Bracket v1.0
//    Material: 6061-T6 Aluminum, 1/8" sheet (3.175mm)
//    Process: CNC waterjet cut + manual deburr
//    Checker: Manufacturing Lead · Status: Pre-Release Review

// ── Feature Tree Verification ─────────────────────────────────────────────────
//    Feature 1 — Base Sketch    [ ✅ ] Fully constrained, origin anchored
//    Feature 2 — Extrude 5mm   [ ✅ ] Perpendicular to Front Plane, symmetric
//    Feature 3 — Weight Slot   [ ✅ ] Cut through-all, profile closed, no gaps
//    Feature 4 — 4× Hole 5mm  [ ✅ ] M5 clearance, equal constraint applied
//    Feature 5 — Outer Fillet  [ ✅ ] R1mm, all outer vertical edges selected
//    Feature Order:             [ ✅ ] Valid — each feature references existing geometry

// ── Design Score ──────────────────────────────────────────────────────────────
//    Sketch accuracy:          ████████████  100%  (fully constrained, no errors)
//    Feature selection:        ████████████  100%  (correct feature for each task)
//    Feature sequence:         ████████████  100%  (valid dependency order)
//    Parameter values:         ████████████  100%  (all dimensions within tolerance)
//
//    Design Score: 100% ✓

// ── Manufacturing Score ───────────────────────────────────────────────────────
//    No open sketch loops:     ████████████  100%  (safe for CAM toolpath gen)
//    No zero-thickness walls:  ████████████  100%  (minimum wall: 15mm)
//    Hole-to-edge distance:    ████████████  100%  (8mm inset meets min edge dist)
//    Fillet radius vs thickness:████████████ 100%  (R1mm < 2.5mm half-thickness)
//
//    Manufacturing Score: 100% ✓

// ── Part Completion ───────────────────────────────────────────────────────────
//    Mass (6061 Al):           38.4 g     (within 42 lb robot budget)
//    Bounding box:             80 × 60 × 5 mm
//    All features resolved:    ████████████  100%
//    Ready for drawing:        ████████████  100%
//    Ready for machining:      ████████████  100%
//
//    Overall Part Completion: 100% — CLEARED FOR MANUFACTURE ⚡
//
//    Next step (C4): Place the bracket into the robot arm assembly.
//    Mate it to the chassis rail and slide extrusion to verify fit.

// CAD Academy C3 complete — proceed to the Knowledge Check.`,
      highlightLines: [30],
    },

  ],

  // ── Knowledge Check — 5 Questions ────────────────────────────────────────────
  quiz: [
    {
      question:
        'What does an Extrude feature do in parametric CAD?',
      choices: [
        'It pushes a 2D sketch profile perpendicular to the sketch plane to a specified depth, creating solid 3D geometry from a flat outline',
        'It stretches an existing 3D solid uniformly in all directions by a scale factor, making the part larger without changing its proportions',
        'It removes material from a solid by pushing a sketch profile inward, creating a pocket or slot by subtracting volume from the part',
        'It copies all features in the Feature Tree and offsets them by a specified distance to create a parallel duplicate of the entire part',
      ],
      correctIndex: 0,
      explanation:
        'An Extrude adds volume by pushing a 2D sketch profile perpendicular to the plane it was drawn on. ' +
        'This is the most fundamental CAD operation — it converts a flat, zero-thickness sketch into a ' +
        '3D solid with mass and surfaces. Almost every CAD part starts with at least one Extrude. ' +
        'The operation that removes material using a sketch is called a Cut (or Extruded Cut), not an Extrude.',
    },
    {
      question:
        'An FTC student needs to add four bolt holes to a bracket face. ' +
        'Which feature is most appropriate and why?',
      choices: [
        'Hole — because it enforces standard bolt clearance dimensions automatically, ensuring the hole is correctly sized for the specific bolt standard (M5 clearance, counterbore, tap, etc.)',
        'Cut — because a Cut can create any shape including circles, and it gives the designer full control over the exact diameter without relying on preset values in the Hole feature',
        'Extrude — because extruding a circle sketch downward into the solid removes material in a cylindrical shape, which is functionally identical to a Hole feature in every CAD system',
        'Fillet — because applying a Fillet to each hole entrance creates a smooth funnel that guides bolts into the hole, which is the standard way to add bolt holes in professional CAD work',
      ],
      correctIndex: 0,
      explanation:
        'The Hole feature is purpose-built for bolt holes. It knows about standard bolt sizes, ' +
        'clearance fits, thread specifications, counterbores, and countersinks. ' +
        'For an M5 bolt clearance hole, the Hole feature automatically applies the correct diameter (5.3mm) ' +
        'and can add a counterbore if needed for a bolt head. ' +
        'A Cut with a 5.0mm circle would be undersized — the bolt wouldn\'t fit without forcing.',
    },
    {
      question:
        'A student applies a Fillet to the edges of their bracket before extruding the sketch. ' +
        'What will happen?',
      choices: [
        'The Fillet will fail — there are no solid edges to round yet because the Extrude has not been applied, and a Fillet requires existing 3D geometry to operate on',
        'The Fillet will succeed but produce a 2D radius on the sketch boundary, which the Extrude will then carry into 3D automatically as a rounded edge profile',
        'The Fillet will succeed and be stored in the Feature Tree, then automatically applied to the correct edges once the Extrude creates the solid geometry',
        'The Fillet will succeed by rounding the sketch lines themselves, and the resulting curved sketch profile will extrude into a part with pre-rounded edges',
      ],
      correctIndex: 0,
      explanation:
        'A Fillet rounds the edges of a 3D solid — it needs existing solid edges to operate on. ' +
        'If you attempt to apply a Fillet before the Extrude creates those edges, the operation fails ' +
        'with an error such as "No valid edges selected." ' +
        'This is why feature order matters: each feature can only reference geometry that already exists ' +
        'in the Feature Tree above it.',
    },
    {
      question:
        'What is the primary advantage of using a Mirror feature for a symmetric hole pattern ' +
        'instead of placing each hole manually?',
      choices: [
        'Mirrored features are parametrically linked — if you change the diameter or position of the original hole, all mirrored copies update automatically to match',
        'Mirror is faster to apply than Hole and requires fewer clicks, making it the preferred tool for all repeated geometry regardless of whether the part is symmetric',
        'Mirrored holes are automatically assigned the correct thread specification for the bolt standard, while manually placed Hole features require the user to specify the thread type',
        'Mirror is the only CAD feature that can create holes on both sides of a bracket simultaneously — the Hole feature can only place one hole per operation',
      ],
      correctIndex: 0,
      explanation:
        'The key advantage of Mirror is **parametric linkage**. ' +
        'The mirrored copy is not independent geometry — it is a reflection of the original. ' +
        'If you change the original hole diameter from 5.0mm to 5.3mm, the mirrored copy updates to 5.3mm automatically. ' +
        'If you move the original hole position, the mirrored copy moves symmetrically. ' +
        'Manual placement creates independent holes that require separate edits if the design changes.',
    },
    {
      question:
        'Why do FTC teams use Fillet features on the edges of custom aluminum brackets?',
      choices: [
        'Sharp edges create stress concentrations — under repeated vibration and impact loads, cracks initiate at sharp corners; fillets distribute the stress over a curved surface and significantly extend part life',
        'Fillets are required by FTC inspection rules — all custom metal parts must have rounded edges to pass the safety inspection at competition events',
        'Fillets increase the surface area of the bracket, which improves the bond strength when parts are attached using adhesive — this is the primary reason for applying fillets in FTC design',
        'Fillets reduce the part\'s mass by removing corner material, which is critical for FTC teams that are near the robot weight limit and need to minimize the weight of every component',
      ],
      correctIndex: 0,
      explanation:
        'Sharp geometric corners are stress concentrators. Under cyclic loading (vibration, impacts, ' +
        'repeated flexing), cracks initiate at sharp corners because stress is highest there. ' +
        'A fillet with radius R spreads the stress over a curved surface, reducing peak stress by 2–3×. ' +
        'FTC robots experience significant vibration and field impacts throughout a competition day — ' +
        'filleted parts last the season while sharp-cornered parts can develop fatigue cracks after several matches.',
    },
  ],
};
