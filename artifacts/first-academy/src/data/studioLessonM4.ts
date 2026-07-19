import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-027 — "Gears & Gear Ratios – Balancing Speed and Torque" ─────────────
// Lesson M4 in the Mechanical series.
// Teaches gear types, gear ratios, speed vs torque trade-offs, and how to
// select appropriate gearing for common FTC mechanisms.
// 100 XP · Gear Master badge · ~25-30 min

export const STUDIO_LESSON_M4: StudioLesson = {
  missionId:  'MSN-027',
  title:      'Gears & Gear Ratios',
  subtitle:   'Balancing speed and torque for every mechanism.',
  xp:         100,
  badge:      'gear-master',
  badgeEmoji: '⚙️',
  badgeLabel: 'Gear Master',
  passThreshold: 4,

  completionMessage:
    "You now understand what gears do, how gear ratios work, and why different " +
    "FTC mechanisms need different ratios. You can choose between more speed and " +
    "more torque based on what each task demands — and diagnose gearing problems " +
    "when a mechanism stalls or moves too slowly. Ready for M5.",

  exercises: [

    // ── 1. Read-Only — Meet the Gears ────────────────────────────────────────
    {
      id:    'm4-ex-1',
      title: 'Meet the Four Gear Types',
      kind:  'read-only',
      description:
        'FTC robots use several different types of gears depending on the mechanism. ' +
        'Each type transfers power differently. Read through all four — you will ' +
        'apply them in the activities below.',
      code:
`// ── 1. SMALL SPUR GEAR ───────────────────────────────────────────
//   Teeth run parallel to the gear axis (straight teeth).
//   Used: drivetrains, arm pivots, intake rollers.
//   Advantages: simple, efficient, easy to source.
//   Limitations: only transmits between parallel shafts;
//                high speeds can be noisy.

// ── 2. LARGE SPUR GEAR ───────────────────────────────────────────
//   Same tooth profile as a small spur, just more teeth.
//   Used: driven gear in high-torque stages (arms, lifts).
//   Advantages: larger radius = higher torque multiplication.
//   Limitations: heavier; takes up more space on the mechanism.

// ── 3. BEVEL GEAR ────────────────────────────────────────────────
//   Cone-shaped gear with teeth cut on the angled face.
//   Used: changing the direction of rotation by 90°.
//   Advantages: transmits power around corners without chains.
//   Limitations: precise shaft alignment required; more friction
//                than a straight spur mesh.

// ── 4. WORM GEAR ─────────────────────────────────────────────────
//   A spiral-threaded shaft (worm) drives a worm wheel.
//   Used: high-reduction lifts, turrets, indexing mechanisms.
//   Advantages: huge torque multiplication in one stage;
//               naturally self-locking — holds position without
//               motor power (critical for lifts that must hold).
//   Limitations: low efficiency (~50%); generates heat;
//                cannot be back-driven by the load.`,
      highlightLines: [2, 9, 16, 23],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'Most FTC robots use spur gears for their drivetrain and arm pivots because ' +
        'they are simple and efficient. Worm gears appear on hanging mechanisms and ' +
        'lifts that must hold a load without burning out a motor. Bevel gears let ' +
        'designers route power around tight corners. Knowing which gear to reach for ' +
        '— and why — is a core mechanical design skill.\n\n' +
        '🏁 Coach Tip: Start with spur gears for every mechanism. Switch to a worm gear ' +
        'only when you need the load to hold position without the motor fighting gravity.',
    },

    // ── 2. Fill-Blanks — Gear Ratio Simulator ────────────────────────────────
    {
      id:    'm4-ex-2',
      title: 'Gear Ratio Simulator',
      kind:  'fill-blanks',
      description:
        'Two meshed spur gears transfer power from the driver (motor side) to the ' +
        'driven (output side). The ratio between their tooth counts determines ' +
        'whether the output is faster or more powerful.',
      codeTemplate:
`// ── Gear Ratio Formula ───────────────────────────────────────────
//   Gear Ratio = Driven Teeth ÷ Driver Teeth
//
//   A ratio > 1  →  output rotates SLOWER but with MORE torque
//   A ratio < 1  →  output rotates FASTER but with LESS torque

// ── Scenario A: Lifting Arm ───────────────────────────────────────
//   Driver gear: 12 teeth   Driven gear: 60 teeth
//   Gear ratio:  60 ÷ 12 = %%BLANK_ratioA%%
//   Effect: output is 5× %%BLANK_effectA%% and 5× stronger.

// ── Scenario B: Fast Intake Roller ───────────────────────────────
//   Driver gear: 40 teeth   Driven gear: 20 teeth
//   Gear ratio:  20 ÷ 40 = %%BLANK_ratioB%%
//   Effect: output spins %%BLANK_effectB%% as fast, half the torque.

// ── Scenario C: Balanced Drivetrain ──────────────────────────────
//   Driver gear: 30 teeth   Driven gear: 30 teeth
//   Gear ratio:  30 ÷ 30 = %%BLANK_ratioC%%
//   Effect: speed and torque are unchanged — 1:1 pass-through.`,
      blanks: {
        ratioA: {
          options: ['5 : 1', '1 : 5', '2 : 1', '12 : 60'],
          correct: '5 : 1',
        },
        effectA: {
          options: ['slower', 'faster', 'quieter', 'louder'],
          correct: 'slower',
        },
        ratioB: {
          options: ['0.5 : 1  (speed-up)', '2 : 1  (reduction)', '1 : 1  (neutral)', '5 : 1  (reduction)'],
          correct: '0.5 : 1  (speed-up)',
        },
        effectB: {
          options: ['twice', 'half', 'five times', 'the same'],
          correct: 'twice',
        },
        ratioC: {
          options: ['1 : 1', '2 : 1', '0.5 : 1', '30 : 1'],
          correct: '1 : 1',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Divide the driven (output) tooth count by the driver (input) tooth count. ' +
        'A result greater than 1 means the output is slower; less than 1 means faster.',
      explanation:
        'Gear ratio = driven ÷ driver. A 5:1 reduction makes the output 5× slower but ' +
        '5× stronger — perfect for lifting heavy game elements. A 0.5:1 speed-up makes ' +
        'the output 2× faster but weaker — perfect for intake rollers that just need to ' +
        'spin quickly. A 1:1 ratio passes motor speed and torque through unchanged.\n\n' +
        '🏁 Coach Tip: A gear ratio that works well for a drivetrain may be completely ' +
        'wrong for a lifting arm. Always size the ratio to the task.',
    },

    // ── 3. Fill-Blanks — Choose the Best Gear Ratio ───────────────────────────
    {
      id:    'm4-ex-3',
      title: 'Choose the Best Gear Ratio',
      kind:  'fill-blanks',
      description:
        'Five FTC mechanisms each need a different gear ratio. ' +
        'Choose whether each needs more torque (reduction), more speed (speed-up), ' +
        'or a balanced ratio.',
      codeTemplate:
`// ── Mechanism 1: Heavy Arm Lift ───────────────────────────────────
//   The arm must lift a 500 g game element slowly and hold it.
//   Best ratio: %%BLANK_arm%%

// ── Mechanism 2: Fast Intake Roller ──────────────────────────────
//   The intake must spin quickly to grab game pieces on contact.
//   Best ratio: %%BLANK_intake%%

// ── Mechanism 3: Drivetrain ───────────────────────────────────────
//   The robot needs to cross the field quickly but also push
//   through defence. A compromise is needed.
//   Best ratio: %%BLANK_drive%%

// ── Mechanism 4: Precision Hanging Mechanism ──────────────────────
//   The robot must lift its full weight (~12 kg) during Endgame.
//   Maximum torque is essential; speed does not matter.
//   Best ratio: %%BLANK_hang%%

// ── Mechanism 5: Linear Slide Elevator ───────────────────────────
//   The elevator must move at moderate speed with enough force
//   to lift a medium load reliably.
//   Best ratio: %%BLANK_elevator%%`,
      blanks: {
        arm: {
          options: [
            'high reduction (e.g. 5:1 or greater) — more torque',
            'speed-up (e.g. 0.5:1) — faster rotation',
            '1:1 balanced — motor torque is sufficient',
            'any ratio — torque is irrelevant for arms',
          ],
          correct: 'high reduction (e.g. 5:1 or greater) — more torque',
        },
        intake: {
          options: [
            'speed-up or low reduction — high RPM, low torque needed',
            'high reduction — more torque to grip pieces',
            '1:1 — motor speed is already sufficient',
            'worm gear — self-locking intake',
          ],
          correct: 'speed-up or low reduction — high RPM, low torque needed',
        },
        drive: {
          options: [
            'balanced moderate reduction (e.g. 2:1 to 4:1)',
            'maximum speed-up — always go fast',
            'maximum reduction — always maximise pushing power',
            '1:1 — no gearing needed',
          ],
          correct: 'balanced moderate reduction (e.g. 2:1 to 4:1)',
        },
        hang: {
          options: [
            'very high reduction (e.g. 20:1 or greater, or worm gear)',
            'speed-up — faster is safer during endgame',
            '1:1 — motor stall torque is sufficient',
            'bevel gear — direction change needed',
          ],
          correct: 'very high reduction (e.g. 20:1 or greater, or worm gear)',
        },
        elevator: {
          options: [
            'moderate reduction (e.g. 3:1 to 5:1) — balanced speed and force',
            'maximum speed-up — elevators must be fast',
            'maximum reduction — elevators need maximum torque',
            '1:1 — no gearing required for elevators',
          ],
          correct: 'moderate reduction (e.g. 3:1 to 5:1) — balanced speed and force',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 1000 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Ask: does this mechanism need to be fast, powerful, or a bit of both? ' +
        'Heavier loads and gravity-fighting mechanisms always need more torque.',
      explanation:
        'Heavy lifts and hanging mechanisms fight gravity with maximum load — they need ' +
        'high torque reduction (or a worm gear for self-locking). Intake rollers just ' +
        'need to spin fast and barely touch the piece — a speed-up ratio is ideal. ' +
        'Drivetrains are a compromise: too much reduction and the robot crawls; too ' +
        'little and it cannot push through defence. Elevators sit in the middle.\n\n' +
        '🏁 Coach Tip: Test your mechanism before competition. If a motor stalls often, ' +
        'consider increasing torque through a higher gear reduction.',
    },

    // ── 4. Drag-Blocks — Build the Gear Train ────────────────────────────────
    {
      id:    'm4-ex-4',
      title: 'Build the Gear Train',
      kind:  'drag-blocks',
      description:
        'You are building a two-stage gear train for an FTC arm mechanism. ' +
        'Arrange these six steps in the correct assembly order.',
      blocks: [
        { id: 'select-ratio',   label: 'Plan',     code: 'Calculate required gear ratio for the load (torque needed)' },
        { id: 'mount-driver',   label: 'Driver',   code: 'Press the small driver gear onto the motor shaft' },
        { id: 'mount-driven',   label: 'Driven',   code: 'Mount the large driven gear on the output shaft with a bearing' },
        { id: 'mesh-gears',     label: 'Mesh',     code: 'Position shafts so gears mesh with correct centre distance' },
        { id: 'add-collar',     label: 'Secure',   code: 'Secure both shafts with shaft collars — check for axial play' },
        { id: 'test-mechanism', label: 'Test',     code: 'Run motor at low power — confirm smooth rotation, no binding' },
      ],
      solution: ['select-ratio', 'mount-driver', 'mount-driven', 'mesh-gears', 'add-collar', 'test-mechanism'],
      robotBehavior: [
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Calculate before you build. Mount the driver before the driven. ' +
        'Centre distance must be correct before securing anything.',
      explanation:
        'Calculating the ratio first prevents wasting time mounting gears that produce ' +
        'the wrong output. The driver (motor-side gear) mounts first because it determines ' +
        'the centre position. Correct centre distance is critical — too close and the ' +
        'gears bind; too far apart and they skip teeth. Always test at low power to catch ' +
        'binding before high-speed operation damages the teeth.',
    },

    // ── 5. Fill-Blanks — Diagnose the Problem ────────────────────────────────
    {
      id:    'm4-ex-5',
      title: 'Diagnose the Problem',
      kind:  'fill-blanks',
      description:
        'Four robots have mechanism problems. Identify whether each issue is caused ' +
        'by too little torque (ratio too low), too little speed (ratio too high), ' +
        'or a different gearing problem.',
      codeTemplate:
`// ── Problem 1: Arm Cannot Lift Game Element ───────────────────────
//   The arm motor runs but stalls before the game element rises.
//   The current gear ratio is 2:1. The element weighs 600 g.
//   Diagnosis: %%BLANK_arm%%

// ── Problem 2: Intake Spins Too Slowly ───────────────────────────
//   The intake roller can barely pick up pieces — they bounce away.
//   Current ratio: 5:1 reduction on a 6000 RPM motor.
//   Diagnosis: %%BLANK_intake%%

// ── Problem 3: Lift Moves Fast but Stalls Under Load ─────────────
//   The elevator lifts quickly when empty but stalls with a cone.
//   Current ratio: 1.5:1. Motor runs hot after one match.
//   Diagnosis: %%BLANK_lift%%

// ── Problem 4: Robot Drives Too Slowly to Score ──────────────────
//   The robot covers the field in 8 seconds — too slow.
//   Current drivetrain ratio: 10:1 reduction.
//   Diagnosis: %%BLANK_drive%%`,
      blanks: {
        arm: {
          options: [
            'gear ratio too low — increase reduction to provide more torque',
            'gear ratio too high — reduce ratio so arm moves faster',
            'worm gear needed — only worm gears can lift arms',
            'motor is underpowered — replace with a larger motor',
          ],
          correct: 'gear ratio too low — increase reduction to provide more torque',
        },
        intake: {
          options: [
            'gear ratio too high — 5:1 reduces speed too much; use a lower reduction or speed-up',
            'gear ratio too low — more reduction needed to grip pieces',
            'wrong gear type — should use a worm gear on intakes',
            'motor is correct — the intake roller diameter is too small',
          ],
          correct: 'gear ratio too high — 5:1 reduces speed too much; use a lower reduction or speed-up',
        },
        lift: {
          options: [
            'gear ratio too low — 1.5:1 provides too little torque for the load; increase reduction',
            'gear ratio too high — too much reduction is slowing the motor',
            'bevel gears needed to change power direction on an elevator',
            'the motor is broken — replace it',
          ],
          correct: 'gear ratio too low — 1.5:1 provides too little torque for the load; increase reduction',
        },
        drive: {
          options: [
            'gear ratio too high — 10:1 is excessive for a drivetrain; reduce to 3:1–5:1',
            'gear ratio too low — add more reduction to increase speed',
            'worm gear is causing inefficiency on the drivetrain',
            'the wheels are too small — replace with larger wheels',
          ],
          correct: 'gear ratio too high — 10:1 is excessive for a drivetrain; reduce to 3:1–5:1',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Stalling = not enough torque = ratio too low (not enough reduction). ' +
        'Too slow = either too much reduction or not enough speed-up for that mechanism.',
      explanation:
        'Motor stall means torque demand exceeds torque supply — increase reduction. ' +
        'A 5:1 reduction on a fast-intake motor kills the RPM the roller needs — ' +
        'reduce the ratio or flip it to a speed-up. An elevator stalling under load has ' +
        'the same root cause as the arm: not enough torque. ' +
        'A 10:1 drivetrain is designed for climbing or pulling — far too much reduction ' +
        'for crossing an FTC field quickly.\n\n' +
        '🏁 Coach Tip: Reliability is usually more valuable than maximum speed. ' +
        'A ratio that never stalls beats one that is occasionally faster but unreliable.',
    },

    // ── 6. Fill-Blanks — Speed vs Torque Challenge ───────────────────────────
    {
      id:    'm4-ex-6',
      title: 'Speed vs Torque Challenge',
      kind:  'fill-blanks',
      description:
        'Four FTC mechanisms each have a different priority. ' +
        'Choose whether each needs Maximum Speed, a Balanced Ratio, or Maximum Torque.',
      codeTemplate:
`// ── Settings: [ Maximum Speed | Balanced | Maximum Torque ]

// Drivetrain — must cross the field fast and push through defence.
//   Best setting: %%BLANK_drivetrain%%

// Arm Pivot — lifts a heavy scoring element above the high basket.
//   Best setting: %%BLANK_arm%%

// Elevator Lift — raises the arm assembly at moderate speed.
//   Best setting: %%BLANK_elevator%%

// Intake Rollers — need high RPM to grab game pieces on the fly.
//   Best setting: %%BLANK_intake%%`,
      blanks: {
        drivetrain: {
          options: ['Balanced — fast enough to cycle, strong enough to resist defence', 'Maximum Speed — always go as fast as possible', 'Maximum Torque — pushing is the priority'],
          correct: 'Balanced — fast enough to cycle, strong enough to resist defence',
        },
        arm: {
          options: ['Maximum Torque — fighting gravity with a heavy load requires high torque', 'Maximum Speed — scoring speed is paramount', 'Balanced — moderate load, moderate speed needed'],
          correct: 'Maximum Torque — fighting gravity with a heavy load requires high torque',
        },
        elevator: {
          options: ['Balanced — moderate load requires moderate torque and reasonable speed', 'Maximum Speed — elevator must be as fast as possible', 'Maximum Torque — elevator always carries maximum weight'],
          correct: 'Balanced — moderate load requires moderate torque and reasonable speed',
        },
        intake: {
          options: ['Maximum Speed — high RPM is needed to grab pieces on contact', 'Maximum Torque — grip force is the priority for intakes', 'Balanced — speed and grip are equally important'],
          correct: 'Maximum Speed — high RPM is needed to grab pieces on contact',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 1000 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Think about what the mechanism is fighting against: gravity (torque), ' +
        'distance (speed), or both (balanced).',
      explanation:
        'Drivetrains fight inertia and defence — a balance of speed and push-resistance. ' +
        'Arms fight gravity with a heavy load — torque wins. Elevators also fight gravity ' +
        'but often carry a fixed moderate load — a balanced ratio is most reliable. ' +
        'Intake rollers need spinning speed above all; the game piece barely resists — ' +
        'maximum speed keeps pieces from bouncing away on contact.',
    },

    // ── 7a. Knowledge Check: Gear Ratio ──────────────────────────────────────
    {
      id:    'm4-ex-7a',
      title: 'Knowledge Check: Reading a Gear Ratio',
      kind:  'fill-blanks',
      description: 'A driver gear has 15 teeth and the driven gear has 45 teeth. What is the gear ratio and what does it mean?',
      codeTemplate:
`Driver gear:  15 teeth
Driven gear:  45 teeth
Gear ratio:   45 ÷ 15 = %%BLANK_ratio%%

This means the output shaft rotates %%BLANK_effect%%
for every one revolution of the motor shaft,
with three times the torque.`,
      blanks: {
        ratio: {
          options: ['3 : 1  (3× torque, 1/3 speed)', '1 : 3  (3× speed, 1/3 torque)', '15 : 45  (same ratio, different notation)', '45 : 15  (speed-up)'],
          correct: '3 : 1  (3× torque, 1/3 speed)',
        },
        effect: {
          options: ['one-third as fast', 'three times as fast', 'at the same speed', 'twice as fast'],
          correct: 'one-third as fast',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Driven ÷ Driver = ratio. A ratio > 1 always means slower output.',
      explanation:
        '45 ÷ 15 = 3. A 3:1 ratio means the driven gear rotates once for every three ' +
        'motor rotations. Slower output, but the torque is 3× higher — the motor\'s ' +
        'rotational force is amplified. This is exactly what a heavy arm pivot needs.',
    },

    // ── 7b. Knowledge Check: Worm Gear ───────────────────────────────────────
    {
      id:    'm4-ex-7b',
      title: 'Knowledge Check: Worm Gear Advantage',
      kind:  'fill-blanks',
      description: 'Why do FTC teams use worm gears on endgame hanging mechanisms?',
      codeTemplate:
`Worm gears provide massive torque reduction in a single stage,
but their most critical property for hanging is that they are
%%BLANK_worm%% — the load cannot back-drive the worm.

This means when the motor stops, the robot stays exactly
where it is without the motor fighting gravity.`,
      blanks: {
        worm: {
          options: ['self-locking', 'self-lubricating', 'reversible', 'the most efficient gear type'],
          correct: 'self-locking',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Think about what happens to the robot\'s weight when the motor stops powering the hang.',
      explanation:
        'Without a self-locking mechanism, the robot\'s weight would back-drive the gears ' +
        'and the robot would slide back down. A worm gear cannot be driven backward by the ' +
        'load — the helix angle creates friction that locks the output. The motor can stop ' +
        'entirely and the robot holds its position, which is critical for endgame hanging ' +
        'where motors would overheat trying to hold against gravity.',
    },

    // ── 7c. Knowledge Check: Speed vs Torque Trade-off ───────────────────────
    {
      id:    'm4-ex-7c',
      title: 'Knowledge Check: The Speed–Torque Trade-off',
      kind:  'fill-blanks',
      description: 'Complete the fundamental rule of gear ratios.',
      codeTemplate:
`In any gear system powered by a fixed motor:

Increasing the gear reduction increases %%BLANK_tradeoff%%
but decreases output speed by the same factor.

You cannot have more of both at the same time — this is
the fundamental speed-torque trade-off of all gear systems.`,
      blanks: {
        tradeoff: {
          options: ['output torque', 'output speed', 'motor efficiency', 'gear tooth count'],
          correct: 'output torque',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'A motor produces a fixed amount of power. Power = torque × speed. If one goes up, the other must go down.',
      explanation:
        'Motor power output is approximately constant (power = torque × speed). Gears ' +
        'cannot create energy — they redistribute it. A higher reduction trades RPM for ' +
        'Newton-metres of torque. This trade-off is inescapable and is why every ' +
        'mechanism on an FTC robot needs its own gear ratio tailored to its load and speed requirements.',
    },

  ],

  quiz: [
    {
      question: 'A robot arm uses a 12-tooth driver gear and a 60-tooth driven gear. What is the gear ratio and what does it do?',
      choices: [
        '5:1 — the arm rotates 5× faster than the motor',
        '5:1 — the arm rotates 5× slower but with 5× the torque',
        '0.2:1 — the arm gains speed but loses torque',
        '1:1 — the gears are different sizes so they cancel out',
      ],
      correctIndex: 1,
      explanation:
        '60 ÷ 12 = 5, so the gear ratio is 5:1. The driven gear rotates once for every ' +
        '5 motor rotations — it is 5× slower. By conservation of power, the torque is ' +
        '5× higher. This is why large-to-small ratios are used for arm pivots and lifts ' +
        'that must fight gravity with heavy game elements.',
    },
    {
      question: 'Which mechanism usually needs the highest gear reduction (most torque)?',
      choices: [
        'Intake rollers — must spin fast to grab game pieces',
        'Drivetrain — must cross the field quickly',
        'Endgame hanging mechanism — must lift the full robot weight',
        'LED indicator lights — no mechanical load',
      ],
      correctIndex: 2,
      explanation:
        'Hanging requires lifting the full robot weight (often 12–15 kg) against gravity. ' +
        'This is the highest torque demand on any FTC robot. Very high gear reductions ' +
        '(20:1 or greater) or worm gears are used. Intake rollers need speed not torque; ' +
        'drivetrains need a balance; intakes barely touch game pieces.',
    },
    {
      question: 'An intake roller spins too slowly to grab game pieces reliably. What should the team do?',
      choices: [
        'Increase the gear reduction — more teeth on the driven gear',
        'Decrease the gear reduction or use a speed-up ratio — fewer teeth on the driven gear',
        'Switch to a worm gear — it spins more freely',
        'Add more motors to the same shaft',
      ],
      correctIndex: 1,
      explanation:
        'The intake needs more speed, not more torque. Decreasing the reduction (or adding ' +
        'a speed-up ratio where the driven gear is smaller than the driver) increases RPM ' +
        'at the roller. Increasing reduction would make the problem worse. Worm gears are ' +
        'low-efficiency and not appropriate for high-speed rollers.',
    },
    {
      question: 'What is the key advantage of a worm gear on a hanging mechanism?',
      choices: [
        'It is lighter than spur gears',
        'It is self-locking — the load cannot back-drive it, so the robot holds position without motor power',
        'It provides the highest gear ratio available in FTC',
        'It generates more speed than any other gear type',
      ],
      correctIndex: 1,
      explanation:
        'A worm gear\'s helix angle creates self-locking friction — the load cannot rotate ' +
        'the worm backward. When the motor stops, the hanging robot stays exactly where it ' +
        'is. Without self-locking, the motor would need to constantly fight gravity, ' +
        'causing overheating and eventual failure during the endgame hold period.',
    },
    {
      question: 'Which of the following correctly describes the speed-torque trade-off in gears?',
      choices: [
        'Increasing reduction increases both speed and torque simultaneously',
        'Increasing reduction decreases speed and increases torque by the same factor',
        'Gear ratios only affect torque — speed is determined by the motor alone',
        'A 1:1 gear ratio always produces maximum torque',
      ],
      correctIndex: 1,
      explanation:
        'Motor power output (torque × speed) is approximately constant. Gears redistribute ' +
        'this power — increasing reduction multiplies torque but divides speed by the same ' +
        'factor. You cannot gain torque without losing speed, and vice versa. This ' +
        'fundamental trade-off drives every gearing decision on an FTC robot.',
    },
  ],
};
