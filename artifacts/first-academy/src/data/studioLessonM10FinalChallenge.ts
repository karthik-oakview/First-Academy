import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-033 — "Mechanical Academy Final Challenge" ───────────────────────────
// Certification assessment for M1–M9.
// 500 XP · Master Mechanical Engineer badge · ~30-40 min
// Pass threshold: 12/15 (80%) on the final exam.

export const STUDIO_LESSON_M10_FINAL_CHALLENGE: StudioLesson = {
  missionId:  'MSN-033',
  title:      'Mechanical Academy Final Challenge',
  subtitle:   'Competition Ready — prove you can build and maintain a real FTC robot.',
  xp:         500,
  badge:      'master-mechanical-engineer',
  badgeEmoji: '🏆',
  badgeLabel: 'Master Mechanical Engineer',
  passThreshold: 12,

  completionMessage:
    'You have earned the Mechanical Academy Certificate. ' +
    'You can identify FTC robot components, select appropriate mechanisms, ' +
    'diagnose mechanical failures, perform pre-match inspections, and make ' +
    'sound engineering design decisions. You are competition-ready. ' +
    'Build something great.',

  exercises: [

    // ── 1. Fill-Blanks — Robot Inspection ─────────────────────────────────────
    {
      id:    'm10-ex-1',
      title: 'Challenge 1 — Robot Inspection',
      kind:  'fill-blanks',
      description:
        'Your team\'s robot has arrived at the competition pit. The inspection report flags ' +
        '8 mechanical issues that must be addressed before the first qualification match. ' +
        'For each flagged item, identify the correct diagnosis and fix.',
      codeTemplate:
`// ── COMPETITION PIT INSPECTION REPORT ────────────────────────────
//    Robot: APEX-7 · Alliance: Red · Match 1 in 30 minutes

// ── Item 1: Chassis Corner Bolt           ⚠ FLAG ─────────────────
//   Observation: Front-left corner structural bolt has visible play.
//   Vibration from previous practice runs may have loosened it.
//   Diagnosis + Fix: %%BLANK_screw%%

// ── Item 2: Right Front Wheel Assembly    ⚠ FLAG ─────────────────
//   Observation: Wheel contacts frame rail intermittently during spin.
//   Gap between wheel hub and frame measures 0 mm (should be 2 mm).
//   Diagnosis + Fix: %%BLANK_spacer%%

// ── Item 3: Left Drive Shaft Collar       ⚠ FLAG ─────────────────
//   Observation: Shaft collar on left rear axle has visible axial play.
//   Set screw is not fully seated against the shaft flat.
//   Diagnosis + Fix: %%BLANK_collar%%

// ── Item 4: Drivetrain Chain              ⚠ FLAG ─────────────────
//   Observation: Chain has >6 mm slack at midspan (limit: ~3 mm).
//   Clunking noise heard under acceleration during practice run.
//   Diagnosis + Fix: %%BLANK_chain%%

// ── Item 5: Arm Pivot Bracket             ⚠ FLAG ─────────────────
//   Observation: Right arm pivot bracket is visibly non-perpendicular.
//   Arm tracks 5° off-center throughout its range of motion.
//   Diagnosis + Fix: %%BLANK_bracket%%

// ── Item 6: Rear Left Mecanum Wheel       ⚠ FLAG ─────────────────
//   Observation: Rollers on rear-left wheel tilt opposite to other wheels.
//   Robot strafes correctly right but pulls forward when strafing left.
//   Diagnosis + Fix: %%BLANK_wheel%%

// ── Item 7: Scoring Arm Range of Motion   ⚠ FLAG ─────────────────
//   Observation: Arm slows and draws additional current at 60% extension.
//   No visible obstruction. Chain is correctly tensioned.
//   Diagnosis + Fix: %%BLANK_arm%%

// ── Item 8: Battery Retention System      ⚠ FLAG ─────────────────
//   Observation: Battery slides ~4 mm laterally under lateral acceleration.
//   Retention strap is present but not fully cinched.
//   Diagnosis + Fix: %%BLANK_battery%%`,
      blanks: {
        screw: {
          options: [
            'Loose structural bolt — vibration works hardware loose over repeated match cycles; torque-check the bolt with a hex driver and apply a light drop of thread-locking compound for competition retention',
            'Stripped bolt hole — the entire chassis corner must be replaced before the match',
            'Wrong bolt grade — the bolt must be replaced with a Grade 8 fastener rated for competition loads',
            'Normal settling — chassis bolts naturally loosen slightly under load and do not require tightening',
          ],
          correct: 'Loose structural bolt — vibration works hardware loose over repeated match cycles; torque-check the bolt with a hex driver and apply a light drop of thread-locking compound for competition retention',
        },
        spacer: {
          options: [
            'Missing or undersized spacer — the wheel hub is rubbing the frame rail, creating friction drag and uneven steering; insert a 2 mm spacer between the wheel and frame rail and verify clearance by hand before the match',
            'Bent frame rail — the rail must be straightened before the wheel can be realigned',
            'Wrong wheel size — the current wheel is too wide for the chassis and must be replaced',
            'Motor shaft misalignment — realign the drive motor to move the wheel away from the frame',
          ],
          correct: 'Missing or undersized spacer — the wheel hub is rubbing the frame rail, creating friction drag and uneven steering; insert a 2 mm spacer between the wheel and frame rail and verify clearance by hand before the match',
        },
        collar: {
          options: [
            'Loose shaft collar — the set screw is not engaging the shaft flat; reseat the collar against its reference face and tighten the set screw fully with a 3/32" hex key before the match',
            'Wrong collar size — replace the collar with one sized to the correct shaft diameter',
            'Worn shaft — the shaft must be replaced before the set screw can hold correctly',
            'Encoder interference — remove the encoder cable to allow the collar to seat properly',
          ],
          correct: 'Loose shaft collar — the set screw is not engaging the shaft flat; reseat the collar against its reference face and tighten the set screw fully with a 3/32" hex key before the match',
        },
        chain: {
          options: [
            'Chain tension too loose — excessive slack allows the chain to skip sprocket teeth under acceleration torque; adjust the tensioner or move the driven sprocket outward until midspan slack is approximately 3 mm',
            'Chain is stretched and must be replaced with a new chain of identical link count',
            'Sprocket tooth count mismatch — replace both sprockets with matching tooth counts',
            'Motor is overpowered for the chain gauge — reduce motor power output in software',
          ],
          correct: 'Chain tension too loose — excessive slack allows the chain to skip sprocket teeth under acceleration torque; adjust the tensioner or move the driven sprocket outward until midspan slack is approximately 3 mm',
        },
        bracket: {
          options: [
            'Bent pivot bracket — impact or over-torque has deformed the bracket mounting angle; replace the bracket before the match and verify arm tracking through full range of motion on the practice field',
            'Encoder miscalibration — recalibrate the arm encoder to correct for the 5° offset in software',
            'Motor mounting error — rotate the motor by 5° to compensate for the bracket misalignment',
            'Normal tolerance — all FTC brackets have ±5° tolerance and do not require correction',
          ],
          correct: 'Bent pivot bracket — impact or over-torque has deformed the bracket mounting angle; replace the bracket before the match and verify arm tracking through full range of motion on the practice field',
        },
        wheel: {
          options: [
            'Incorrect mecanum wheel orientation — mecanum wheels must be installed in an X pattern when viewed from above (rollers point inward toward center); the rear-left wheel is installed backwards and must be flipped to restore correct strafing geometry',
            'Defective wheel — the rollers are worn and must be replaced with a new wheel assembly',
            'Wrong motor direction — reverse the rear-left motor direction in software to compensate for the installed wheel orientation',
            'Chain skipping on the rear-left sprocket — adjust chain tension on the rear-left side to fix the asymmetric strafing behaviour',
          ],
          correct: 'Incorrect mecanum wheel orientation — mecanum wheels must be installed in an X pattern when viewed from above (rollers point inward toward center); the rear-left wheel is installed backwards and must be flipped to restore correct strafing geometry',
        },
        arm: {
          options: [
            'Arm binding — a wire, loose screw, or mechanical interference is increasing resistance at 60% extension; inspect the arm cable routing and all pivot hardware for anything that catches or tensions beyond that point, then clear the obstruction before the match',
            'Motor is underpowered at mid-extension — increase motor power by 20% in software to overcome the additional load',
            'Slide racking — the arm is twisting under its own weight; add a second slide rail in parallel to prevent the racking',
            'Battery low — the voltage drop at mid-extension is causing reduced motor performance; replace the battery',
          ],
          correct: 'Arm binding — a wire, loose screw, or mechanical interference is increasing resistance at 60% extension; inspect the arm cable routing and all pivot hardware for anything that catches or tensions beyond that point, then clear the obstruction before the match',
        },
        battery: {
          options: [
            'Unsecured battery — lateral movement shifts the center of gravity and can disconnect the power connector during hard turns; fully cinch the retention strap, verify the battery cannot slide under aggressive driving, and add a secondary retention clip if available',
            'Wrong battery voltage — the battery must be replaced with a fully charged unit rated for FTC competition',
            'Battery mount is too loose — replace the mounting bracket with a tighter tolerance fixture before the match',
            'Normal movement — batteries always shift slightly under lateral acceleration and do not require additional securing',
          ],
          correct: 'Unsecured battery — lateral movement shifts the center of gravity and can disconnect the power connector during hard turns; fully cinch the retention strap, verify the battery cannot slide under aggressive driving, and add a secondary retention clip if available',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Match each symptom to its root cause: bolt play → loose hardware. ' +
        'Zero wheel clearance → missing spacer. Shaft play → loose collar. ' +
        'Chain clunk → tension. Off-center arm → bent bracket. Asymmetric strafe → wheel orientation. ' +
        'Binds at fixed point → obstruction. Battery slides → unsecured retention.',
      explanation:
        'All eight inspection findings trace to one of three categories: ' +
        'loose hardware (bolt, collar, battery), missing or misassembled hardware (spacer, wheel orientation, bracket), ' +
        'or mechanical interference (chain tension, arm binding). ' +
        'A pre-match inspection that catches all eight takes 10–15 minutes. ' +
        'Missing any single one risks a match failure worth 30–60 points.\n\n' +
        '🏁 Coach Tip: Assign one student to own the inspection checklist. ' +
        'That person checks every item by hand — no item is "probably fine."',
    },

    // ── 2. Fill-Blanks — Diagnose the Failure ─────────────────────────────────
    {
      id:    'm10-ex-2',
      title: 'Challenge 2 — Diagnose the Failure',
      kind:  'fill-blanks',
      description:
        'Five FTC robots are experiencing mechanical failures during a scrimmage. ' +
        'For each failure, select the most likely mechanical root cause. ' +
        'One correct diagnosis per robot — choose carefully.',
      codeTemplate:
`// ── FAILURE DIAGNOSIS REPORT ─────────────────────────────────────

// ── Robot 1: Drifts Left at Full Power ───────────────────────────
//   Behaviour: Robot drives straight at 40% power but curves left
//              at 70%+ power. All four wheels spin when lifted.
//   Most likely cause: %%BLANK_drift%%

// ── Robot 2: Arm Stalls Halfway Up ───────────────────────────────
//   Behaviour: Arm raises normally to 45° then stalls and trips
//              the motor protection. No visible mechanical block.
//   Most likely cause: %%BLANK_stall%%

// ── Robot 3: Lift Twists at Full Extension ────────────────────────
//   Behaviour: Linear slide carriage rotates 15° at full extension,
//              causing game pieces to miss the junction post.
//   Most likely cause: %%BLANK_twist%%

// ── Robot 4: Intake Jams Every 3–4 Cycles ─────────────────────────
//   Behaviour: Roller intake collects the first 3–4 game pieces
//              cleanly, then jams and requires manual clearing.
//   Most likely cause: %%BLANK_jam%%

// ── Robot 5: Wheel Slips Under Hard Braking ───────────────────────
//   Behaviour: All four wheels lock up when the driver decelerates
//              hard. The robot slides 1–2 feet past the target zone.
//   Most likely cause: %%BLANK_slip%%`,
      blanks: {
        drift: {
          options: [
            'Wheel rubbing the frame on the left side — increased rolling resistance on the left at high power causes a net rightward force on the chassis; inspect wheel clearance on both sides and add spacers to restore equal 2 mm gaps',
            'Left motors are wired in reverse — the motor direction setting causes the left side to push harder at high power',
            'Left mecanum wheels are installed backwards — the roller orientation creates a lateral force component at full power',
            'Battery is mounted off-center — the weight asymmetry causes a steering bias at high motor loads',
          ],
          correct: 'Wheel rubbing the frame on the left side — increased rolling resistance on the left at high power causes a net rightward force on the chassis; inspect wheel clearance on both sides and add spacers to restore equal 2 mm gaps',
        },
        stall: {
          options: [
            'Arm binding against internal wiring or a mis-routed cable — beyond 45° the cable tensions against a moving part, increasing load until the motor protection trips; re-route and zip-tie all cables with sufficient slack through the full range of motion',
            'Motor gear ratio is too low — the motor stalls because it lacks sufficient torque for the arm\'s weight at 45°',
            'Arm counterbalance spring is too strong — the spring force exceeds the motor torque at mid-extension',
            'Battery voltage is too low — reduced voltage limits motor current and causes the protection circuit to trip early',
          ],
          correct: 'Arm binding against internal wiring or a mis-routed cable — beyond 45° the cable tensions against a moving part, increasing load until the motor protection trips; re-route and zip-tie all cables with sufficient slack through the full range of motion',
        },
        twist: {
          options: [
            'Slide racking — the carriage load is off-center relative to the single slide rail; the off-axis moment increases with extension, causing the carriage to rotate; add a second parallel slide rail to distribute the load and eliminate the racking moment',
            'Slide motor is overpowered — reduce motor speed to prevent the carriage from rotating at full extension',
            'Slide rail is bent — replace the slide rail with a new straight extrusion',
            'End effector is too heavy — remove weight from the end effector to reduce the racking moment at full extension',
          ],
          correct: 'Slide racking — the carriage load is off-center relative to the single slide rail; the off-axis moment increases with extension, causing the carriage to rotate; add a second parallel slide rail to distribute the load and eliminate the racking moment',
        },
        jam: {
          options: [
            'Intake channel geometry accumulates game pieces over multiple cycles — a slightly undersized channel allows the first pieces through but the fourth piece catches on a preceding piece or a lip; widen the exit channel and add a funnel guide to center pieces consistently',
            'Intake motor is underpowered — increase motor voltage to provide more roller torque for consistent intake',
            'Rollers are worn and must be replaced — smooth rollers lose grip after 3–4 game pieces',
            'Game pieces are non-standard size — request replacement game pieces from the tournament organizers',
          ],
          correct: 'Intake channel geometry accumulates game pieces over multiple cycles — a slightly undersized channel allows the first pieces through but the fourth piece catches on a preceding piece or a lip; widen the exit channel and add a funnel guide to center pieces consistently',
        },
        slip: {
          options: [
            'Wheels are locking without sufficient traction to decelerate — the robot\'s momentum exceeds wheel grip on hard deceleration; add a software ramping deceleration profile to avoid abrupt power cutoffs, and inspect wheel surfaces for wear that reduces traction',
            'Wheel hubs are loose — the wheels are spinning on the shaft instead of braking the robot',
            'Drivetrain chain is skipping — the chain skips under deceleration torque, releasing the wheel from the motor',
            'Battery voltage drop — low voltage reduces the braking torque the motors can apply, causing wheel slip',
          ],
          correct: 'Wheels are locking without sufficient traction to decelerate — the robot\'s momentum exceeds wheel grip on hard deceleration; add a software ramping deceleration profile to avoid abrupt power cutoffs, and inspect wheel surfaces for wear that reduces traction',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Drift at high power = friction asymmetry. Stall at fixed point = binding/cable. ' +
        'Lift twist = racking (off-center load). Cyclic jam = geometry/accumulation. ' +
        'Slide-on-brake = traction + deceleration profile.',
      explanation:
        'Each failure has a mechanical signature. Symptoms that appear only above a ' +
        'power threshold (drift, stall) point to load-dependent causes like friction or binding. ' +
        'Symptoms at a fixed position (stall at 45°, twist at full extension) point to ' +
        'geometry problems at that specific point. Cyclic symptoms (jam every 3–4 cycles) ' +
        'point to accumulation or channel geometry. ' +
        'Diagnosing quickly during a match and in the pit is one of the highest-leverage skills ' +
        'an FTC team can develop.\n\n' +
        '🏁 Coach Tip: Keep a failure log across the season. ' +
        'Each failure you\'ve seen before takes 30 seconds to diagnose the second time.',
    },

    // ── 3. Fill-Blanks — Improve the Design ───────────────────────────────────
    {
      id:    'm10-ex-3',
      title: 'Challenge 3 — Improve the Design',
      kind:  'fill-blanks',
      description:
        'Your team is redesigning a robot for the Apex Challenge after a difficult first event. ' +
        'Make five engineering decisions. Each choice directly affects Mobility, Reliability, ' +
        'Stability, and Scoring Ability.',
      codeTemplate:
`// ── ROBOT DESIGN IMPROVEMENT — APEX CHALLENGE ─────────────────────
//    Current Overall Engineering Score: 61 / 100
//    Target: 80+ for elimination rounds

// ── Decision 1: Drivetrain Upgrade ────────────────────────────────
//   Current: Tank drive (slow corridor approach, 2 pts/cycle avg)
//   Game requires: Precise junction alignment in tight corridors
//   Best upgrade: %%BLANK_drive%%

// ── Decision 2: Lift Mechanism Change ─────────────────────────────
//   Current: Single pivot arm (inconsistent high-junction placement)
//   Game requires: Repeatable 26-inch placement, both junctions
//   Best upgrade: %%BLANK_lift%%

// ── Decision 3: End Effector Redesign ─────────────────────────────
//   Current: 2-finger claw (requires precise alignment, slow cycle)
//   Game requires: Fast multi-shape game piece collection
//   Best upgrade: %%BLANK_effector%%

// ── Decision 4: Gear Ratio Adjustment ─────────────────────────────
//   Current: 1:1 ratio on drive motors (top speed but no torque reserve)
//   Problem: Robot struggles to accelerate with a full game piece load
//   Best adjustment: %%BLANK_gear%%

// ── Decision 5: Weight Distribution Fix ───────────────────────────
//   Current: Battery mounted at robot front (tips forward at full arm)
//   Problem: Robot tips forward when arm extends to high junction
//   Best fix: %%BLANK_weight%%`,
      blanks: {
        drive: {
          options: [
            'Mecanum wheel drivetrain — enables direct sideways strafing into junction alignment without a turn sequence, cutting approach time by 2–4 seconds per cycle and directly improving Mobility and Scoring Ability',
            'Swerve drive — maximum mobility but requires advanced mechanical and software design beyond a first-season rebuild timeline',
            'Omni-wheel drivetrain — reduces traction and is less suitable for a loaded robot pushing against defense',
            'Six-wheel tank drive — adds traction but does not address the corridor alignment problem that costs cycle time',
          ],
          correct: 'Mecanum wheel drivetrain — enables direct sideways strafing into junction alignment without a turn sequence, cutting approach time by 2–4 seconds per cycle and directly improving Mobility and Scoring Ability',
        },
        lift: {
          options: [
            'Two-stage linear slides — extend vertically to a consistent 26-inch height with encoder-based position control, making both junction heights repeatable every cycle and directly improving Scoring Ability and Reliability',
            'Three-stage cascade lift — reaches greater height but adds cable management complexity and a third failure point over a two-stage design',
            'Scissor lift — compact when collapsed but slower than linear slides and harder to control precisely for junction placement',
            'Telescoping arm — provides reach at an angle rather than vertically, making consistent junction placement harder to program than straight-up linear slides',
          ],
          correct: 'Two-stage linear slides — extend vertically to a consistent 26-inch height with encoder-based position control, making both junction heights repeatable every cycle and directly improving Scoring Ability and Reliability',
        },
        effector: {
          options: [
            'Roller intake — actively spins to pull in game pieces regardless of approach angle, reducing collection time and handling both cone and block shapes without precise pre-alignment, directly improving Mobility and Scoring Ability',
            'Three-finger claw — adds a third jaw for more secure grip but still requires precise piece alignment before closing',
            'Passive funnel guide — collects without a motor but cannot eject game pieces on command, reducing placement flexibility',
            'Vacuum intake — fast collection but requires a pump and tubing that adds weight and maintenance complexity',
          ],
          correct: 'Roller intake — actively spins to pull in game pieces regardless of approach angle, reducing collection time and handling both cone and block shapes without precise pre-alignment, directly improving Mobility and Scoring Ability',
        },
        gear: {
          options: [
            'Switch to a 3:1 reduction ratio — triples the available torque at the wheel while reducing top speed; the robot accelerates reliably under game piece load and absorbs defense impacts without stalling, improving Reliability and Stability',
            'Switch to a 5:1 reduction ratio — provides maximum torque but reduces top speed to the point where the robot cannot reach the high junction in the available match time',
            'Keep the 1:1 ratio but add a second motor — doubles torque without changing speed, but adds weight and complexity',
            'Switch to a 1:2 overdrive ratio — increases top speed but further reduces torque, making the acceleration problem worse under load',
          ],
          correct: 'Switch to a 3:1 reduction ratio — triples the available torque at the wheel while reducing top speed; the robot accelerates reliably under game piece load and absorbs defense impacts without stalling, improving Reliability and Stability',
        },
        weight: {
          options: [
            'Relocate the battery to the rear of the robot — places a counterbalancing mass behind the drive axle, offsetting the forward moment created by the arm when extended, directly improving Stability and preventing tipping at high-junction scoring position',
            'Add a ballast weight to the front — adds more mass to the tipping side, making the problem worse',
            'Reduce arm reach to lower the tipping moment — sacrifices high-junction scoring ability to address the stability problem',
            'Increase motor power on the rear wheels — creates a backward pulling force that prevents tipping without addressing the center of gravity issue',
          ],
          correct: 'Relocate the battery to the rear of the robot — places a counterbalancing mass behind the drive axle, offsetting the forward moment created by the arm when extended, directly improving Stability and preventing tipping at high-junction scoring position',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Tight corridors → mecanum. Inconsistent height → linear slides. ' +
        'Slow multi-shape collection → roller intake. Torque deficit under load → increase reduction ratio. ' +
        'Forward tipping with extended arm → move battery to rear.',
      explanation:
        'Each design decision targets a specific measured problem: corridor alignment, ' +
        'height repeatability, collection speed, load torque, and center of gravity. ' +
        'Notice that every correct answer includes an explanation of which performance ' +
        'attributes it directly improves. Good engineering decisions are always tied to ' +
        'specific game requirements and measured performance gaps.\n\n' +
        'A robot that makes all five improvements would see Mobility increase from junction ' +
        'approach speed gains, Reliability improve from more consistent mechanisms, ' +
        'Stability improve from rear battery placement, and Scoring Ability improve from ' +
        'faster cycles and repeatable junction placement.\n\n' +
        '🏁 Coach Tip: After every event, write down the top three things that cost your team ' +
        'match points. Your next design iteration should target those three things specifically.',
    },

    // ── 4. Drag-Blocks — Match Readiness ──────────────────────────────────────
    {
      id:    'm10-ex-4',
      title: 'Challenge 4 — Match Readiness',
      kind:  'drag-blocks',
      description:
        'Your robot must be competition-ready in 12 minutes. ' +
        'Arrange the seven pre-match preparation tasks in the correct priority order ' +
        'to achieve 100% match readiness before the first qualification match.',
      blocks: [
        { id: 'battery',  label: 'Battery',  code: 'Secure battery — seat fully, cinch retention strap, verify charge level above 80%' },
        { id: 'hardware', label: 'Hardware', code: 'Tighten all hardware — torque-check chassis bolts, shaft collars, arm pivots, slide mounts' },
        { id: 'chain',    label: 'Chain',    code: 'Check chain tension — verify ~3 mm midspan slack on all drive and mechanism chains' },
        { id: 'drive',    label: 'Drivetrain', code: 'Verify drivetrain — all four wheels spin freely, no rub against frame, no shaft play' },
        { id: 'arm',      label: 'Arm',      code: 'Test arm — full range of motion, no binding, collar seated, cable routing clear' },
        { id: 'claw',     label: 'Claw/Intake', code: 'Test claw or intake — complete open/close cycle, grip strength confirmed on game piece' },
        { id: 'slides',   label: 'Slides',   code: 'Inspect slides — extend to both junction heights, no racking, confirm encoder positions' },
      ],
      solution: [
        'battery',
        'hardware',
        'chain',
        'drive',
        'arm',
        'claw',
        'slides',
      ],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Power first → structure → transmission → drivetrain → mechanisms (arm → claw → slides). ' +
        'The battery must be seated before any system can be tested. ' +
        'Hardware comes before chain because loose hardware invalidates the chain tension check.',
      explanation:
        'Battery first — every test depends on power. ' +
        'Hardware tightening comes before chain and drivetrain checks because a loose chassis bolt ' +
        'or shaft collar will produce false readings in the mechanism tests. ' +
        'Chain is checked after hardware because a loose sprocket mount creates incorrect tension. ' +
        'The drivetrain is verified before arm and claw because drivetrain failure eliminates ' +
        'all scoring ability — you need to know that first. ' +
        'Arm before claw because the arm is the structural parent — a binding arm invalidates ' +
        'the claw reach test. Slides last because they represent the most complex subsystem ' +
        'and the final integration check before the match.\n\n' +
        '🏁 Coach Tip: A competition-ready robot is not just mechanically sound — ' +
        'it is a robot that has been tested in sequence by a team that knows their checklist.',
    },

    // ── 5. Read-Only — Certification Exam Intro ───────────────────────────────
    {
      id:    'm10-ex-5',
      title: '⭐ Final Certification Exam',
      kind:  'read-only',
      description:
        'You have completed all four challenges. The final certification exam covers ' +
        'everything from M1 to M9: chassis, hardware, drivetrains, gear ratios, power ' +
        'transmission, arms, end effectors, reliability, and robot design strategy. ' +
        '15 questions. You need 12/15 (80%) to earn the Mechanical Academy Certificate. ' +
        'You may retake the exam if you score below 80%. Good luck, Engineer.',
      code:
`// ── MECHANICAL ACADEMY FINAL EXAM ─────────────────────────────────
//    Covering: M1–M9 — The Complete Mechanical Track

// Topics:
//   M1 · Chassis        — Frame rails, cross members, mounting plates
//   M2 · Hardware       — Screws, bolts, bearings, shaft collars, spacers
//   M3 · Drivetrains    — Tank, Mecanum, Omni; advantages & disadvantages
//   M4 · Gear Ratios    — Speed-torque trade-off, ratio calculation
//   M5 · Power Trans.   — Spur gears, timing belts, chain & sprocket
//   M6 · Arms & Lifts   — Pivot arms, linear slides, four-bar, cascade
//   M7 · End Effectors  — Claws, roller intakes, passive intakes, funnels
//   M8 · Reliability    — Pre-match inspection, failure diagnosis, pit crew
//   M9 · Design         — Game analysis, mechanism selection, trade-offs

// Exam format:
//   15 multiple-choice questions
//   Passing score: 12 / 15  (80%)
//   Unlimited retakes — highest score saved
//   Time limit: none

// Certificate awarded on passing: 🏆 Mechanical Academy Certificate
// Badge awarded on passing:       🔧 Master Mechanical Engineer

// Press Continue when ready.`,
      highlightLines: [17],
    },

  ],

  // ── Final Certification Exam — 15 Questions ───────────────────────────────────
  quiz: [
    // ── M1: Chassis ──────────────────────────────────────────────────────────
    {
      question: 'What is the primary structural function of frame rails on an FTC robot chassis?',
      choices: [
        'Frame rails carry the primary loads of the drivetrain and mounted mechanisms, providing the rigid structural path that distributes impact forces and vibration across the chassis',
        'Frame rails are decorative elements that provide mounting points for aesthetic panels',
        'Frame rails primarily serve as conduits for wiring, keeping cables organized inside the structure',
        'Frame rails set the robot\'s center of gravity by concentrating mass along the outer edges',
      ],
      correctIndex: 0,
      explanation:
        'Frame rails are the primary structural members of an FTC robot. They carry drivetrain loads, ' +
        'mechanism mounting forces, and impact energy from collisions. A rigid frame rail path ensures ' +
        'that forces distribute across the full chassis rather than concentrating at single points, ' +
        'preventing localized failures under match conditions.',
    },
    // ── M2: Hardware ─────────────────────────────────────────────────────────
    {
      question: 'A shaft collar is used to keep a wheel at a fixed position on a drive shaft. What is the correct installation procedure?',
      choices: [
        'Seat the collar face flush against the reference surface (bearing block or frame) and tighten the set screw firmly against the shaft flat with a hex key',
        'Install the collar at any position on the shaft and tighten the set screw as tight as possible to prevent movement',
        'Install the collar after the wheel using a lock nut instead of a set screw for competition-level retention',
        'Leave a 1–2 mm gap between the collar and the reference face to allow for thermal expansion during the match',
      ],
      correctIndex: 0,
      explanation:
        'A shaft collar must be seated against a reference surface (bearing block face, frame wall) so ' +
        'it has a solid stop to push against when axial force is applied. If the collar floats in space, ' +
        'it will slide under load. The set screw must engage the shaft flat — tightening against a round ' +
        'shaft allows the collar to spin and migrate. Proper installation: seat against reference → tighten set screw on flat.',
    },
    // ── M3: Drivetrains ───────────────────────────────────────────────────────
    {
      question: 'Which drivetrain type allows a robot to move sideways (strafe) without turning?',
      choices: [
        'Mecanum wheel drivetrain — the angled rollers generate lateral force components that combine to produce net sideways motion when opposite wheels spin in opposite directions',
        'Tank drivetrain — differential wheel speeds allow sideways movement through coordinated turning',
        'Omni-wheel drivetrain — free-spinning passive rollers allow lateral movement without active motor control',
        'Swerve drivetrain — all wheels rotate together around a vertical axis to produce sideways movement',
      ],
      correctIndex: 0,
      explanation:
        'Mecanum wheels have rollers mounted at 45° to the wheel axis. When the four motors are ' +
        'driven in specific combinations (e.g. front-left and rear-right forward, others reverse), ' +
        'the 45° roller forces cancel in the forward direction and add in the lateral direction, ' +
        'producing net strafing. Tank drive cannot strafe. Omni-wheels require external force to slide. ' +
        'Swerve requires the whole module to rotate first.',
    },
    // ── M3: Drivetrains ───────────────────────────────────────────────────────
    {
      question: 'What is the primary disadvantage of a tank drive compared to a mecanum drive for FTC competition?',
      choices: [
        'Tank drive cannot strafe — to align with a scoring target from the side, the robot must stop, spin in place to face the target, then drive forward, adding 2–4 seconds per cycle compared to a mecanum robot that strafes directly',
        'Tank drive provides less traction than mecanum drive, causing wheel slipping during defensive play',
        'Tank drive requires more motors than mecanum, increasing robot weight and power consumption',
        'Tank drive cannot be used for autonomous because encoder-based positioning is less accurate than mecanum',
      ],
      correctIndex: 0,
      explanation:
        'The primary practical limitation of tank drive in FTC is the inability to strafe. ' +
        'When junction posts are approached from the side, tank robots must perform a full turn ' +
        'sequence. In a game with tight corridors and many scoring targets, this costs 2–4 seconds ' +
        'per cycle. Over 15 cycles per match, that is 30–60 seconds — enough for 5–10 extra scoring ' +
        'opportunities lost to turning. Tank drive is simpler and more reliable but pays a cycle-time cost.',
    },
    // ── M4: Gear Ratios ───────────────────────────────────────────────────────
    {
      question: 'A robot uses a 4:1 gear ratio on its drive motors. What effect does this have compared to a 1:1 ratio?',
      choices: [
        'The 4:1 ratio multiplies available torque by 4× while reducing wheel speed to 1/4 of the motor\'s free speed, giving the robot stronger acceleration and more resistance to defensive pushing',
        'The 4:1 ratio increases wheel speed to 4× the motor\'s free speed, making the robot faster but reducing torque',
        'The 4:1 ratio only affects the arm mechanism — drivetrain gear ratios have no effect on torque or speed',
        'The 4:1 ratio doubles torque and halves speed because it splits the ratio improvement between both attributes equally',
      ],
      correctIndex: 0,
      explanation:
        'Gear ratio is a direct trade-off between torque and speed. A 4:1 reduction means ' +
        'the output shaft turns at 1/4 the motor speed but delivers 4× the motor torque. ' +
        'This gives the robot more acceleration force at the wheel and more resistance to ' +
        'being pushed by defenders. The speed penalty means top speed is reduced — ' +
        'the design choice is whether the game rewards speed or torque more.',
    },
    // ── M5: Power Transmission ────────────────────────────────────────────────
    {
      question: 'Why does chain skip occur during hard acceleration on an FTC robot?',
      choices: [
        'The chain has too much slack — under high torque acceleration, the loose chain lifts off the sprocket teeth and re-engages with a clunk; correct tension (~3 mm midspan slack) prevents skipping',
        'The chain is too tight — excessive tension prevents the sprocket from rotating freely under acceleration loads',
        'The sprockets are the wrong size — mismatched tooth counts cause the chain to skip at high torque',
        'The motor is overpowered — reducing motor power eliminates chain skip by reducing the peak torque load',
      ],
      correctIndex: 0,
      explanation:
        'A properly tensioned chain maintains full contact with sprocket teeth at all loads. ' +
        'When tension is too loose, the chain sags between sprockets. Under acceleration torque, ' +
        'the chain is pulled taut suddenly, which can cause it to jump a tooth or more — ' +
        'producing the characteristic clunk. The fix is tensioning: add a tensioner or move ' +
        'the driven sprocket until midspan slack is approximately 3 mm.',
    },
    // ── M6: Arms & Lifts ──────────────────────────────────────────────────────
    {
      question: 'Which lifting mechanism extends in a straight vertical line, providing the most repeatable height for encoder-based junction placement?',
      choices: [
        'Linear slides — the carriage travels along a fixed rail and extends vertically, so the end effector height is directly proportional to slide extension and easy to control with an encoder target',
        'Pivot arm — the arm sweeps an arc, providing the longest possible reach at any angle',
        'Four-bar linkage — the end effector maintains a fixed orientation while sweeping an arc that approximates vertical movement',
        'Cascade lift — the multiple extending stages provide the greatest total reach of any FTC mechanism',
      ],
      correctIndex: 0,
      explanation:
        'Linear slides move the carriage in a straight line along the rail axis. ' +
        'If the rail is vertical, the carriage moves vertically. This direct relationship ' +
        'between motor encoder counts and carriage height makes position control simple and repeatable. ' +
        'A pivot arm moves in an arc — height and horizontal position both change as the angle changes, ' +
        'requiring a more complex position model. Linear slides trade maximum reach for precision and repeatability.',
    },
    // ── M7: End Effectors ─────────────────────────────────────────────────────
    {
      question: 'Which end effector type is best suited for collecting both cone-shaped and cube-shaped game pieces without precise pre-alignment?',
      choices: [
        'Roller intake — the spinning rollers actively draw pieces in regardless of approach angle, accommodating both cones and cubes with a wide acceptance range',
        'Two-finger claw — the precise jaws provide firm grip on any shape when the approach is correct',
        'Passive funnel guide — the fixed geometry accommodates multiple shapes without a motor',
        'Single-jaw gripper — simpler than a two-finger claw and works on any convex game piece shape',
      ],
      correctIndex: 0,
      explanation:
        'A roller intake spins to actively pull pieces into the collection zone. ' +
        'The spinning rollers compensate for small approach angle errors and can grip both ' +
        'conical and cubic shapes that contact the roller surface. A two-finger claw requires ' +
        'the piece to be precisely positioned between the jaws. A passive funnel relies on ' +
        'geometry rather than active grip. For multi-shape, fast-cycle collection, ' +
        'roller intakes are the most forgiving choice.',
    },
    // ── M7: End Effectors ─────────────────────────────────────────────────────
    {
      question: 'A two-finger servo claw fails to hold a game piece securely on one side during scoring. What is the most likely mechanical cause?',
      choices: [
        'One finger servo is slipping or has shifted from its zero position — check that both servo horn screws are tight and recalibrate the servo positions so both fingers close symmetrically',
        'The claw is too heavy — remove weight from the fingers to reduce the grip force required',
        'The game piece is too slippery — apply grip tape to the finger contact surfaces',
        'The servo motor is underpowered — replace with a higher-torque servo on the weaker finger side',
      ],
      correctIndex: 0,
      explanation:
        'Asymmetric claw grip almost always indicates that one servo is not matching the other\'s position. ' +
        'This can happen if a servo horn screw is loose (the horn slips on the shaft), ' +
        'the servo has physically shifted from its calibrated zero, or the servo position value ' +
        'in code was set differently for each finger. The first check is always hardware: ' +
        'are both servo horns tight and at the same angle? Then check the software position values.',
    },
    // ── M8: Reliability ───────────────────────────────────────────────────────
    {
      question: 'What is the correct pre-match inspection order for an FTC robot?',
      choices: [
        'Battery → Hardware → Drivetrain → Arm mechanisms → Intake/claw → Slides → Full driver test',
        'Full driver test → Battery → Hardware → Drivetrain → Arm mechanisms → Intake/claw → Slides',
        'Arm mechanisms → Slides → Intake/claw → Drivetrain → Hardware → Battery → Full driver test',
        'Hardware → Battery → Arm mechanisms → Slides → Intake/claw → Drivetrain → Full driver test',
      ],
      correctIndex: 0,
      explanation:
        'The correct order is power first (battery), then structure (hardware), ' +
        'then the primary scoring system (drivetrain), then mechanisms (arm → intake → slides), ' +
        'and finally integration (driver test). Battery must be first because every test needs power. ' +
        'Hardware must be before mechanism tests because a loose chassis bolt invalidates what you ' +
        'observe in the mechanism test. The driver test is last because it validates the entire ' +
        'integrated system — passing it confirms all prior checks were correct.',
    },
    // ── M8: Reliability ───────────────────────────────────────────────────────
    {
      question: 'During a match, your robot\'s arm suddenly moves noticeably slower than normal. What is the correct in-match response?',
      choices: [
        'Continue the match conservatively using the arm at a slower speed, note the symptom, and diagnose the cause in the pit after the match — the match always runs to completion unless there is a safety issue',
        'Stop the robot immediately to prevent motor damage from the increased friction causing the slowdown',
        'Increase motor power in software from the driver station to compensate for the increased resistance',
        'Have the drive coach call a timeout to address the mechanical issue during the match',
      ],
      correctIndex: 0,
      explanation:
        'The cardinal rule of match-day decision-making is: finish the match. ' +
        'A robot running at reduced performance still scores partial points. ' +
        'Stopping to diagnose costs the remaining match time entirely. ' +
        'Increasing motor power against increased friction risks tripping the motor protection ' +
        'and disabling the arm entirely. FTC does not allow hardware-repair timeouts during play. ' +
        'Complete the match, note the failure mode precisely, and fix it in the pit.',
    },
    // ── M9: Robot Design ──────────────────────────────────────────────────────
    {
      question: 'An FTC team needs to score game pieces at a 24-inch junction. They are choosing between a pivot arm and linear slides. Which is better for consistent autonomous placement and why?',
      choices: [
        'Linear slides — they extend vertically to a consistent height every cycle, making encoder-based position control straightforward; a pivot arm moves in an arc that changes both height and horizontal position simultaneously',
        'Pivot arm — the arc motion is easier to program in the FTC SDK because only one encoder needs to be tracked instead of two',
        'Both are equally accurate — the choice depends only on team preference and prior experience with each mechanism',
        'Pivot arm — it reaches the 24-inch junction at a longer effective arm length, providing more positioning margin',
      ],
      correctIndex: 0,
      explanation:
        'Linear slides move in one dimension: directly along the slide axis. ' +
        'If the slide is vertical, the end effector height is a direct function of encoder position. ' +
        'A pivot arm sweeps an arc — both the height and horizontal position change as the angle changes. ' +
        'To position the claw at a specific junction point, you need to solve for the correct angle ' +
        'that places the end effector at exactly the right 2D position, which depends on arm geometry. ' +
        'Linear slides require no such calculation — height = extension length.',
    },
    // ── M9: Robot Design ──────────────────────────────────────────────────────
    {
      question: 'Your FTC team is starting their first season. Which design principle should guide your first robot build?',
      choices: [
        'Simplicity — minimize moving parts and mechanism complexity; a simple robot that completes every match earns more total points across a day of competition than a complex robot that breaks twice',
        'Maximum scoring potential — build the mechanism that scores the highest points per piece, regardless of complexity, because championship teams use the most capable robots',
        'Speed — a fast robot scores more cycles per match, which is the highest-value optimization for a new team',
        'Aesthetics — a well-built robot attracts judges\' attention and earns presentation awards that supplement match scores',
      ],
      correctIndex: 0,
      explanation:
        'For a first-season team, reliability is the highest-value engineering attribute. ' +
        'A complex robot that performs at 100% when working but breaks in two of ten matches ' +
        'scores fewer total points than a simple robot that performs at 80% but completes every match. ' +
        'FTC competition rewards consistency across all qualification matches — ' +
        'a robot that always parks is worth 100 guaranteed points that the complex robot loses ' +
        'during the matches it breaks down. Simplicity first, performance second.',
    },
    // ── M9: Robot Design ──────────────────────────────────────────────────────
    {
      question: 'What is a design trade-off in FTC robot engineering?',
      choices: [
        'A conscious decision that improves one performance attribute (e.g. height reach) while accepting a reduction in another (e.g. reliability) — the best designs make trade-offs intentionally and explicitly',
        'A mistake made during the build phase that must be corrected before the first match',
        'A backup mechanism added to the robot in case the primary mechanism fails during competition',
        'A software parameter that can be adjusted between matches to optimize performance for the current field conditions',
      ],
      correctIndex: 0,
      explanation:
        'Engineering trade-offs are not mistakes — they are deliberate choices. ' +
        'Every design decision that improves one attribute affects at least one other. ' +
        'Adding a third slide stage increases height reach (benefit) but adds a cable run ' +
        'and potential failure point (cost). Switching to mecanum improves positioning precision ' +
        '(benefit) but adds four more rollers to maintain (cost). ' +
        'The difference between a good engineer and a great one is whether they identify ' +
        'trade-offs before building or discover them during competition.',
    },
    // ── M1-M9: Comprehensive ─────────────────────────────────────────────────
    {
      question: 'Which statement best describes mechanical excellence in FTC robotics?',
      choices: [
        'Mechanical excellence is building a robot that performs reliably throughout an entire competition day — combining strong design, reliable construction, smart engineering decisions, and consistent maintenance across all ten qualification matches',
        'Mechanical excellence is maximizing the robot\'s scoring potential by using the most advanced mechanisms available at any cost to reliability or simplicity',
        'Mechanical excellence is achieving the highest single-match score at any event, even if the robot requires extensive repair between matches to achieve it',
        'Mechanical excellence is winning the robot design award at a regional tournament by demonstrating the most innovative mechanism concept of the season',
      ],
      correctIndex: 0,
      explanation:
        'FTC competition rewards consistency across a full day of 10 or more matches. ' +
        'A robot that scores 45 points per match reliably earns 450 total qualification points. ' +
        'A robot capable of 80 points but that breaks twice earns 640 points — but only if ' +
        'it has enough match time to repair and compete. Mechanical excellence means the robot ' +
        'performs at its designed level in match 1 and match 10 — not just in practice. ' +
        'Strong design, reliable construction, smart engineering, and consistent maintenance ' +
        'are the four pillars of a competition-ready FTC robot.',
    },
  ],
};
