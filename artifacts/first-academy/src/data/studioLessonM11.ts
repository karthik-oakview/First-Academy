import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-063 — "Torque & Mechanical Advantage" ───────────────────────────────
// Lesson M11 in the Mechanical series.
// Students learn what torque is (force × lever arm), mechanical advantage,
// why arms and lifts need more torque as load or reach increases,
// how gear ratios trade speed for torque, and how to choose gearing for a mechanism.
// 100 XP · Torque Master badge · ~20-25 min

export const STUDIO_LESSON_M11: StudioLesson = {
  missionId:  'MSN-063',
  title:      'Torque & Mechanical Advantage',
  subtitle:   'Understand why mechanisms need torque and how gearing gives it to them.',
  xp:         100,
  badge:      'torque-master',
  badgeEmoji: '⚙️',
  badgeLabel: 'Torque Master',
  passThreshold: 4,

  completionMessage:
    'You now understand torque and mechanical advantage. ' +
    'Torque = force × lever arm — a heavier load or longer arm always demands more torque from the motor. ' +
    'Mechanical advantage lets you trade motor speed for extra torque through gear reduction. ' +
    'A 5:1 gear reduction gives the output shaft 5× the torque at 1/5 the speed. ' +
    'Arms and lifts need high reduction; intakes and fast rollers need low reduction; ' +
    'drivetrains balance both. ' +
    'You are ready for the next Mechanical Academy lesson.',

  exercises: [

    // ── 1. Read-Only — What Torque Is ─────────────────────────────────────────
    {
      id:    'm11-ex-1',
      title: 'What Torque Is',
      kind:  'read-only',
      description:
        'Every motor in your FTC robot produces a rotating force called torque. ' +
        'Torque determines whether a motor can actually lift a load, spin a mechanism, or drive the robot. ' +
        'Read through the torque overview below — you will use these concepts in every exercise that follows.',
      code:
`// ── TORQUE — THE ROTATING FORCE ──────────────────────────────────
//
//   Torque = Force × Lever Arm (distance from pivot to force)
//
//   Units:
//     Newton-meters (N·m)  — metric, common in engineering
//     oz-in                 — common in FTC motor spec sheets
//
//   Simple example:
//     You push a door 1 meter from the hinge with 10 N of force.
//     Torque = 10 N × 1 m = 10 N·m
//
//     Same force, but you push at 0.1 m (close to the hinge):
//     Torque = 10 N × 0.1 m = 1 N·m  ← 10× harder for the hinge
//
// ── WHY TORQUE MATTERS IN FTC ────────────────────────────────────
//
//   Every FTC mechanism has a pivot point (joint, axle, or shaft).
//   The motor must produce enough torque to move the load.
//
//   [ARM]    pivot = shoulder joint
//            load  = game piece weight × arm length
//            → longer arm or heavier piece = MORE torque needed
//
//   [LIFT]   pivot = spool or lead screw axis
//            load  = carriage weight + game piece weight
//            → heavier carriage = MORE torque needed
//
//   [INTAKE] pivot = roller axle
//            load  = friction against game pieces (low)
//            → low torque, HIGH speed needed for fast collection
//
//   [DRIVE]  pivot = each wheel axle
//            load  = robot weight × rolling resistance
//            → moderate torque, moderate speed for agility
//
// ── STALL TORQUE vs. FREE-SPIN TORQUE ────────────────────────────
//
//   Stall torque = maximum torque before the motor stops turning
//   Free-spin    = zero torque, maximum speed (no load)
//
//   FTC motor spec example (REV HD Hex Motor):
//     Stall torque: 3.28 N·m   (maximum holding force)
//     Free speed:   6000 RPM   (no load)
//     Typical operating range: ~60–70% of free speed`,
      highlightLines: [4, 5, 27, 28, 29, 32, 33, 34, 37, 38, 39],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'Torque = force × lever arm. Double the load or double the arm length, and you double the required torque. ' +
        'Every FTC mechanism needs a motor that can produce enough torque to move its specific load at its specific reach. ' +
        'Arms and lifts (heavy loads at long reaches) need the most torque. ' +
        'Intakes (light friction loads) need the most speed. ' +
        'Drivetrains balance both. Knowing your load lets you choose the right motor and gear ratio before you build.',
    },

    // ── 2. Variable-Box — ⭐ Robot Arm Torque Simulator ───────────────────────
    {
      id:    'm11-ex-2',
      title: '⭐ Robot Arm Torque Simulator',
      kind:  'variable-box',
      description:
        'A robot arm rotates around a shoulder joint (the pivot). ' +
        'The motor at the joint must produce enough torque to hold and move the arm. ' +
        'Step through four scenarios — changing load weight and arm length — ' +
        'and see exactly how each change affects the required torque.',
      code:
`// ── ROBOT ARM TORQUE FORMULA ─────────────────────────────────────
//
//   Required torque = Load (g) × Arm length (cm)
//
//   FTC arm example:
//         [shoulder pivot]
//              │
//              │← arm length →[load]
//              │
//
//   Scenario A: 200 g × 20 cm = 4 000 g·cm
//   Scenario B: 500 g × 20 cm = 10 000 g·cm
//   Scenario C: 200 g × 40 cm = 8 000 g·cm
//   Scenario D: 500 g × 40 cm = 20 000 g·cm`,
      variableBox: {
        variables: [
          { id: 'load',        name: 'load',            value: '—' },
          { id: 'arm_length',  name: 'armLength',       value: '—' },
          { id: 'torque',      name: 'requiredTorque',  value: '—' },
          { id: 'status',      name: 'motorStatus',     value: '—' },
        ],
        actions: [
          {
            label:   'Scenario A — Light load, short arm (200 g × 20 cm)',
            updates: {
              load:       { op: 'set', value: '200 g  (light game piece)'              },
              arm_length: { op: 'set', value: '20 cm  (short arm)'                     },
              torque:     { op: 'set', value: '4 000 g·cm  (200 × 20)'                 },
              status:     { op: 'set', value: '✅  Motor handles this easily'          },
            },
            explanation:
              'A light load on a short arm produces the minimum torque demand. ' +
              '200 g × 20 cm = 4 000 g·cm. ' +
              'This is a comfortable operating range for most FTC arm motors with a modest gear reduction. ' +
              'This is your baseline — everything else increases from here.',
          },
          {
            label:   'Scenario B — Heavy load, short arm (500 g × 20 cm)',
            updates: {
              load:       { op: 'set', value: '500 g  (heavy game piece)'              },
              arm_length: { op: 'set', value: '20 cm  (short arm)'                     },
              torque:     { op: 'set', value: '10 000 g·cm  (500 × 20)  — 2.5× more'  },
              status:     { op: 'set', value: '⚠️  Motor working hard — check gear ratio' },
            },
            explanation:
              'Increasing the load from 200 g to 500 g (2.5×) increased required torque 2.5× — from 4 000 to 10 000 g·cm. ' +
              'The arm length stayed the same, but the heavier game piece demands proportionally more torque. ' +
              'If the motor and gearing cannot supply 10 000 g·cm, the arm will stall or move slowly under load.',
          },
          {
            label:   'Scenario C — Light load, long arm (200 g × 40 cm)',
            updates: {
              load:       { op: 'set', value: '200 g  (light game piece)'              },
              arm_length: { op: 'set', value: '40 cm  (long arm — reaches high junction)' },
              torque:     { op: 'set', value: '8 000 g·cm  (200 × 40)  — 2× more'     },
              status:     { op: 'set', value: '⚠️  Same piece, same motor — but arm is longer now' },
            },
            explanation:
              'Doubling the arm length doubled the required torque — from 4 000 to 8 000 g·cm. ' +
              'The game piece is exactly the same weight, but it is now 40 cm from the pivot instead of 20 cm. ' +
              'This is mechanical leverage working against you: longer reach = more torque required. ' +
              'A team that extends an arm to reach a higher scoring junction must account for this in their gearing.',
          },
          {
            label:   'Scenario D — Heavy load, long arm (500 g × 40 cm)',
            updates: {
              load:       { op: 'set', value: '500 g  (heavy game piece)'              },
              arm_length: { op: 'set', value: '40 cm  (long arm)'                      },
              torque:     { op: 'set', value: '20 000 g·cm  (500 × 40)  — 5× Scenario A' },
              status:     { op: 'set', value: '❌  Motor overloaded without proper gear reduction!' },
            },
            explanation:
              'The worst-case scenario: heavy piece at maximum reach. ' +
              '500 g × 40 cm = 20 000 g·cm — five times the baseline. ' +
              'A motor that could barely handle Scenario A will stall completely here without sufficient gear reduction. ' +
              'This is why arm motors in FTC almost always use a high gear reduction (15:1 to 40:1): ' +
              'the arm must hold a heavy game piece at full extension for several seconds per match.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 200 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Work through all four scenarios in order. ' +
        'Notice that doubling the load OR doubling the arm length both double the required torque — ' +
        'and doing both multiplies it by four.',
      explanation:
        'Torque = force × lever arm. Every time you change either variable, torque changes proportionally. ' +
        'Scenario A (baseline) → Scenario B (2.5× more torque from heavier load) → ' +
        'Scenario C (2× more from longer arm) → Scenario D (5× more from both combined). ' +
        'Designing an arm means knowing your worst-case scenario — then choosing gearing that handles it with margin to spare.',
    },

    // ── 3. Mission-Sequence — Torque vs Speed Decision ────────────────────────
    {
      id:    'm11-ex-3',
      title: 'Torque vs Speed: Which Does This Mechanism Need?',
      kind:  'mission-sequence',
      description:
        'Every mechanism trades speed for torque through gearing. ' +
        'For each scenario below, decide whether the mechanism needs more torque, more speed, or a balanced trade-off — ' +
        'and why.',
      missionSequence: {
        introMessage:
          '> Mechanism analysis mode active...\n' +
          '> Three FTC mechanisms under review.\n' +
          '> Determine the correct torque-speed trade-off for each.',
        steps: [
          {
            id:             'decision-arm',
            consoleMessage: '> Mechanism 1: arm lifting a 400 g game piece to a 24-inch high junction...',
            question:
              'Your robot\'s arm must lift a 400 g game piece to a 24-inch junction post. The arm is 35 cm long. What does this mechanism need most?',
            choices: [
              'More torque — a heavy piece at long reach demands high gear reduction to avoid stalling',
              'More speed — the arm must swing quickly to score more pieces per match',
              'A balanced trade-off — equal torque and speed are most important for this mechanism',
              'Neither — arm motors do not need gearing because they run at low speed anyway',
            ],
            correct:     'More torque — a heavy piece at long reach demands high gear reduction to avoid stalling',
            explanation:
              'Required torque = 400 g × 35 cm = 14 000 g·cm — a significant load. ' +
              'The arm must hold this position for several seconds while scoring. ' +
              'If the motor stalls, the arm drops the game piece. ' +
              'A high gear reduction (e.g. 20:1 or higher) multiplies motor torque enough to hold and move this load reliably. ' +
              'Speed matters less — a slightly slower arm that never stalls scores more than a fast arm that drops pieces.',
          },
          {
            id:             'decision-intake',
            consoleMessage: '> Mechanism 2: intake rollers pulling in game pieces from the field floor...',
            question:
              'Your intake uses two spinning rubber rollers to pull game pieces off the floor. The rollers need to grab pieces quickly as the robot drives over them. What does this mechanism need most?',
            choices: [
              'More speed — rollers must spin fast enough to pull in pieces as the robot moves past them',
              'More torque — roller contact with the floor requires high gear reduction to avoid stalling',
              'A balanced trade-off — rollers need equal torque and speed to work reliably',
              'Maximum gear reduction — slower intake speed means more precise piece placement',
            ],
            correct:     'More speed — rollers must spin fast enough to pull in pieces as the robot moves past them',
            explanation:
              'Intake rollers face very little resistance — they are pushing soft game pieces with rubber, not lifting against gravity. ' +
              'The load torque is low. What matters is surface speed: the roller surface must move faster than the robot to reliably capture pieces. ' +
              'Low gear reduction (or direct-drive) lets the motor run near its free-spin speed — maximum RPM at the roller surface. ' +
              'A heavily geared intake would spin so slowly it would push pieces away rather than pulling them in.',
          },
          {
            id:             'decision-drive',
            consoleMessage: '> Mechanism 3: mecanum drivetrain navigating a crowded competition field...',
            question:
              'Your mecanum drivetrain must navigate a crowded field quickly AND push through mild defense from opposing robots. What does this drivetrain need?',
            choices: [
              'A balanced trade-off — drivetrain needs both enough torque to handle defense and enough speed to navigate quickly',
              'Maximum torque — defense from opposing robots requires very high gear reduction to avoid stalling',
              'Maximum speed — navigation is always the priority and defense should be avoided',
              'No gearing — direct-drive mecanum wheels perform better without gear reduction',
            ],
            correct:     'A balanced trade-off — drivetrain needs both enough torque to handle defense and enough speed to navigate quickly',
            explanation:
              'Drivetrains are the classic balanced trade-off. ' +
              'Too much gear reduction: the robot moves slowly, loses ground on fast opponents, and cannot reach scoring zones quickly. ' +
              'Too little reduction: the robot moves fast but stalls when pushed by a defender or when climbing over field tiles. ' +
              'Most FTC teams use a 4:1 to 8:1 reduction for mecanum — enough torque for moderate defense, fast enough to navigate in 2.5 minutes.',
          },
        ],
        successMessage:
          '> ✅ Mechanism analysis complete!\n' +
          '> Arm (heavy, long reach)  → More torque  → High gear reduction\n' +
          '> Intake rollers (light)   → More speed   → Low or no reduction\n' +
          '> Drivetrain               → Balanced     → Moderate reduction\n' +
          '> Match the gearing to the load and speed requirement of the mechanism.',
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Ask two questions: How heavy is the load? How fast does it need to move? ' +
        'Heavy load = more torque. Fast movement with light load = more speed. Both matter = balanced.',
      explanation:
        'The three FTC archetypes: ' +
        'Arms and lifts (heavy loads against gravity) → always prioritize torque → high gear reduction. ' +
        'Intakes and fast rollers (light friction loads) → always prioritize speed → low reduction. ' +
        'Drivetrains (moderate load, needs both agility and defense resistance) → balanced reduction. ' +
        'No single gearing fits everything — each mechanism on the robot needs its own analysis.',
    },

    // ── 4. Fill-Blanks — Gear Ratio and Torque (connecting to M4) ────────────
    {
      id:    'm11-ex-4',
      title: 'Gear Ratio & Torque (Connecting to M4)',
      kind:  'fill-blanks',
      description:
        'In M4 you learned how gear meshes work. Now connect that to torque: ' +
        'a gear reduction multiplies motor torque at the cost of speed. ' +
        'Complete the calculation to see exactly how much torque a gear reduction delivers.',
      codeTemplate:
`// ── GEAR REDUCTION — TORQUE TRADE-OFF ────────────────────────────
//
//   Motor specs:
//     Free speed:   300 RPM
//     Stall torque: 2 N·m
//
//   Gear reduction applied: 5:1
//     (5 teeth on input gear → 25 teeth on output gear)
//
// ── OUTPUT SHAFT (after reduction) ───────────────────────────────
//
//   Output speed  = Motor speed ÷ Gear ratio
//   Output speed  = 300 RPM ÷ 5  = %%BLANK_speed%% RPM
//
//   Output torque = Motor torque × Gear ratio
//   Output torque = 2 N·m × 5   = %%BLANK_torque%% N·m
//
// ── WHAT THIS MEANS ───────────────────────────────────────────────
//
//   The output shaft turns %%BLANK_slower%% than the motor,
//   but produces %%BLANK_stronger%% torque.
//   This trade-off is %%BLANK_tradeoff%%.`,
      blanks: {
        speed: {
          options: ['60', '1500', '300', '150'],
          correct: '60',
        },
        torque: {
          options: ['10', '2', '0.4', '7'],
          correct: '10',
        },
        slower: {
          options: ['5× slower', '5× faster', 'the same speed as', 'slightly faster than'],
          correct: '5× slower',
        },
        stronger: {
          options: ['5× stronger', '5× weaker', 'the same', 'slightly stronger'],
          correct: '5× stronger',
        },
        tradeoff: {
          options: [
            'mechanical advantage — you sacrifice speed to gain torque',
            'a free lunch — you gain torque with no penalty',
            'energy loss — power is destroyed in the gear mesh',
            'inversion — speed and torque both decrease after reduction',
          ],
          correct: 'mechanical advantage — you sacrifice speed to gain torque',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Divide the motor RPM by the gear ratio to get output speed. ' +
        'Multiply the motor torque by the gear ratio to get output torque. ' +
        'More torque always means less speed — that\'s the trade-off.',
      explanation:
        '5:1 reduction: 300 RPM ÷ 5 = 60 RPM output. 2 N·m × 5 = 10 N·m output. ' +
        'The output shaft turns 5× slower but delivers 5× more torque. ' +
        'This is mechanical advantage — you are trading speed for force using the gear ratio as a multiplier. ' +
        'In M4 you saw how gear teeth mesh. Now you see why: every larger gear on the output side multiplies torque ' +
        'at the cost of rotation speed. FTC arm motors use this principle with 15:1 to 40:1 reductions.',
    },

    // ── 5. Variable-Match — Choosing Gearing for Mechanisms ──────────────────
    {
      id:    'm11-ex-5',
      title: 'Choosing Gearing for Your Mechanism',
      kind:  'variable-match',
      description:
        'Different FTC mechanisms need different gear ratios. ' +
        'Match each mechanism to the gear ratio strategy that best fits its torque and speed requirements.',
      code:
`// ── MECHANISM-TO-GEARING GUIDE ────────────────────────────────────
//
//   High reduction  (15:1 – 40:1)  → maximum torque, slow output
//   Medium reduction (6:1 – 12:1)  → balanced torque and speed
//   Low reduction    (2:1 – 5:1)   → maximum speed, lower torque
//
//   FTC examples in your robot:
//     Arm motor, lift motor, intake roller, drive motor`,
      variableMatch: {
        pairs: [
          { varId: 'mech-arm',    varName: 'Arm motor — lifts 400 g game piece to 24-inch post',         valueId: 'gear-high-arm'   },
          { varId: 'mech-lift',   varName: 'Lift motor — raises 800 g carriage up linear slides',        valueId: 'gear-high-lift'  },
          { varId: 'mech-drive',  varName: 'Drive motor — mecanum wheel, needs speed and moderate push', valueId: 'gear-medium'     },
          { varId: 'mech-intake', varName: 'Intake motor — rubber rollers capturing light game pieces',  valueId: 'gear-low'        },
        ],
        values: [
          { id: 'gear-high-arm',  display: '⬆️ High reduction (15:1–40:1) — maximum torque, slow shaft' },
          { id: 'gear-high-lift', display: '⬆️ High reduction (15:1–40:1) — maximum torque, slow shaft' },
          { id: 'gear-medium',    display: '↔️ Medium reduction (6:1–12:1) — balanced torque and speed' },
          { id: 'gear-low',       display: '⬇️ Low reduction (2:1–5:1) — maximum speed, lower torque'   },
        ],
      },
      robotBehavior: [
        { kind: 'strafe-left',  duration: 300 },
        { kind: 'idle',         duration: 200 },
        { kind: 'strafe-right', duration: 300 },
        { kind: 'idle',         duration: 200 },
      ],
      hint:
        'Arm and lift fight gravity with heavy loads → high reduction. ' +
        'Intake rollers have almost no load → low reduction for max speed. ' +
        'Drive motors need both → medium reduction.',
      explanation:
        'Arm (400 g × 35 cm = 14 000 g·cm) and lift (800 g carriage) both fight gravity with heavy loads — high reduction (15:1–40:1). ' +
        'Drive motors need enough torque to push through defense but fast enough for field navigation — medium reduction (6:1–12:1). ' +
        'Intake rollers have almost no resistance (soft game pieces, no gravity) — low reduction (2:1–5:1) keeps roller surface speed high. ' +
        'Note that the arm and lift both map to high reduction — two different mechanisms, same gearing strategy, because they share the same problem: heavy loads against gravity.',
    },

  ],

  quiz: [

    // Q1
    {
      question: 'What is torque in a robot mechanism?',
      choices: [
        'A rotating force — equal to the applied force multiplied by the distance from the pivot point',
        'The speed at which a motor shaft spins in rotations per minute',
        'The electrical current drawn by a motor under load',
        'The weight of the mechanism itself, measured in grams',
      ],
      correct:     'A rotating force — equal to the applied force multiplied by the distance from the pivot point',
      explanation:
        'Torque = force × lever arm (distance from pivot). ' +
        'It is the rotating equivalent of linear force. ' +
        'A heavier game piece or a longer arm both increase the required torque at the pivot motor. ' +
        'Motor spec sheets list stall torque (maximum) and free speed (no load) to help teams choose the right motor.',
    },

    // Q2
    {
      question: 'A robot arm is 20 cm long and holds a 300 g game piece. If the arm is extended to 40 cm (same piece), what happens to the required torque?',
      choices: [
        'It doubles — torque = force × lever arm, so doubling the arm length doubles the torque',
        'It stays the same — the game piece weight has not changed',
        'It halves — a longer arm distributes the load over more distance',
        'It quadruples — arm length has an exponential effect on torque',
      ],
      correct:     'It doubles — torque = force × lever arm, so doubling the arm length doubles the torque',
      explanation:
        'Torque = 300 g × 20 cm = 6 000 g·cm at the short arm. ' +
        'Torque = 300 g × 40 cm = 12 000 g·cm at the extended arm. ' +
        'Doubling the lever arm doubled the torque. ' +
        'This is why teams who extend arms to reach higher junctions must increase their gear reduction.',
    },

    // Q3
    {
      question: 'A motor produces 3 N·m of torque. After a 4:1 gear reduction, what is the output torque?',
      choices: [
        '12 N·m — gear reduction multiplies torque by the ratio',
        '0.75 N·m — gear reduction divides torque by the ratio',
        '3 N·m — gear reduction does not change torque, only speed',
        '7 N·m — gear reduction adds the ratio to the original torque',
      ],
      correct:     '12 N·m — gear reduction multiplies torque by the ratio',
      explanation:
        'Output torque = motor torque × gear ratio = 3 N·m × 4 = 12 N·m. ' +
        'The trade-off: output speed = motor speed ÷ 4. ' +
        'You gain 4× the torque at the cost of running 4× more slowly. ' +
        'This is mechanical advantage — the gear ratio is the multiplier.',
    },

    // Q4
    {
      question: 'Which FTC mechanism most needs a high gear reduction (e.g. 20:1)?',
      choices: [
        'An arm motor lifting a heavy game piece to a tall junction post',
        'Intake rollers spinning to capture game pieces from the floor',
        'A drive motor on a mecanum wheel for field navigation',
        'An encoder feedback shaft used only for position sensing',
      ],
      correct:     'An arm motor lifting a heavy game piece to a tall junction post',
      explanation:
        'An arm lifting a heavy piece to a tall post has the highest torque demand: heavy load × long reach. ' +
        'High gear reduction (20:1+) multiplies the motor\'s stall torque enough to hold the arm extended without stalling. ' +
        'Intake rollers need the opposite — low reduction for maximum roller speed. ' +
        'Drive motors use moderate reduction. Encoder shafts carry no mechanical load.',
    },

    // Q5
    {
      question: 'Why do intake rollers typically use a low gear reduction (or direct-drive) compared to arm motors?',
      choices: [
        'Intake rollers have a light load — they need maximum surface speed to capture game pieces, not maximum torque',
        'Intake rollers are always powered by larger motors that do not need gearing',
        'Low reduction allows intake rollers to hold game pieces more securely against gravity',
        'Gear reduction would reverse the roller direction, pushing pieces away instead of pulling them in',
      ],
      correct:     'Intake rollers have a light load — they need maximum surface speed to capture game pieces, not maximum torque',
      explanation:
        'Intake rollers push lightweight game pieces — the resistance torque is very low. ' +
        'What matters is roller surface speed: the roller must spin faster than the robot is driving to reliably pull in pieces. ' +
        'Low gear reduction (or direct drive) lets the motor run near its free-spin speed, maximizing RPM at the roller surface. ' +
        'A heavily reduced intake would spin slowly and push pieces away instead of capturing them.',
    },

  ],
};
