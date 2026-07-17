import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-021 — "Build Your First TeleOp Robot" ────────────────────────────────
// Lesson P15 in the Programming series.
// Students combine everything from P1–P14 to build a complete TeleOp program:
// drive motors with joysticks, control a servo claw with buttons, lift an arm
// with a trigger, and respond to a touch sensor — all inside one OpMode.
// 150 XP · TeleOp Programmer badge · ~25-30 min

export const STUDIO_LESSON_P15: StudioLesson = {
  missionId:  'MSN-021',
  title:      'Build Your First TeleOp Robot',
  subtitle:   'Combine motors, servos, gamepads, and sensors into one complete OpMode.',
  xp:         150,
  badge:      'teleop-programmer',
  badgeEmoji: '🤖',
  badgeLabel: 'TeleOp Programmer',
  passThreshold: 4,

  completionMessage:
    'You just built a complete FTC TeleOp program. ' +
    'A TeleOp OpMode brings everything together: the @TeleOp annotation, LinearOpMode, hardwareMap, ' +
    'waitForStart(), the while(opModeIsActive()) loop, gamepad inputs, motor setPower(), ' +
    'servo setPosition(), and sensor if-statements. ' +
    'Every FTC driver-controlled program you will ever write follows this exact structure. ' +
    'Next up: Autonomous — making the robot drive, score, and decide without a driver at all.',

  exercises: [

    // ── 1. Read-Only — The Complete TeleOp Program ───────────────────────────
    {
      id:    'p15-ex-1',
      title: 'The Complete TeleOp Program',
      kind:  'read-only',
      description:
        'This is a real FTC TeleOp OpMode. Every piece comes from a lesson you\'ve already completed. ' +
        'Read through the full program and spot the hardware you recognise — ' +
        'motors, servos, gamepads, and a sensor all working together.',
      code:
`@TeleOp(name = "Driver Control")
public class DriverControl extends LinearOpMode {

    // ── Hardware declarations ──────────────────────────────────────────
    DcMotor    leftMotor;
    DcMotor    rightMotor;
    DcMotor    armMotor;
    Servo      clawServo;
    TouchSensor touch;

    public void runOpMode() {

        // ── Hardware map ───────────────────────────────────────────────
        leftMotor  = hardwareMap.get(DcMotor.class,     "left_drive");
        rightMotor = hardwareMap.get(DcMotor.class,     "right_drive");
        armMotor   = hardwareMap.get(DcMotor.class,     "arm_motor");
        clawServo  = hardwareMap.get(Servo.class,       "claw_servo");
        touch      = hardwareMap.get(TouchSensor.class, "touch_sensor");

        waitForStart();   // pause until Driver Station "PLAY" is pressed

        // ── Main driver-control loop ───────────────────────────────────
        while (opModeIsActive()) {

            // Drive motors — left joystick
            leftMotor.setPower(-gamepad1.left_stick_y);
            rightMotor.setPower(-gamepad1.right_stick_y);

            // Claw servo — A opens, B closes
            if (gamepad1.a) { clawServo.setPosition(1.0); }
            if (gamepad1.b) { clawServo.setPosition(0.0); }

            // Arm motor — Driver 2 right trigger
            armMotor.setPower(gamepad2.right_trigger);

            // Safety: touch sensor stops the arm
            if (touch.isPressed()) { armMotor.setPower(0); }
        }
    }
}`,
      highlightLines: [1, 5, 6, 7, 8, 9, 14, 15, 16, 17, 18, 20, 23, 25, 26, 29, 30, 33, 36],
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 700 },
        { kind: 'idle',    duration: 200 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
      ],
      explanation:
        'Every element in this program comes from a previous lesson. ' +
        '@TeleOp, LinearOpMode (P2), hardwareMap (P3), DcMotor + setPower() (P11), ' +
        'Servo + setPosition() (P12), gamepad1/2 (P13), TouchSensor + isPressed() (P14). ' +
        'This is what a real competition TeleOp looks like — exactly this structure, every time.',
    },

    // ── 2. Java-Anatomy — The TeleOp Loop ────────────────────────────────────
    {
      id:    'p15-ex-2',
      title: 'Anatomy of the TeleOp Loop',
      kind:  'java-anatomy',
      description:
        'The while(opModeIsActive()) loop is the engine of every TeleOp program. ' +
        'Click each colour-coded section to understand its role.',
      javaAnatomy: {
        fullStatement: `while (opModeIsActive()) { /* driver code runs here */ }`,
        parts: [
          {
            id:         'p15-while',
            code:       'while',
            colorClass: 'text-amber-400',
            label:      'Loop',
            explanation:
              'while is a Java keyword that repeats its body as long as the condition is true. ' +
              'In TeleOp it keeps running the driver code — reading gamepads, moving motors — ' +
              'dozens of times per second until the Driver Station stops the OpMode.',
          },
          {
            id:         'p15-condition',
            code:       'opModeIsActive()',
            colorClass: 'text-sky-400',
            label:      'Loop Condition',
            explanation:
              'opModeIsActive() is a method from LinearOpMode that returns true while the ' +
              'Driver Station timer is running and false when time runs out or the driver presses STOP. ' +
              'This is what makes the TeleOp loop stop cleanly at the end of a match — ' +
              'never use while(true) in an FTC OpMode.',
          },
          {
            id:         'p15-body',
            code:       '{ /* driver code runs here */ }',
            colorClass: 'text-emerald-400',
            label:      'Loop Body',
            explanation:
              'Everything inside the braces runs on every loop iteration — typically 20–50 times per second. ' +
              'This is where you put: gamepad reads, motor setPower() calls, servo setPosition() calls, ' +
              'and sensor if-statements. ' +
              'Each full pass through the loop is one "tick" of the robot\'s brain.',
          },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'Click all three colour-coded parts: the while keyword, the loop condition, and the loop body.',
      explanation:
        'while (opModeIsActive()) { ... } — this three-part structure is the heart of every FTC TeleOp program. ' +
        'The loop body runs continuously, reading new gamepad values and updating hardware every tick. ' +
        'opModeIsActive() ensures the loop stops automatically when match time ends.',
    },

    // ── 3. Variable-Match — Connect the Hardware ──────────────────────────────
    {
      id:    'p15-ex-3',
      title: 'Connect the Hardware',
      kind:  'variable-match',
      description:
        'In a TeleOp OpMode, each driver input maps to a specific hardware action. ' +
        'Match each gamepad input to the robot action it controls.',
      variableMatch: {
        pairs: [
          {
            varId:   'gp-lstick',
            varName: 'gamepad1.left_stick_y',
            valueId: 'act-left-motor',
          },
          {
            varId:   'gp-a',
            varName: 'gamepad1.a',
            valueId: 'act-claw-open',
          },
          {
            varId:   'gp-b',
            varName: 'gamepad1.b',
            valueId: 'act-claw-close',
          },
          {
            varId:   'gp-rtrig',
            varName: 'gamepad2.right_trigger',
            valueId: 'act-arm',
          },
        ],
        values: [
          { id: 'act-left-motor',  display: '⚙️ leftMotor.setPower()'      },
          { id: 'act-claw-open',   display: '✋ clawServo.setPosition(1.0)' },
          { id: 'act-claw-close',  display: '✊ clawServo.setPosition(0.0)' },
          { id: 'act-arm',         display: '💪 armMotor.setPower()'        },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 500 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 400 },
        { kind: 'idle',      duration: 300 },
      ],
      hint:
        'The left joystick Y-axis drives the left motor. ' +
        'A and B buttons control the claw (open vs close = different setPosition values). ' +
        'Driver 2\'s right trigger provides variable-speed arm control.',
      explanation:
        'left_stick_y → leftMotor (and right_stick_y → rightMotor for tank drive). ' +
        'gamepad1.a → setPosition(1.0) opens the claw; gamepad1.b → setPosition(0.0) closes it. ' +
        'gamepad2.right_trigger → armMotor gives Driver 2 smooth variable-speed arm control. ' +
        'This exact mapping is used by thousands of FTC teams every season.',
    },

    // ── 4. Drag-Blocks — Build the Missing Code ───────────────────────────────
    {
      id:    'p15-ex-4',
      title: 'Build the Missing Code',
      kind:  'drag-blocks',
      description:
        'The TeleOp program below is missing four key lines inside the loop body. ' +
        'Drag the correct blocks into order to complete the driver-control code.',
      blocks: [
        { id: 'db-lm',    label: 'Left motor',   code: 'leftMotor.setPower(-gamepad1.left_stick_y);'     },
        { id: 'db-rm',    label: 'Right motor',  code: 'rightMotor.setPower(-gamepad1.right_stick_y);'   },
        { id: 'db-arm',   label: 'Arm motor',    code: 'armMotor.setPower(gamepad2.right_trigger);'      },
        { id: 'db-touch', label: 'Sensor stop',  code: 'if (touch.isPressed()) { armMotor.setPower(0); }' },
        { id: 'db-bad1',  label: 'Distractor',   code: 'leftMotor.setPosition(-gamepad1.left_stick_y);' },
        { id: 'db-bad2',  label: 'Distractor',   code: 'armMotor.setPower(gamepad1.right_trigger);'      },
        { id: 'db-bad3',  label: 'Distractor',   code: 'touch.setPower(0);'                              },
      ],
      solution: ['db-lm', 'db-rm', 'db-arm', 'db-touch'],
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 800 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Motors use setPower() — not setPosition() (that\'s servos). ' +
        'The arm belongs to Driver 2 (gamepad2), not gamepad1. ' +
        'Sensors are read-only — you can\'t call setPower() on a TouchSensor.',
      explanation:
        'The four correct lines: drive motors with left/right stick Y axes, ' +
        'arm motor with Driver 2\'s trigger, and a safety sensor check that cuts arm power. ' +
        'Distractors mix up methods between classes (setPosition on a motor) and gamepad owners ' +
        '(using gamepad1 for the arm that belongs to Driver 2).',
    },

    // ── 5. Robot-Dashboard — Live TeleOp Simulator ───────────────────────────
    {
      id:    'p15-ex-5',
      title: 'Live TeleOp Simulator',
      kind:  'robot-dashboard',
      description:
        'Press each driver action to see all hardware states update in real time — ' +
        'exactly as they would inside the while(opModeIsActive()) loop.',
      robotDashboard: {
        variables: [
          { id: 'lm',    label: 'leftMotor.power',    value: '0.0' },
          { id: 'rm',    label: 'rightMotor.power',   value: '0.0' },
          { id: 'arm',   label: 'armMotor.power',     value: '0.0' },
          { id: 'claw',  label: 'clawServo.position', value: '0.5' },
          { id: 'touch', label: 'touch.isPressed()',  value: 'false' },
        ],
        actions: [
          {
            label:   'Left Stick Forward → Drive',
            updates: {
              lm: { op: 'set', value: '1.0' },
              rm: { op: 'set', value: '1.0' },
            },
            explanation:
              'Both joystick axes read -1.0 when pushed forward (FTC sign convention). ' +
              'Negating both: -(-1.0) = 1.0. Both motors at +1.0 drives the robot straight forward.',
          },
          {
            label:   'A Button → Open Claw',
            updates: {
              claw: { op: 'set', value: '1.0' },
            },
            explanation:
              'gamepad1.a returns true → if (gamepad1.a) branch runs → setPosition(1.0). ' +
              'The servo moves to the fully open position and holds there until B is pressed.',
          },
          {
            label:   'B Button → Close Claw',
            updates: {
              claw: { op: 'set', value: '0.0' },
            },
            explanation:
              'gamepad1.b returns true → if (gamepad1.b) branch runs → setPosition(0.0). ' +
              'The servo moves to the fully closed position — picking up the game element.',
          },
          {
            label:   'Right Trigger → Lift Arm',
            updates: {
              arm: { op: 'set', value: '0.8' },
            },
            explanation:
              'gamepad2.right_trigger returns 0.0–1.0. ' +
              'armMotor.setPower(0.8) lifts the arm at 80% speed. ' +
              'Variable trigger pressure = variable arm speed — precise mechanism control.',
          },
          {
            label:   'Touch Sensor → Safety Stop',
            updates: {
              arm:   { op: 'set', value: '0.0' },
              touch: { op: 'set', value: 'true' },
            },
            explanation:
              'touch.isPressed() returns true → armMotor.setPower(0) overrides any trigger input. ' +
              'This limit-switch pattern protects the arm from burning out against a hard stop. ' +
              'Safety sensors always win over driver input.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 600 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 500 },
        { kind: 'idle',      duration: 300 },
      ],
      hint:    'Press all five actions. Watch how each driver input updates exactly one or two hardware values.',
      explanation:
        'This is the complete TeleOp hardware picture: two drive motors, one arm motor, one claw servo, ' +
        'and one safety sensor — all responding independently to different inputs. ' +
        'Every action here corresponds to one or two lines in the while(opModeIsActive()) loop body.',
    },

    // ── 6. Mission-Sequence — ⭐ Drive and Score Challenge ────────────────────
    {
      id:    'p15-ex-6',
      title: '⭐ Mission Challenge — Drive and Score',
      kind:  'mission-sequence',
      description:
        'The robot is assembled and the match has started. ' +
        'Select the correct Java command at each step to complete the TeleOp mission. ' +
        'Watch the robot console as each step executes.',
      missionSequence: {
        introMessage: '> Initializing Robot...\n> Driver Control Started',
        steps: [
          {
            id:             'ms-loop',
            consoleMessage: '> TeleOp loop running...',
            question:       'Step 1: Which construct keeps the TeleOp program running during the match?',
            choices: [
              'while (opModeIsActive())',
              'waitForStart()',
              'if (opModeIsActive())',
              'for (int i = 0; i < 100; i++)',
            ],
            correct:     'while (opModeIsActive())',
            explanation: 'waitForStart() pauses before the loop — it doesn\'t keep the loop running. if() runs once, for() runs a fixed number of times. Only while (opModeIsActive()) keeps executing until the match ends.',
          },
          {
            id:             'ms-drive',
            consoleMessage: '> Driving Forward...',
            question:       'Step 2: Which code drives both motors forward using the left joystick?',
            choices: [
              'leftMotor.setPower(-gamepad1.left_stick_y);',
              'leftMotor.setPosition(gamepad1.left_stick_y);',
              'gamepad1.setPower(1.0);',
              'leftMotor.setPower(gamepad1.a);',
            ],
            correct:     'leftMotor.setPower(-gamepad1.left_stick_y);',
            explanation: 'setPosition() is for servos, not motors. gamepads don\'t have setPower(). gamepad1.a is a boolean button — it can\'t be passed to setPower(). Only setPower(-gamepad1.left_stick_y) correctly reads the joystick and drives the motor.',
          },
          {
            id:             'ms-claw-close',
            consoleMessage: '> Closing Claw...',
            question:       'Step 3: Close the claw to pick up the game element. Which code is correct?',
            choices: [
              'clawServo.setPosition(0.0);',
              'clawServo.setPower(0.0);',
              'clawServo.setPosition(1.0);',
              'clawMotor.setPower(0.0);',
            ],
            correct:     'clawServo.setPosition(0.0);',
            explanation: 'Servos use setPosition(), not setPower(). setPosition(1.0) opens the claw — we need 0.0 to close it. clawMotor doesn\'t exist in this program — the claw is a Servo object.',
          },
          {
            id:             'ms-arm',
            consoleMessage: '> Lifting Arm...',
            question:       'Step 4: Driver 2 lifts the arm. Which code raises the arm motor?',
            choices: [
              'armMotor.setPower(gamepad2.right_trigger);',
              'armMotor.setPosition(1.0);',
              'armMotor.setPower(gamepad1.right_trigger);',
              'armMotor.setPower(gamepad2.a);',
            ],
            correct:     'armMotor.setPower(gamepad2.right_trigger);',
            explanation: 'DcMotors use setPower(), not setPosition() (that\'s Servo). The arm belongs to Driver 2, so gamepad2 — not gamepad1. gamepad2.a is a boolean button, which can\'t be passed to setPower(). Only gamepad2.right_trigger returns a 0.0–1.0 double for variable speed.',
          },
          {
            id:             'ms-drive-goal',
            consoleMessage: '> Driving to Scoring Zone...',
            question:       'Step 5: Drive to the scoring zone — both motors need power. Which line is correct for the right motor?',
            choices: [
              'rightMotor.setPower(-gamepad1.right_stick_y);',
              'rightMotor.setPosition(1.0);',
              'rightMotor.setPower(gamepad1.right_stick_y);',
              'drive.forward();',
            ],
            correct:     'rightMotor.setPower(-gamepad1.right_stick_y);',
            explanation: 'setPosition() is for servos. Forgetting the minus sign inverts drive direction. drive.forward() is not an FTC SDK method — there is no built-in "drive" object. The correct negated right_stick_y gives forward = positive power on the right motor.',
          },
          {
            id:             'ms-claw-open',
            consoleMessage: '> Opening Claw to Score...',
            question:       'Step 6: Open the claw to release the game element and score. Which code is correct?',
            choices: [
              'clawServo.setPosition(1.0);',
              'clawServo.setPower(1.0);',
              'clawServo.setPosition(0.0);',
              'if (gamepad1.b) { clawServo.setPosition(1.0); }',
            ],
            correct:     'clawServo.setPosition(1.0);',
            explanation: 'We already closed with setPosition(0.0) — opening requires setPosition(1.0). setPower() is for DcMotors, not Servo. The if (gamepad1.b) version would close the claw, not open it.',
          },
        ],
        successMessage: '> 🎯 Mission Complete! Game element scored.',
      },
      robotBehavior: [
        { kind: 'forward',   duration: 500 },
        { kind: 'idle',      duration: 300 },
        { kind: 'forward',   duration: 600 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 500 },
        { kind: 'idle',      duration: 300 },
      ],
      hint:    'Read each step carefully. Every wrong answer mixes up a method, gamepad, or value that you\'ve learned in a previous lesson.',
      explanation:
        'The six-step mission covers every major TeleOp concept: ' +
        'the opModeIsActive() loop, driving with joystick negation, servo position for close vs open, ' +
        'arm motor with Driver 2\'s trigger, and the right motor for navigation. ' +
        'Each distractor targets a specific common mistake — wrong method class, wrong gamepad, wrong sign.',
    },

    // ── 7. Fill-Blanks — TeleOp Knowledge Check ──────────────────────────────
    {
      id:    'p15-ex-7',
      title: 'TeleOp Knowledge Check',
      kind:  'fill-blanks',
      description:
        'Four quick questions covering the complete TeleOp program structure.',
      codeTemplate:
`// Q1: Which method keeps the TeleOp loop running until the match ends?
while (%%BLANK_loop%%()) { /* driver code */ }

// Q2: The left motor drives forward. Fill in the correct joystick property:
leftMotor.setPower(-gamepad1.%%BLANK_axis%%);

// Q3: Which method moves a servo to a specific position?
clawServo.%%BLANK_servo%%(1.0);

// Q4: A touch sensor stops the arm — fill in the correct method:
if (touch.%%BLANK_touch%%()) { armMotor.setPower(0); }`,
      blanks: {
        loop: {
          options: ['opModeIsActive', 'waitForStart', 'isRunning', 'runOpMode'],
          correct:  'opModeIsActive',
        },
        axis: {
          options: ['left_stick_y', 'left_stick_x', 'right_stick_y', 'a'],
          correct:  'left_stick_y',
        },
        servo: {
          options: ['setPosition', 'setPower', 'setAngle', 'move'],
          correct:  'setPosition',
        },
        touch: {
          options: ['isPressed', 'isActive', 'isTrue', 'isPressed()'],
          correct:  'isPressed',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'The TeleOp loop uses opModeIsActive(). ' +
        'The Y-axis on the left stick is left_stick_y — X is left_stick_x (turning). ' +
        'Servos use setPosition(); motors use setPower(). ' +
        'The touch sensor method is isPressed().',
      explanation:
        'while (opModeIsActive()) — left_stick_y for forward/backward drive — ' +
        'setPosition() for servo angle — isPressed() for the touch sensor. ' +
        'These four method names are the core vocabulary of every FTC TeleOp program.',
    },

  ],

  quiz: [

    // Q1
    {
      question: 'What is the purpose of while(opModeIsActive()) in a TeleOp program?',
      choices: [
        'It runs the hardware map setup once before the match starts',
        'It pauses the program until the Driver Station starts the match',
        'It keeps the driver-control loop running until the match ends',
        'It prevents the robot from driving faster than full speed',
      ],
      correctIndex: 2,
      explanation:
        'while(opModeIsActive()) creates a loop that runs continuously — reading gamepads, ' +
        'updating motors and servos — until opModeIsActive() returns false. ' +
        'That happens when match time runs out or the Driver Station presses STOP. ' +
        'Without this loop the program would execute once and immediately end.',
    },

    // Q2
    {
      question: 'Which code line correctly drives a left motor forward using Driver 1\'s left joystick?',
      choices: [
        'leftMotor.setPower(gamepad1.left_stick_y);',
        'leftMotor.setPower(-gamepad1.left_stick_y);',
        'leftMotor.setPosition(-gamepad1.left_stick_y);',
        'leftMotor.setPower(-gamepad2.left_stick_y);',
      ],
      correctIndex: 1,
      explanation:
        'Pushing the left stick forward returns a negative value in FTC. ' +
        'The minus sign negates it to make forward = positive motor power. ' +
        'setPosition() belongs to Servo, not DcMotor. ' +
        'Driver 1 drives, so gamepad1 — not gamepad2.',
    },

    // Q3
    {
      question: 'In a TeleOp OpMode, where should you place calls to gamepad1 and setPower()?',
      choices: [
        'Before waitForStart() — so the robot is ready when the match begins',
        'Inside the while(opModeIsActive()) loop — so they execute every tick',
        'After the while loop — so they run once at the end',
        'Inside hardwareMap.get() — alongside the hardware setup',
      ],
      correctIndex: 1,
      explanation:
        'gamepad reads and hardware commands must be inside the while(opModeIsActive()) loop. ' +
        'The loop runs 20–50 times per second, so every iteration reads fresh gamepad values ' +
        'and sends updated commands to the motors and servos. ' +
        'Code placed before waitForStart() or after the loop runs at most once.',
    },

    // Q4
    {
      question: 'What is the correct command to open a claw servo to its maximum position?',
      choices: [
        'clawServo.setPower(1.0);',
        'clawServo.open();',
        'clawServo.setPosition(1.0);',
        'clawMotor.setPower(1.0);',
      ],
      correctIndex: 2,
      explanation:
        'Servo objects use setPosition(), which accepts a double from 0.0 to 1.0. ' +
        'setPosition(1.0) moves the servo to its maximum travel — typically the "open" position. ' +
        'setPower() is for DcMotors. Servo has no open() method. ' +
        'clawMotor doesn\'t exist if the claw is a Servo.',
    },

    // Q5
    {
      question: 'A student forgets to negate left_stick_y when driving. What happens?',
      choices: [
        'The robot stops immediately and throws a Java error',
        'Pushing forward on the joystick drives the robot backward',
        'The motor power is clamped to 0.0 for safety',
        'The program compiles but the game crashes at runtime',
      ],
      correctIndex: 1,
      explanation:
        'In FTC, pushing the joystick fully forward gives left_stick_y = -1.0. ' +
        'Without the minus sign, setPower(-1.0) runs the motor in reverse — full backward. ' +
        'The program compiles and runs without errors, but the robot drives the wrong way. ' +
        'This is one of the most common and frustrating first-TeleOp bugs.',
    },

  ],
};
