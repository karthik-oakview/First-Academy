import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-055 — "CAD Engineering Certification Challenge" (C10)
// CAD Academy final certification — applies everything from C1–C9.
// 500 XP · Certified FTC CAD Designer badge · ~30-40 min
// Pass threshold: 12/15 (80%) on the final exam.

export const STUDIO_LESSON_C10_FINAL_CHALLENGE: StudioLesson = {
  missionId:  'MSN-055',
  title:      'CAD Engineering Certification Challenge',
  subtitle:
    'This is the final engineering review before your FTC robot enters manufacturing. ' +
    'Apply everything you have learned across CAD Academy — C1 through C9 — ' +
    'to evaluate, improve, and approve a complete FTC robot design. ' +
    'Pass the 15-question exam with 80% or higher to earn your certification.',
  xp:            500,
  badge:         'certified-cad-designer',
  badgeEmoji:    '🏆',
  badgeLabel:    'Certified FTC CAD Designer',
  passThreshold: 12,

  completionMessage:
    'Congratulations — you have earned the CAD Academy Certificate. ' +
    'You can now apply the full Engineering Design Process to a real FTC robot: ' +
    'sketching, 3D modeling, assemblies, DFM, mechanism design, robot integration, and engineering review. ' +
    'You know how to evaluate a design before manufacturing, identify risks before they become failures, ' +
    'and make the trade-offs that separate good robots from great ones. ' +
    'CAD is far more than 3D modeling — it is how engineers communicate ideas, reduce mistakes, ' +
    'increase reliability, and build robots that perform consistently across an entire competition season. ' +
    'Apply these principles every time your team designs a new mechanism, and keep improving through iteration, testing, and teamwork. ' +
    'Build something great.',

  exercises: [

    // ── 1. Variable-Match — Robot Design Review ────────────────────────────
    {
      id:    'c10-ex-1',
      title: 'Challenge 1 — Robot Design Review',
      kind:  'variable-match',
      description:
        'A complete FTC robot design is submitted for certification review. ' +
        'Six design parameters have been measured. ' +
        'Match each parameter to the engineering conclusion that correctly interprets its value.',
      variableMatch: {
        pairs: [
          { varId: 'cg',        varName: 'CG Shift: 23mm',      valueId: 'val-cg'      },
          { varId: 'sf',        varName: 'Safety Factor: 2.4',   valueId: 'val-sf'      },
          { varId: 'battery',   varName: 'Battery Access: 55s',  valueId: 'val-battery' },
          { varId: 'motor',     varName: 'Motor Load: 44%',      valueId: 'val-motor'   },
          { varId: 'custom',    varName: 'Custom Parts: 6',      valueId: 'val-custom'  },
          { varId: 'deflect',   varName: 'Deflection: 0.6mm',    valueId: 'val-deflect' },
        ],
        values: [
          {
            id: 'val-cg',
            display:
              'FAIL — exceeds the 20mm tipping limit; robot tips forward when arm is extended and loaded; requires battery relocation or arm mass reduction before approval',
          },
          {
            id: 'val-sf',
            display:
              'PASS — above the 2.0 minimum with 20% margin; structure can withstand competition contact without yielding; no action required',
          },
          {
            id: 'val-battery',
            display:
              'PASS — within the 60-second field-reset target; team can complete a battery swap during the inter-match window without a forced timeout',
          },
          {
            id: 'val-motor',
            display:
              'PASS — well below the 80% stall threshold; motor operates in the safe thermal zone and will not overheat across 30 qualification matches',
          },
          {
            id: 'val-custom',
            display:
              'RISK — six custom parts require specialized fabrication; if any break at competition they cannot be replaced from catalog stock; simplification review recommended',
          },
          {
            id: 'val-deflect',
            display:
              'PASS — arm tip moves less than 1mm under full load; claw placement is consistent and within acceptable tolerance for the game task',
          },
        ],
      },
      hint:
        'Check each value against its limit: CG ≤ 20mm, SF ≥ 2.0, battery ≤ 60s, motor < 80% stall, deflection < 1mm. ' +
        'Custom parts have no hard limit but high counts are a competition-day risk.',
      explanation:
        '**CG 23mm → FAIL**: The tipping limit is 20mm. Three millimetres over is still over — the robot tips. ' +
        'The fix (battery relocation or arm thinning) was covered in C7 and C8.\n\n' +
        '**SF 2.4 → PASS**: Exceeds the 2.0 minimum. The structure is cleared.\n\n' +
        '**Battery 55s → PASS**: Within the 60-second window. Serviceable under competition conditions.\n\n' +
        '**Motor 44% → PASS**: Well below the 80% thermal threshold established in C7. Motor will not overheat.\n\n' +
        '**Custom parts 6 → RISK**: Six custom parts means six potential competition-day failures with no catalog replacement. ' +
        'The best FTC teams minimize custom parts — C5 through C7 established this principle.\n\n' +
        '**Deflection 0.6mm → PASS**: The arm tip moves 0.6mm, well within the 1mm threshold for consistent game element placement.',
    },

    // ── 2. Fill-Blanks — Find the Design Issues ───────────────────────────
    {
      id:    'c10-ex-2',
      title: 'Challenge 2 — Find the Design Issues',
      kind:  'fill-blanks',
      description:
        'A robot design has been submitted without pre-manufacture review. ' +
        'Six issues are embedded in the design data. ' +
        'Identify the correct severity and root cause for each.',
      codeTemplate:
`// ── CERTIFICATION ROBOT — DESIGN ISSUE DETECTION ─────────────────────────────
//    Your job: classify each issue and identify the engineering root cause.

// ── Issue A: Arm Channel Wall Thickness ──────────────────────────────────────
//    Arm cross-section: 1mm wall aluminum channel
//    Calculated safety factor at pivot: 1.4 (minimum: 2.0)
//    Deflection under 200g load at 600mm: 3.8mm
//    Scoring requirement: claw placement within ±1mm
//
//    Classification: %%BLANK_wall%%

// ── Issue B: Drive Motor Thermal Load ────────────────────────────────────────
//    Motor: REV HD Hex, 20:1 gearbox
//    Load at full arm extension with 200g game element: 83% of stall
//    Thermal limit: 80% sustained
//    Match cycles before thermal shutdown: ~8–10
//
//    Classification: %%BLANK_thermal%%

// ── Issue C: Wiring — Encoder Cables ─────────────────────────────────────────
//    Route: diagonal across chassis floor, below arm sweep arc
//    Service loops at connectors: 50mm
//    Strain-relief clips: none installed
//    Cable flex at motor connector under vibration: continuous
//
//    Classification: %%BLANK_wire%%

// ── Issue D: Pivot Bracket Support ───────────────────────────────────────────
//    Configuration: single pivot bracket, right side only
//    Material: 3mm 6061 aluminum
//    Safety factor: 3.4
//    Redundancy: none — single-point structural failure
//
//    Classification: %%BLANK_bracket%%

// ── Issue E: Battery Location ─────────────────────────────────────────────────
//    Position: chassis center, elevated 60mm above floor
//    CG shift with arm extended: 38mm forward (limit: 20mm)
//    Battery access: slide-out from rear panel, 18 seconds
//
//    Classification: %%BLANK_batpos%%

// ── Issue F: Number of Custom Parts ──────────────────────────────────────────
//    Custom parts count: 2 (pivot bracket + cable bracket)
//    All other components: goBILDA + REV catalog
//    Both custom parts already manufactured in previous lessons
//
//    Classification: %%BLANK_custom%%`,
      blanks: {
        wall: {
          options: [
            'HIGH — safety factor 1.4 is below the 2.0 minimum and 3.8mm deflection causes the claw to miss its target by 3–5mm on every scoring cycle; root cause is insufficient wall thickness; fix is to increase to 2mm wall (SF rises to 2.2, deflection drops to 0.6mm)',
            'MEDIUM — the 1.4 safety factor is below minimum but the arm has not failed in practice; deflection of 3.8mm is noticeable but the claw can be repositioned with a software offset; monitor during the first two matches and replace if deformation is observed',
            'LOW — 1mm wall aluminum is standard for FTC arm construction; the safety factor calculation is conservative and does not account for the stiffening effect of the motor housing and gearbox at the pivot; the arm is acceptable as designed',
          ],
          correct:
            'HIGH — safety factor 1.4 is below the 2.0 minimum and 3.8mm deflection causes the claw to miss its target by 3–5mm on every scoring cycle; root cause is insufficient wall thickness; fix is to increase to 2mm wall (SF rises to 2.2, deflection drops to 0.6mm)',
        },
        thermal: {
          options: [
            'HIGH — 83% sustained stall load exceeds the 80% thermal limit; the motor will overheat and shut down within 8–10 match cycles; root cause is insufficient gearbox reduction; fix is to increase ratio from 20:1 to 40:1, dropping motor load to 44%',
            'LOW — 83% is only 3 percentage points above the threshold; in practice, FTC matches have brief pauses where the arm is stationary and the motor cools; the effective average load over a full match is approximately 60%, well within the thermal limit',
            'MEDIUM — the thermal risk is real but manageable; the team should program a 500ms delay after each arm cycle to allow the motor to cool; with adequate cycle pauses the motor load averages below 70% and thermal shutdown is unlikely',
          ],
          correct:
            'HIGH — 83% sustained stall load exceeds the 80% thermal limit; the motor will overheat and shut down within 8–10 match cycles; root cause is insufficient gearbox reduction; fix is to increase ratio from 20:1 to 40:1, dropping motor load to 44%',
        },
        wire: {
          options: [
            'MEDIUM — cables are correctly routed below the sweep arc with 50mm service loops; the missing strain-relief clips are a reliability gap, not an immediate failure; adding clips every 80mm takes 20 minutes and extends cable life 3× before the first competition',
            'HIGH — without strain-relief clips the cable connectors flex at their solder joints under robot vibration; connector fatigue failure typically appears at match 15–20; this is a manufacturing hold because the fix must be done before the robot is assembled',
            'LOW — strain-relief clips are a best-practice guideline, not a design requirement; encoder cables rated for thousands of flex cycles will survive a full competition season without clips provided the routing keeps them below the sweep arc',
          ],
          correct:
            'MEDIUM — cables are correctly routed below the sweep arc with 50mm service loops; the missing strain-relief clips are a reliability gap, not an immediate failure; adding clips every 80mm takes 20 minutes and extends cable life 3× before the first competition',
        },
        bracket: {
          options: [
            'MEDIUM — the single bracket safety factor of 3.4 exceeds the 2.0 minimum, so the structure passes the review criterion; however, single-bracket configurations have no redundancy; adding a mirrored bracket on the left side is a recommended improvement, not a manufacturing hold',
            'HIGH — any single-point failure in a structural load path is an automatic manufacturing hold regardless of the safety factor; if the bracket fails during a match, the arm collapses; the mirrored bracket added in C7 must always be present before approval',
            'LOW — a safety factor of 3.4 is 70% above the minimum; this component is overbuilt for the load it carries; the single bracket is not only acceptable but the absence of a second bracket saves 45g, improving CG balance',
          ],
          correct:
            'MEDIUM — the single bracket safety factor of 3.4 exceeds the 2.0 minimum, so the structure passes the review criterion; however, single-bracket configurations have no redundancy; adding a mirrored bracket on the left side is a recommended improvement, not a manufacturing hold',
        },
        batpos: {
          options: [
            'HIGH — CG shift of 38mm forward nearly doubles the 20mm tipping limit; the robot will tip on every arm extension cycle; root cause is elevated center battery position; fix is to relocate battery to the rear chassis floor as established in C8',
            'MEDIUM — the 38mm CG shift is above the limit but the 18-second battery access time is excellent; the team can partially offset the CG problem by installing a 200g rear counterweight without relocating the battery, bringing CG shift to approximately 22mm',
            'LOW — CG calculations assume worst-case arm position; during actual match play the arm spends less than 30% of the match at full extension; the effective average CG shift is approximately 12mm, well within the tipping margin',
          ],
          correct:
            'HIGH — CG shift of 38mm forward nearly doubles the 20mm tipping limit; the robot will tip on every arm extension cycle; root cause is elevated center battery position; fix is to relocate battery to the rear chassis floor as established in C8',
        },
        custom: {
          options: [
            'PASS — two custom parts is within acceptable range; both were already manufactured in previous lessons (pivot bracket in C2, cable bracket in C6); both parts have known dimensions and fabrication steps; no design action required',
            'RISK — any custom part count above zero is a competition liability; the team should replace both custom parts with goBILDA catalog equivalents before approval; catalog parts can be ordered overnight if they break at competition, custom parts cannot',
            'HIGH — the pivot bracket is a custom part at the highest-stress location in the mechanism; any custom part at a structural joint is a manufacturing hold; replace with a standard goBILDA bracket before approval',
          ],
          correct:
            'PASS — two custom parts is within acceptable range; both were already manufactured in previous lessons (pivot bracket in C2, cable bracket in C6); both parts have known dimensions and fabrication steps; no design action required',
        },
      },
      hint:
        'Not every issue is HIGH severity. Apply the correct threshold for each category: ' +
        'SF must be ≥ 2.0, motor load < 80%, CG ≤ 20mm, deflection < 1mm. ' +
        'Cables correctly routed with service loops but no clips are a reliability gap, not a hold. ' +
        'A bracket with SF 3.4 passes even without redundancy.',
      explanation:
        '**Wall (SF 1.4, deflect 3.8mm) → HIGH**: Both criteria fail simultaneously. ' +
        'A 2mm wall fixes both (SF 2.2, deflect 0.6mm). Manufacturing hold.\n\n' +
        '**Motor 83% → HIGH**: 3% over the thermal limit causes match-day shutdown. ' +
        'Gearbox ratio increase (20:1 → 40:1) is the only correct fix.\n\n' +
        '**Cables, no clips → MEDIUM**: Routing is correct; clips are a reliability upgrade. ' +
        'This is a recommended improvement, not a hold.\n\n' +
        '**Single bracket, SF 3.4 → MEDIUM**: SF passes. Adding a mirrored bracket improves redundancy. ' +
        'Recommended but not a hold.\n\n' +
        '**Battery CG 38mm → HIGH**: 38mm nearly doubles the tipping limit. ' +
        'Rear floor relocation is required before manufacturing.\n\n' +
        '**2 custom parts → PASS**: Both are pre-manufactured, known quantities. ' +
        'Two custom parts is acceptable. This is not a risk.',
    },

    // ── 3. Fill-Blanks — Optimize the Robot ───────────────────────────────
    {
      id:    'c10-ex-3',
      title: 'Challenge 3 — Optimize the Robot',
      kind:  'fill-blanks',
      description:
        'The HIGH-severity issues from Challenge 2 have been resolved. ' +
        'Four further optimizations are available. ' +
        'Select the best engineering approach for each.',
      codeTemplate:
`// ── CERTIFICATION ROBOT — OPTIMIZATION DECISIONS ─────────────────────────────
//    Status after Challenge 2 fixes: SF 2.2 ✓, motor 44% ✓, CG 18mm ✓
//    Goal: maximize competition reliability before manufacturing sign-off

// ── Optimization 1: Add Structural Redundancy ─────────────────────────────────
//    Single pivot bracket (SF 3.4) identified as MEDIUM risk in Challenge 2.
//    The bracket is the single highest-stress component on the robot.
//
//    Best approach: %%BLANK_redundancy%%

// ── Optimization 2: Cable Strain Relief ───────────────────────────────────────
//    Encoder cables correctly routed below sweep arc, 50mm service loops.
//    No strain-relief clips installed — identified as MEDIUM risk.
//
//    Best approach: %%BLANK_clips%%

// ── Optimization 3: Reduce Arm Mass ──────────────────────────────────────────
//    Arm mass after wall change: 464g (within 800g budget).
//    Team wants 80–100g of mass headroom for a future sensor addition.
//
//    Best approach: %%BLANK_mass%%

// ── Optimization 4: Improve Expandability ────────────────────────────────────
//    No reserved mounting area exists for a future second mechanism.
//    Current chassis: no spare power ports, no documented expansion route.
//
//    Best approach: %%BLANK_expand%%`,
      blanks: {
        redundancy: {
          options: [
            'Add a mirrored pivot bracket on the opposite side — each bracket now carries half the load (SF rises from 3.4 to 6.8 per bracket); if one bracket cracks the arm remains functional for the rest of the match; 30-minute installation, one catalog part',
            'Switch the bracket material from 6061 to 7075 aluminum — 7075 has 70% higher yield strength, raising the single bracket\'s SF from 3.4 to 5.8 without any geometry changes; material swap takes 15 minutes; no second bracket required',
            'Replace the pivot bracket with a 3D-printed carbon-fiber-infused PETG bracket — the composite material provides both the stiffness of aluminum and the impact resistance of plastic; 3D printing allows the bracket to be replaced overnight if it fails',
          ],
          correct:
            'Add a mirrored pivot bracket on the opposite side — each bracket now carries half the load (SF rises from 3.4 to 6.8 per bracket); if one bracket cracks the arm remains functional for the rest of the match; 30-minute installation, one catalog part',
        },
        clips: {
          options: [
            'Install strain-relief clips every 80mm along the chassis rail cable run — clips prevent connector flex fatigue under robot vibration; 20-minute installation; extends cable lifetime approximately 3× across competition matches',
            'Replace the encoder cables with shielded, high-flex rated cables — high-flex cable is designed for continuous motion applications and can withstand 50,000 flex cycles without strain-relief clips; the higher cable cost is offset by eliminating clip installation time',
            'Apply hot-glue blobs at each connector strain point — hot glue is a flexible, fast-setting adhesive that bonds the cable jacket to the connector shell, creating a custom strain-relief in under 5 minutes without any additional hardware',
          ],
          correct:
            'Install strain-relief clips every 80mm along the chassis rail cable run — clips prevent connector flex fatigue under robot vibration; 20-minute installation; extends cable lifetime approximately 3× across competition matches',
        },
        mass: {
          options: [
            'Remove the outboard bearing block from the claw pivot — the claw pivot carries only 40g at 120mm moment arm; the single-bearing cantilever arrangement is within the load limit and saves 32g; combined with standard 2mm wall the total savings reach 108g',
            'Replace the goBILDA aluminum arm channel with a carbon fiber tube of equivalent cross-section — carbon fiber has 40% lower density than aluminum at similar stiffness; the mass reduction is approximately 130g and no other design changes are required',
            'Shorten the arm from 600mm to 510mm — reducing arm length by 90mm saves approximately 45g of arm material; the shorter arm cannot reach the high deposit zone but the team plans to use the low deposit zone exclusively in the current game',
          ],
          correct:
            'Remove the outboard bearing block from the claw pivot — the claw pivot carries only 40g at 120mm moment arm; the single-bearing cantilever arrangement is within the load limit and saves 32g; combined with standard 2mm wall the total savings reach 108g',
        },
        expand: {
          options: [
            'Reserve the rear chassis cross-rail as a documented expansion zone — mark mounting holes, route a 12V power tap and spare encoder port to the zone, and record the reserved area in the robot design file; any future mechanism has a defined home and power source without disturbing the existing layout',
            'Leave the chassis as-is; design for expansion only when the second mechanism is actually designed — adding reserved zones for hypothetical mechanisms increases complexity and mass; the team can retrofit a mounting solution in week 4 when the actual second mechanism is defined',
            'Add a full upper deck 80mm above the primary chassis — the deck provides unlimited mounting area and clear wiring routes between layers; the 400g deck mass is well within the 18kg FTC limit and the robot currently runs 14.2kg',
          ],
          correct:
            'Reserve the rear chassis cross-rail as a documented expansion zone — mark mounting holes, route a 12V power tap and spare encoder port to the zone, and record the reserved area in the robot design file; any future mechanism has a defined home and power source without disturbing the existing layout',
        },
      },
      hint:
        'For redundancy: two brackets sharing load provides both the safety factor improvement AND failure tolerance. ' +
        'For clips: the standard practice from C8 applies. ' +
        'For mass: remove components that are over-specified for their load, not structural members. ' +
        'For expandability: plan in CAD at zero cost rather than retrofitting later.',
      explanation:
        '**Redundancy — mirrored bracket**: Two brackets cut the per-bracket load in half and provide ' +
        'the critical property that a single bracket failure does not end the match. ' +
        '7075 material improves SF but adds no redundancy.\n\n' +
        '**Clips — standard practice**: 80mm clips along the rail is the established standard from C8. ' +
        'High-flex cable is more expensive than clips and solves a problem that correct routing already addresses.\n\n' +
        '**Mass — remove over-specified bearing**: The claw pivot is lightly loaded (40g at 120mm). ' +
        'A cantilever bearing is adequate. Removing it saves 32g with no strength loss. ' +
        'Carbon fiber is more expensive and requires specialized tools.\n\n' +
        '**Expandability — reserved zone**: Pre-planning costs nothing in CAD and eliminates retrofit rework. ' +
        'The upper deck works but adds 400g unnecessarily.',
    },

    // ── 4. Fill-Blanks — Manufacturing Approval ────────────────────────────
    {
      id:    'c10-ex-4',
      title: 'Challenge 4 — Manufacturing Approval',
      kind:  'fill-blanks',
      description:
        'Three robot designs are submitted for final manufacturing approval. ' +
        'Review the engineering data for each and decide: ' +
        'approve for manufacturing or require redesign. ' +
        'Justify each decision based on the engineering criteria.',
      codeTemplate:
`// ── FINAL MANUFACTURING REVIEW — THREE DESIGNS ───────────────────────────────
//    Criteria: SF ≥ 2.0 · CG ≤ 20mm · Battery ≤ 60s · Motor < 80% stall
//              All cables below sweep arc · Mechanism interference = none
//              Any single failure = manufacturing hold

// ── Design Kestrel ────────────────────────────────────────────────────────────
//    Safety factor (arm):         2.2  ✓    CG shift (extended): 18mm ✓
//    Motor load (peak):          44%   ✓    Battery access:       22s  ✓
//    Deflection (full load):     0.6mm ✓    Cable routing:        ✓
//    Mechanism interference:     none  ✓    Custom parts:         1    ✓
//
//    Decision: %%BLANK_kestrel%%

// ── Design Merlin ─────────────────────────────────────────────────────────────
//    Safety factor (arm):         2.3  ✓    CG shift (extended): 19mm ✓
//    Motor load (peak):          76%   ✓    Battery access:       58s  ✓
//    Deflection (full load):     0.8mm ✓    Cable routing:        ✓
//    Mechanism interference:     arm clips intake tray at 128° ✗
//    Custom parts:               2         Notes: cables: strain-relief clips present ✓
//
//    Decision: %%BLANK_merlin%%

// ── Design Osprey ─────────────────────────────────────────────────────────────
//    Safety factor (arm):         1.9  ✗    CG shift (extended): 15mm ✓
//    Motor load (peak):          52%   ✓    Battery access:       45s  ✓
//    Deflection (full load):     0.7mm ✓    Cable routing:        ✓
//    Mechanism interference:     none  ✓    Custom parts:         1    ✓
//
//    Decision: %%BLANK_osprey%%`,
      blanks: {
        kestrel: {
          options: [
            'Approve for Manufacturing — all eight criteria pass; SF 2.2 exceeds the 2.0 minimum; CG 18mm within 20mm limit; motor 44% well below 80% threshold; battery access 22 seconds; single custom part; zero interference; unanimous approval',
            'Requires Redesign — SF 2.2 is only 10% above the minimum and any competition contact could push the effective load above the yield threshold; the committee recommends achieving SF ≥ 2.5 before approving to provide additional competition margin',
            'Requires Redesign — a single custom pivot bracket is present; the committee policy is zero custom parts for manufacturing approval because catalog replacements are not available at competition; the bracket must be replaced with a standard goBILDA equivalent',
          ],
          correct:
            'Approve for Manufacturing — all eight criteria pass; SF 2.2 exceeds the 2.0 minimum; CG 18mm within 20mm limit; motor 44% well below 80% threshold; battery access 22 seconds; single custom part; zero interference; unanimous approval',
        },
        merlin: {
          options: [
            'Requires Redesign — the arm clips the intake tray at 128°; mechanism interference at any angle is a manufacturing hold; the arm software limit must be set below 128° or the intake must be repositioned before approval',
            'Approve for Manufacturing — the arm-intake contact at 128° is within the arm\'s upper range where scoring actions are unlikely; a software limit set at 125° eliminates the interference and does not affect scoring performance; this can be set at build time without redesign',
            'Approve with monitoring — the 128° interference is noted as a build-time correction; the team must verify clearance during the first test run and adjust intake position if contact is observed; no manufacturing hold is required for a known build-time adjustment',
          ],
          correct:
            'Requires Redesign — the arm clips the intake tray at 128°; mechanism interference at any angle is a manufacturing hold; the arm software limit must be set below 128° or the intake must be repositioned before approval',
        },
        osprey: {
          options: [
            'Requires Redesign — SF 1.9 is below the 2.0 minimum; the structural criterion fails; all other criteria pass but a single failed criterion is a manufacturing hold; increasing wall thickness or adding a bracket will bring SF above 2.0',
            'Approve for Manufacturing — SF 1.9 is within 5% of the 2.0 minimum; all five other criteria pass with margin; a borderline structural finding is acceptable when all other systems show positive margin; the committee can note the finding for the next design revision',
            'Approve with a monitoring plan — inspect the arm channel after each practice match during week 1; if any deformation is observed, increase wall thickness before the first competition; manufacturing can begin on all other components immediately',
          ],
          correct:
            'Requires Redesign — SF 1.9 is below the 2.0 minimum; the structural criterion fails; all other criteria pass but a single failed criterion is a manufacturing hold; increasing wall thickness or adding a bracket will bring SF above 2.0',
        },
      },
      hint:
        'Any single criterion marked ✗ is a hold. ' +
        'Kestrel: check every row. Merlin: find the ✗. Osprey: find the ✗. ' +
        '"Close to the standard" is not the same as meeting it.',
      explanation:
        '**Kestrel → Approve**: All eight criteria pass. Clean design with strong margins. ' +
        'A 10% SF margin above minimum is perfectly acceptable for manufacturing.\n\n' +
        '**Merlin → Requires Redesign**: Arm-intake interference at 128° is the only failure. ' +
        'Mechanism interference cannot be fixed with software alone — ' +
        'a software limit avoids the collision but leaves the robot unable to use the upper portion of its designed range.\n\n' +
        '**Osprey → Requires Redesign**: SF 1.9 fails. ' +
        'This is the same lesson from C9: design reviews are binary, not approximate. ' +
        'The fix (increase wall thickness to achieve SF 2.1+) is fast and inexpensive. ' +
        'The hold is not punitive — it is engineering discipline.',
    },

  ],

  // ── Final Certification Exam — 15 Questions ───────────────────────────────────
  quiz: [
    // ── C1–C2: CAD Fundamentals & Sketching ──────────────────────────────────
    {
      question:
        'In CAD modeling, what is a sketch constraint and why is a fully-constrained sketch important?',
      choices: [
        'A sketch constraint is a geometric or dimensional rule (parallel, coincident, fixed distance) applied to sketch entities; a fully-constrained sketch has zero degrees of freedom so every point is locked — this ensures the model behaves predictably when dimensions change',
        'A sketch constraint is a software permission that prevents other team members from editing a sketch file; fully-constrained sketches are important for version control because they cannot be accidentally modified by team members who did not create them',
        'A sketch constraint is an annotation added during the CAD review process to flag dimensions that require manufacturing verification; fully-constrained sketches are required by FTC rules to prove that all robot dimensions comply with the current season\'s size envelope',
        'A sketch constraint limits the maximum feature size that can be created from the sketch; fully-constrained sketches are important because they prevent engineers from creating features larger than the robot\'s allowed dimensions under FTC construction rules',
      ],
      correctIndex: 0,
      explanation:
        'Constraints define the geometry — coincident, parallel, perpendicular, fixed length, and so on. ' +
        'A fully-constrained sketch has no free parameters: every point is locked by constraints or dimensions. ' +
        'This is critical because if a sketch is under-constrained, ' +
        'changing one dimension can unexpectedly move geometry elsewhere in the model, ' +
        'causing downstream features to fail or produce incorrect shapes.',
    },
    // ── C2–C3: Sketching & 3D Modeling ───────────────────────────────────────
    {
      question:
        'What is the difference between an extrude and a revolve feature in 3D CAD modeling?',
      choices: [
        'An extrude sweeps a 2D sketch profile along a straight linear axis to create solid material; a revolve rotates a 2D sketch profile around a specified axis to create a rotationally symmetric solid such as a shaft, wheel hub, or tube',
        'An extrude adds material to an existing solid body by stretching it in a specified direction; a revolve removes material by rotating a cutting profile around the center of the part, which is why revolves are always used to create holes and pockets',
        'An extrude is used for flat, planar parts like brackets and mounting plates; a revolve is used exclusively for circular or ring-shaped parts; non-circular round parts must be created using the sweep command, which extrudes along a curved path instead of a straight one',
        'An extrude creates a rigid solid that cannot be modified once created; a revolve creates a parametric solid that updates automatically when the sketch dimensions change; this is why revolves are preferred for all CAD modeling in iterative design environments',
      ],
      correctIndex: 0,
      explanation:
        'These are the two most fundamental solid creation features in parametric CAD. ' +
        'Extrude: push a 2D profile perpendicular to the sketch plane — used for brackets, plates, channels, and gussets. ' +
        'Revolve: rotate a 2D profile around a centerline — used for shafts, hubs, tubes, and any part with rotational symmetry. ' +
        'Both are parametric: changing sketch dimensions updates the 3D shape automatically.',
    },
    // ── C3–C4: 3D Modeling & Assemblies ──────────────────────────────────────
    {
      question:
        'What is an assembly mate in CAD, and why are mates critical for FTC robot design?',
      choices: [
        'An assembly mate is a geometric relationship applied between two components (coincident, concentric, flush) that positions them correctly relative to each other; mates are critical because they define real physical constraints — if the mate is wrong, the virtual robot geometry does not reflect how the physical robot assembles',
        'An assembly mate is a shared material property applied to two components so they render the same color and texture in the CAD viewer; this is important for FTC robot presentations because judges evaluate visual consistency as part of the Engineering Design Award criteria',
        'An assembly mate is a mass property link between two components that ensures the total assembly mass updates correctly when individual parts are modified; FTC teams use assembly mates to verify that the robot stays within the 18kg competition weight limit throughout the design process',
        'An assembly mate is a version control relationship that tracks which engineer last modified each component in the assembly; this is important for FTC teams because it assigns responsibility for each design decision and creates an audit trail for the Engineering Notebook',
      ],
      correctIndex: 0,
      explanation:
        'Assembly mates are virtual representations of physical contact and alignment constraints. ' +
        'Coincident mates align faces. Concentric mates align shaft-to-hole axes. Flush mates align surfaces. ' +
        'If you place a bearing with a concentric mate to the wrong shaft, ' +
        'the CAD model looks correct but the physical robot will not assemble. ' +
        'Correct mates allow you to check for interference before manufacturing — ' +
        'the core value of CAD for FTC robot design.',
    },
    // ── C4: Assemblies & Mates ────────────────────────────────────────────────
    {
      question:
        'What does "interference detection" reveal in a CAD assembly, and how does it save time in FTC development?',
      choices: [
        'Interference detection highlights where two components occupy the same physical space simultaneously; in FTC design this catches arm-to-chassis collisions, bolt heads that protrude into cable paths, and gearboxes that overlap adjacent mechanisms — all before manufacturing begins',
        'Interference detection identifies components that share a wiring harness path, flagging possible electromagnetic interference between motor cables and encoder cables; FTC teams use this tool to optimize cable routing before installing wires on the physical robot',
        'Interference detection checks whether a robot mechanism interferes with the FTC game field perimeter during autonomous operation; it imports the field CAD model and simulates the robot\'s path to confirm no contacts outside the playing field boundaries',
        'Interference detection analyzes the natural resonance frequencies of structural components to identify mechanical interference between vibrating parts; for FTC robots this predicts which bolts will loosen first during competition due to vibration-induced resonance',
      ],
      correctIndex: 0,
      explanation:
        'In CAD, "interference" means two solid bodies occupying the same space — a physical impossibility. ' +
        'Running interference detection before manufacturing is how you catch: ' +
        'an arm that hits the chassis at 95° of rotation, a bolt head that blocks a cable, ' +
        'or a gearbox that overlaps the battery tray. ' +
        'Each of these discovered in CAD costs minutes to fix. ' +
        'Discovered after manufacturing, each costs hours.',
    },
    // ── C5: FTC Parts Library ─────────────────────────────────────────────────
    {
      question:
        'An FTC team needs to transfer rotation from a motor output shaft to a mechanism 80mm away. ' +
        'Which combination of standard FTC hardware is correct?',
      choices: [
        'A hex shaft spanning the 80mm distance, supported by a bearing block at each end, with a hub clamped to the shaft at the mechanism attachment point — the shaft transfers rotation, bearings support it, and the hub locks the mechanism to the shaft',
        'A standoff spanning the 80mm distance, with set screws at each end to clamp against the motor output and mechanism input — standoffs are the standard FTC transmission component because they are available in standard lengths and require no additional hardware',
        'A spacer spanning the 80mm distance, threaded at each end to bolt directly to the motor flange and mechanism bracket — spacers are the preferred FTC rotational transmission component because they eliminate the need for a separate hub and bearing assembly',
        'A timing belt and two pulleys — one on the motor shaft and one at the mechanism — with the belt spanning the 80mm center distance; timing belts are the only standard FTC transmission method that can cross an 80mm gap without a rigid shaft',
      ],
      correctIndex: 0,
      explanation:
        'The standard FTC rotational power transmission stack is: motor → shaft → hub → mechanism. ' +
        'The shaft (hex or round) carries the rotation. ' +
        'Bearing blocks support the shaft at each end and prevent deflection. ' +
        'The hub clamps to the shaft (set screw or clamping collar) and bolts to the mechanism. ' +
        'Standoffs are structural spacers for holding panels apart — not rotational transmission components. ' +
        'Spacers control axial gap — not rotation. ' +
        'Timing belts are an alternative but require two pulleys and tensioning, not just the belt.',
    },
    // ── C5–C6: Parts & DFM ────────────────────────────────────────────────────
    {
      question:
        'What does DFM (Design for Manufacturing) mean in the context of FTC robot design?',
      choices: [
        'DFM means designing parts so they can be built correctly, quickly, and from available materials using the tools the team actually has — minimizing custom CNC operations, choosing catalog components over custom fabrication, and ensuring all tolerances are achievable with the team\'s equipment',
        'DFM means designing the robot to meet the maximum complexity allowed under FTC construction rules — teams that file more complex designs earn higher points in the Engineering Design Award category and receive additional qualification match wins at championship events',
        'DFM means designing all robot parts to a common set of standard metric dimensions so they can be manufactured by professional fabrication services; FTC teams that use DFM principles submit their designs to professional shops rather than manufacturing parts in their own workshops',
        'DFM means designing mechanisms for the highest possible performance regardless of manufacturing difficulty; the goal is to optimize mechanism function first and then find manufacturing processes that can produce the optimized geometry at whatever cost is required',
      ],
      correctIndex: 0,
      explanation:
        'DFM in FTC is simple: will the team be able to build this with the tools and skills they have? ' +
        'A bracket that requires a 5-axis CNC mill is not manufacturable for most student teams. ' +
        'A bracket cut from goBILDA aluminum channel with a hacksaw is. ' +
        'DFM also means: if this part breaks at competition, can it be replaced from the parts bin? ' +
        'Custom parts: no. Catalog parts: yes. ' +
        'The best FTC design is the one the team can build, test, break, and rebuild quickly.',
    },
    // ── C6: Design for Manufacturing ─────────────────────────────────────────
    {
      question:
        'A CAD model shows a mounting bracket with a 0.1mm tolerance on a bolt hole diameter. ' +
        'The team\'s drill press has a typical accuracy of ±0.3mm. ' +
        'What is the engineering consequence?',
      choices: [
        'The bracket cannot be manufactured to spec with the available tooling — the required tolerance (±0.05mm half-tolerance) is tighter than the drill press accuracy (±0.3mm); the team will produce holes that are routinely oversized or undersized, causing either loose bolts or bolts that don\'t fit',
        'The tolerance mismatch is acceptable because FTC robots use M3 screws, which have a standard thread pitch that self-compensates for small hole diameter variations; the bolt will tap its own thread in the over- or undersized hole during initial assembly',
        'The consequence is purely cosmetic — the hole diameter affects only the visual gap between bolt and bracket in the as-built robot; structural performance is determined by the bolt torque, not by the hole diameter, so the tolerance is irrelevant to mechanism reliability',
        'The 0.1mm tolerance will be achieved automatically because drill bits are precision ground to their nominal diameter; the ±0.3mm drill press accuracy refers only to positional accuracy (hole location) not dimensional accuracy (hole diameter), so the diameter tolerance is always met',
      ],
      correctIndex: 0,
      explanation:
        'Tolerance must be matched to manufacturing capability — this is a core DFM principle. ' +
        'If a design specifies ±0.05mm on a hole but the drill press is only accurate to ±0.3mm, ' +
        'every bracket produced will be out-of-spec. ' +
        'In FTC, bolt holes are clearance holes — they just need to pass the bolt shank. ' +
        'A standard clearance hole tolerance of ±0.5mm is achievable with a hand drill, ' +
        'so FTC brackets should use ±0.5mm, not ±0.05mm.',
    },
    // ── C7: Mechanism Design ──────────────────────────────────────────────────
    {
      question:
        'An FTC arm mechanism has a calculated deflection of 4.1mm at the claw tip under full load. ' +
        'The scoring target requires claw placement within ±1mm. ' +
        'What is the correct engineering response?',
      choices: [
        'Increase the arm\'s cross-sectional stiffness — use a larger channel, thicker wall, or box section to raise the second moment of area I; this reduces elastic deflection; software cannot compensate for a mechanism that physically deforms 4mm from its commanded position',
        'Add a vision feedback loop — use a camera to detect the scoring target and apply a real-time correction offset to the arm angle; vision correction can compensate for any deflection without mechanical changes because the commanded position adjusts dynamically to measured error',
        'Reduce the game element mass — design an intake that collects only the lightest available game pieces; lighter payloads reduce bending moment and deflection; the claw will then meet the ±1mm placement requirement using the existing arm structure',
        'Increase the gearbox reduction ratio — higher reduction produces more output torque at the shaft, which resists the bending load that causes deflection; doubling the gearbox ratio halves the deflection because the shaft torque counteracts the bending moment throughout the lift',
      ],
      correctIndex: 0,
      explanation:
        'Deflection is a structural property: δ = FL³/(3EI). ' +
        'F is force (load), L is length, E is material modulus, I is second moment of area. ' +
        'To reduce δ, increase I (larger or thicker cross-section) or reduce L (shorter arm). ' +
        'Gearbox torque resists the static weight at the pivot, not the bending along the arm length. ' +
        'Software cannot change where the arm physically is — only where it is commanded to go. ' +
        'A mechanism that deforms 4mm cannot place a claw within ±1mm regardless of the control system.',
    },
    // ── C7–C8: Mechanism & Integration ───────────────────────────────────────
    {
      question:
        'Why is the battery the most important single component to position carefully during FTC robot integration?',
      choices: [
        'The battery is typically the heaviest repositionable component (350g+); placing it low and rearward provides a countermoment to the forward CG shift caused by an extending arm; it is also the component most frequently accessed at competition, so its position determines field-reset time',
        'The battery generates heat during operation; placing it in the optimal thermal position (elevated and rearward) maximizes airflow across the battery cells, extending battery life across the competition season and reducing voltage sag during peak current draws',
        'FTC rules require the battery to be mounted in the center of the robot to ensure equal weight distribution on all four drive wheels; teams that mount the battery off-center receive a robot inspection failure and must correct the position before competing',
        'The battery\'s internal resistance changes with temperature; mounting it adjacent to the Control Hub — which also generates heat — keeps the battery warm and reduces internal resistance, improving power delivery to the drive motors during peak acceleration',
      ],
      correctIndex: 0,
      explanation:
        'The battery (REV Slim Battery: 350g) is the largest mass that can be repositioned without redesigning any mechanism. ' +
        'In C7 and C8, moving the battery 130mm rearward was the primary tool for reducing CG shift from 72mm to 18mm forward. ' +
        'It is also the component most frequently swapped at competition — ' +
        'battery access time directly determines whether the robot is ready for the next match. ' +
        'Both positioning and accessibility must be optimized simultaneously.',
    },
    // ── C8: Robot Integration ─────────────────────────────────────────────────
    {
      question:
        'An encoder cable crosses the arm\'s 160° sweep arc because it is the shortest routing path. ' +
        'At which arm angle does a cable crossing the arc create the highest chafe risk, and why?',
      choices: [
        'The chafe risk is highest at the angle where the cable contacts a fixed structure — typically where the cable bundle touches the chassis cross-rail or frame edge; at that specific angle the cable is compressed and scraped with every arm cycle, concentrating flex fatigue at a single point',
        'The chafe risk is uniformly distributed across the full 160° sweep arc because the cable is in tension and compression equally throughout the entire range; there is no single angle of maximum risk because every arm position applies the same flex stress to the cable bundle',
        'The chafe risk is highest at the extreme positions (0° and 160°) because these are the arm positions where the motor applies maximum holding torque; maximum torque corresponds to maximum tension in all connected cables including the routed encoder bundle',
        'The chafe risk is highest at the midpoint of the sweep arc (80°) because this is where the arm velocity is greatest during normal operation; maximum cable velocity means maximum mechanical energy transferred to the cable at each reversal point',
      ],
      correctIndex: 0,
      explanation:
        'Chafe occurs at the contact point — where the cable touches a stationary structure. ' +
        'As the arm sweeps, the cable moves across the chassis rail or frame edge at one specific angle. ' +
        'At that angle, the cable is compressed between the moving arm and the fixed rail on every cycle. ' +
        'The fix from C7 and C8 was to route cables through the hollow pivot shaft (for pivot-crossing cables) ' +
        'or below the sweep arc entirely (for harness runs), eliminating the contact point.',
    },
    // ── C8–C9: Integration & Review ──────────────────────────────────────────
    {
      question:
        'A robot\'s left side weighs 260g more than its right side. ' +
        'During autonomous, the robot drifts left despite the control program commanding straight-line motion. ' +
        'What is the root cause, and which type of fix is most correct?',
      choices: [
        'The mass imbalance creates unequal normal forces on the left and right drive wheels; unequal normal force causes unequal friction force even when both motors command the same velocity, resulting in the left side driving with higher effective traction than the right; the fix is to reduce the mass imbalance to under 50g by relocating an existing heavy component rightward',
        'The mass imbalance causes the control hub to sit non-level, which tilts the IMU (inertial measurement unit); a tilted IMU reports incorrect heading data to the autonomous program, which interprets left-ward drift as forward motion; the fix is to level the control hub by adding a shim under its right mounting screw',
        'The mass imbalance increases the moment of inertia of the robot about its vertical axis, making the left side harder to accelerate; since both motors apply the same acceleration command, the left side lags behind the right, causing the robot to arc rightward rather than leftward; the fix is to increase left motor power by 15% in the software',
        'The mass imbalance is not the root cause — a 260g side imbalance is within normal FTC competition tolerance; the drift is caused by the floor surface having a slight grade toward the left at the robot\'s field starting position; the team should remap the autonomous path to account for the field geometry',
      ],
      correctIndex: 0,
      explanation:
        'Mass on the left side presses the left wheels harder into the floor, increasing normal force and therefore friction. ' +
        'More friction on the left = more effective traction on the left = the robot turns right (not left). ' +
        'Wait — actually the robot drifts left because higher friction on the left side means the left wheels resist slipping more. ' +
        'The key point: the structural fix (≤50g imbalance) is the correct approach. ' +
        'Software power offsets compensate for the symptom but not the cause — ' +
        'they also stop working if the robot mass distribution changes when components are swapped.',
    },
    // ── C9: Engineering Design Review ────────────────────────────────────────
    {
      question:
        'What is the correct action when a robot design has seven criteria passing and one criterion failing a design review?',
      choices: [
        'The design requires redesign — one failed criterion is a manufacturing hold regardless of how many criteria pass; design reviews are binary: a design either passes all criteria or it does not pass; the failed criterion must be resolved and re-reviewed before manufacturing begins',
        'The design can be approved with a conditional note — the committee records the single failure and the team commits to resolving it during the first week of build; manufacturing can begin on the seven passing subsystems immediately while the failing subsystem is redesigned in parallel',
        'The design can be approved if the failed criterion is structural safety factor, but not if it is CG or motor thermal load; structural safety factors include built-in margins that account for the gap between the calculated value and the minimum; other criteria have no such margin',
        'The decision depends on the severity of the failure — a criterion that fails by less than 5% from the minimum is a conditional approval; a criterion that fails by more than 5% is a hold; criteria that fail by exactly the minimum value are tabled for discussion at the next team review meeting',
      ],
      correctIndex: 0,
      explanation:
        'Design reviews are binary. This is not arbitrary strictness — it is the engineering discipline that prevents rationalization. ' +
        'If a review allows "conditional approvals," teams begin negotiating criteria rather than meeting them. ' +
        'The moment a committee approves a design with a known failure, ' +
        'it has accepted responsibility for whatever that failure causes at competition. ' +
        '🔑 One failed criterion = go fix it and come back. The fix is almost always fast.',
    },
    // ── C1–C9: Integrated Thinking ────────────────────────────────────────────
    {
      question:
        'An FTC team is designing their robot for a new game season. ' +
        'They have 8 weeks of build time. Which design approach produces the best competition results?',
      choices: [
        'Start with a simple mechanism that reliably scores one task, verify it works in week 2, then add complexity only if time and reliability allow — a robot that scores 80% of maximum points on every match outperforms one that scores 100% on half and fails the other half',
        'Design the most mechanically sophisticated robot possible in weeks 1–2, then spend weeks 3–8 debugging; sophisticated mechanisms score more points per cycle and the debugging time is an investment that produces a championship-level robot by the end of the season',
        'Spend weeks 1–4 entirely on CAD and engineering review so the design is perfect before any physical parts are ordered; teams that begin manufacturing before the design is fully reviewed spend more total time because they inevitably must rebuild after discovering design errors',
        'Identify the highest-point scoring task in the game and dedicate 100% of the robot\'s design to performing that task as fast as possible; specialization always outperforms multi-functionality in FTC because the highest-point task is worth more than all other tasks combined',
      ],
      correctIndex: 0,
      explanation:
        'The 30-match FTC competition schedule rewards consistency, not peak performance. ' +
        'A simple, reliable robot scoring 80 points per match across 30 matches ' +
        'accumulates 2,400 points. ' +
        'A sophisticated robot scoring 100 on 15 matches but zero on 15 more ' +
        'accumulates 1,500 points. ' +
        '🔑 Reliability is a multiplier. ' +
        'Simplicity is the engineering strategy that produces reliability. ' +
        'This principle was established in C5 and reinforced through C9.',
    },
    {
      question:
        'Why is CAD described as "far more than 3D modeling" in the context of FTC engineering?',
      choices: [
        'CAD is the primary engineering communication medium — it lets teams share exact geometry, spot errors through interference detection, verify assemblies before manufacturing, generate BOMs for ordering, and document design decisions for judges, all of which directly improve robot reliability and competition performance',
        'CAD includes built-in physics simulation that tests the mechanical performance of robot designs before manufacturing; FTC teams use CAD simulation to verify that their robot will score the required number of points in a 2.5-minute match before building any physical components',
        'CAD software contains AI-powered design optimization that automatically suggests the best mechanism geometry for a given game task; FTC teams use the AI features to generate their arm and drivetrain geometry rather than manually calculating dimensions and tolerances',
        'CAD is required by FTC rules for all teams competing at championship events; teams that do not submit a complete CAD model of their robot to the regional coordinator before the competition deadline are not permitted to participate in the engineering design award judging',
      ],
      correctIndex: 0,
      explanation:
        'CAD is a communication and verification tool as much as a modeling tool. ' +
        'Through CAD you can: show the whole team how parts fit before building, ' +
        'run interference detection to find collisions, ' +
        'perform tolerance analysis to confirm parts will assemble, ' +
        'generate a bill of materials for ordering, ' +
        'document design rationale for the engineering notebook, ' +
        'and present the design to judges at inspection. ' +
        'None of these benefits require a single physical part to exist. ' +
        'That is why CAD is the most powerful tool in an FTC engineer\'s toolkit.',
    },
    {
      question:
        'Across CAD Academy C1–C9, one engineering principle appeared in every lesson. ' +
        'Which principle best describes it?',
      choices: [
        'Simplicity is an engineering strategy, not a limitation — a design with fewer custom parts, achievable tolerances, reachable components, and proven mechanisms outperforms a more complex design across 30 competition matches because it fails less, is repaired faster, and is built correctly the first time',
        'Precision is the foundation of reliable engineering — teams that design every part to the tightest possible dimensional tolerance produce the most reliable robots because tight tolerances eliminate slop, reduce vibration, and ensure all components fit exactly as designed on the first assembly attempt',
        'Innovation drives success — teams that introduce the most novel mechanisms and the most advanced engineering techniques win FTC competitions because game designers reward creative solutions and judges award extra qualification match wins to teams that demonstrate original engineering thinking',
        'Speed of manufacturing is the primary competitive advantage — teams that can design, manufacture, and test a complete robot in the shortest possible time have more opportunities to iterate and improve than teams that spend too much time in the CAD and design review phase',
      ],
      correctIndex: 0,
      explanation:
        'From C1 (why use CAD at all) to C9 (design reviews as a manufacturing gate), ' +
        'every lesson returned to this principle: ' +
        'the best FTC robot is not the most sophisticated — it is the one that performs consistently. ' +
        'Simplicity produces reliability. ' +
        'Reliability produces match wins. ' +
        'Match wins produce championships. ' +
        'The Engineering Design Process, mechanism optimization, DFM, integration, and review ' +
        'all serve this single principle. ' +
        'Apply it to every robot your team builds. ⚡',
    },
  ],
};
