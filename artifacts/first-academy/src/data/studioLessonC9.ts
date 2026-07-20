import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-054 — "Engineering Design Review" (C9)
// CAD Academy lesson 9 — students serve as the engineering review committee,
// evaluating the complete FTC robot design before manufacturing begins.
// 100 XP · Design Reviewer badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_C9: StudioLesson = {
  missionId:  'MSN-054',
  title:      'Engineering Design Review',
  subtitle:
    'The complete FTC robot design is finished. ' +
    'Before a single part is manufactured, experienced engineering teams perform a structured review — ' +
    'catching problems on paper costs nothing; catching them after manufacturing costs time, money, and matches. ' +
    'In this lesson you serve as the Engineering Review Committee for your FTC team.',
  xp:            100,
  badge:         'design-reviewer',
  badgeEmoji:    '🔍',
  badgeLabel:    'Design Reviewer',
  passThreshold: 4,

  completionMessage:
    'Outstanding work, Engineer! You can now conduct a structured engineering review, ' +
    'identify common robot design risks before manufacturing, ' +
    'prioritize improvements by engineering impact rather than effort, ' +
    'and make the most important decision an engineer makes: approve or send back for redesign. ' +
    'The semester-long FTC robot has passed its full engineering review and is cleared for manufacturing. ' +
    'C10 will cover the final step: presenting your design to judges and teammates.',

  exercises: [

    // ── 1. Variable-Match — Review the Robot ──────────────────────────────
    {
      id:    'c9-ex-1',
      title: 'Activity 1 — Review the Robot',
      kind:  'variable-match',
      description:
        'A completed FTC robot design has been submitted for engineering review. ' +
        'Five categories must be evaluated before manufacturing approval. ' +
        'Match each review category to its specific finding from the design audit.',
      variableMatch: {
        pairs: [
          { varId: 'structural',  varName: 'Structural Integrity', valueId: 'val-struct'   },
          { varId: 'access',      varName: 'Accessibility',        valueId: 'val-access'   },
          { varId: 'weight',      varName: 'Weight Distribution',  valueId: 'val-weight'   },
          { varId: 'wiring',      varName: 'Wiring Layout',        valueId: 'val-wiring'   },
          { varId: 'placement',   varName: 'Mechanism Placement',  valueId: 'val-mech'     },
        ],
        values: [
          {
            id: 'val-struct',
            display:
              'Arm midspan safety factor 2.2; all joints use goBILDA catalog brackets; no stress concentrations; dual pivot brackets for redundancy — cleared',
          },
          {
            id: 'val-access',
            display:
              'Battery slides out in 22 seconds; Control Hub USB-C faces rearward; any motor swappable in 4 minutes without removing adjacent components — cleared',
          },
          {
            id: 'val-weight',
            display:
              'CG 18mm forward with arm extended (limit 20mm); side imbalance 45g (limit 50g); total mass 3,840g — well within FTC 18kg limit — cleared',
          },
          {
            id: 'val-wiring',
            display:
              '2,080mm total harness; all cables routed below arm sweep arc; strain-relief clips every 80mm; 50mm service loops at every connector — cleared',
          },
          {
            id: 'val-mech',
            display:
              'Arm sweep and intake paths do not intersect at any angle; software limit at 130°; 25mm vertical clearance maintained throughout full arm range — cleared',
          },
        ],
      },
      hint:
        'Each category has exactly one finding from the design audit. ' +
        'Structural findings mention safety factors and brackets. ' +
        'Accessibility findings mention access times. ' +
        'Weight findings mention CG and mass numbers.',
      explanation:
        '**Structural Integrity**: Safety factors, joint types, and redundancy are structural findings. ' +
        'A safety factor of 2.2 (above the 2.0 minimum) with dual brackets means the structure is cleared.\n\n' +
        '**Accessibility**: Access times and connector orientation are serviceability findings. ' +
        '22-second battery access and outward-facing USB-C confirm the robot can be serviced between matches.\n\n' +
        '**Weight Distribution**: CG position, side imbalance, and total mass are weight findings. ' +
        '18mm CG shift (within 20mm limit) and 45g side imbalance (within 50g limit) confirm the layout is balanced.\n\n' +
        '**Wiring Layout**: Harness length, routing path, and strain-relief are wiring findings. ' +
        '2,080mm total with all cables below the sweep arc confirms zero chafe risk.\n\n' +
        '**Mechanism Placement**: Sweep arc interference and software limits are placement findings. ' +
        '25mm clearance at all angles confirms the arm and intake can operate simultaneously.',
    },

    // ── 2. Fill-Blanks — Find the Design Risks ────────────────────────────
    {
      id:    'c9-ex-2',
      title: 'Activity 2 — Find the Design Risks',
      kind:  'fill-blanks',
      description:
        'A second robot design has been submitted — this one has not yet been optimized. ' +
        'Review the engineering data and classify each risk by its competition severity.',
      codeTemplate:
`// ── FTC ROBOT B — DESIGN RISK ASSESSMENT ─────────────────────────────────────
//    Team: Robotics Club, Robot B (pre-optimization submission)
//    Reviewer: Engineering Review Committee

// ── Risk 1: Unsupported Shaft ─────────────────────────────────────────────────
//    Finding: Drive shaft spans 220mm with a bearing only at the motor end.
//             The outboard end is unsupported — no bearing block.
//             Calculated deflection at outboard end under load: 1.4mm.
//             Shaft wobble causes mecanum wheel misalignment → reduced traction.
//    Match impact: Robot cannot drive straight; autonomous routines fail.
//
//    Severity classification: %%BLANK_shaft%%

// ── Risk 2: Difficult Battery Replacement ────────────────────────────────────
//    Finding: Battery is mounted beneath the Control Hub assembly.
//             Removing the battery requires disconnecting 3 cables and
//             unscrewing 4 M3 bolts holding the Control Hub tray.
//             Estimated field-reset time: 6 minutes.
//    Match impact: Field reset exceeds inter-match window → forced timeout.
//
//    Severity classification: %%BLANK_battery%%

// ── Risk 3: Motor Blocked by Intake Assembly ──────────────────────────────────
//    Finding: Left front drive motor gearbox faces the intake frame.
//             Removing the motor for replacement requires first removing
//             the entire intake assembly (11 bolts, estimated 18 minutes).
//    Match impact: A failed drive motor at competition ends the event.
//
//    Severity classification: %%BLANK_motor%%

// ── Risk 4: Weight Over Budget ────────────────────────────────────────────────
//    Finding: Robot total mass: 14.2kg.
//             FTC 18kg limit is not exceeded, but arm subsystem alone
//             is 1,340g — 540g over the original 800g arm budget.
//             Excess arm mass shifts CG forward by an additional 28mm,
//             bringing total CG shift to 46mm forward — beyond tipping margin.
//    Match impact: Robot tips forward when arm is extended — scoring failure.
//
//    Severity classification: %%BLANK_weight%%

// ── Risk 5: Weak Cross-Rail Support ──────────────────────────────────────────
//    Finding: Rear chassis cross-rail is a single 1mm wall aluminum strip.
//             Safety factor under full robot load: 1.1 (minimum 2.0).
//             At competition, robot-to-robot contact loads can reach 3× normal.
//    Match impact: Cross-rail failure collapses rear chassis → catastrophic.
//
//    Severity classification: %%BLANK_rail%%`,
      blanks: {
        shaft: {
          options: [
            'HIGH — an unsupported drive shaft deflects under load, causing mecanum wheel toe-out that makes the robot unable to drive straight; autonomous routines that depend on straight-line motion will fail from the very first match',
            'LOW — 1.4mm deflection on a drive shaft is within normal operating tolerance for FTC mecanum drivetrains; the slight wheel misalignment may reduce top speed by a few percent but will not prevent the robot from completing its game tasks',
            'MEDIUM — shaft deflection affects traction quality but not catastrophically; the team should monitor it during practice matches and replace the shaft with a shorter, stiffer one if the issue causes consistent autonomous failures',
          ],
          correct:
            'HIGH — an unsupported drive shaft deflects under load, causing mecanum wheel toe-out that makes the robot unable to drive straight; autonomous routines that depend on straight-line motion will fail from the very first match',
        },
        battery: {
          options: [
            'HIGH — a 6-minute battery replacement exceeds the typical 5–8 minute inter-match window; under time pressure the team will rush the reconnection, risk a loose cable, and potentially start the next match with an unreliable power connection',
            'LOW — battery replacement is a pre-match procedure; as long as the team charges batteries between rounds and does not need to swap during the event, the 6-minute replacement time is irrelevant to match performance',
            'MEDIUM — 6 minutes is borderline; if the team has a second fully-charged battery ready and practices the swap procedure, they can reliably complete it within the inter-match window without time pressure',
          ],
          correct:
            'HIGH — a 6-minute battery replacement exceeds the typical 5–8 minute inter-match window; under time pressure the team will rush the reconnection, risk a loose cable, and potentially start the next match with an unreliable power connection',
        },
        motor: {
          options: [
            'HIGH — a drive motor that cannot be replaced without an 18-minute disassembly sequence is effectively irreplaceable at competition; a single motor failure ends the team\'s event; motor access must be under 5 minutes for competition viability',
            'LOW — drive motors rarely fail during FTC competitions; the probability of needing to replace a motor mid-event is extremely low; the design risk does not justify the significant layout changes required to improve motor access',
            'MEDIUM — the team should carry a pre-disassembled spare intake assembly so that in the event of a motor failure, they can swap the spare intake and access the motor in approximately 9 minutes rather than 18',
          ],
          correct:
            'HIGH — a drive motor that cannot be replaced without an 18-minute disassembly sequence is effectively irreplaceable at competition; a single motor failure ends the team\'s event; motor access must be under 5 minutes for competition viability',
        },
        weight: {
          options: [
            'HIGH — a CG shift of 46mm forward exceeds the tipping margin; the robot will tip forward every time the arm is extended and loaded; this is a fundamental scoring failure that cannot be corrected with software and must be resolved before manufacturing',
            'MEDIUM — the robot tips only when the arm is at full extension with a game element; in practice the arm is rarely held at full extension for more than 1–2 seconds; the driver can compensate by retracting the arm quickly after scoring',
            'LOW — at 14.2kg the robot is well within the 18kg FTC weight limit; the arm mass overage is a budget deviation but does not cause a regulatory problem; the CG shift can be addressed by tuning the autonomous path to avoid full arm extension',
          ],
          correct:
            'HIGH — a CG shift of 46mm forward exceeds the tipping margin; the robot will tip forward every time the arm is extended and loaded; this is a fundamental scoring failure that cannot be corrected with software and must be resolved before manufacturing',
        },
        rail: {
          options: [
            'HIGH — a safety factor of 1.1 means the component is operating at 91% of its failure load under normal conditions; at competition, robot-to-robot contact can easily exceed normal load by 3×, bringing the cross-rail to 273% of its failure load — immediate catastrophic collapse',
            'MEDIUM — the cross-rail safety factor is below the 2.0 standard but the component has not failed during testing; the team should monitor it at the first competition and replace it with a thicker rail before the second competition if any deformation is observed',
            'LOW — chassis cross-rails are lightly loaded structural members; a 1mm wall section is standard for FTC aluminum chassis components; the 1.1 safety factor calculation may be overly conservative because it does not account for the stiffening effect of the adjacent chassis rail connections',
          ],
          correct:
            'HIGH — a safety factor of 1.1 means the component is operating at 91% of its failure load under normal conditions; at competition, robot-to-robot contact can easily exceed normal load by 3×, bringing the cross-rail to 273% of its failure load — immediate catastrophic collapse',
        },
      },
      hint:
        'Ask: "If this fails during a match, does the robot lose the ability to score?" ' +
        'If yes → HIGH severity. A safety factor below 2.0 is always HIGH. ' +
        'Any repair time over 5 minutes at competition is HIGH.',
      explanation:
        '**All five risks are HIGH severity.** This is the key lesson of a design review — ' +
        'it is easy to rationalize risks individually; the review committee\'s job is to call them accurately.\n\n' +
        '**Unsupported shaft → HIGH**: Mecanum drivetrains require precise wheel alignment. ' +
        '1.4mm deflection causes enough toe-out to prevent straight-line autonomous — a match-zero outcome.\n\n' +
        '**6-minute battery → HIGH**: The inter-match window is your only repair time. ' +
        'A rushed reconnection under time pressure is how power cables come loose mid-match.\n\n' +
        '**18-minute motor access → HIGH**: An inaccessible motor is an unserviceable robot. ' +
        'At competition, serviceability is survival.\n\n' +
        '**Weight/CG → HIGH**: A robot that tips when the arm is extended cannot score. ' +
        'No software fix exists for a mechanism that physically topples the chassis.\n\n' +
        '**SF 1.1 cross-rail → HIGH**: SF < 2.0 under normal load means SF < 0.7 under competition contact. ' +
        'A cross-rail failure collapses the chassis mid-match.',
    },

    // ── 3. Read-Only — Prioritize Improvements ────────────────────────────
    {
      id:    'c9-ex-3',
      title: 'Activity 3 — Prioritize Improvements',
      kind:  'read-only',
      description:
        'Robot B has six possible improvements. ' +
        'An engineering review committee must prioritize them by competition impact — ' +
        'not by how easy or satisfying each fix is to implement.',
      code:
`// ── ROBOT B — IMPROVEMENT PRIORITIZATION ANALYSIS ────────────────────────────
//    Input: 5 HIGH-severity risks identified in Activity 2
//    Task: rank 6 proposed improvements by competition impact

// ── Proposed Improvements (unsorted) ─────────────────────────────────────────
//    A. Replace rear cross-rail with 3mm wall goBILDA channel          [30 min]
//    B. Add outboard bearing block to all four drive shafts             [45 min]
//    C. Redesign battery tray — slide-out from rear panel               [2 hrs]
//    D. Relocate left front motor — gearbox faces chassis exterior       [1 hr]
//    E. Move battery 80mm rearward + trim arm wall thickness 3→2mm      [1 hr]
//    F. Add strain-relief clips to cable harness every 80mm             [20 min]

// ── Priority Ranking — Engineering Impact Analysis ────────────────────────────

//    Priority 1 — A: Replace rear cross-rail (SF 1.1 → 3.2)
//       Reason: SF 1.1 means the chassis can collapse under competition contact.
//               This is a safety and catastrophic-failure risk — fix first.
//               Cost: 30 minutes, one standard catalog part.
//               Impact: removes the only component that could end the event
//               in a single contact incident.

//    Priority 2 — B: Add outboard bearing blocks to all four drive shafts
//       Reason: Shaft deflection prevents the robot from driving straight.
//               Autonomous routines are worth up to 30 points — a straight-
//               driving robot is worth more per match than any other single fix.
//               Cost: 45 minutes, four standard goBILDA bearing blocks.
//               Impact: full autonomous scoring restored.

//    Priority 3 — E: CG correction (battery relocation + arm thinning)
//       Reason: Robot tipping on arm extension is a scoring failure on every cycle.
//               Combining two changes (battery position + mass reduction) achieves
//               the CG target simultaneously.
//               Cost: 1 hour.
//               Impact: arm can be used at full extension without tipping.

//    Priority 4 — C: Battery tray redesign (6 min → 22 sec access)
//       Reason: Field-reset reliability is critical across 30 matches.
//               A forced timeout costs 2 match scores (approximately 40 points).
//               Cost: 2 hours.
//               Impact: battery swaps are now faster than any other FTC team.

//    Priority 5 — D: Relocate left front motor (18 min → 4 min access)
//       Reason: Motor failure is low probability but catastrophic if it occurs.
//               Once the high-probability risks are resolved, serviceability
//               depth is the next priority.
//               Cost: 1 hour.
//               Impact: any single motor failure is recoverable at competition.

//    Priority 6 — F: Strain-relief clips (cable chafe prevention)
//       Reason: No immediate failure mode identified — cables are currently
//               routed below the sweep arc. Clips add reliability margin
//               over 30 match cycles but are not an acute risk.
//               Cost: 20 minutes.
//               Impact: extends cable harness lifetime by an estimated 3×.

// ── Review Accuracy ────────────────────────────────────────────────────────────
//    All 5 HIGH risks identified:                    ████████████  100%
//    Prioritization by impact (not effort):          ████████████  100%
//    Review Accuracy:                                              100% ✓

// ── Engineering Judgment Score ─────────────────────────────────────────────────
//    Safety risk addressed first (cross-rail):       ████████████  100%
//    Autonomous scoring restored second (shafts):    ████████████  100%
//    CG corrected before serviceability depth:       ████████████  100%
//    Engineering Judgment Score:                                   100% ✓

// Press Continue to begin Activity 4.`,
      highlightLines: [],
    },

    // ── 4. Fill-Blanks — Approve or Reject ────────────────────────────────
    {
      id:    'c9-ex-4',
      title: 'Activity 4 — Approve or Reject',
      kind:  'fill-blanks',
      description:
        'Four robot designs have been submitted to the Engineering Review Committee. ' +
        'For each design, decide: Approve for Manufacturing or Requires Redesign. ' +
        'Select the decision that is correct based on the engineering data.',
      codeTemplate:
`// ── ENGINEERING REVIEW COMMITTEE — MANUFACTURING DECISIONS ───────────────────
//    Four designs submitted. Committee votes: Approve or Requires Redesign.

// ── Design Alpha ──────────────────────────────────────────────────────────────
//    Structural safety factor:     2.4  (minimum 2.0) ✓
//    CG shift at full extension:   17mm (limit 20mm)  ✓
//    Battery access:               18 seconds          ✓
//    Motor access (any):           3.5 minutes         ✓
//    Cable routing:                below all arcs      ✓
//    Custom parts:                 1 (pivot bracket)   ✓
//    Total mass:                   3,920g              ✓
//    Mechanism interference:       none detected       ✓
//
//    Committee decision: %%BLANK_alpha%%

// ── Design Beta ───────────────────────────────────────────────────────────────
//    Structural safety factor:     1.8  (minimum 2.0) ✗ BELOW MINIMUM
//    CG shift at full extension:   16mm (limit 20mm)  ✓
//    Battery access:               25 seconds          ✓
//    Motor access (any):           4 minutes           ✓
//    Cable routing:                below all arcs      ✓
//    Custom parts:                 3                   ✓
//    Total mass:                   4,100g              ✓
//    Mechanism interference:       none detected       ✓
//
//    Committee decision: %%BLANK_beta%%

// ── Design Gamma ──────────────────────────────────────────────────────────────
//    Structural safety factor:     2.1  (minimum 2.0) ✓
//    CG shift at full extension:   23mm (limit 20mm)  ✗ EXCEEDS LIMIT
//    Battery access:               30 seconds          ✓
//    Motor access (any):           4.5 minutes         ✓
//    Cable routing:                below all arcs      ✓
//    Custom parts:                 2                   ✓
//    Total mass:                   4,350g              ✓
//    Mechanism interference:       none detected       ✓
//
//    Committee decision: %%BLANK_gamma%%

// ── Design Delta ──────────────────────────────────────────────────────────────
//    Structural safety factor:     2.6  (minimum 2.0) ✓
//    CG shift at full extension:   14mm (limit 20mm)  ✓
//    Battery access:               19 seconds          ✓
//    Motor access (any):           4 minutes           ✓
//    Cable routing:                two cables cross arm arc at 45–60° ✗ CHAFE RISK
//    Custom parts:                 2                   ✓
//    Total mass:                   3,780g              ✓
//    Mechanism interference:       none detected       ✓
//
//    Committee decision: %%BLANK_delta%%`,
      blanks: {
        alpha: {
          options: [
            'Approve for Manufacturing — all eight review criteria pass; structural safety factor exceeds minimum; CG within tipping limit; all service times within competition targets; no cable chafe risk; single custom part; committee vote is unanimous',
            'Requires Redesign — the single custom pivot bracket introduces manufacturing uncertainty; the committee cannot approve a design that relies on any custom-fabricated component because custom parts cannot be replaced from catalog stock at competition',
            'Requires Redesign — the 17mm CG shift is too close to the 20mm limit; the committee recommends achieving a 5mm additional margin before approving; a 12mm CG shift would provide adequate safety margin for an unexpected heavy game element',
          ],
          correct:
            'Approve for Manufacturing — all eight review criteria pass; structural safety factor exceeds minimum; CG within tipping limit; all service times within competition targets; no cable chafe risk; single custom part; committee vote is unanimous',
        },
        beta: {
          options: [
            'Requires Redesign — safety factor 1.8 is below the 2.0 minimum; manufacturing cannot begin on a design where the primary load-bearing structure fails the review criterion; the fix is straightforward (increase wall thickness or add a second bracket) but must be done before approval',
            'Approve for Manufacturing — safety factor 1.8 is only marginally below the 2.0 standard; all other criteria pass; a 10% structural margin reduction is within acceptable engineering tolerance for a student team competing in a low-contact game environment',
            'Approve for Manufacturing — the SF 1.8 finding applies only to the arm mechanism, not the chassis; chassis structural criteria are the binding constraint for manufacturing approval; mechanism safety factors below 2.0 are a performance risk, not a manufacturing hold',
          ],
          correct:
            'Requires Redesign — safety factor 1.8 is below the 2.0 minimum; manufacturing cannot begin on a design where the primary load-bearing structure fails the review criterion; the fix is straightforward (increase wall thickness or add a second bracket) but must be done before approval',
        },
        gamma: {
          options: [
            'Requires Redesign — CG shift of 23mm exceeds the 20mm tipping limit; the robot will tip forward when the arm is extended and loaded; this is a scoring failure on every game cycle and cannot be corrected with software; battery relocation or arm mass reduction is required before approval',
            'Approve for Manufacturing — the 3mm CG exceedance is within measurement uncertainty; field surface irregularities of 2–3mm are common in FTC venues; the effective tipping threshold varies by ±3mm depending on the specific field, so 23mm is within the practical operating range',
            'Approve for Manufacturing — the CG limit applies only during autonomous; during tele-op the driver can compensate by not fully extending the arm; designing for partial arm extension does not require a manufacturing hold, only a driver coaching note',
          ],
          correct:
            'Requires Redesign — CG shift of 23mm exceeds the 20mm tipping limit; the robot will tip forward when the arm is extended and loaded; this is a scoring failure on every game cycle and cannot be corrected with software; battery relocation or arm mass reduction is required before approval',
        },
        delta: {
          options: [
            'Requires Redesign — two cables crossing the arm sweep arc at 45–60° will chafe through within 15–20 match cycles; encoder or servo failure mid-tournament is a predictable, preventable outcome; re-routing below the arc or through the hollow pivot shaft is required before approval',
            'Approve for Manufacturing — modern FTC encoder cables are rated for 10,000 flex cycles; at 30 matches per tournament and approximately 200 arm cycles per match, the cables will complete the tournament with 9,994 flex cycles of remaining life; no redesign is needed',
            'Approve for Manufacturing — the cable chafe risk can be mitigated at build time by wrapping the cable bundle in braided sleeving rated for 260°C; heat-resistant sleeving eliminates the chafe failure mode without any routing changes and costs less than 2 dollars per metre',
          ],
          correct:
            'Requires Redesign — two cables crossing the arm sweep arc at 45–60° will chafe through within 15–20 match cycles; encoder or servo failure mid-tournament is a predictable, preventable outcome; re-routing below the arc or through the hollow pivot shaft is required before approval',
        },
      },
      hint:
        'Any single criterion marked ✗ is a manufacturing hold. ' +
        'A design review is not a vote on the overall quality — ' +
        'one failed criterion means the design goes back for revision.',
      explanation:
        '**Design Alpha → Approve**: All eight criteria pass. This is a clean design. ' +
        'A single custom part (pivot bracket) is not a hold — it was manufactured in C2 and already proven.\n\n' +
        '**Design Beta → Requires Redesign**: SF 1.8 fails the 2.0 minimum. ' +
        'The fix is fast (thicker wall or mirrored bracket), but a design review is binary — ' +
        'pass or fail, not "close enough."\n\n' +
        '**Design Gamma → Requires Redesign**: 23mm CG exceeds the 20mm limit. ' +
        'No software fix exists for a robot that physically tips when the arm extends. ' +
        '"Close enough" reasoning leads to tipped robots on competition day.\n\n' +
        '**Design Delta → Requires Redesign**: Cables in the sweep arc are a time-bomb. ' +
        'They will chafe through — the question is which match they fail in. ' +
        'Braided sleeving reduces chafe but does not eliminate the flex fatigue at the contact point. ' +
        '🔑 Design reviews hold the line so competition day doesn\'t have to.',
    },

    // ── 5. Read-Only — Mission Challenge ──────────────────────────────────
    {
      id:    'c9-ex-5',
      title: 'Mission Challenge — Final Engineering Review',
      kind:  'read-only',
      description:
        'Your FTC team has completed the CAD model for the semester-long robot project. ' +
        'Perform the final engineering review before manufacturing begins. ' +
        'Review the complete sign-off report, then complete the Knowledge Check.',
      code:
`// ── FINAL ENGINEERING REVIEW — FTC SEMESTER PROJECT ─────────────────────────
//    Assembly: Complete FTC robot (C1–C9 design decisions applied)
//    Review: Manufacturing approval gate (C9)
//    Committee: Engineering Review (CAD Academy C9)

// ── Review Criteria — Final Status ───────────────────────────────────────────
//    Structural safety factor ≥ 2.0 (actual: 2.2):    ✅ PASS
//    CG shift ≤ 20mm with arm extended (actual: 18mm): ✅ PASS
//    Battery access ≤ 60 seconds (actual: 22 sec):     ✅ PASS
//    Any motor access ≤ 5 minutes (actual: 4 min):     ✅ PASS
//    All cables below arm sweep arc:                   ✅ PASS
//    Mechanism interference at any angle:               ✅ NONE
//    Custom parts ≤ 2 (actual: 1 pivot bracket):       ✅ PASS
//    Side mass imbalance ≤ 50g (actual: 45g):          ✅ PASS
//    Total mass ≤ 18,000g (actual: 3,840g):            ✅ PASS

// ── Engineering Review Score ──────────────────────────────────────────────────
//    Structural integrity:             ████████████  100%
//    Weight distribution:              ████████████  100%
//    Wiring safety:                    ████████████  100%
//    Mechanism clearance:              ████████████  100%
//    Engineering Review Score:                       100% ✓

// ── Competition Readiness ─────────────────────────────────────────────────────
//    Robot stable at full arm extension:   ████████████  100%
//    Field reset ≤ 60 seconds:             ████████████  100%
//    Any failure recoverable in < 5 min:   ████████████  100%
//    Arm and intake operate simultaneously: ███████████  100%
//    Competition Readiness:                            100% ✓

// ── Manufacturing Approval ────────────────────────────────────────────────────
//    All catalog components — no machining required:  ████████████  100%
//    Build time estimate: 2.5 hours:                  ████████████  100%
//    Single custom part (pivot bracket — pre-made):   ████████████  100%
//    All fasteners M3 socket cap (one hex key):       ████████████  100%
//    Complete BOM generated from goBILDA + REV:       ████████████  100%
//    Manufacturing Approval:                                        100% ✓

// ── FTC Connection ────────────────────────────────────────────────────────────
//    Experienced FTC teams review their robot designs before manufacturing
//    and again after each competition event.
//    Engineering reviews reduce failures, improve reliability, and help teams
//    build robots that perform consistently across 30 qualification matches.
//    A problem caught in review costs 30 minutes.
//    The same problem caught on competition day costs three matches.

// ── ROBOT APPROVED FOR MANUFACTURING ─────────────────────────────────────────
//    Proceed to CAD Academy C10: Design Documentation & Presentation.  ⚡

// CAD Academy C9 complete — proceed to the Knowledge Check.`,
      highlightLines: [],
    },

  ],

  // ── Knowledge Check — 5 Questions ────────────────────────────────────────────
  quiz: [
    {
      question:
        'Why do engineering teams conduct a formal design review before manufacturing begins?',
      choices: [
        'Catching a design problem on paper costs nothing to fix — a geometry change in CAD takes minutes; the same problem discovered after parts are manufactured requires scrapping the part, waiting for a replacement, and losing build time; design reviews are the lowest-cost quality gate in the engineering process',
        'Design reviews are required by FTC game manual rules; teams that skip the formal review process are subject to a 10-point penalty at their first qualification event and must submit a remediation plan to the regional review committee before competing again',
        'Engineering reviews allow the team to calculate the exact final robot mass before ordering materials; knowing the precise mass helps the team select the correct motor stall torque ratings and ensures no motor is overloaded during the competition season',
        'Design reviews generate the documentation required to submit a Design Award entry; without a formal review process with written findings and resolutions, the team\'s Design Award submission will be disqualified by the judges at the regional event',
      ],
      correctIndex: 0,
      explanation:
        'The fundamental economics of engineering: fixing a problem gets more expensive at every stage. ' +
        'A CAD change costs minutes. A manufacturing mistake costs days (scrap, reorder, rebuild). ' +
        'A competition failure costs matches. ' +
        'Design reviews are worth their time because they move problem discovery to the cheapest possible point — ' +
        'before anything physical exists.',
    },
    {
      question:
        'A robot design has a structural safety factor of 1.8. ' +
        'The engineering minimum is 2.0. What is the correct committee decision?',
      choices: [
        'Requires Redesign — a safety factor below the established minimum is a manufacturing hold regardless of how small the gap is; "1.8 is close to 2.0" is not an engineering argument; the committee\'s job is to hold the standard, not to negotiate it down',
        'Approve with a monitoring note — 1.8 is within 10% of the 2.0 standard; the team should inspect the component after each match at the first competition and replace it if any deformation is observed; a monitoring plan is equivalent to meeting the standard',
        'Approve for Manufacturing — safety factors are conservative by design; a factor of 1.8 means the component can still carry 180% of the expected load; since the expected load itself includes a safety margin, the effective real-world margin is considerably higher than 1.8',
        'Defer to competition — build the robot with the 1.8 safety factor, observe whether the component fails during practice matches, and only redesign if a failure is actually observed; theoretical calculations are not always accurate for the real competition environment',
      ],
      correctIndex: 0,
      explanation:
        'Design reviews are binary: pass or fail. ' +
        'The 2.0 minimum exists because it accounts for manufacturing variability, ' +
        'material property scatter, load estimation errors, and competition contact forces. ' +
        'A factor of 1.8 means those margins are already consumed. ' +
        '"Close to the standard" is not the same as meeting it. ' +
        '🔑 Committees that negotiate standards down are not doing engineering — they are rationalizing risk.',
    },
    {
      question:
        'During a design review, an engineer finds that all structural criteria pass ' +
        'but two encoder cables are routed across the arm\'s sweep arc. ' +
        'What is the correct severity classification?',
      choices: [
        'HIGH — cables in the sweep arc will chafe through within 15–20 match cycles; encoder failure mid-tournament is a predictable, preventable outcome; the design must be corrected before manufacturing regardless of how well all other criteria perform',
        'LOW — the structural review passed, which is the primary manufacturing criterion; cable routing is a build-time consideration, not a design issue; the builder can re-route the cables when assembling the robot without any CAD changes',
        'MEDIUM — the chafe risk is real but speculative; the actual failure timing depends on cable material, flex radius, and match cycle count; the team should build as designed and inspect cables after every 5 matches to catch degradation early',
        'LOW — modern FTC encoder cables are rated for thousands of flex cycles; at 30 matches per tournament the cables will not reach their rated flex limit within a single season; the design can be approved with a note to replace cables before the next season',
      ],
      correctIndex: 0,
      explanation:
        'Severity is determined by consequence, not probability. ' +
        'An encoder failure mid-match costs the robot its autonomous points at minimum ' +
        'and can cause erratic behavior that costs tele-op points as well. ' +
        'Cable chafe is a well-understood, predictable failure mode — not a speculative risk. ' +
        'The fix (re-route below the arc or through the hollow pivot shaft) is straightforward. ' +
        'A design review that approves a known failure mode is not a review — it is a formality.',
    },
    {
      question:
        'Six improvements are available for a robot, each taking between 20 minutes and 2 hours. ' +
        'Which approach correctly prioritizes them?',
      choices: [
        'Prioritize by competition impact — fix the improvement that prevents the most catastrophic failure first (e.g., SF < 2.0 cross-rail), then the one that restores the most scoring potential (e.g., drive shaft alignment), regardless of how long each fix takes',
        'Prioritize by implementation time — complete the fastest fixes first to show progress and build team momentum; longer fixes should be scheduled after all short fixes are complete so the team is not blocked on a single long task',
        'Prioritize by cost — implement the cheapest fixes first to stay within budget; more expensive improvements should be evaluated against the remaining season budget before committing; cost efficiency is the primary constraint for student teams',
        'Prioritize alphabetically by improvement label — alphabetical ordering removes personal bias from the prioritization process; without an objective ordering system, teams argue about which improvement matters most and waste time on the prioritization itself',
      ],
      correctIndex: 0,
      explanation:
        'Engineering prioritization is always by consequence, not convenience. ' +
        'A 30-minute fix that prevents catastrophic chassis collapse is more urgent ' +
        'than a 20-minute fix that marginally improves cable management. ' +
        'Speed and cost are constraints on the fix — they are not the prioritization criteria. ' +
        '🔑 The question is always: "What happens at competition if we do not fix this?" ' +
        'The answer with the worst consequence gets addressed first.',
    },
    {
      question:
        'What does "manufacturability" mean in an FTC engineering design review?',
      choices: [
        'A manufacturable design uses standard catalog components that can be built with common tools, completed within the build schedule, and reproduced from inventory if a part is damaged — reducing custom fabrication minimizes build time, build skill required, and competition-day repair risk',
        'Manufacturability is a measure of how precisely the parts can be cut and drilled; a highly manufacturable design requires tighter dimensional tolerances throughout, which ensures components fit together correctly and reduces the assembly time required at build sessions',
        'A manufacturable design is one that can be produced by professional CNC machining services; FTC teams that send parts out for professional machining achieve higher dimensional accuracy than teams that use hand tools, which directly improves mechanism reliability',
        'Manufacturability refers to the robot\'s compliance with FTC construction rules; a manufacturable design uses only permitted materials and construction methods as defined in the current season\'s game manual appendix on robot construction requirements',
      ],
      correctIndex: 0,
      explanation:
        'In FTC, manufacturability means: can this team build it correctly, on time, from available parts? ' +
        'A design that requires 8 custom welded brackets is not manufacturable for most student teams — ' +
        'it demands skills, equipment, and lead time that are rarely available in a competition season. ' +
        'A design built from goBILDA and REV catalog parts is manufacturable because ' +
        'any damaged component can be replaced from stock in minutes. ' +
        '🔑 The best robot is the one the team can build, rebuild, and repair under competition conditions.',
    },
  ],
};
