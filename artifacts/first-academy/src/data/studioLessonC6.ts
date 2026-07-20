import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-051 — "Design for Manufacturing (DFM)" (C6)
// CAD Academy lesson 6 — evaluate CAD models for manufacturability, reliability,
// and serviceability before the design is built.
// 100 XP · Manufacturing Thinker badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_C6: StudioLesson = {
  missionId:  'MSN-051',
  title:      'Design for Manufacturing (DFM)',
  subtitle:
    'A great CAD model that cannot be built reliably is not a great design — it\'s an expensive mistake. ' +
    'Design for Manufacturing (DFM) is the discipline of creating parts that are easy to make, ' +
    'strong where strength matters, light where weight can be saved, and simple enough to repair on competition day.',
  xp:            100,
  badge:         'manufacturing-thinker',
  badgeEmoji:    '🔧',
  badgeLabel:    'Manufacturing Thinker',
  passThreshold: 4,

  completionMessage:
    'Excellent work, Engineer! You can now evaluate a CAD design for manufacturability, ' +
    'identify common structural weaknesses, apply reliability improvements, ' +
    'and judge which design will hold up — and be repaired — during a real competition. ' +
    'The FTC arm bracket has passed its DFM review and is cleared for manufacturing. ' +
    'C7 will introduce tolerances and fit: the final step before sending parts to fabrication.',

  exercises: [

    // ── 1. Fill-Blanks — Can It Be Manufactured? ──────────────────────────
    {
      id:    'c6-ex-1',
      title: 'Activity 1 — Can It Be Manufactured?',
      kind:  'fill-blanks',
      description:
        'Four FTC bracket designs are presented below. ' +
        'For each design, determine whether it is easy or difficult to manufacture ' +
        'using the tools available to an FTC team (hand tools, drill press, band saw, 3D printer).',
      codeTemplate:
`// ── FTC BRACKET MANUFACTURABILITY REVIEW ─────────────────────────────────────
//    Tool set: hand tools, drill press, band saw, 3D printer
//    Material: aluminum sheet, 3D-printed PETG, goBILDA channel

// ── Design A ──────────────────────────────────────────────────────────────────
//    Simple L-shaped aluminum plate. Two flanges at 90°.
//    Pre-drilled 3mm grid of mounting holes.
//    All holes are 3.2mm diameter (standard M3 clearance).
//    No cutouts. Fillet radius at the bend: 2mm (matched to material thickness).
//    Smallest feature: 3.2mm hole.
//
//    Manufacturing verdict: %%BLANK_designA%%

// ── Design B ──────────────────────────────────────────────────────────────────
//    Triangular motor mount with a large lightening pocket in the center.
//    The pocket leaves a 0.8mm wall around the motor bolt pattern.
//    Requires a CNC mill to produce the pocket and maintain 0.8mm wall tolerance.
//    Three custom countersunk holes at non-standard angles.
//    Smallest feature: 0.8mm wall section.
//
//    Manufacturing verdict: %%BLANK_designB%%

// ── Design C ──────────────────────────────────────────────────────────────────
//    3D-printed bracket with solid rectangular cross-section.
//    Four through-holes for M3 bolts with 0.3mm print tolerance.
//    No overhangs over 45°. No support material required.
//    Wall thickness: 4mm throughout.
//    Print time: 45 minutes on standard FTC team printer.
//
//    Manufacturing verdict: %%BLANK_designC%%

// ── Design D ──────────────────────────────────────────────────────────────────
//    3D-printed arm link with seven internal channels, organic curved walls,
//    and a minimum wall thickness of 0.6mm at the outer curve.
//    Requires support material on four faces.
//    Post-processing: remove supports, tap three M3 threads into printed plastic.
//    Tapping threads into FDM plastic at 0.6mm wall → high failure risk.
//    Smallest feature: 0.6mm wall section.
//
//    Manufacturing verdict: %%BLANK_designD%%`,
      blanks: {
        designA: {
          options: [
            'Easy to manufacture — simple geometry, standard holes, no thin walls, uses a bend radius matched to the material; can be produced with a drill press and a sheet metal brake in under 20 minutes',
            'Difficult to manufacture — the L-shape requires a precision sheet metal brake and a CNC drill to achieve the tight hole position tolerance required for the motor bolt pattern',
            'Difficult to manufacture — the pre-drilled hole grid weakens the bracket significantly; a solid plate with holes drilled to the exact required positions would be stronger and easier to make',
          ],
          correct:
            'Easy to manufacture — simple geometry, standard holes, no thin walls, uses a bend radius matched to the material; can be produced with a drill press and a sheet metal brake in under 20 minutes',
        },
        designB: {
          options: [
            'Difficult to manufacture — the 0.8mm wall remaining after the lightening pocket requires a CNC mill with careful fixturing; any hand tool operation risks cracking the thin wall or distorting the hole pattern',
            'Easy to manufacture — lightening pockets reduce weight, and the triangular shape is inherently stiffer than a rectangular plate; a band saw and drill press are sufficient to produce this design',
            'Easy to manufacture — 3mm diameter holes are the most common size in FTC and any drill press can produce them accurately; the triangular outer profile can be cut with a band saw in one pass',
          ],
          correct:
            'Difficult to manufacture — the 0.8mm wall remaining after the lightening pocket requires a CNC mill with careful fixturing; any hand tool operation risks cracking the thin wall or distorting the hole pattern',
        },
        designC: {
          options: [
            'Easy to manufacture — solid rectangular cross-section, no overhangs requiring support, 4mm wall throughout, and standard through-holes with print-toleranced clearance; straightforward print with no post-processing beyond bolt insertion',
            'Difficult to manufacture — 3D-printed plastic cannot carry the structural loads required by an FTC motor mount; any design using 3D printing for load-bearing brackets is not suitable for competition',
            'Difficult to manufacture — a 0.3mm print tolerance for the through-holes is beyond the capability of most FDM printers; the holes will need to be drilled out after printing, adding a post-processing step',
          ],
          correct:
            'Easy to manufacture — solid rectangular cross-section, no overhangs requiring support, 4mm wall throughout, and standard through-holes with print-toleranced clearance; straightforward print with no post-processing beyond bolt insertion',
        },
        designD: {
          options: [
            'Difficult to manufacture — seven internal channels require complex support removal, organic curved walls create uneven layer adhesion in FDM, and tapping M3 threads into a 0.6mm FDM wall will cause the wall to crack; this design has multiple failure points before it even reaches the robot',
            'Easy to manufacture — organic curved walls are one of the primary advantages of 3D printing over machined metal; the complex shape costs no extra machining time and the internal channels significantly reduce mass without reducing strength',
            'Easy to manufacture — modern slicers automatically generate support material for any overhang; the 0.6mm wall section is within the tolerance of a 0.4mm nozzle and the organic shape distributes stress more evenly than a rectangular profile',
          ],
          correct:
            'Difficult to manufacture — seven internal channels require complex support removal, organic curved walls create uneven layer adhesion in FDM, and tapping M3 threads into a 0.6mm FDM wall will cause the wall to crack; this design has multiple failure points before it even reaches the robot',
        },
      },
      hint:
        'Ask yourself: "Can an FTC student build this with a drill press and hand tools (or a standard 3D printer) ' +
        'in one afternoon?" If the answer is no, it\'s too complex. ' +
        'Thin walls below 1mm and features requiring CNC are DFM red flags.',
      explanation:
        '**Design A — Easy**: Standard geometry with industry-matched bend radius. ' +
        'Every hole is the same size. No thin walls. This is what DFM looks like.\n\n' +
        '**Design B — Difficult**: The 0.8mm wall is the problem. Even if the design looks elegant in CAD, ' +
        'it cannot survive a drill press or even careful hand filing without deforming. ' +
        'Lightening pockets are valid when wall thicknesses remain above 1.5–2mm.\n\n' +
        '**Design C — Easy**: Solid section 3D-printed brackets work well in FTC when ' +
        'the geometry respects print constraints: no steep overhangs, adequate wall thickness, ' +
        'and clearance holes instead of tapped plastic.\n\n' +
        '**Design D — Difficult**: Multiple DFM failures in one design — thin walls, ' +
        'support-required overhangs, and worst of all, tapped threads in thin FDM walls. ' +
        'Complex organic shapes feel innovative in CAD; they create problems on the manufacturing floor.',
    },

    // ── 2. Fill-Blanks — Improve the Design ───────────────────────────────
    {
      id:    'c6-ex-2',
      title: 'Activity 2 — Improve the Design',
      kind:  'fill-blanks',
      description:
        'The arm bracket design below has five engineering problems. ' +
        'Select the best improvement for each identified issue.',
      codeTemplate:
`// ── ARM BRACKET — DFM DESIGN REVIEW ──────────────────────────────────────────
//    Component: Main arm pivot bracket (from C2/C3 semester project)
//    Material:  3mm 6061 aluminum sheet
//    Process:   Drill press + band saw

// ── Problem 1: Sharp interior corner at the L-bend ──────────────────────────
//    Current: 0mm internal bend radius (sharp 90° notch at the inside of the bend)
//    Effect:  Stress concentrates at the sharp corner → crack initiates here
//             under the cyclic loading of arm motion during a match.
//    Issue:   Structural weakness → unreliable bracket life.
//
//    Best improvement: %%BLANK_prob1%%

// ── Problem 2: Motor bolt holes placed 2mm from the bracket edge ─────────────
//    Current: Motor mounting holes are only 2mm from the nearest edge of the bracket
//    Effect:  Very little material between hole and edge → edge tears away
//             when the motor vibration loads are transferred through the bolts.
//    Issue:   Structural weakness → fastener pullout failure mode.
//
//    Best improvement: %%BLANK_prob2%%

// ── Problem 3: Decorative triangular cutout in center of bracket ─────────────
//    Current: 60mm × 40mm triangular lightening pocket, leaving 1mm walls
//    Effect:  Removes more material than necessary → bracket is now weaker
//             than a plain plate; provides minimal weight saving (< 3g).
//    Issue:   Unnecessary complexity, weak section, no meaningful weight benefit.
//
//    Best improvement: %%BLANK_prob3%%

// ── Problem 4: All six fasteners require different tools to tighten ──────────
//    Current: M3 Phillips, M4 hex, M5 hex, M4 Phillips, M3 hex, M4 Torx
//    Effect:  Technician must swap between four different drivers every time
//             any fastener on this bracket is accessed.
//    Issue:   Poor serviceability → slow pit maintenance, risk of using wrong tool.
//
//    Best improvement: %%BLANK_prob4%%

// ── Problem 5: Bearing block mounts behind the main arm load ─────────────────
//    Current: Both pivot bearings are on the same side of the bracket
//    Effect:  The shaft is only supported at one end → it deflects (bends)
//             when the arm lifts a game element → bearing wears rapidly.
//    Issue:   Poor load distribution → premature bearing failure.
//
//    Best improvement: %%BLANK_prob5%%`,
      blanks: {
        prob1: {
          options: [
            'Add a fillet (curved radius ≥ 2× material thickness) to the inside of the bend — the curve distributes the bending stress across a larger area, eliminating the stress concentration point where cracks initiate',
            'Increase the bracket wall thickness from 3mm to 6mm at the bend location — thicker material at the bend carries the stress concentration without cracking even at a sharp corner radius',
            'Replace the single L-bracket with two separate flat plates bolted at 90° — this eliminates the bend entirely and avoids the stress concentration issue at the inside corner',
          ],
          correct:
            'Add a fillet (curved radius ≥ 2× material thickness) to the inside of the bend — the curve distributes the bending stress across a larger area, eliminating the stress concentration point where cracks initiate',
        },
        prob2: {
          options: [
            'Increase the edge distance to at least 3× the hole diameter (≥ 9mm for M3 bolts) — this provides enough material between the hole and the bracket edge to carry the bolt shear force without tearing out',
            'Use M2 bolts instead of M3 bolts at these locations — smaller bolts require less edge distance, so the 2mm edge clearance becomes proportionally larger relative to the bolt size',
            'Add a nut plate on the back face of the bracket at each under-edge hole location — the nut plate distributes the bolt load over a wider area and prevents the thin edge material from tearing out',
          ],
          correct:
            'Increase the edge distance to at least 3× the hole diameter (≥ 9mm for M3 bolts) — this provides enough material between the hole and the bracket edge to carry the bolt shear force without tearing out',
        },
        prob3: {
          options: [
            'Remove the decorative cutout entirely — a solid bracket with no cutout is stronger, simpler to manufacture, and only ~3g heavier; if weight reduction is needed, choose a smaller cutout with ≥ 3mm remaining walls',
            'Replace the triangular cutout with a circular hole — circles have no stress-concentrating corners and are produced with a single drill operation, eliminating the need for a band saw or file work on the inner edges',
            'Increase the bracket thickness from 3mm to 4mm to compensate for the material removed by the cutout — the additional material restores the bracket\'s original cross-sectional area and maintains the original strength level',
          ],
          correct:
            'Remove the decorative cutout entirely — a solid bracket with no cutout is stronger, simpler to manufacture, and only ~3g heavier; if weight reduction is needed, choose a smaller cutout with ≥ 3mm remaining walls',
        },
        prob4: {
          options: [
            'Standardize all six fasteners to M3 socket cap screws — one hex key size services the entire bracket, reducing tool changes, eliminating driver mix-ups, and allowing a pit technician to tighten all fasteners in one pass',
            'Replace all fasteners with M4 Phillips screws — Phillips head screws are the most widely available driver type and can be tightened with any standard screwdriver regardless of the specific size',
            'Use thread-locking compound (Loctite 243) on all fasteners — properly thread-locked fasteners do not require re-tightening during competition, eliminating the need to access them with any tool after the initial assembly',
          ],
          correct:
            'Standardize all six fasteners to M3 socket cap screws — one hex key size services the entire bracket, reducing tool changes, eliminating driver mix-ups, and allowing a pit technician to tighten all fasteners in one pass',
        },
        prob5: {
          options: [
            'Span the two bearings on opposite sides of the bracket (or add a second bearing block outboard of the pivot) so the shaft is supported at two points with the arm load between them — this creates a simply supported beam instead of a cantilever, dramatically reducing shaft deflection',
            'Replace the two small bearings with a single large-diameter bearing at the pivot point — a larger bearing has a greater load rating and can carry the same arm load with less deflection even from a single support location',
            'Use a stiffer hex shaft (5mm instead of 3mm) to reduce shaft deflection under the arm load — increasing shaft diameter increases the second moment of area and reduces deflection without changing the bearing mounting arrangement',
          ],
          correct:
            'Span the two bearings on opposite sides of the bracket (or add a second bearing block outboard of the pivot) so the shaft is supported at two points with the arm load between them — this creates a simply supported beam instead of a cantilever, dramatically reducing shaft deflection',
        },
      },
      hint:
        'DFM improvements usually follow a pattern: add fillets at bends, increase edge distance around holes, ' +
        'remove unnecessary complexity, standardize fasteners, and distribute loads across multiple supports.',
      explanation:
        '**Fillet at the bend**: Sharp interior corners are where fatigue cracks start. ' +
        'A fillet radius of at least 2× the material thickness spreads the stress gradient and ' +
        'can double the fatigue life of a bracket at essentially zero cost.\n\n' +
        '**Edge distance**: The standard rule is 3× hole diameter minimum. ' +
        'At 2mm edge distance on an M3 hole, the thin strip of aluminum between hole and edge ' +
        'shears off after only a few high-load events.\n\n' +
        '**Remove decorative cutouts**: Lightening pockets are justified when they save meaningful weight ' +
        'without compromising strength. A 3g saving that creates a 1mm wall is never worth the trade.\n\n' +
        '**Standardize fasteners**: Mixed fastener types are a pit maintenance hazard. ' +
        'Championship teams often use M3 socket cap screws exclusively — one 2.5mm hex key, everywhere.\n\n' +
        '**Two bearing supports**: A shaft supported at only one end is a cantilever — ' +
        'the worst structural arrangement. Two supports convert the shaft into a simply supported beam ' +
        'where deflection is typically 4–8× lower for the same load.',
    },

    // ── 3. Read-Only — Reliability Review ─────────────────────────────────
    {
      id:    'c6-ex-3',
      title: 'Activity 3 — Reliability Review',
      kind:  'read-only',
      description:
        'Three common FTC reliability failures are presented below alongside ' +
        'the engineering improvement applied to each. ' +
        'Review the analysis and the resulting reliability and manufacturability scores.',
      code:
`// ── FTC RELIABILITY REVIEW — ARM SUBSYSTEM ────────────────────────────────────
//    Subsystem: Arm Pivot Assembly · Review Stage: Pre-Manufacturing DFM

// ── Scenario 1: Motor Mount Flexes Under Load ────────────────────────────────
//    Failure mode: Motor mount bracket bends when arm lifts a game element.
//                  The flex shifts the motor shaft off-axis, loading the gearbox
//                  output bearing at an angle it is not designed to carry.
//                  Result: gearbox bearing fails within 4–6 matches.
//
//    Root cause:   Single M3 bolt at each mounting ear → point loads on thin bracket.
//
//    Engineering improvement applied:
//      ✅ Added gusset plate behind the motor mount face (doubles bending stiffness)
//      ✅ Increased from 2× M3 to 4× M4 motor mounting bolts (load spread over 4 points)
//      ✅ Added fillet at bracket base (eliminates stress concentration)
//
//    Before:  Mount deflects 1.8mm under full arm load (6N·m)
//    After:   Mount deflects 0.2mm under full arm load — within allowable limit

// ── Scenario 2: Shaft Poorly Supported → Deflects ────────────────────────────
//    Failure mode: Arm pivot shaft bends under arm weight + game element load.
//                  Chain tension pulls the shaft sideways between the two sprockets.
//                  Result: Chain jumps off sprocket after 10–15 matches.
//
//    Root cause:   Both bearings on the same side of the arm bracket.
//                  Shaft is a cantilever — worst-case support arrangement.
//
//    Engineering improvement applied:
//      ✅ Added outboard bearing block on the opposite side of the bracket
//      ✅ Shaft now supported at two points with load applied between them
//      ✅ Shaft deflection reduced from 0.9mm to 0.06mm at full load
//
//    Before:  Chain derails after 12 cycles at competition load
//    After:   Chain remains on sprocket for full 30-match qualification event

// ── Scenario 3: Fasteners Difficult to Reach ─────────────────────────────────
//    Failure mode: Motor mount bolts require removing two other assemblies
//                  before a wrench can reach them.
//                  Result: Pit repair takes 14 minutes — 3 matches missed.
//
//    Root cause:   Motor bolt heads face inward, blocked by the chain assembly.
//                  No access clearance was included in the DFM review.
//
//    Engineering improvement applied:
//      ✅ Flipped motor orientation so bolt heads face outboard (accessible)
//      ✅ Added 15mm clearance zone around all fastener heads in CAD
//      ✅ Verified access from every service direction in the 3D model
//
//    Before:  Motor swap requires 14 minutes and partial disassembly of 3 subsystems
//    After:   Motor swap requires 3 minutes with single hex key — no disassembly

// ── Reliability Score — Post Improvement ─────────────────────────────────────
//    Motor mount structural integrity:    ████████████  100%
//    Shaft deflection within limits:      ████████████  100%
//    Fastener accessibility:              ████████████  100%
//    Load distribution (bearings):        ████████████  100%
//    Fatigue life (fillets applied):      ████████████  100%
//    Overall Reliability Score:                         100% ✓

// ── Manufacturability Score — Post Improvement ───────────────────────────────
//    All wall thicknesses ≥ 3mm:          ████████████  100%
//    All hole edge distances ≥ 3× dia:    ████████████  100%
//    Fasteners standardized (M3/M4 only): ████████████  100%
//    No features requiring CNC:           ████████████  100%
//    No unsupported overhangs (3D print): ████████████  100%
//    Overall Manufacturability Score:                   100% ✓

// Press Continue to begin Activity 4.`,
      highlightLines: [59, 60],
    },

    // ── 4. Fill-Blanks — Serviceability ───────────────────────────────────
    {
      id:    'c6-ex-4',
      title: 'Activity 4 — Serviceability',
      kind:  'fill-blanks',
      description:
        'Two FTC robots are described below — Robot A and Robot B. ' +
        'Compare their designs and determine which is easier to repair, upgrade, replace parts, and inspect.',
      codeTemplate:
`// ── SERVICEABILITY COMPARISON — FTC COMPETITION ROBOTS ───────────────────────
//    Evaluation criteria: repair speed, part replaceability, upgrade flexibility, inspection access

// ── Robot A ───────────────────────────────────────────────────────────────────
//    Drivetrain:    Custom-welded frame. Motor bolts are inside the frame tube.
//                   Accessing a motor requires removing 8 frame bolts and
//                   lifting the entire chassis off the drivetrain.
//    Electronics:   Control hub zip-tied to a plate inside the robot body.
//                   Accessing any port requires removing the arm assembly first.
//    Arm assembly:  All wires routed through the hollow arm tubes.
//                   Replacing a wire requires disassembling the arm.
//    Fasteners:     M2, M3, M4, M5 — mixed Phillips and hex drive throughout.
//    Custom parts:  12 custom-machined components.
//                   Any broken custom part requires machine shop access to replace.

// ── Robot B ───────────────────────────────────────────────────────────────────
//    Drivetrain:    goBILDA channel frame. All motor bolts accessible from outside.
//                   Motor swap: 4 bolts, 1 connector — under 3 minutes.
//    Electronics:   Control hub on an outboard panel that pivots open on a hinge.
//                   Every port is accessible without removing any other assembly.
//    Arm assembly:  Wires routed along the outside of the arm with cable clips.
//                   Any wire can be replaced by unplugging and re-routing.
//    Fasteners:     M3 socket cap screws exclusively — one 2.5mm hex key services the whole robot.
//    Custom parts:  2 custom-machined components (pivot bracket + specialty link).
//                   All other components are standard catalog parts.

// ── Analysis ─────────────────────────────────────────────────────────────────
//    At a competition, a drive motor fails 20 minutes before a qualification match.
//    Which robot can be repaired in time? %%BLANK_repair%%
//
//    A software update requires reprogramming the control hub mid-event.
//    Which robot allows the technician to plug in a USB cable in under 30 seconds? %%BLANK_program%%
//
//    Experienced FTC teams design for serviceability because: %%BLANK_why%%`,
      blanks: {
        repair: {
          options: [
            'Robot B — four bolts, one connector, motor replaced in under 3 minutes using a single hex key; Robot A requires removing 8 frame bolts and lifting the chassis, a repair that takes well over 20 minutes even for an experienced pit crew',
            'Robot A — the welded frame is far more rigid than goBILDA channel, so the drivetrain will not shift during the motor replacement and the new motor will be perfectly aligned with the existing gearbox output shaft',
            'Neither robot can be repaired in 20 minutes — a drive motor replacement always requires full disassembly of the drivetrain to access the gearbox-to-wheel chain; both designs have the same fundamental repair time',
          ],
          correct:
            'Robot B — four bolts, one connector, motor replaced in under 3 minutes using a single hex key; Robot A requires removing 8 frame bolts and lifting the chassis, a repair that takes well over 20 minutes even for an experienced pit crew',
        },
        program: {
          options: [
            'Robot B — the control hub is on a hinged outboard panel; the technician opens the panel, plugs in USB, programs, and closes the panel in under 30 seconds without touching any other assembly',
            'Robot A — the control hub is inside the robot body where it is protected from field impacts; the technician knows exactly where it is and can access it quickly once the arm assembly is temporarily moved aside',
            'Both robots take the same time — programming the control hub requires the same USB connection regardless of where the hub is mounted; physical access time is negligible compared to upload time',
          ],
          correct:
            'Robot B — the control hub is on a hinged outboard panel; the technician opens the panel, plugs in USB, programs, and closes the panel in under 30 seconds without touching any other assembly',
        },
        why: {
          options: [
            'competition schedules allow only 30 minutes between matches; a robot that cannot be repaired, inspected, or adjusted within that window will miss qualification matches — serviceability directly determines whether a team can compete at full capacity throughout a tournament',
            'judges award bonus points during FTC inspection for robots that demonstrate clean wiring and accessible components; serviceability scores count toward the Design award and the Inspire award at championship events',
            'a robot that is easy to service is also easy to build initially; the same design decisions that enable quick repairs — accessible fasteners, standard parts, external wiring — also reduce the time needed to assemble the robot in the first place',
          ],
          correct:
            'competition schedules allow only 30 minutes between matches; a robot that cannot be repaired, inspected, or adjusted within that window will miss qualification matches — serviceability directly determines whether a team can compete at full capacity throughout a tournament',
        },
      },
      hint:
        'Think about the 30-minute pit window between matches. ' +
        'Ask: "How many assemblies must come off before I can reach the broken part?" ' +
        'Good serviceability means the answer is zero.',
      explanation:
        '**Motor repair**: Robot B\'s 3-minute swap vs Robot A\'s 20+ minute disassembly is the difference ' +
        'between making your next match and forfeiting it. ' +
        'Motor mounts should always be designed so the motor is accessible from outside the frame.\n\n' +
        '**Programming access**: The control hub USB port is used at nearly every event — ' +
        'configuration changes, code patches, and troubleshooting all require a cable. ' +
        'Routing it behind other assemblies guarantees a slow, frustrating process under pressure.\n\n' +
        '**Why serviceability matters**: Championship FTC teams talk about the "30-minute rule" — ' +
        'any repair that cannot be completed in 30 minutes costs you a match. ' +
        'The best robot in the room that sits in the pit for half the day wins nothing.\n\n' +
        '🔑 FTC Principle: Design your robot as if it will break in the most inconvenient way ' +
        'at the most inconvenient time — because at competition, it often will.',
    },

    // ── 5. Read-Only — Mission Challenge ──────────────────────────────────
    {
      id:    'c6-ex-5',
      title: 'Mission Challenge — Manufacturing Readiness Sign-Off',
      kind:  'read-only',
      description:
        'Your FTC team is ready to send the arm bracket to manufacturing. ' +
        'Review the final DFM sign-off report below — all issues identified ' +
        'in this lesson have been addressed. Then complete the Knowledge Check.',
      code:
`// ── DFM SIGN-OFF REPORT — ARM BRACKET ────────────────────────────────────────
//    Component: Arm Pivot Bracket (semester project — C2/C3/C4/C5/C6)
//    Material:  3mm 6061-T6 aluminum sheet
//    Process:   Drill press + band saw + sheet metal brake
//    Engineer:  Lead Mechanical (CAD Academy C6)

// ── Issues Identified and Resolved ───────────────────────────────────────────
//
//    ISSUE                               STATUS    RESOLUTION
//    ─────────────────────────────────────────────────────────────────────────
//    Sharp interior bend (0mm radius)    [FIXED]   2× material-thickness fillet added
//    Motor holes 2mm from edge           [FIXED]   Edge distance increased to 12mm
//    Decorative lightening cutout        [FIXED]   Cutout removed; bracket is solid
//    Mixed fastener sizes (4 types)      [FIXED]   Standardized to M3 socket cap only
//    Single-side bearing support         [FIXED]   Outboard bearing block added
//    Motor mount flex (1.8mm at load)    [FIXED]   Gusset + 4× M4 motor bolts added
//    Fasteners inaccessible from outside [FIXED]   Motor flipped; 15mm clearance zone

// ── Weak Areas — None Remaining ───────────────────────────────────────────────
//    All wall thicknesses: 3–6mm (above 2mm minimum)              ✅
//    All hole edge distances: 10–16mm (above 9mm min for M3)      ✅
//    All stress concentrations: fillets applied at every bend      ✅
//    Load path: double-supported shaft, gusseted motor mount       ✅

// ── Difficult Manufacturing Features — None Remaining ────────────────────────
//    All holes: standard M3/M4 clearance (drill press only)       ✅
//    No CNC operations required                                    ✅
//    No features below 3mm wall thickness                         ✅
//    No unsupported overhangs if 3D printing is substituted        ✅

// ── Maintenance Concerns — None Remaining ────────────────────────────────────
//    All fasteners accessible with single 2.5mm hex key            ✅
//    Motor replaceable in < 3 minutes from outside the frame       ✅
//    Bearing blocks removable without disassembling other systems  ✅

// ── Opportunities to Simplify — Captured ─────────────────────────────────────
//    Decorative pocket removed                  → −1 manufacturing operation
//    Mixed fasteners standardized               → −3 tool types from pit kit
//    External wire routing adopted              → wire replacement < 2 minutes

// ── Final Scores ─────────────────────────────────────────────────────────────
//    Manufacturing Readiness:
//      All features producible with team tools:  ████████████  100%
//      No features requiring CNC:                ████████████  100%
//      Estimated build time: 35 minutes          ████████████  100%
//
//    Reliability Score:
//      Structural integrity under load:          ████████████  100%
//      Fastener retention (all thread-locked):   ████████████  100%
//      Shaft deflection within limits:           ████████████  100%
//
//    Serviceability Score:
//      Fastest repair (motor swap):       2 min  ████████████  100%
//      All fasteners single-tool access:         ████████████  100%
//      Zero disassembly for inspection:          ████████████  100%
//
//    DFM Sign-Off: APPROVED FOR MANUFACTURING ⚡

// CAD Academy C6 complete — proceed to the Knowledge Check.`,
      highlightLines: [55],
    },

  ],

  // ── Knowledge Check — 5 Questions ────────────────────────────────────────────
  quiz: [
    {
      question:
        'An FTC bracket design has a lightening pocket that leaves a 0.8mm wall between the pocket and the nearest bolt hole. ' +
        'What is the primary DFM concern with this design?',
      choices: [
        'The 0.8mm wall cannot be produced reliably with a drill press or band saw — any small positional error during drilling will break through the wall; and even if produced successfully, the thin wall cannot carry the shear load applied by the bolt without deforming or cracking',
        'The lightening pocket increases the stress at the bolt hole by removing supporting material nearby, but the 0.8mm wall is still strong enough if the design uses titanium instead of aluminum due to titanium\'s higher strength-to-weight ratio',
        'The pocket introduces an additional manufacturing operation (band saw + file work) that adds time to production, but the 0.8mm wall itself is not structurally significant because the bolt transfers its load directly to the opposite face of the bracket',
        'The main concern is appearance — a 0.8mm wall will show visible deflection under load during competition, which may cause judges to deduct points during the Design Award review for poor craftsmanship',
      ],
      correctIndex: 0,
      explanation:
        'An 0.8mm wall is below the practical limit for hand-tool manufacturing (typically 1.5mm minimum for aluminum) ' +
        'and below the structural minimum for a load-carrying bolt edge distance. ' +
        'The FTC manufacturing rule of thumb: every wall thickness should be at least 1.5mm for metal and 3mm for FDM plastic. ' +
        'Lightening pockets are only justified when the remaining walls comfortably exceed these minimums.',
    },
    {
      question:
        'A fillet is added to the inside corner of an L-shaped aluminum bracket. ' +
        'What engineering problem does this solve?',
      choices: [
        'Sharp interior corners act as stress concentration points — the local stress at a sharp notch is 2–3× higher than the nominal stress in the surrounding material, which means fatigue cracks initiate there first; a fillet radius spreads the stress gradient and significantly extends the bracket\'s fatigue life',
        'Fillets reduce the overall mass of the bracket by replacing sharp corners with curved surfaces that contain less material, which is the primary reason DFM guidelines recommend them for lightweight FTC components',
        'Fillets prevent corrosion by eliminating the sharp-edged surface area where oxidation preferentially nucleates on aluminum alloy; this is especially important in humid competition environments',
        'Fillets make the bracket easier to manufacture on a band saw because the blade naturally follows curved paths more easily than straight paths when cutting interior corners in sheet metal',
      ],
      correctIndex: 0,
      explanation:
        'Stress concentration at notches is one of the most important failure mechanisms in structural components. ' +
        'At a sharp 90° corner, the stress concentration factor Kt can exceed 3.0 — ' +
        'meaning the local stress is 3× the average. ' +
        'Fatigue cracks almost always initiate at the highest-stress point. ' +
        'A generous fillet radius (≥ 2× material thickness) reduces Kt toward 1.0 and can double or triple the bracket\'s fatigue life at no weight cost.',
    },
    {
      question:
        'An FTC robot motor mount is designed so that the motor bolt heads face inward, ' +
        'blocked by the chain assembly. What serviceability problem does this create?',
      choices: [
        'Replacing a failed motor requires removing the chain assembly first, which adds significant disassembly time — in a competition pit window, this can easily cost 20+ minutes and result in missing one or more qualification matches',
        'Motor bolt heads facing inward cannot be tightened with a standard hex key because the angle of approach is too acute; a special offset hex key must be purchased, which adds to the team\'s tool kit cost',
        'Inward-facing bolt heads vibrate loose faster than outward-facing heads because the chain assembly transmits vibration directly onto the bolt face, reducing the effectiveness of any thread-locking compound applied during assembly',
        'The main serviceability concern is visual — judges cannot inspect the motor mount fasteners during robot inspection if they face inward, which may cause the robot to fail the inspection checklist',
      ],
      correctIndex: 0,
      explanation:
        'FTC competitions have 30-minute gaps between matches. ' +
        'Any repair that requires disassembling multiple subsystems to reach the broken part ' +
        'will likely exceed that window. A motor with inward-facing bolts may take 20+ minutes to replace; ' +
        'the same motor with outboard-facing bolts takes 3 minutes. ' +
        'DFM reviews should explicitly check: "Can I reach every fastener with a standard tool without removing anything else?"',
    },
    {
      question:
        'A shaft is supported by two bearings, both mounted on the same side of the bracket. ' +
        'The arm load is applied at the end of the shaft beyond the bearings. ' +
        'What is the structural problem?',
      choices: [
        'The shaft is acting as a cantilever beam — with both supports on one side and the load on the other, the shaft deflects significantly under the arm load; moving one bearing to the opposite side of the bracket creates a simply supported beam with 4–8× less deflection under the same load',
        'Having two bearings on the same side creates bearing preload — the inner races of both bearings press against the shaft in the same axial direction, generating a friction force that resists shaft rotation and increases motor power consumption',
        'Two bearings on the same side of the bracket is the standard configuration for FTC pivot shafts because it allows both bearings to be pressed in from the same side during assembly, reducing build time compared to an arrangement where bearings are on opposite sides',
        'The structural problem is bearing misalignment — two bearings on the same side of a bracket are difficult to align coaxially, and any misalignment applies a bending moment to the shaft that causes uneven bearing wear over time',
      ],
      correctIndex: 0,
      explanation:
        'A simply supported beam (supports on both ends, load in the middle) deflects approximately 8× less than ' +
        'a cantilever (both supports on one end, load on the free end) under the same load and cross-section. ' +
        'For an FTC arm pivot, placing bearings on opposite sides of the bracket — ' +
        'with the chain sprocket between them — is the textbook solution. ' +
        'This is why REV and goBILDA shaft-based systems are designed to span through both walls of a channel.',
    },
    {
      question:
        'An FTC team is designing a new robot. Their lead engineer argues that a complicated, ' +
        'optimized design is always better than a simple one because it performs better. ' +
        'Which response best reflects sound engineering judgment for FTC?',
      choices: [
        'Complexity must be justified by a specific performance requirement — a simpler design that achieves the same mechanism function is always preferred because it is faster to build, easier to repair, and more reliable under competition conditions; optimization should target the mechanisms that actually limit performance, not the entire robot',
        'The lead engineer is correct — championship FTC robots consistently use the most optimized components available; teams that use simple, off-the-shelf designs consistently underperform because they cannot achieve the performance margins needed to win at championship level',
        'Both approaches are valid depending on team resources — large teams with machine shops should optimize everything, while smaller teams should use simple designs; the optimal level of complexity scales linearly with team budget and manufacturing capability',
        'Complexity is unavoidable at the championship level because the game challenges require mechanisms that cannot be achieved with simple designs; every year the winning robots demonstrate that engineering complexity is necessary to score the points required to advance',
      ],
      correctIndex: 0,
      explanation:
        'The most reliable FTC robots are typically also the simplest designs that fully accomplish the task. ' +
        'Championship teams do not win by having the most sophisticated robot — ' +
        'they win by having a robot that works consistently in all 30 qualification matches ' +
        'and can be repaired in 10 minutes when something goes wrong. ' +
        'Complexity should be added only when required by the mechanism\'s function. ' +
        'Every unnecessary part is a potential failure mode, a manufacturing hour, and a maintenance burden.',
    },
  ],
};
