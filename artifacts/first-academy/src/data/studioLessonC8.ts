import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-053 — "Complete Robot Integration" (C8)
// CAD Academy lesson 8 — integrate the semester-long FTC arm into a complete robot,
// considering packaging, CG, accessibility, wiring, maintenance, and expandability.
// 100 XP · System Integrator badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_C8: StudioLesson = {
  missionId:  'MSN-053',
  title:      'Complete Robot Integration',
  subtitle:
    'Individual mechanisms are useful — but a complete robot is a system. ' +
    'Every component placement decision affects balance, accessibility, wiring, and reliability. ' +
    'In this lesson you will integrate the semester-long FTC arm into a full robot design, ' +
    'evaluating the interaction between every major subsystem.',
  xp:            100,
  badge:         'system-integrator',
  badgeEmoji:    '🔧',
  badgeLabel:    'System Integrator',
  passThreshold: 4,

  completionMessage:
    'Outstanding work, Engineer! You now understand why the best FTC robots are engineered as complete systems ' +
    'rather than collections of individual mechanisms. ' +
    'You can evaluate robot layouts for balance and stability, ' +
    'place components to minimize CG shift and maximize accessibility, ' +
    'identify common integration mistakes before they reach the competition floor, ' +
    'and optimize a complete robot for reliability and serviceability. ' +
    'The semester-long FTC robot has passed its full integration review and is ready for manufacturing. ' +
    'C9 will cover documentation and design presentation — communicating your engineering decisions to judges and teammates.',

  exercises: [

    // ── 1. Variable-Match — Robot Layout ──────────────────────────────────
    {
      id:    'c8-ex-1',
      title: 'Activity 1 — Robot Layout',
      kind:  'variable-match',
      description:
        'Four robot layout concepts are shown below. ' +
        'Each layout places major subsystems (battery, control electronics, arm, intake) in different positions. ' +
        'Match each layout to the engineering trade-off that best describes it.',
      variableMatch: {
        pairs: [
          { varId: 'layout-a', varName: 'Layout A', valueId: 'val-a' },
          { varId: 'layout-b', varName: 'Layout B', valueId: 'val-b' },
          { varId: 'layout-c', varName: 'Layout C', valueId: 'val-c' },
          { varId: 'layout-d', varName: 'Layout D', valueId: 'val-d' },
        ],
        values: [
          {
            id: 'val-b',
            display:
              'Best overall — battery flat on chassis floor, Control Hub on rear panel, arm centered; low CG, stable when extended, all components reachable in under 3 minutes',
          },
          {
            id: 'val-a',
            display:
              'High CG problem — battery and Control Hub stacked on a rear electronics tower; robot tips when arm extends forward at full reach',
          },
          {
            id: 'val-c',
            display:
              'Access blocked — all electronics bundled in a center column behind the arm pivot; replacing any component requires full arm disassembly first',
          },
          {
            id: 'val-d',
            display:
              'Interference zone — battery mounted at front, arm at rear; balanced at rest but arm sweep crosses the center line and interferes with the intake path',
          },
        ],
      },
      hint:
        'Ask three questions for each layout: Where is the CG? Can you reach every component without removing something else first? ' +
        'Does any moving mechanism sweep through the space used by another subsystem?',
      explanation:
        '**Layout A — High CG**: Stacking electronics vertically raises the robot\'s center of gravity. ' +
        'When the arm extends forward, the elevated rear mass does not provide enough countermoment — the robot tips. ' +
        'Electronics should be mounted as low and as rearward as possible.\n\n' +
        '**Layout B — Best**: Battery on the chassis floor (lowest possible CG), ' +
        'Control Hub on the rear panel (accessible without tools), arm centered on the chassis midline. ' +
        'This layout satisfies all three integration criteria simultaneously.\n\n' +
        '**Layout C — Access blocked**: Bundling electronics centrally behind the arm pivot creates a maintenance trap. ' +
        'Every cable swap or hub replacement requires removing the arm first — an 18-minute job that could cost a match.\n\n' +
        '**Layout D — Interference zone**: Opposite-end placement of the battery and arm seems balanced, ' +
        'but the arm\'s sweep arc crosses the front intake path. ' +
        'Two mechanisms sharing the same space guarantee a collision mid-match.',
    },

    // ── 2. Fill-Blanks — Component Placement ─────────────────────────────
    {
      id:    'c8-ex-2',
      title: 'Activity 2 — Component Placement',
      kind:  'fill-blanks',
      description:
        'Position four major robot components. ' +
        'For each component, select the placement that best supports robot performance, ' +
        'balance, and competition serviceability.',
      codeTemplate:
`// ── FTC ROBOT — COMPONENT PLACEMENT DECISIONS ────────────────────────────────
//    Robot: Semester-long FTC project (C1–C8 integration)
//    Chassis: goBILDA Strafer v5, 330mm × 330mm footprint
//    Already placed: arm (centered on chassis midline, C7 approved design)

// ── Placement 1: Battery (REV Slim Battery, 350g, 165mm × 80mm × 25mm) ────────
//    Constraint: must be accessible for field reset in under 60 seconds.
//    Options: rear chassis floor / front chassis floor / side-mounted vertical /
//             above electronics tower
//
//    Best placement: %%BLANK_battery%%

// ── Placement 2: REV Control Hub ──────────────────────────────────────────────
//    Constraint: USB-C port must be accessible for field connection to laptop.
//                Ribbon cable to drive motors ≤ 300mm to avoid voltage drop.
//    Options: rear panel face-out / center column below arm / front bumper /
//             top of electronics tower
//
//    Best placement: %%BLANK_hub%%

// ── Placement 3: Drive Motors (4× goBILDA 5203 Yellow Jacket, 185g each) ──────
//    Constraint: wiring harness from Control Hub must route without crossing
//                the arm sweep arc. Gearbox heat must be vented, not enclosed.
//    Options: inside chassis rail pockets, gearboxes facing outboard /
//             above chassis plate, motors pointing upward /
//             rear cross-rail, all four motors in a row /
//             center of chassis under the arm pivot
//
//    Best placement: %%BLANK_motors%%

// ── Placement 4: Wiring Routes (power, encoder, servo cables) ─────────────────
//    Constraint: cables must not cross moving mechanisms or pinch in pivot joints.
//                Minimum service loop = 50mm at every connector.
//    Options: bundled through the arm sweep zone for shortest path /
//             routed along chassis rails with strain-relief clips every 80mm /
//             zip-tied directly to the arm for clean appearance /
//             routed through hollow pivot shaft for cables crossing the arm pivot
//
//    Best placement: %%BLANK_wiring%%`,
      blanks: {
        battery: {
          options: [
            'Rear chassis floor — the battery\'s 350g mass positioned low and rearward counteracts the forward CG shift when the arm extends; floor mounting keeps CG below 60mm; the rear panel cutout provides direct slide-out access for field resets in under 30 seconds',
            'Front chassis floor — placing the battery forward pre-loads the front of the chassis and is closest to the intake power cable, reducing wiring length by approximately 120mm and simplifying the front cable harness',
            'Side-mounted vertical — vertical mounting on the chassis side rail keeps the battery completely out of the arm sweep arc and leaves the entire chassis floor open for electronics; the vertical orientation does not affect battery performance',
            'Above the electronics tower — elevated battery placement raises CG but centralizes mass at the robot midpoint; the high position makes battery access easier because it is not blocked by any chassis structure',
          ],
          correct:
            'Rear chassis floor — the battery\'s 350g mass positioned low and rearward counteracts the forward CG shift when the arm extends; floor mounting keeps CG below 60mm; the rear panel cutout provides direct slide-out access for field resets in under 30 seconds',
        },
        hub: {
          options: [
            'Rear panel face-out — the USB-C port faces directly rearward, accessible without reaching past any mechanism; the rear panel position keeps the ribbon cable to the drive motors under 200mm; the hub is visible for LED diagnostics during a match',
            'Center column below the arm — centralizes wiring to minimize all cable lengths simultaneously; the arm provides a natural cable management point; all four motor encoder cables route directly upward from the hub',
            'Front bumper — the USB-C port is at the robot front, which is closest to the driver station; this minimizes the length of any tethered connection cable used during field setup and pre-match programming',
            'Top of the electronics tower — mounting the hub at the highest point puts the LED indicators in direct line of sight for the drive team during the match; height is not a CG concern because the hub weighs only 95g',
          ],
          correct:
            'Rear panel face-out — the USB-C port faces directly rearward, accessible without reaching past any mechanism; the rear panel position keeps the ribbon cable to the drive motors under 200mm; the hub is visible for LED diagnostics during a match',
        },
        motors: {
          options: [
            'Inside chassis rail pockets, gearboxes facing outboard — motors are protected within the chassis structure; gearboxes face outboard for heat dissipation and direct wheel shaft alignment; wiring harness routes from hub along the interior rail without crossing the arm arc',
            'Above chassis plate, motors pointing upward — upward-facing motors keep wiring on a single horizontal plane and simplify encoder cable routing; the elevated position raises CG by approximately 40mm but reduces the risk of field debris fouling the motor shafts',
            'Rear cross-rail, all four in a row — concentrating all drive motors at the rear reduces the overall wiring harness length from the Control Hub and allows the entire front chassis area to be used for mechanisms; the rear concentration does not affect mecanum wheel performance',
            'Center of chassis under the arm pivot — central placement minimizes motor-to-wheel shaft offset, reducing the required driveshaft length and potential flex; the arm pivot is above, not interfering with the motor bodies',
          ],
          correct:
            'Inside chassis rail pockets, gearboxes facing outboard — motors are protected within the chassis structure; gearboxes face outboard for heat dissipation and direct wheel shaft alignment; wiring harness routes from hub along the interior rail without crossing the arm arc',
        },
        wiring: {
          options: [
            'Routed along chassis rails with strain-relief clips every 80mm — cables run in protected channels below the arm sweep arc; clips prevent chafing against moving components; 50mm service loops at every connector allow disconnection without removing neighboring cables',
            'Bundled through the arm sweep zone for shortest path — the shortest cable path reduces resistance and voltage drop; the cables are flexible enough to survive the arm sweep without strain-relief clips if the bundle is kept tight',
            'Zip-tied directly to the arm for clean appearance — arm-mounted cables move with the mechanism, eliminating relative motion between cable and attachment point; the moving arm carries cables to the end-effector naturally',
            'Routed through hollow pivot shaft for cables crossing the arm pivot — pivot-crossing cables route through the hollow shaft used in C7; all other cables follow chassis rail channels; this combination handles both static and dynamic cable paths',
          ],
          correct:
            'Routed along chassis rails with strain-relief clips every 80mm — cables run in protected channels below the arm sweep arc; clips prevent chafing against moving components; 50mm service loops at every connector allow disconnection without removing neighboring cables',
        },
      },
      hint:
        'For each component, think about three things: Where does it help CG? Can you reach it in a match? ' +
        'Does its position interfere with any moving mechanism?',
      explanation:
        '**Battery — rear chassis floor**: The battery is the heaviest repositionable component (350g). ' +
        'Placing it low and rearward is the most effective CG correction for an arm that extends forward. ' +
        'Floor position also minimizes CG height.\n\n' +
        '**Control Hub — rear panel face-out**: USB-C access without disassembly is the primary serviceability requirement. ' +
        'Rear panel placement also keeps motor ribbon cables short and LED indicators visible during a match.\n\n' +
        '**Motors — chassis rail pockets, outboard**: Pockets protect motors from field contact. ' +
        'Outboard gearboxes align directly with wheel shafts (shortest driveshaft, least flex) ' +
        'and allow gearbox heat to dissipate into open air.\n\n' +
        '**Wiring — chassis rails with strain-relief clips**: Cables that cross moving arcs get chafed and fail. ' +
        'Rail routing keeps all cables below the arm sweep zone. ' +
        'Strain-relief clips every 80mm prevent connector fatigue. ' +
        'Service loops make field repairs possible without tools.',
    },

    // ── 3. Read-Only — Find Integration Problems ──────────────────────────
    {
      id:    'c8-ex-3',
      title: 'Activity 3 — Find Integration Problems',
      kind:  'read-only',
      description:
        'A completed robot integration layout has been reviewed by the full engineering team. ' +
        'Five issues were found. Review the findings and the resulting scores before proceeding to Activity 4.',
      code:
`// ── FTC ROBOT — INTEGRATION REVIEW FINDINGS ──────────────────────────────────
//    Assembly: Complete FTC robot (arm C7 + drivetrain + electronics + wiring)
//    Reviewer: Systems Integration Engineer
//    Review type: Pre-manufacturing full-robot audit

// ── Issue 1: Poor Center of Gravity ──────────────────────────────────────────
//    Finding: Battery positioned at chassis center rather than rear floor.
//             With arm extended at 600mm, CG shifts 72mm forward of drive wheels.
//    Risk:    Robot tips forward during autonomous — 10-point restart penalty.
//    Severity: HIGH — scoring reliability directly affected.
//
//    Resolution: Battery relocated to rear chassis floor (from C7 plan).
//                CG shift with arm extended: 18mm forward — within 20mm limit. ✅

// ── Issue 2: Wiring Through Arm Sweep Arc ────────────────────────────────────
//    Finding: Servo and encoder cables to the claw bundled across the arm
//             sweep zone between 20° and 90° arm angle.
//             At 50° the cable bundle contacts the chassis cross-rail.
//    Risk:    Cable chafes through within 15–20 match cycles → encoder failure.
//    Severity: HIGH — mechanism failure mid-tournament.
//
//    Resolution: Cables re-routed through the hollow pivot shaft (C7 method).
//                Remaining cables secured along chassis rail below 30mm height.
//                Zero cable contact with moving components. ✅

// ── Issue 3: Battery Access Blocked ──────────────────────────────────────────
//    Finding: Intake mechanism mounted directly over battery tray.
//             Accessing the battery requires removing the intake assembly first.
//             Field-reset time: 4 minutes (exceeds 60-second FTC expectation).
//    Severity: MEDIUM — forced timeout or delayed restart at competition.
//
//    Resolution: Intake shifted 80mm forward; battery tray now accessible
//                from rear panel with a single slide-out motion. ✅

// ── Issue 4: Control Hub USB Port Facing Inward ──────────────────────────────
//    Finding: Control Hub mounted with USB-C port facing the chassis interior.
//             Connecting a programming laptop requires partial disassembly of
//             the rear panel electronics stack.
//             Field connection time: 8 minutes.
//    Severity: MEDIUM — match programming and field updates delayed.
//
//    Resolution: Hub rotated 180°; USB-C port faces rearward.
//                Field connection time: 15 seconds. ✅

// ── Issue 5: Arm Sweep Interferes with Intake Path ───────────────────────────
//    Finding: Arm rotates through 160° arc. At 140°–160° (near-vertical),
//             arm tip enters the intake collection zone at the robot front.
//             Robot cannot operate arm and intake simultaneously.
//    Severity: HIGH — scoring cycle time doubles if arm and intake must interlock.
//
//    Resolution: Software arm limit set at 130° (10° mechanical margin).
//                Intake relocated 40mm lower — arm tip clears intake at 130°
//                with 25mm vertical clearance. ✅

// ── Scores — Post Resolution ──────────────────────────────────────────────────
//    Integration Score:
//      No mechanism interference:           ████████████  100%
//      All cables below sweep arcs:         ████████████  100%
//      Wiring service loops present:        ████████████  100%
//
//    Reliability Score:
//      CG within tipping margin:            ████████████  100%
//      No cable chafe contact points:       ████████████  100%
//      Battery access ≤ 60 seconds:         ████████████  100%
//
//    Accessibility Score:
//      Control Hub USB-C reachable:         ████████████  100%
//      Battery slide-out in < 30 seconds:   ████████████  100%
//      Any motor swappable in < 5 minutes:  ████████████  100%
//
//    All 5 issues resolved — robot cleared for Activity 4. ⚡

// Press Continue to begin Activity 4.`,
      highlightLines: [],
    },

    // ── 4. Fill-Blanks — Improve the Robot ────────────────────────────────
    {
      id:    'c8-ex-4',
      title: 'Activity 4 — Improve the Robot',
      kind:  'fill-blanks',
      description:
        'Apply four final improvements to complete the robot integration. ' +
        'Select the best engineering decision for each optimization goal.',
      codeTemplate:
`// ── FTC ROBOT — INTEGRATION OPTIMIZATION DECISIONS ───────────────────────────
//    Starting point: robot cleared from Activity 3 integration review
//    Goal: maximize competition readiness before manufacturing sign-off

// ── Optimization 1: Improve Weight Balance ────────────────────────────────────
//    Left-side mass: 1,240g (motors + battery)
//    Right-side mass: 980g (arm + gearbox + claw)
//    Imbalance: 260g left-heavy — robot drifts left during autonomous.
//    Target: ≤ 50g side-to-side imbalance.
//
//    Best approach: %%BLANK_balance%%

// ── Optimization 2: Improve Service Access ────────────────────────────────────
//    The Expansion Hub (secondary electronics module) is currently mounted
//    behind the arm gearbox. Replacing it requires removing 4 components.
//    Estimated access time: 12 minutes.
//    Target: any electronics module replaceable in under 3 minutes.
//
//    Best approach: %%BLANK_service%%

// ── Optimization 3: Shorten Wiring Routes ────────────────────────────────────
//    Four encoder cables route from drive motors (front corners) back to the
//    Control Hub (rear panel). Current route: around the chassis perimeter.
//    Total cable length: 1,200mm per cable (4,800mm total).
//    Long cables add 0.3Ω resistance each — acceptable but improvable.
//
//    Best approach: %%BLANK_wiring%%

// ── Optimization 4: Improve Expandability ────────────────────────────────────
//    The team anticipates adding a second scoring mechanism in week 4.
//    Current chassis has no reserved mounting area, no spare power ports,
//    and no documented cable routing for a future mechanism.
//
//    Best approach: %%BLANK_expand%%`,
      blanks: {
        balance: {
          options: [
            'Move the Expansion Hub (145g) from the left panel to the right chassis rail — the 145g shift rightward reduces left-side excess from 260g to 115g; add a 65g aluminum mounting plate on the right rail to reach the 50g target; total added mass: 65g',
            'Add 260g of steel ballast to the right side of the chassis — steel is the densest common ballast material and 260g brings the sides into exact balance; the added mass is acceptable because the robot is already 180g under the 18kg FTC weight limit',
            'Replace the left-side drive motors with lighter variants — switching from 185g goBILDA 5203 motors to 120g REV HD Hex motors on the left side reduces left-side mass by 130g per motor; swapping two motors brings the imbalance from 260g to 0g',
          ],
          correct:
            'Move the Expansion Hub (145g) from the left panel to the right chassis rail — the 145g shift rightward reduces left-side excess from 260g to 115g; add a 65g aluminum mounting plate on the right rail to reach the 50g target; total added mass: 65g',
        },
        service: {
          options: [
            'Relocate the Expansion Hub to the left chassis side panel with the connector face pointing outward — the hub is now accessible from outside the robot without removing any other component; replacement time drops from 12 minutes to under 90 seconds',
            'Add a quick-release bracket that holds the Expansion Hub with two thumb screws — the thumb screws allow hand-tool-free removal in approximately 20 seconds; the hub can then be slid out from behind the arm gearbox in a further 40 seconds',
            'Mount the Expansion Hub on a hinged panel that swings outward when unlatched — the hinged panel provides full access to both the hub and the wiring harness behind it; the hinge adds 35g and requires a custom bracket but eliminates all disassembly steps',
          ],
          correct:
            'Relocate the Expansion Hub to the left chassis side panel with the connector face pointing outward — the hub is now accessible from outside the robot without removing any other component; replacement time drops from 12 minutes to under 90 seconds',
        },
        wiring: {
          options: [
            'Route encoder cables diagonally across the chassis floor from each front motor directly to the Control Hub — the diagonal path reduces each cable from 1,200mm to approximately 520mm; total harness drops from 4,800mm to 2,080mm; strain-relief clips every 80mm protect the diagonal runs',
            'Replace all four encoder cables with wireless encoder modules — wireless encoders eliminate all four cable runs completely; the RF modules add 12g each but the weight cost is offset by removing 4,800mm of cable at approximately 6g per metre',
            'Bundle all four encoder cables into a single braided sleeve routed around the chassis perimeter — a single bundle is easier to manage and replace than four individual cables; the braided sleeve also protects against field debris and cable abrasion',
          ],
          correct:
            'Route encoder cables diagonally across the chassis floor from each front motor directly to the Control Hub — the diagonal path reduces each cable from 1,200mm to approximately 520mm; total harness drops from 4,800mm to 2,080mm; strain-relief clips every 80mm protect the diagonal runs',
        },
        expand: {
          options: [
            'Reserve the rear chassis cross-rail as a designated expansion zone — mark mounting holes, route a 12V power tap and a spare USB encoder port to the zone, and document the reserved area in the robot\'s design file so any new mechanism has a defined home and power source before build begins',
            'Leave the current design as-is and address expansion when the team decides to add the mechanism — designing for hypothetical future mechanisms adds weight and complexity that may never be needed; the team can retrofit a mounting solution when the actual mechanism design is known',
            'Add a full second chassis layer 80mm above the primary chassis — the upper deck provides unlimited mounting area for any future mechanism; the 80mm gap allows wiring to route between layers; the deck adds approximately 400g but the robot is well within the weight limit',
          ],
          correct:
            'Reserve the rear chassis cross-rail as a designated expansion zone — mark mounting holes, route a 12V power tap and a spare USB encoder port to the zone, and document the reserved area in the robot\'s design file so any new mechanism has a defined home and power source before build begins',
        },
      },
      hint:
        'For balance: move an existing component rather than adding mass. ' +
        'For service: the best access is no disassembly required. ' +
        'For wiring: shorter routes are always more reliable. ' +
        'For expandability: reserve space and power before you need them.',
      explanation:
        '**Balance with Hub relocation**: Moving an existing component costs less than adding ballast mass. ' +
        'The Expansion Hub (145g) is large enough to make a meaningful difference. ' +
        'A small mounting plate makes up the remainder. No new mass added for the ballast itself.\n\n' +
        '**Service with side-panel relocation**: Zero-disassembly access is the goal. ' +
        'Quick-release brackets still require reaching behind the gearbox. ' +
        'A hinged panel is creative but adds a custom part — the simplest solution is correct placement from the start.\n\n' +
        '**Wiring with diagonal routing**: Shorter cables have less resistance, less weight, and fewer failure points. ' +
        'The diagonal floor route cuts cable length by more than half. ' +
        'Wireless encoders would work but add cost and RF complexity in an already radio-congested FTC venue.\n\n' +
        '**Expandability with reserved zone**: Planning for expansion costs nothing if done in CAD. ' +
        'A documented mounting zone with pre-routed power means the team can add a mechanism in hours, not days. ' +
        'Designing after the fact always requires compromises.',
    },

    // ── 5. Read-Only — Mission Challenge ──────────────────────────────────
    {
      id:    'c8-ex-5',
      title: 'Mission Challenge — Final Integration Review',
      kind:  'read-only',
      description:
        'Your FTC team is preparing the complete robot for its final design review before manufacturing begins. ' +
        'Review the full integration sign-off report, then complete the Knowledge Check.',
      code:
`// ── FINAL INTEGRATION REVIEW — COMPLETE FTC ROBOT ────────────────────────────
//    Assembly: Full robot (drivetrain + arm + intake + electronics + wiring)
//    Review: Pre-manufacturing integration sign-off (C8)
//    Engineer: Systems Integration (CAD Academy C8)

// ── Integration Decisions Applied (C8) ───────────────────────────────────────
//    [✅] Battery: rear chassis floor (CG shift: 72mm → 18mm forward)
//    [✅] Control Hub: rear panel face-out (USB-C: 8min → 15sec access)
//    [✅] Drive motors: chassis rail pockets, gearboxes outboard
//    [✅] Encoder cables: diagonal floor routing (4,800mm → 2,080mm total)
//    [✅] Arm cables: through hollow pivot shaft — zero sweep-zone contact
//    [✅] Expansion Hub: left side panel face-out (access: 12min → 90sec)
//    [✅] Intake: shifted 80mm forward — battery slide-out now unobstructed
//    [✅] Arm software limit: 130° — 25mm clearance above intake at all times
//    [✅] Side balance: Hub relocated right; 65g plate added (imbalance: 45g ✓)
//    [✅] Expansion zone: rear cross-rail reserved; 12V tap + encoder port routed

// ── Robot Readiness ───────────────────────────────────────────────────────────
//    No mechanism interference at any arm angle:  ████████████  100%
//    CG within tipping margin (18mm ≤ 20mm):      ████████████  100%
//    Side imbalance ≤ 50g (actual 45g):           ████████████  100%
//    Zero cable contact with moving components:   ████████████  100%
//    Robot Readiness:                                           100% ✓

// ── Engineering Score ─────────────────────────────────────────────────────────
//    Battery access ≤ 30 seconds (actual 22sec):  ████████████  100%
//    Control Hub USB-C access ≤ 30 sec (15sec):   ████████████  100%
//    Any motor swap ≤ 5 minutes (actual 4min):    ████████████  100%
//    Expansion Hub access ≤ 3 min (actual 90sec): ████████████  100%
//    Wiring harness ≤ 2,500mm total (2,080mm):    ████████████  100%
//    Engineering Score:                                         100% ✓

// ── Competition Readiness ─────────────────────────────────────────────────────
//    Arm and intake operate simultaneously:        ████████████  100%
//    Robot stable at full arm extension + load:    ████████████  100%
//    Field reset (battery swap) ≤ 60sec:           ████████████  100%
//    Expansion zone ready for week-4 mechanism:    ████████████  100%
//    All systems serviceable without disassembly:  ████████████  100%
//    Competition Readiness:                                     100% ✓

// ── FTC Connection ────────────────────────────────────────────────────────────
//    Successful FTC robots are engineered as complete systems.
//    Excellent teams plan balance, accessibility, wiring, and expandability
//    from the very beginning of the design process — not after the robot is built.
//    A robot that is easy to service wins more matches than one that is not,
//    because every minute saved on repairs is a match your team can play.

// ── ROBOT APPROVED FOR MANUFACTURING ─────────────────────────────────────────
//    Proceed to CAD Academy C9: Design Documentation & Presentation.   ⚡

// CAD Academy C8 complete — proceed to the Knowledge Check.`,
      highlightLines: [],
    },

  ],

  // ── Knowledge Check — 5 Questions ────────────────────────────────────────────
  quiz: [
    {
      question:
        'Why is a low center of gravity critical for an FTC robot with a forward-extending arm?',
      choices: [
        'When the arm extends forward, it shifts the robot\'s CG forward; if the CG moves beyond the contact line of the drive wheels, the robot tips forward; a low initial CG gives more margin before the robot becomes unstable — a higher CG reaches the tipping threshold with less arm extension',
        'A lower CG reduces the robot\'s total mass because heavy components like the battery are positioned close to the ground, where gravity acts most efficiently to minimize their effective weight contribution to the robot\'s total energy state',
        'FTC game rules require that a robot\'s center of gravity remain below 200mm at all times during a match; robots that exceed this height limit must add ballast to pass the pre-match inspection, which adds mass and reduces the robot\'s speed and acceleration',
        'A low CG improves the robot\'s wireless communication performance because the Control Hub antennas are closer to the field surface and experience less signal interference from the elevated metal structures of the playing field perimeter walls',
      ],
      correctIndex: 0,
      explanation:
        'CG height determines tipping margin. ' +
        'When an arm extends forward, it creates a forward moment (torque about the front wheel contact line). ' +
        'If that moment exceeds the restoring moment from the robot\'s rear mass, the robot tips. ' +
        'A lower initial CG — achieved by mounting the battery on the chassis floor — ' +
        'means the forward moment must be larger before tipping occurs. ' +
        'This is why the battery position is the single most important CG decision in robot integration.',
    },
    {
      question:
        'A Control Hub is mounted with its USB-C port facing the inside of the chassis. ' +
        'What is the competition-day consequence, and how should it be corrected?',
      choices: [
        'Connecting a programming laptop for field updates or debugging requires partial disassembly; in a time-pressured competition environment this can consume 8+ minutes, causing missed matches or rushed programming that introduces errors; the fix is to rotate the hub so the port faces outward from the chassis exterior',
        'An inward-facing USB-C port is more likely to collect field debris (foam, dust) that can block the connector; the debris causes intermittent connection failures mid-match when the robot\'s vibration loosens the accumulated material; facing the port inward actually provides better protection',
        'The USB-C port facing inward reduces the Control Hub\'s cooling because the port acts as a ventilation opening; blocking it raises the hub\'s internal temperature and triggers thermal throttling that slows the processor and increases loop times beyond FTC specification',
        'An inward-facing USB-C port is not a design issue because FTC robots only need to be programmed once before the competition begins; any field updates required mid-event are handled wirelessly through the Robot Controller app without a physical USB connection',
      ],
      correctIndex: 0,
      explanation:
        'FTC competitions frequently require field updates — firmware, configuration changes, program corrections. ' +
        'An inaccessible USB-C port turns a 15-second task into an 8-minute disassembly job. ' +
        'Competition schedules are tight; missing a match because of a port orientation is a preventable engineering mistake. ' +
        'The rule is: every connector that might be needed at a competition must be accessible without removing any other component.',
    },
    {
      question:
        'An encoder cable is routed across the arm\'s 160° sweep arc because it is the shortest path. ' +
        'What is the engineering risk and the correct solution?',
      choices: [
        'The cable will chafe against the chassis cross-rail every time the arm passes through that angle; after 15–20 match cycles the insulation wears through, causing an intermittent encoder short that produces incorrect velocity readings and erratic arm behavior; the correct solution is to route cables below the sweep arc or through the hollow pivot shaft',
        'Routing a cable across the sweep arc is acceptable if the cable is braided and rated for 10,000 flex cycles; standard encoder cables meet this specification, so no rerouting is needed; the team should inspect the cable at the end of each competition day and replace it if visible wear appears',
        'The cable crossing the sweep arc creates an electromagnetic interference (EMI) zone; every time the arm motor powers through this angle, the moving cable induces a voltage spike in the encoder signal; shielded cable eliminates this problem without requiring any rerouting',
        'The cable will limit the arm\'s range of motion because the arm cannot swing past the cable attachment point; the arm software must be configured to avoid the cable zone, limiting the effective range to approximately 90° instead of the designed 160°',
      ],
      correctIndex: 0,
      explanation:
        'Mechanical chafe is the primary cable failure mode in FTC robots. ' +
        'A cable that crosses a moving arc is flexed back and forth at the contact point on every cycle. ' +
        'At 15–20 match cycles the insulation fails and the conductor shorts to the chassis. ' +
        'The fix — routing below the sweep arc or through the hollow pivot shaft — ' +
        'eliminates relative motion between the cable and the structure. ' +
        '🔑 A cable that doesn\'t move cannot chafe.',
    },
    {
      question:
        'What does "serviceability" mean in the context of FTC robot integration, ' +
        'and why does it affect competition results directly?',
      choices: [
        'Serviceability is how quickly any component can be inspected, adjusted, or replaced without disassembling other parts; a robot where a bearing swap takes 5 minutes loses one repair opportunity between matches, while a robot that takes 25 minutes loses three matches — serviceability directly determines how many matches the robot can play',
        'Serviceability refers to the robot\'s ability to perform the game\'s service tasks — collecting and delivering game elements — without mechanical failure; a highly serviceable robot has a scoring mechanism that can handle all game piece types without jamming or missing',
        'Serviceability is a judging category in the FTC Engineering Design Award; robots that score highly in serviceability receive advancement credit at regional competitions; it does not affect match outcomes but is important for teams that compete for awards rather than rankings',
        'Serviceability describes the battery life of the REV Slim Battery under competition conditions; a serviceable battery maintains more than 80% of its rated capacity after 30 charge cycles; teams with poor serviceability ratings must replace batteries more frequently between tournaments',
      ],
      correctIndex: 0,
      explanation:
        'FTC competitions have 30 qualification matches with roughly 5–8 minutes between them. ' +
        'Any repair that takes longer than one inter-match interval costs a played match. ' +
        'At a typical 8-team regional event, missing three matches can drop a team from 1st to 5th seed. ' +
        '🔑 Serviceability is not a nice-to-have — it is a direct performance multiplier. ' +
        'Every minute saved on a repair is a minute the robot can be on the field scoring.',
    },
    {
      question:
        'An FTC team designs their robot with no reserved mounting area and no spare power ports. ' +
        'In week 4, they decide to add a second scoring mechanism. ' +
        'What is the likely engineering consequence?',
      choices: [
        'The team must compromise the existing robot layout to fit the new mechanism — they will likely need to relocate components, re-route wiring, and potentially lose the accessibility and CG balance achieved in the original integration; work that was already correct must be redone, costing days of build time',
        'Adding a second mechanism to an unplanned robot is straightforward because FTC chassis systems like goBILDA Strafer have unlimited mounting holes throughout the frame; any new mechanism can be bolted anywhere without affecting existing components',
        'The team should abandon the idea of a second mechanism — FTC game rules limit robots to a maximum of two actuated mechanisms to prevent overly complex designs that could cause field damage; adding a third mechanism would violate this rule',
        'The team should use zip ties and 3D-printed brackets to attach the new mechanism quickly; while not as rigid as designed mounting points, this approach is standard in FTC and does not affect scoring performance because the scoring task itself determines the points earned',
      ],
      correctIndex: 0,
      explanation:
        'Designing for expandability costs nothing in CAD — marking reserved holes, routing a spare power tap, ' +
        'and documenting the expansion zone takes one engineer-hour during integration. ' +
        'Not doing it costs the team days of retrofit work in week 4, ' +
        'potentially compromising the balance and serviceability of the existing design. ' +
        '🔑 The best time to plan for future mechanisms is before any parts are manufactured.',
    },
  ],
};
