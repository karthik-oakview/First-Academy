import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-016 — "Introduction to the FTC SDK & OpModes" ───────────────────────
// Lesson P10 in the Programming series.
// Teaches what the FTC SDK is, what an OpMode is, the difference between
// TeleOp and Autonomous, and how a real FTC program is structured.
// 100 XP · OpMode Explorer badge · ~20-25 min

export const STUDIO_LESSON_P10: StudioLesson = {
  missionId:  'MSN-016',
  title:      'FTC SDK & OpModes',
  subtitle:   'The framework that turns Java code into a moving robot.',
  xp:         100,
  badge:      'opmode-explorer',
  badgeEmoji: '📡',
  badgeLabel: 'OpMode Explorer',
  passThreshold: 4,

  completionMessage:
    'You now understand the structure that every FTC program is built on. ' +
    'The FTC SDK gives you the tools — OpModes give you the container. ' +
    'TeleOp runs under driver control; Autonomous runs the pre-programmed routine. ' +
    'Every competition program you write will follow exactly this pattern.',

  exercises: [

    // ── 1. Read-Only — What is the FTC SDK? ──────────────────────────────────
    {
      id:    'p10-ex-1',
      title: 'What is the FTC SDK?',
      kind:  'read-only',
      description:
        'The FTC SDK (Software Development Kit) is a library of ready-made Java classes ' +
        'that let your code talk to the robot hardware. ' +
        'Without it, you would have to write thousands of lines just to spin a motor. ' +
        'With it, you call one method and the SDK handles everything else.',
      code:
`// Without the FTC SDK — you would need all of this:
// Set motor controller register 0x42...
// Write CAN bus packet 0x...
// Wait for PWM cycle...
// (hundreds more lines just to spin a motor)

// ✅ With the FTC SDK — one line:
leftMotor.setPower(1.0);   // SDK handles everything below

// The FTC SDK provides:
//   • DcMotor, Servo, Gamepad, DistanceSensor classes
//   • OpMode base class (your program extends it)
//   • Hardware map (links objects to physical ports)
//   • Telemetry (send data to Driver Station screen)`,
      highlightLines: [8],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 700 },
        { kind: 'idle',    duration: 300 },
      ],
      explanation:
        'The FTC SDK is the bridge between your Java code and the robot hardware. ' +
        'FIRST provides it as a pre-built Android app that runs on the Control Hub. ' +
        'Your OpMode plugs into the SDK — you write the logic, the SDK handles the hardware.',
    },

    // ── 2. Variable-Match — FTC SDK Terms ────────────────────────────────────
    {
      id:    'p10-ex-2',
      title: 'FTC SDK Key Terms',
      kind:  'variable-match',
      description:
        'Match each FTC term on the left to its correct definition. ' +
        'Click a term, then click its definition.',
      variableMatch: {
        pairs: [
          { varId: 'kv1', varName: 'FTC SDK',    valueId: 'def-sdk'    },
          { varId: 'kv2', varName: 'OpMode',     valueId: 'def-opmode' },
          { varId: 'kv3', varName: 'TeleOp',     valueId: 'def-teleop' },
          { varId: 'kv4', varName: 'Autonomous', valueId: 'def-auto'   },
        ],
        values: [
          { id: 'def-sdk',    display: 'Library of Java classes that control FTC hardware'        },
          { id: 'def-opmode', display: 'A Java class that contains one robot program'             },
          { id: 'def-teleop', display: 'Driver-controlled mode during the last 2 minutes'         },
          { id: 'def-auto',   display: 'Pre-programmed 30-second period — no driver input allowed'},
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1200 }],
      hint:    'Think about what happens in a real FTC match: 30 sec autonomous, then 2 min driver control.',
      explanation:
        'The FTC SDK contains OpMode. TeleOp and Autonomous are two types of OpMode. ' +
        'Every competition program is either a TeleOp (driver controls the robot) ' +
        'or an Autonomous (robot runs its own routine without any driver input).',
    },

    // ── 3. Java-Anatomy — Anatomy of an FTC OpMode ───────────────────────────
    {
      id:    'p10-ex-3',
      title: 'Anatomy of an FTC OpMode',
      kind:  'java-anatomy',
      description:
        'Every FTC OpMode has five key structural parts. ' +
        'Click each colour-coded part to learn what it does.',
      javaAnatomy: {
        fullStatement:
`@TeleOp(name = "MyRobot")
public class MyRobot extends LinearOpMode {
  public void runOpMode() {
    // --- INIT ---
    waitForStart();
    while (opModeIsActive()) {
      // --- LOOP ---
    }
  }
}`,
        parts: [
          {
            id:         'p10-annotation',
            code:       '@TeleOp',
            colorClass: 'text-sky-400',
            label:      'Annotation',
            explanation:
              '@TeleOp tells the FTC SDK to show this program in the TeleOp list on the Driver Station. ' +
              'Use @Autonomous for the auto period instead. ' +
              'The name= parameter is what appears on screen: @TeleOp(name = "My Robot").',
          },
          {
            id:         'p10-class',
            code:       'extends LinearOpMode',
            colorClass: 'text-cyan-400',
            label:      'Base Class',
            explanation:
              'extends LinearOpMode means your class inherits everything the FTC SDK needs. ' +
              'LinearOpMode runs your code line by line from top to bottom. ' +
              'The SDK provides waitForStart(), opModeIsActive(), telemetry, and hardwareMap ' +
              'all through this base class.',
          },
          {
            id:         'p10-run',
            code:       'runOpMode()',
            colorClass: 'text-emerald-400',
            label:      'Entry Point',
            explanation:
              'runOpMode() is where your program begins. ' +
              'When the driver presses INIT on the Driver Station, this method starts running. ' +
              'Everything before waitForStart() is the initialisation section. ' +
              'Everything after is the active phase.',
          },
          {
            id:         'p10-wait',
            code:       'waitForStart()',
            colorClass: 'text-amber-400',
            label:      'Wait for START',
            explanation:
              'waitForStart() pauses execution until the driver presses the START button. ' +
              'This is when the match officially begins. ' +
              'Robot initialisation (mapping hardware, zeroing sensors) happens BEFORE this call. ' +
              'Robot movement happens AFTER it.',
          },
          {
            id:         'p10-while',
            code:       'opModeIsActive()',
            colorClass: 'text-rose-400',
            label:      'Main Loop',
            explanation:
              'while(opModeIsActive()) keeps your TeleOp running until the match ends. ' +
              'opModeIsActive() returns true while the OpMode is running and false when STOP is pressed. ' +
              'Everything inside — reading the gamepad, moving motors, checking sensors — ' +
              'repeats dozens of times per second until the match is over.',
          },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'Click all five coloured parts — annotation, class, entry point, wait, and loop.',
      explanation:
        '@TeleOp → class → runOpMode() → waitForStart() → while(opModeIsActive()): ' +
        'every competitive FTC TeleOp program follows this exact skeleton. ' +
        'Once you know this structure, every FTC program you read will make immediate sense.',
    },

    // ── 4. Drag-Blocks — FTC Program Execution Order ─────────────────────────
    {
      id:    'p10-ex-4',
      title: 'FTC Program Execution Order',
      kind:  'drag-blocks',
      description:
        'Arrange the five phases of an FTC TeleOp program into the correct execution order.',
      blocks: [
        { id: 'ph1', label: 'Phase 1',        code: '// Initialize hardware objects'   },
        { id: 'ph2', label: 'Phase 2',        code: 'waitForStart();'                  },
        { id: 'ph3', label: 'Phase 3',        code: '// Read gamepad inputs'           },
        { id: 'ph4', label: 'Phase 4',        code: '// Set motor power'               },
        { id: 'ph5', label: 'Phase 5',        code: '} // end while(opModeIsActive())' },
        { id: 'ph6', label: 'Wrong position', code: '// Read gamepad inputs (WRONG)'   },
        { id: 'ph7', label: 'Wrong position', code: 'waitForStart(); (after loop)'     },
      ],
      solution: ['ph1', 'ph2', 'ph3', 'ph4', 'ph5'],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'The robot must be initialised before it can start. ' +
        'waitForStart() always comes between initialisation and the active loop.',
      explanation:
        'Initialize → waitForStart() → Read Gamepad → Move Motors → End Loop. ' +
        'This order is enforced by the match rules: you cannot move the robot before START, ' +
        'and hardware must be mapped before waitForStart() is called.',
    },

    // ── 5. Variable-Match — TeleOp vs Autonomous ─────────────────────────────
    {
      id:    'p10-ex-5',
      title: 'TeleOp or Autonomous?',
      kind:  'variable-match',
      description:
        'Classify each task — does it belong in TeleOp or Autonomous? ' +
        'Click a task, then click its correct program type.',
      variableMatch: {
        pairs: [
          { varId: 'ta1', varName: 'Driver steers the robot',        valueId: 'mode-tele-1' },
          { varId: 'ta2', varName: 'Robot follows pre-set path',     valueId: 'mode-auto-1' },
          { varId: 'ta3', varName: 'Driver presses button to open claw', valueId: 'mode-tele-2' },
          { varId: 'ta4', varName: 'Robot parks automatically',      valueId: 'mode-auto-2' },
        ],
        values: [
          { id: 'mode-tele-1', display: '🎮 TeleOp — driver controlled' },
          { id: 'mode-auto-1', display: '🤖 Autonomous — pre-programmed' },
          { id: 'mode-tele-2', display: '🎮 TeleOp — driver controlled' },
          { id: 'mode-auto-2', display: '🤖 Autonomous — pre-programmed' },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1200 }],
      hint:    'Ask yourself: does a driver press something to make it happen? If yes → TeleOp.',
      explanation:
        'TeleOp = driver input required. Autonomous = no driver input allowed. ' +
        'During the 30-second autonomous period, driver controllers are disconnected by the rules. ' +
        'Everything your robot does must be pre-programmed before the match.',
    },

    // ── 6. Read-Only — Complete OpMode Example ───────────────────────────────
    {
      id:    'p10-ex-6',
      title: 'A Complete FTC TeleOp',
      kind:  'read-only',
      description:
        'Here is a minimal but complete FTC TeleOp program. ' +
        'Every part matches what you have already learned.',
      code:
`@TeleOp(name = "Tank Drive")
public class TankDrive extends LinearOpMode {

  // Hardware objects declared here
  DcMotor leftMotor;
  DcMotor rightMotor;

  public void runOpMode() {

    // INIT — link objects to physical ports
    leftMotor  = hardwareMap.get(DcMotor.class, "left_drive");
    rightMotor = hardwareMap.get(DcMotor.class, "right_drive");

    waitForStart(); // ← match begins here

    while (opModeIsActive()) {

      // Read driver input
      double leftPower  = -gamepad1.left_stick_y;
      double rightPower = -gamepad1.right_stick_y;

      // Drive the motors
      leftMotor.setPower(leftPower);
      rightMotor.setPower(rightPower);
    }
  }
}`,
      highlightLines: [1, 3, 11, 12, 14, 16, 19, 20, 23, 24],
      robotBehavior: [
        { kind: 'forward',   duration: 500 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 500 },
        { kind: 'idle',      duration: 300 },
      ],
      explanation:
        'This is a real FTC TeleOp. The left joystick controls the left motor, ' +
        'the right joystick controls the right motor — classic tank drive. ' +
        'hardwareMap.get() links your Java object to the port name configured in the Driver Station app. ' +
        'Every competitive FTC team starts here.',
    },

    // ── 7. Fill-Blanks — Knowledge Check ─────────────────────────────────────
    {
      id:    'p10-ex-7',
      title: 'Knowledge Check',
      kind:  'fill-blanks',
      description: 'Three quick questions on the FTC SDK and OpModes.',
      codeTemplate:
`// Q1: What annotation declares a driver-controlled program?
// %%BLANK_q1%%

// Q2: Which method pauses until the START button is pressed?
// %%BLANK_q2%%

// Q3: Which OpMode type runs without any driver input?
// %%BLANK_q3%%`,
      blanks: {
        'q1': {
          options: ['@TeleOp', '@Autonomous', '@LinearOpMode', '@OpMode'],
          correct: '@TeleOp',
        },
        'q2': {
          options: ['waitForStart()', 'opModeIsActive()', 'runOpMode()', 'initialize()'],
          correct: 'waitForStart()',
        },
        'q3': {
          options: ['Autonomous', 'TeleOp', 'LinearOpMode', 'SDK'],
          correct: 'Autonomous',
        },
      },
      hint:    '@TeleOp for driver control, @Autonomous for pre-programmed. waitForStart() blocks until START.',
      explanation:
        '@TeleOp marks a driver-controlled program. waitForStart() is the gate between init and active. ' +
        'Autonomous runs its own logic with no gamepad input allowed by the rules.',
    },

  ],

  quiz: [

    // Q1
    {
      question: 'What is the FTC SDK?',
      choices: [
        'The Driver Station Android app',
        'A library of Java classes that let your code control FTC hardware',
        'The robot\'s operating system',
        'A set of rules about how to write Java',
      ],
      correctIndex: 1,
      explanation:
        'The FTC SDK (Software Development Kit) is a library provided by FIRST that includes ' +
        'DcMotor, Servo, Gamepad, and many other classes. It handles all the low-level communication ' +
        'between your Java code and the robot hardware.',
    },

    // Q2
    {
      question: 'What is an OpMode?',
      choices: [
        'A motor configuration file',
        'A sensor reading function',
        'A Java class that contains one robot program and plugs into the FTC SDK',
        'A type of wireless connection',
      ],
      correctIndex: 2,
      explanation:
        'An OpMode is a Java class that extends LinearOpMode and contains your robot program. ' +
        'The FTC SDK discovers your OpModes automatically and lists them on the Driver Station screen.',
    },

    // Q3
    {
      question: 'Which annotation declares a driver-controlled OpMode?',
      choices: [
        '@Autonomous',
        '@LinearOpMode',
        '@DriverMode',
        '@TeleOp',
      ],
      correctIndex: 3,
      explanation:
        '@TeleOp registers your program in the TeleOp section of the Driver Station. ' +
        '@Autonomous registers it in the Autonomous section. ' +
        'You must use exactly one of these on every OpMode class.',
    },

    // Q4
    {
      question: 'What happens when waitForStart() is called?',
      choices: [
        'The robot initialises its hardware',
        'The program ends immediately',
        'Execution pauses until the driver presses START on the Driver Station',
        'The while loop starts automatically',
      ],
      correctIndex: 2,
      explanation:
        'waitForStart() blocks execution — nothing after it runs until the driver presses START. ' +
        'This is the boundary between initialisation (before) and active match play (after).',
    },

    // Q5
    {
      question: 'During the Autonomous period, which of the following is true?',
      choices: [
        'The driver steers the robot with the gamepad',
        'The robot runs its pre-programmed code with no driver input',
        'TeleOp programs are used instead',
        'The robot can only move forward',
      ],
      correctIndex: 1,
      explanation:
        'The Autonomous period is 30 seconds. Driver controllers are not allowed — ' +
        'the robot must execute everything on its own using the code you wrote before the match. ' +
        'A good autonomous routine scores points without any human intervention.',
    },

  ],
};
