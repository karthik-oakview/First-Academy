import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-052 — "Designing an FTC Mechanism" (C7)
// CAD Academy lesson 7 — understand what robot mechanisms are, how they solve
// game challenges, and how to evaluate and optimize a complete FTC arm.
// 100 XP · Mechanism Designer badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_C7: StudioLesson = {
  missionId:  'MSN-052',
  title:      'Designing an FTC Mechanism',
  subtitle:
    'Individual parts are useful — but mechanisms are what win FTC matches. ' +
    'A mechanism is the combination of structural components and moving parts that performs a specific game task. ' +
    'In this lesson you will evaluate, compare, and optimize the complete FTC arm mechanism ' +
    'built across the semester project.',
  xp:            100,
  badge:         'mechanism-designer',
  badgeEmoji:    '🦾',
  badgeLabel:    'Mechanism Designer',
  passThreshold: 4,

  completionMessage:
    'Outstanding work, Engineer! You can now distinguish structural components from robot mechanisms, ' +
    'evaluate competing design concepts using engineering trade-offs, ' +
    'identify common mechanism design problems, and optimize an existing design ' +
    'for reliability, weight, and competition performance. ' +
    'The semester-long FTC arm mechanism has passed its final design review and is ready for robot integration. ' +
    'C8 will bring everything together: integrating your subsystems into a complete FTC robot.',

  exercises: [

    // ── 1. Variable-Match — Mechanism or Structure? ───────────────────────
    {
      id:    'c7-ex-1',
      title: 'Activity 1 — Mechanism or Structure?',
      kind:  'variable-match',
      description:
        'A robot is made of two categories of components: structural components (things that hold the robot together) ' +
        'and mechanisms (things that move and perform game tasks). ' +
        'Match each component to its correct category.',
      variableMatch: {
        pairs: [
          { varId: 'chassis-rail',   varName: 'Chassis Rail',   valueId: 'val-chassis'  },
          { varId: 'arm',            varName: 'Arm',            valueId: 'val-arm'      },
          { varId: 'intake',         varName: 'Intake',         valueId: 'val-intake'   },
          { varId: 'mounting-plate', varName: 'Mounting Plate', valueId: 'val-plate'    },
          { varId: 'claw',           varName: 'Claw',           valueId: 'val-claw'     },
          { varId: 'gearbox',        varName: 'Gearbox',        valueId: 'val-gearbox'  },
        ],
        values: [
          { id: 'val-chassis',  display: 'Structure — rigid frame rail; holds all subsystems in fixed position; never moves during a match' },
          { id: 'val-arm',      display: 'Mechanism — rotates under motor power to lift or reach game elements; performs a game task' },
          { id: 'val-intake',   display: 'Mechanism — spins rollers or belts to collect game pieces from the field; performs a game task' },
          { id: 'val-plate',    display: 'Structure — flat mounting surface; bolts components together in a fixed relationship; does not move' },
          { id: 'val-claw',     display: 'Mechanism — servo-actuated; opens and closes to grip and release game elements; performs a game task' },
          { id: 'val-gearbox',  display: 'Mechanism — internal gears rotate to reduce speed and multiply torque; power transmission stage' },
        ],
      },
      hint:
        'Ask: "Does this component move during a match to perform a game task?" ' +
        'If yes → mechanism. If it only holds other things in place → structure.',
      explanation:
        '**Chassis Rail → Structure**: The rails form the rigid frame of the robot. ' +
        'They do not move — everything else attaches to them. ' +
        'A structure\'s job is to resist forces, not apply them.\n\n' +
        '**Arm → Mechanism**: The arm rotates to lift, reach, or deposit game elements. ' +
        'It moves relative to the chassis, actuated by a motor.\n\n' +
        '**Intake → Mechanism**: An intake rolls, spins, or grips to collect game pieces from the field. ' +
        'It performs a specific game task through motion.\n\n' +
        '**Mounting Plate → Structure**: A plate that bolts components together and holds them in fixed position. ' +
        'No motion, no actuation — purely structural.\n\n' +
        '**Claw → Mechanism**: A claw opens and closes (servo-actuated) to grab and release game elements. ' +
        'It is the end-effector of the arm mechanism.\n\n' +
        '**Gearbox → Mechanism**: A gearbox reduces motor speed and multiplies torque — ' +
        'its internal gears rotate and move relative to the housing. ' +
        'It is the power transmission stage of a drive or arm mechanism.',
    },

    // ── 2. Fill-Blanks — Choosing the Best Design ─────────────────────────
    {
      id:    'c7-ex-2',
      title: 'Activity 2 — Choosing the Best Design',
      kind:  'fill-blanks',
      description:
        'Three arm concepts are presented below. Evaluate the engineering trade-offs ' +
        'and select the best design for a competition FTC robot.',
      codeTemplate:
`// ── FTC ARM DESIGN COMPARISON — THREE CONCEPTS ────────────────────────────────
//    Game task: Lift and deposit a 200g game element at 600mm height.
//    Weight budget: 800g maximum for the entire arm subsystem.
//    Competition requirement: Reliable over 30 qualification matches.

// ── Concept A: Heavy But Strong ───────────────────────────────────────────────
//    Material:     6061 aluminum, 4mm thick throughout
//    Structure:    Double-wall box section arm with welded gussets
//    Mass:         980g (OVER BUDGET by 180g)
//    Deflection:   0.2mm under full load (excellent stiffness)
//    Motor:        435 RPM HD Hex + 40:1 gearbox (large, heavy)
//    Repair time:  25 minutes (welded structure, no bolt-access to bearings)
//    Custom parts: 8 (welded joints, custom flanges)
//    Build time:   12 hours (welding + machining)
//    Trade-off:    Structurally overbuilt for the load; too heavy; hard to repair

// ── Concept B: Lightweight But Flexible ───────────────────────────────────────
//    Material:     Carbon fiber tube, 1mm wall thickness
//    Structure:    Single-tube arm with 3D-printed end fittings
//    Mass:         210g (well under budget)
//    Deflection:   4.1mm under full load (arm visibly flexes during operation)
//    Motor:        435 RPM HD Hex + 20:1 gearbox (moderate)
//    Repair time:  8 minutes (bolted end fittings)
//    Custom parts: 4 (carbon tube cut-to-length, 3D-printed fittings)
//    Build time:   3 hours
//    Trade-off:    Too flexible; 4.1mm deflection causes inconsistent game element
//                  placement — the claw misses the target by 5–8mm at full reach

// ── Concept C: Balanced Design ────────────────────────────────────────────────
//    Material:     6061 aluminum channel (goBILDA), 3mm wall
//    Structure:    Single-channel arm with outboard bearing support both ends
//    Mass:         540g (within budget)
//    Deflection:   0.6mm under full load (well within allowable limit)
//    Motor:        435 RPM HD Hex + 20:1 gearbox
//    Repair time:  4 minutes (all standard catalog components, M3 socket cap)
//    Custom parts: 1 (pivot bracket from C2/C3 — already manufactured)
//    Build time:   2 hours
//    Trade-off:    Good stiffness, within weight budget, fast repair, simple build

// ── Design Selection ──────────────────────────────────────────────────────────
//    Best concept for competition:         %%BLANK_best%%
//
//    Concept A is eliminated because:      %%BLANK_elim_a%%
//
//    Concept B is eliminated because:      %%BLANK_elim_b%%`,
      blanks: {
        best: {
          options: [
            'Concept C — it is within the weight budget, meets the deflection requirement, uses only one custom part, and can be repaired in 4 minutes; it balances all five competition requirements simultaneously',
            'Concept A — the 0.2mm deflection guarantees precise game element placement at full reach; the additional 180g over budget is acceptable because the structural reliability outweighs the weight penalty',
            'Concept B — the 210g mass leaves 590g of budget headroom for other subsystems; adding a second carbon tube in parallel would reduce deflection to acceptable levels without exceeding the weight budget',
          ],
          correct:
            'Concept C — it is within the weight budget, meets the deflection requirement, uses only one custom part, and can be repaired in 4 minutes; it balances all five competition requirements simultaneously',
        },
        elim_a: {
          options: [
            'it exceeds the 800g weight budget by 180g, requires 12 hours to build (unsustainable for the competition schedule), uses 8 custom welded components that cannot be replaced from catalog stock, and takes 25 minutes to repair — three missed matches',
            'the 0.2mm deflection is unnecessarily low for this game task; the arm is over-engineered, which means the team spent time and budget solving a problem that did not need to be solved at that level of precision',
            'welded aluminum construction is not permitted under FTC game manual rules, which require all structural connections to use bolted or press-fit joints so that robots can be safely disassembled by referees if required during a match',
          ],
          correct:
            'it exceeds the 800g weight budget by 180g, requires 12 hours to build (unsustainable for the competition schedule), uses 8 custom welded components that cannot be replaced from catalog stock, and takes 25 minutes to repair — three missed matches',
        },
        elim_b: {
          options: [
            'the 4.1mm deflection under load causes the claw to miss the deposit target by 5–8mm consistently; no amount of programming can compensate for a mechanism that physically deforms by 4mm during the game action it is designed to perform',
            'carbon fiber is more expensive than aluminum and requires specialized cutting tools that most FTC teams do not have in their workshop; the material cost alone makes this concept impractical for a student team with a limited season budget',
            'the 3D-printed end fittings will crack at the carbon tube interface after repeated loading cycles; 3D-printed plastic cannot carry the bending moment at the arm root because FDM layer adhesion is too weak in the direction perpendicular to print layers',
          ],
          correct:
            'the 4.1mm deflection under load causes the claw to miss the deposit target by 5–8mm consistently; no amount of programming can compensate for a mechanism that physically deforms by 4mm during the game action it is designed to perform',
        },
      },
      hint:
        'Check all five requirements: weight budget, deflection limit, repair time, custom part count, and build time. ' +
        'The best design meets all five simultaneously — not just one or two.',
      explanation:
        '**Concept C wins** because it is the only design that satisfies every competition constraint at once: ' +
        'within weight budget, adequate stiffness, fast repair, one custom part, and 2-hour build time.\n\n' +
        '**Concept A fails on weight and repairability**: 180g over budget and 25-minute repair time are both competition-day disasters. ' +
        'Over-engineering a mechanism wastes mass and build time that could be spent on other subsystems.\n\n' +
        '**Concept B fails on stiffness**: 4.1mm deflection is the killer. ' +
        'A claw that misses its target by 5–8mm every cycle does not score points, ' +
        'regardless of how light or how fast to build the arm is.\n\n' +
        '🔑 FTC Principle: The best mechanism is not the strongest or the lightest — ' +
        'it is the one that meets every requirement simultaneously with the least complexity.',
    },

    // ── 3. Read-Only — Identify Design Problems ────────────────────────────
    {
      id:    'c7-ex-3',
      title: 'Activity 3 — Identify Design Problems',
      kind:  'read-only',
      description:
        'A completed arm mechanism design has been reviewed by the team\'s lead engineer. ' +
        'Five potential issues were found. Review the analysis and the resulting scores.',
      code:
`// ── ARM MECHANISM — DESIGN REVIEW FINDINGS ────────────────────────────────────
//    Subsystem: FTC Arm Mechanism (semester project C2–C7)
//    Reviewer: Lead Mechanical Engineer
//    Review type: Pre-manufacturing mechanism audit

// ── Issue 1: Poor Center of Gravity ──────────────────────────────────────────
//    Finding: The arm, when extended to 600mm, shifts the robot's center of
//             gravity 180mm forward of the drive wheels.
//    Risk:    Robot tips forward when lifting 200g game element at full reach.
//             Tips in autonomous → match restart penalty (10 points lost).
//    Severity: HIGH — scoring reliability directly affected.
//
//    Resolution: Add 300g counterweight at rear of chassis.
//                Move battery pack 80mm rearward (already planned for C8).
//                Revised CG shift: 40mm forward — within tipping margin. ✅

// ── Issue 2: Weak Arm Support at Midspan ─────────────────────────────────────
//    Finding: Arm cross-section transitions from 40mm to 20mm at the midspan
//             joint, creating a stress concentration where the arm is bending
//             most during a lift. Calculated safety factor: 1.2 (minimum 2.0).
//    Risk:    Arm bends plastically (permanently deforms) after ~50 lift cycles.
//    Severity: HIGH — mechanism failure before end of tournament.
//
//    Resolution: Replace midspan joint with continuous goBILDA channel —
//                no cross-section reduction. Safety factor rises to 3.4. ✅

// ── Issue 3: Limited Range of Motion ─────────────────────────────────────────
//    Finding: Arm rotation is limited to 110° by a cable harness routed
//             across the pivot axis. The game task requires 135° range.
//    Risk:    Robot cannot reach the high deposit zone in the current layout.
//    Severity: MEDIUM — one scoring zone is unreachable.
//
//    Resolution: Re-route cable harness through hollow pivot shaft.
//                Range of motion increases to 160° — 25° margin above required. ✅

// ── Issue 4: Difficult Maintenance Access ────────────────────────────────────
//    Finding: Pivot bearing retaining bolts are behind the chain assembly.
//             Bearing replacement requires removing 6 components in sequence.
//             Estimated repair time: 22 minutes.
//    Risk:    Bearing failure during event → 22-minute repair → missed matches.
//    Severity: MEDIUM — serviceability risk at competition.
//
//    Resolution: Flip bearing block orientation; retaining bolts now face outboard.
//                Bearing replacement time reduced to 5 minutes. ✅

// ── Issue 5: Motor Operating Near Stall Torque ───────────────────────────────
//    Finding: At full arm extension with 200g game element, motor draws
//             87% of stall current. Sustained operation above 80% stall
//             overheats REV HD Hex Motor within 8–10 match cycles.
//    Risk:    Motor thermal shutdown during match → arm stops mid-cycle.
//    Severity: HIGH — direct scoring loss.
//
//    Resolution: Increase gearbox ratio from 20:1 to 40:1.
//                Motor load drops to 44% of stall — well within thermal limit.
//                Arm speed reduces from 1.8 rad/s to 0.9 rad/s — still within
//                cycle time budget for the game task. ✅

// ── Scores — Post Resolution ──────────────────────────────────────────────────
//    Reliability Score:
//      Structural safety factor ≥ 2.0:     ████████████  100%
//      Motor thermal margin > 50%:          ████████████  100%
//      Bearing access < 10 minutes:         ████████████  100%
//
//    Performance Score:
//      CG within tipping margin:            ████████████  100%
//      Full 135° range of motion achieved:  ████████████  100%
//      Cycle time within game task budget:  ████████████  100%
//
//    All 5 issues resolved — mechanism cleared for Activity 4. ⚡

// Press Continue to begin Activity 4.`,
      highlightLines: [59, 60],
    },

    // ── 4. Fill-Blanks — Optimize the Mechanism ───────────────────────────
    {
      id:    'c7-ex-4',
      title: 'Activity 4 — Optimize the Mechanism',
      kind:  'fill-blanks',
      description:
        'Apply four targeted improvements to the arm mechanism. ' +
        'Select the best engineering decision for each optimization goal.',
      codeTemplate:
`// ── ARM MECHANISM — OPTIMIZATION DECISIONS ────────────────────────────────────
//    Starting point: mechanism cleared from Activity 3 design review
//    Goal: maximize competition reliability before manufacturing sign-off

// ── Optimization 1: Reduce Weight ────────────────────────────────────────────
//    Current mass: 540g (within 800g budget but team wants headroom)
//    Target: reduce arm mass by ~80g without reducing stiffness.
//
//    Best approach: %%BLANK_weight%%

// ── Optimization 2: Strengthen Support ───────────────────────────────────────
//    The pivot bracket carries the full arm + game element load.
//    Safety factor after Activity 3 fix: 3.4 — but the bracket
//    was identified as the single highest-stress component.
//    Team wants redundancy at this critical location.
//
//    Best approach: %%BLANK_strength%%

// ── Optimization 3: Improve Accessibility ────────────────────────────────────
//    Control hub ribbon cable currently passes through a tight 8mm gap
//    between the arm pivot and the chassis rail.
//    Replacing or re-routing the cable requires removing the arm pivot.
//    Estimated access time: 18 minutes.
//
//    Best approach: %%BLANK_access%%

// ── Optimization 4: Improve Balance ──────────────────────────────────────────
//    After adding the 40:1 gearbox (heavier than 20:1), the rear
//    counterweight needs adjustment. Current CG shift: 40mm forward.
//    Target: ≤ 20mm forward shift with arm extended.
//
//    Best approach: %%BLANK_balance%%`,
      blanks: {
        weight: {
          options: [
            'Switch the arm channel from 3mm wall to 2mm wall aluminum — the safety factor drops from 3.4 to 2.2, still above the 2.0 minimum, and the mass reduction is 76g; reserve the remaining budget headroom for end-effector components added in C8',
            'Replace the aluminum goBILDA channel with 3D-printed PETG — the same channel geometry printed in 20% infill weighs approximately 140g less and the arm only lifts 200g game elements which are well within the strength of structural PETG',
            'Remove the outboard bearing block added in C6 — this saves 45g and the single-bearing cantilever arrangement is adequate for 200g loads based on the motor\'s stall torque limit',
          ],
          correct:
            'Switch the arm channel from 3mm wall to 2mm wall aluminum — the safety factor drops from 3.4 to 2.2, still above the 2.0 minimum, and the mass reduction is 76g; reserve the remaining budget headroom for end-effector components added in C8',
        },
        strength: {
          options: [
            'Add a second identical pivot bracket on the opposite side of the arm (mirrored) so both brackets carry half the load each — each bracket now operates at half its previous stress level, and if one bracket cracks, the arm remains functional for the rest of the match',
            'Switch the pivot bracket material from 3mm 6061 aluminum to 3mm 7075 aluminum — 7075 has approximately 70% higher yield strength than 6061, so the existing single bracket now has a safety factor of 5.8 without any geometry changes',
            'Add a cable tie across the pivot joint — a heavy-gauge nylon cable tie can carry several hundred newtons of tensile load and provides a cost-effective backup restraint if the primary pivot bracket fasteners loosen during competition',
          ],
          correct:
            'Add a second identical pivot bracket on the opposite side of the arm (mirrored) so both brackets carry half the load each — each bracket now operates at half its previous stress level, and if one bracket cracks, the arm remains functional for the rest of the match',
        },
        access: {
          options: [
            'Increase the cable passage gap from 8mm to 25mm by notching the chassis rail at that location — the 25mm gap allows the ribbon cable to be removed and replaced without disassembling the arm pivot, reducing access time from 18 minutes to under 2 minutes',
            'Replace the ribbon cable with a wireless communication module between the control hub and the arm sensors — eliminating the physical cable removes the access problem entirely and reduces wiring complexity across the whole mechanism',
            'Add a quick-release clamp to the arm pivot bearing block so the entire arm assembly can be removed in 60 seconds — even though cable replacement still takes 18 minutes, the arm can be reattached quickly after the cable is rerouted',
          ],
          correct:
            'Increase the cable passage gap from 8mm to 25mm by notching the chassis rail at that location — the 25mm gap allows the ribbon cable to be removed and replaced without disassembling the arm pivot, reducing access time from 18 minutes to under 2 minutes',
        },
        balance: {
          options: [
            'Relocate the battery pack 50mm further rearward (total 130mm from original position) — the battery\'s 350g mass at +50mm rearward shift produces a 17.5N·mm countermoment that brings CG shift to 18mm forward, within the 20mm target',
            'Add 120g of lead ballast bolted to the rear chassis cross-rail — lead ballast is the most mass-efficient counterweight material and can be precisely sized to achieve exactly the target CG position without relocating any existing components',
            'Reduce the arm extension length from 600mm to 520mm — shortening the arm moves the lifted game element mass 80mm closer to the pivot, reducing the forward CG shift from 40mm to approximately 18mm without adding any mass to the robot',
          ],
          correct:
            'Relocate the battery pack 50mm further rearward (total 130mm from original position) — the battery\'s 350g mass at +50mm rearward shift produces a 17.5N·mm countermoment that brings CG shift to 18mm forward, within the 20mm target',
        },
      },
      hint:
        'For each optimization, find the approach that achieves the goal without creating a new problem. ' +
        'Reducing wall thickness is safe if the safety factor stays above 2.0. ' +
        'The battery is a large mass that\'s easy to relocate — use it for CG tuning.',
      explanation:
        '**Reduce weight with thinner wall**: Dropping from 3mm to 2mm wall reduces mass by ~76g ' +
        'while the safety factor stays at 2.2 — above the 2.0 minimum. ' +
        '3D-printed PETG would not meet the stiffness requirement. ' +
        'Removing the outboard bearing undoes the C6 fix.\n\n' +
        '**Strengthen with mirrored bracket**: Two brackets at half-load each provides structural redundancy ' +
        '— the mechanism survives a single bracket failure. ' +
        'Material upgrades (7075-T6) are valid but cost more and take longer to source.\n\n' +
        '**Improve cable access with a notch**: A 25mm gap in the chassis rail costs nothing ' +
        'in structural terms (the chassis rail has plenty of section area remaining) ' +
        'and drops access time from 18 to 2 minutes. ' +
        'Wireless solutions add cost and failure modes.\n\n' +
        '**Balance with battery relocation**: The battery is the largest repositionable mass on the robot. ' +
        'Moving it is the simplest and most precise CG adjustment available — no added mass, no geometry changes.',
    },

    // ── 5. Read-Only — Mission Challenge ──────────────────────────────────
    {
      id:    'c7-ex-5',
      title: 'Mission Challenge — Final Design Review',
      kind:  'read-only',
      description:
        'Your FTC team has one final design review before the arm mechanism goes to manufacturing. ' +
        'Review the complete sign-off report — all optimizations applied — then complete the Knowledge Check.',
      code:
`// ── FINAL DESIGN REVIEW — FTC ARM MECHANISM ──────────────────────────────────
//    Subsystem: Complete FTC Arm Mechanism
//    Review: Pre-manufacturing final sign-off (C7)
//    Engineer: Lead Mechanical (CAD Academy C7)

// ── Design Decisions Applied (C7) ────────────────────────────────────────────
//    [✅] Wall thickness: 3mm → 2mm (saves 76g; SF maintained at 2.2)
//    [✅] Mirrored pivot bracket added (dual-bracket redundancy)
//    [✅] Cable passage gap increased to 25mm (access: 18min → 2min)
//    [✅] Battery relocated 130mm rearward (CG shift: 40mm → 18mm forward)
//    [✅] Gearbox: 20:1 → 40:1 (motor load: 87% → 44% of stall)
//    [✅] Continuous channel arm (safety factor: 1.2 → 3.4 → 2.2 after thinning)
//    [✅] Cable re-routed through pivot shaft (range: 110° → 160°)
//    [✅] Bearing blocks flipped outboard (bearing repair: 22min → 5min)

// ── Design Score ──────────────────────────────────────────────────────────────
//    Mechanism function (lifts 200g to 600mm):    ████████████  100%
//    Weight within 800g budget (final: 618g):     ████████████  100%
//    Single custom part (pivot bracket only):     ████████████  100%
//    Standard catalog components throughout:      ████████████  100%
//    Simplicity (no unnecessary complexity):      ████████████  100%
//    Design Score:                                              100% ✓

// ── Manufacturing Readiness ────────────────────────────────────────────────────
//    All wall thicknesses ≥ 2mm (metal):          ████████████  100%
//    No CNC operations required:                  ████████████  100%
//    All fasteners M3 socket cap (one hex key):   ████████████  100%
//    Build time estimate: 2.5 hours:              ████████████  100%
//    All components from vendor catalogs:         ████████████  100%
//    Manufacturing Readiness:                                   100% ✓

// ── Competition Readiness ─────────────────────────────────────────────────────
//    Structural safety factor ≥ 2.0 (actual 2.2): ████████████  100%
//    Motor thermal load < 50% stall (actual 44%):  ████████████  100%
//    Full range of motion (160° ≥ 135° required):  ████████████  100%
//    CG within tipping margin (18mm ≤ 20mm limit): ████████████  100%
//    Fastest repair (bearing swap): 5 minutes:     ████████████  100%
//    Motor swap time: 3 minutes:                   ████████████  100%
//    Competition Readiness:                                     100% ✓

// ── FTC Connection ────────────────────────────────────────────────────────────
//    Successful FTC mechanisms are simple, reliable, easy to repair,
//    and specifically designed for the current season's game challenge.
//    The best mechanism is not the most complicated —
//    it is the one that performs consistently across 30 qualification matches.
//
//    This arm mechanism:
//      • Uses 1 custom part     → fast to build, easy to replace
//      • Scores on every cycle  → 0.6mm deflection, 160° range, 18mm CG margin
//      • Survives the event     → dual brackets, 44% motor load, 5-min bearing swap
//      • Ready for integration  → C8 will attach drivetrain, claw, and controls

// ── MECHANISM APPROVED FOR MANUFACTURING ─────────────────────────────────────
//    Proceed to CAD Academy C8: Full Robot Integration.     ⚡

// CAD Academy C7 complete — proceed to the Knowledge Check.`,
      highlightLines: [54],
    },

  ],

  // ── Knowledge Check — 5 Questions ────────────────────────────────────────────
  quiz: [
    {
      question:
        'What is the key difference between a structural component and a robot mechanism in FTC?',
      choices: [
        'A structural component holds the robot together without moving; a mechanism moves during a match to perform a specific game task such as lifting, intaking, or gripping — both are necessary, but they serve entirely different engineering functions',
        'Structural components are made of metal while mechanisms are made of plastic and rubber; the material determines the category because metal is rigid and cannot produce motion while plastic can flex and deform to perform game tasks',
        'Mechanisms are only the parts directly controlled by the drive team via the game pad; structural components include everything else on the robot that is not directly operated by the drivers during a match',
        'Structural components are purchased from vendors like REV and goBILDA while mechanisms are custom-designed by the team; the manufacturing source determines whether a component is classified as structural or as a mechanism',
      ],
      correctIndex: 0,
      explanation:
        'The defining distinction is motion and function. ' +
        'A chassis rail is structural — it resists forces and holds everything in position. ' +
        'An arm is a mechanism — it moves to accomplish the game task. ' +
        'Gearboxes are mechanisms because their internal components rotate. ' +
        'Mounting plates are structural because they only hold other components in a fixed relationship. ' +
        'Material and manufacturer are irrelevant to this classification.',
    },
    {
      question:
        'An FTC arm mechanism deflects 4.1mm at full extension under the weight of a game element. ' +
        'The claw misses the deposit target by 5–8mm on every cycle. ' +
        'Which engineering response best addresses this problem?',
      choices: [
        'Increase the arm\'s cross-sectional stiffness — switch to a stiffer arm profile (larger channel, thicker wall, or box section) so deflection drops below 1mm; software calibration cannot compensate for a mechanism that physically deforms 4mm from its commanded position',
        'Add a vision correction loop in the robot software — have the camera detect the deposit target and apply a real-time correction to the arm angle; software compensation can eliminate placement errors caused by mechanical deflection',
        'Reduce the arm extension length until deflection at the claw tip drops below 1mm — even if the shorter arm cannot reach the high deposit zone, reliability at a lower zone scores more points than consistent misses at the high zone',
        'Replace the motor gearbox with a higher reduction ratio — more torque at the output shaft resists the bending load that causes deflection, stiffening the mechanism without changing any structural components',
      ],
      correctIndex: 0,
      explanation:
        'Mechanical stiffness is a structural property — it must be solved structurally. ' +
        'A 4.1mm deflection means the arm physically bends 4.1mm from where the motor commands it to go. ' +
        'Software cannot command the arm to a position the structure cannot hold. ' +
        'Stiffness depends on material modulus and cross-sectional geometry (second moment of area I). ' +
        'A larger channel or thicker wall dramatically increases I, reducing deflection. ' +
        'Torque at the gearbox resists the static weight but does not change the arm\'s elastic deflection under load.',
    },
    {
      question:
        'An FTC robot tips forward when the arm is extended and lifting a game element. ' +
        'Which design approach most directly solves the tipping problem?',
      choices: [
        'Shift mass rearward — move the battery, control hub, or add a counterweight behind the drive wheels so the robot\'s center of gravity stays within the wheelbase even with the arm extended and loaded',
        'Reduce the game element mass — design an intake that picks up lighter game elements first; a lighter payload reduces the forward torque moment and may bring the CG within the tipping margin without any structural changes',
        'Add a longer wheelbase — extending the chassis forward with an additional cross-rail increases the forward tipping threshold distance, allowing the same CG shift to remain within the margin',
        'Increase the arm motor reduction ratio — a higher gearbox ratio slows the arm and reduces the angular acceleration, which decreases the dynamic tip-forward moment during the lift cycle',
      ],
      correctIndex: 0,
      explanation:
        'Tipping occurs when the robot\'s center of gravity moves beyond the contact line of the drive wheels. ' +
        'The fundamental fix is to shift CG rearward — either by moving existing mass (battery relocation is ideal ' +
        'because the battery is large and repositionable) or adding counterweight. ' +
        'A longer wheelbase moves the tipping threshold forward, which also helps, ' +
        'but it adds mass and complexity. ' +
        'Reducing game element mass is not under the team\'s control. ' +
        'Motor reduction affects speed and torque, not static equilibrium.',
    },
    {
      question:
        'A motor operating at 87% of its stall current during normal mechanism operation is a reliability concern. ' +
        'What is the risk, and how is it addressed by changing the gearbox reduction ratio?',
      choices: [
        'Operating near stall current causes the motor to generate excess heat; sustained operation above ~80% stall overheats the motor windings within 8–10 match cycles, causing thermal shutdown mid-match; increasing the gearbox reduction ratio allows the motor to produce the same output torque at a lower fraction of stall current, reducing heat generation',
        'Operating at 87% stall current draws more power from the robot battery, reducing battery life and potentially causing a low-voltage brownout that resets the control hub mid-match; a higher gearbox ratio reduces the motor\'s current draw and extends battery runtime across the full match',
        'A motor at 87% stall has nearly zero rotational speed, meaning the mechanism moves extremely slowly; a higher gearbox reduction ratio increases output torque but also increases output shaft speed, solving both the thermal and speed problems simultaneously',
        'Operating near stall causes the motor\'s back-EMF to drop to zero, which removes the internal voltage regulation normally present during normal running; increasing gearbox reduction prevents the motor from reaching stall by ensuring the output torque never exceeds the load requirement',
      ],
      correctIndex: 0,
      explanation:
        'DC motors generate heat proportional to I²R — current squared times winding resistance. ' +
        'At 87% stall current, the motor is generating nearly 75% of its maximum possible heat output. ' +
        'REV HD Hex Motors have a thermal protection that shuts them down when the winding temperature exceeds ~80°C. ' +
        'Increasing the gearbox ratio (20:1 → 40:1) means the motor delivers twice the output torque at half the speed. ' +
        'For the same output torque requirement, the motor now operates at ~44% stall — ' +
        'the current (and heat) drops to roughly half, well below the thermal limit.',
    },
    {
      question:
        'Why do the most successful FTC teams typically build mechanisms with fewer custom parts ' +
        'and simpler designs, rather than the most technically sophisticated mechanisms possible?',
      choices: [
        'Competition success requires consistent performance across 30+ qualification matches — a simple mechanism with standard catalog components can be repaired in minutes if it fails; a complex mechanism with custom parts may take hours to fix, causing missed matches that cost more points than any performance advantage the complexity provided',
        'FTC game design ensures that simple mechanisms always outscore complex ones because the game tasks are specifically calibrated to reward reliable execution of basic motions over complex multi-step scoring sequences that sophisticated mechanisms are built to perform',
        'Simpler mechanisms score higher in the Engineering Design Award judging criteria, and championship teams prioritize design awards because they carry more advancement credit than winning qualification matches at the regional level',
        'Complex mechanisms are not permitted under FTC robot construction rules, which limit each robot to a maximum of three actuated mechanisms to ensure fair competition across teams with different engineering resources and manufacturing capabilities',
      ],
      correctIndex: 0,
      explanation:
        'The 30-match competition schedule is the key constraint. ' +
        'A robot that scores 80% of maximum points on every match outperforms a robot that scores 100% ' +
        'on 20 matches but misses 10 due to failures. ' +
        'Custom parts are difficult to replace quickly — if a custom bracket breaks mid-event, ' +
        'the team needs access to a machine shop. ' +
        'A standard goBILDA bracket can be replaced from the team\'s spare parts bin in 4 minutes. ' +
        '🔑 Simplicity is not a limitation — it is a deliberate engineering strategy that championship teams apply.',
    },
  ],
};
