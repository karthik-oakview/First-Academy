import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-018 — "Controlling Servos – Opening and Closing Robot Mechanisms" ───
// Lesson P12 in the Programming series.
// Teaches what a Servo is, the difference between a servo and a DcMotor,
// how setPosition() works, the valid position range (0.0 to 1.0),
// and common FTC servo applications (claws, wrists, intake gates).
// 100 XP · Servo Specialist badge · ~20-25 min

export const STUDIO_LESSON_P12: StudioLesson = {
  missionId:  'MSN-018',
  title:      'Controlling Servos – Opening and Closing Robot Mechanisms',
  subtitle:   'Servo, setPosition(), and the 0.0–1.0 range that moves every FTC mechanism.',
  xp:         100,
  badge:      'servo-specialist',
  badgeEmoji: '🦾',
  badgeLabel: 'Servo Specialist',
  passThreshold: 4,

  completionMessage:
    'You can now control FTC servos in Java. ' +
    'Servos move to a specific position and hold it — perfect for claws, wrists, gates, and triggers. ' +
    'setPosition(0.0) and setPosition(1.0) are the two extremes; ' +
    'everything in between gives you precise, repeatable positioning. ' +
    'Next up: reading gamepad input to let your driver control both motors and servos together.',

  exercises: [

    // ── 1. Read-Only — Servo vs Motor ────────────────────────────────────────
    {
      id:    'p12-ex-1',
      title: 'Servo vs Motor',
      kind:  'read-only',
      description:
        'DcMotors spin continuously and are used for drive wheels. ' +
        'Servos move to a specific position and hold it there — perfect for mechanisms like claws, ' +
        'wrists, and intake gates that need to stop at an exact angle.',
      code:
`// DcMotor — spins continuously until told to stop
DcMotor leftMotor;
leftMotor.setPower(1.0);    // spins forward indefinitely
leftMotor.setPower(-1.0);   // spins backward indefinitely
leftMotor.setPower(0.0);    // stops

// Servo — moves to a position and holds it
Servo clawServo;
clawServo.setPosition(0.0);  // moves to one extreme and stays
clawServo.setPosition(1.0);  // moves to opposite extreme and stays
clawServo.setPosition(0.5);  // moves to midpoint and stays

// Common FTC servo uses:
// clawServo   → open/close a gripper
// wristServo  → rotate a wrist joint
// intakeGate  → open/close a game-piece gate`,
      highlightLines: [8, 9, 10, 11, 14, 15, 16],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 500 },
      ],
      explanation:
        'The key difference: DcMotors keep spinning; servos snap to a position and lock there. ' +
        'Because servos hold their position automatically, you only call setPosition() ' +
        'when you want to move — no need to keep calling it in a loop.',
    },

    // ── 2. Java-Anatomy — Anatomy of a Servo Declaration ─────────────────────
    {
      id:    'p12-ex-2',
      title: 'Anatomy of a Servo Declaration',
      kind:  'java-anatomy',
      description:
        'A servo object declaration has four key parts — the same structure as a DcMotor. ' +
        'Click each colour-coded section to learn what it does.',
      javaAnatomy: {
        fullStatement:
`Servo clawServo = hardwareMap.get(Servo.class, "claw_servo");`,
        parts: [
          {
            id:         'p12-type',
            code:       'Servo',
            colorClass: 'text-sky-400',
            label:      'Type',
            explanation:
              'Servo is a class provided by the FTC SDK. ' +
              'It represents one servo motor connected to a servo port on the Control Hub or Expansion Hub. ' +
              'Unlike DcMotor, a Servo moves to an angle and holds — you control position, not power.',
          },
          {
            id:         'p12-name',
            code:       'clawServo',
            colorClass: 'text-cyan-400',
            label:      'Variable Name',
            explanation:
              'clawServo is the name you give this object in Java. ' +
              'Choose names that describe the mechanism: clawServo, wristServo, intakeGate. ' +
              'You use this name every time you call a method: clawServo.setPosition(1.0). ' +
              'FTC teams use descriptive names to make autonomous code readable at a glance.',
          },
          {
            id:         'p12-hmap',
            code:       'hardwareMap.get',
            colorClass: 'text-emerald-400',
            label:      'Hardware Map',
            explanation:
              'hardwareMap.get() is the same retrieval method you use for motors. ' +
              'You pass the class (Servo.class) and the port name to get back a live Servo object. ' +
              'This call must happen inside runOpMode(), before waitForStart().',
          },
          {
            id:         'p12-port',
            code:       '"claw_servo"',
            colorClass: 'text-amber-400',
            label:      'Port Name',
            explanation:
              '"claw_servo" is the configuration name you enter in the Driver Station app. ' +
              'It must match exactly — case and underscores included. ' +
              'Servo ports are labelled separately from motor ports on the Control Hub, ' +
              'so the same name can exist for both a motor and a servo without conflict.',
          },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'Click all four parts: type, name, hardwareMap, and port name.',
      explanation:
        'Servo clawServo = hardwareMap.get(Servo.class, "claw_servo") — ' +
        'identical structure to a DcMotor declaration, just with Servo and Servo.class instead. ' +
        'Once retrieved, call setPosition() to move the servo to any angle in the 0.0–1.0 range.',
    },

    // ── 3. Predict-Value — Trace the Servo Position ───────────────────────────
    {
      id:    'p12-ex-3',
      title: 'Trace the Servo Position',
      kind:  'predict-value',
      description:
        'Step through each setPosition() call and track the current position of clawServo. ' +
        'What is the final position after all four lines execute?',
      predictValue: {
        varName: 'clawServo position',
        steps: [
          { code: 'clawServo.setPosition(0.0);',     resultValue: 0.0  },
          { code: '// position: 0.0 — closed extreme', resultValue: 0.0 },
          { code: 'clawServo.setPosition(1.0);',     resultValue: 1.0  },
          { code: '// position: 1.0 — open extreme',   resultValue: 1.0 },
          { code: 'clawServo.setPosition(0.5);',     resultValue: 0.5  },
          { code: '// position: 0.5 — midpoint',       resultValue: 0.5 },
          { code: 'clawServo.setPosition(0.75);',    resultValue: 0.75 },
          { code: '// position: 0.75 — mostly open',   resultValue: 0.75 },
        ],
        options:  ['0.0', '0.5', '0.75', '1.0'],
        correct:  '0.75',
      },
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:    'Each setPosition() replaces the previous value. Only the last call determines the current position.',
      explanation:
        'setPosition() is not cumulative — each call sets an absolute position. ' +
        'The final call is setPosition(0.75), so clawServo is at 0.75 — mostly open. ' +
        'Valid values are 0.0 (one extreme) to 1.0 (opposite extreme). ' +
        'Values outside this range are clamped by the SDK.',
    },

    // ── 4. Variable-Match — Match Code to Servo Action ───────────────────────
    {
      id:    'p12-ex-4',
      title: 'Match Code to Servo Action',
      kind:  'variable-match',
      description:
        'Each line of code calls setPosition() on an FTC servo. ' +
        'Match each call to the robot action it performs. ' +
        'Click a code block, then click its matching action.',
      variableMatch: {
        pairs: [
          { varId: 'sa1', varName: 'clawServo.setPosition(0.0)',   valueId: 'act-closed'  },
          { varId: 'sa2', varName: 'clawServo.setPosition(1.0)',   valueId: 'act-open'    },
          { varId: 'sa3', varName: 'wristServo.setPosition(0.5)',  valueId: 'act-mid'     },
          { varId: 'sa4', varName: 'intakeGate.setPosition(0.0)',  valueId: 'act-gate'    },
        ],
        values: [
          { id: 'act-closed', display: '🤏 Claw at closed extreme'     },
          { id: 'act-open',   display: '✋ Claw at open extreme'        },
          { id: 'act-mid',    display: '↕️ Wrist at midpoint (0.5)'    },
          { id: 'act-gate',   display: '🚪 Intake gate at closed extreme'},
        ],
      },
      robotBehavior: [
        { kind: 'idle',    duration: 500 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 500 },
      ],
      hint:
        '0.0 and 1.0 are the two extremes of servo travel. ' +
        'Which extreme is "open" and which is "closed" depends on how the servo is mounted — ' +
        'but the code pattern is always the same.',
      explanation:
        'setPosition(0.0) → one mechanical extreme. setPosition(1.0) → opposite extreme. ' +
        'setPosition(0.5) → midpoint. ' +
        'The physical meaning (open/close, up/down) depends on how the servo is installed on the robot, ' +
        'not the number itself.',
    },

    // ── 5. Drag-Blocks — Build the Claw Sequence ─────────────────────────────
    {
      id:    'p12-ex-5',
      title: 'Build the Claw Open/Close Sequence',
      kind:  'drag-blocks',
      description:
        'Arrange the two lines needed to open the claw fully, then close it fully. ' +
        'Drag them from the tray into the correct order.',
      blocks: [
        { id: 'sv-open',   label: 'Open claw',    code: 'clawServo.setPosition(1.0);'  },
        { id: 'sv-close',  label: 'Close claw',   code: 'clawServo.setPosition(0.0);'  },
        { id: 'sv-bad',    label: 'Distractor',   code: 'clawServo.setPosition(2.0);'  },
        { id: 'sv-power',  label: 'Distractor',   code: 'clawServo.setPower(1.0);'     },
      ],
      solution: ['sv-open', 'sv-close'],
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 700 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:    'Open first (1.0), then close (0.0). Ignore any blocks with invalid values or wrong methods.',
      explanation:
        'clawServo.setPosition(1.0) opens the claw fully; clawServo.setPosition(0.0) closes it. ' +
        'setPosition(2.0) is invalid — range is 0.0 to 1.0. ' +
        'setPower() is a DcMotor method, not a Servo method — servos use setPosition().',
    },

    // ── 6. Fill-Blanks — Debug the Servo Code ────────────────────────────────
    {
      id:    'p12-ex-6',
      title: 'Debug the Servo Code',
      kind:  'fill-blanks',
      description:
        'Each line below has one error. Choose the correct fix for each blank.',
      codeTemplate:
`// Error 1: position value is outside the valid range (0.0 to 1.0)
clawServo.setPosition(%%BLANK_pos%%);     // was: 2.0

// Error 2: wrong method — servos use setPosition(), not setPower()
wristServo.%%BLANK_method%%(0.5);         // was: setPower

// Error 3: what position places the servo exactly at the midpoint?
intakeGate.setPosition(%%BLANK_mid%%);    // half-open`,
      blanks: {
        pos: {
          options: ['1.0', '2.0', '10.0', '-0.5'],
          correct:  '1.0',
        },
        method: {
          options: ['setPosition', 'setPower', 'setServo', 'move'],
          correct:  'setPosition',
        },
        mid: {
          options: ['0.5', '0.0', '1.0', '50'],
          correct:  '0.5',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 500 },
      ],
      hint:
        'Valid servo range is 0.0 to 1.0. The method is setPosition(). The midpoint is 0.5.',
      explanation:
        'Three of the most common servo mistakes: ' +
        '(1) position out of range — valid is 0.0 to 1.0 only; ' +
        '(2) using setPower() instead of setPosition() — that\'s a DcMotor method; ' +
        '(3) forgetting that 0.5 is the exact midpoint between 0.0 and 1.0.',
    },

    // ── 7. Fill-Blanks — Knowledge Check ─────────────────────────────────────
    {
      id:    'p12-ex-7',
      title: 'Knowledge Check',
      kind:  'fill-blanks',
      description: 'Three quick questions on servos and setPosition().',
      codeTemplate:
`// Q1: What is the valid position range for setPosition()?
// %%BLANK_range%%

// Q2: Which FTC SDK class represents a servo?
// %%BLANK_class%%

// Q3: Which method controls a servo's position?
clawServo.%%BLANK_method%%(1.0);`,
      blanks: {
        range: {
          options: ['0.0 to 1.0', '-1.0 to 1.0', '0 to 100', '0.0 to 180.0'],
          correct:  '0.0 to 1.0',
        },
        class: {
          options: ['Servo', 'DcMotor', 'ServoMotor', 'PositionServo'],
          correct:  'Servo',
        },
        method: {
          options: ['setPosition', 'setPower', 'setAngle', 'move'],
          correct:  'setPosition',
        },
      },
      hint:    'Range is 0.0 to 1.0. The class is Servo. The method is setPosition().',
      explanation:
        'setPosition() accepts 0.0 (one extreme) to 1.0 (opposite extreme). ' +
        'The FTC SDK class is Servo — not DcMotor or ServoMotor. ' +
        'Always use setPosition(), never setPower(), for servo objects.',
    },

  ],

  quiz: [

    // Q1
    {
      question: 'What is the valid position range for a servo\'s setPosition() method?',
      choices: [
        '-1.0 to 1.0',
        '0 to 180 (degrees)',
        '0.0 to 1.0',
        '0 to 100 (percentage)',
      ],
      correctIndex: 2,
      explanation:
        'setPosition() accepts any double from 0.0 to 1.0. ' +
        '0.0 is one physical extreme, 1.0 is the opposite extreme, and 0.5 is the midpoint. ' +
        'The actual angles depend on the servo type and how it is mounted on the robot.',
    },

    // Q2
    {
      question: 'Which method moves a servo to a specific position in FTC Java code?',
      choices: [
        'setPower()',
        'setAngle()',
        'setPosition()',
        'moveTo()',
      ],
      correctIndex: 2,
      explanation:
        'setPosition() is the correct FTC SDK method for Servo objects. ' +
        'setPower() is used for DcMotor — calling it on a Servo will cause a compile error. ' +
        'setAngle() and moveTo() do not exist in the FTC SDK.',
    },

    // Q3
    {
      question: 'What is the key difference between a Servo and a DcMotor in FTC?',
      choices: [
        'Servos are faster than motors',
        'Servos move to a specific position and hold it; motors spin continuously',
        'Servos use setPower(); motors use setPosition()',
        'Motors are more accurate than servos',
      ],
      correctIndex: 1,
      explanation:
        'A Servo moves to a target position and holds it automatically — ' +
        'perfect for claws, wrists, and gates that need to stay at a fixed angle. ' +
        'A DcMotor keeps spinning until you change its power — ' +
        'perfect for drive wheels and continuous rotation mechanisms.',
    },

    // Q4
    {
      question: 'Which FTC mechanism would most likely use a Servo rather than a DcMotor?',
      choices: [
        'A drive wheel that must spin continuously',
        'A claw that opens and closes to a specific angle',
        'A flywheel that shoots game pieces at high speed',
        'A conveyor belt that runs at constant speed',
      ],
      correctIndex: 1,
      explanation:
        'A claw is a classic servo application — it needs to move to two positions ' +
        '(open and closed) and hold each one precisely. ' +
        'Drive wheels, flywheels, and conveyor belts need continuous rotation, so they use DcMotors.',
    },

    // Q5
    {
      question: 'Which of the following servo code lines contains an error?',
      choices: [
        'clawServo.setPosition(0.0);',
        'wristServo.setPosition(1.5);',
        'intakeGate.setPosition(0.5);',
        'clawServo.setPosition(1.0);',
      ],
      correctIndex: 1,
      explanation:
        'wristServo.setPosition(1.5) is invalid — 1.5 is outside the allowed range of 0.0 to 1.0. ' +
        'The other three lines are all valid: 0.0 is the closed extreme, 0.5 is midpoint, ' +
        'and 1.0 is the open extreme.',
    },

  ],
};
