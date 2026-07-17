import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-019 — "Gamepads & Driver Controls – Driving Your FTC Robot" ─────────
// Lesson P13 in the Programming series.
// Teaches what gamepad1 and gamepad2 are, how to read joysticks, buttons,
// triggers, and bumpers, how driver input controls motors and servos,
// and the difference between Driver 1 and Driver 2 responsibilities.
// 100 XP · Driver Control Expert badge · ~20-25 min

export const STUDIO_LESSON_P13: StudioLesson = {
  missionId:  'MSN-019',
  title:      'Gamepads & Driver Controls – Driving Your FTC Robot',
  subtitle:   'gamepad1, gamepad2, and the code that puts drivers in control.',
  xp:         100,
  badge:      'driver-control-expert',
  badgeEmoji: '🎮',
  badgeLabel: 'Driver Control Expert',
  passThreshold: 4,

  completionMessage:
    'You can now read FTC gamepad input in Java. ' +
    'gamepad1 and gamepad2 give Driver 1 and Driver 2 direct control over every motor and servo on the robot. ' +
    'joysticks return doubles from -1.0 to 1.0, buttons return booleans, triggers return doubles from 0.0 to 1.0 — ' +
    'that\'s the complete pattern for every TeleOp OpMode you will ever write. ' +
    'Next up: sensors that give the robot feedback about the world around it.',

  exercises: [

    // ── 1. Read-Only — What Are gamepad1 and gamepad2? ───────────────────────
    {
      id:    'p13-ex-1',
      title: 'What Are gamepad1 and gamepad2?',
      kind:  'read-only',
      description:
        'In a TeleOp OpMode, two drivers control the robot. ' +
        'The FTC SDK provides two built-in objects — gamepad1 and gamepad2 — ' +
        'one for each driver\'s controller. ' +
        'Each object has properties you read to get the current state of every input.',
      code:
`// gamepad1 — Driver 1: usually drives the robot
double speed    = -gamepad1.left_stick_y;   // joystick: -1.0 to 1.0
double turn     =  gamepad1.right_stick_x;  // joystick: -1.0 to 1.0
boolean openClaw = gamepad1.a;              // button: true when pressed
double  trigger  = gamepad1.right_trigger;  // trigger: 0.0 to 1.0

// gamepad2 — Driver 2: usually controls mechanisms
double  armPower    = gamepad2.right_trigger; // 0.0 to 1.0
boolean raiseArm    = gamepad2.y;             // true when pressed
boolean lowerArm    = gamepad2.a;             // true when pressed
double  wristAngle  = gamepad2.left_stick_y;  // -1.0 to 1.0

// Use the values to control hardware:
leftMotor.setPower(speed);
rightMotor.setPower(speed);
if (openClaw) { clawServo.setPosition(1.0); }
armMotor.setPower(armPower);`,
      highlightLines: [2, 3, 4, 5, 8, 9, 10, 11, 14, 15, 16, 17],
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 700 },
        { kind: 'idle',    duration: 200 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
      ],
      explanation:
        'gamepad1 and gamepad2 are provided automatically by LinearOpMode — ' +
        'you never need to declare or create them. ' +
        'Joystick properties return doubles (-1.0 to 1.0). ' +
        'Button properties return booleans (true/false). ' +
        'Trigger properties return doubles (0.0 to 1.0). ' +
        'The negative sign on left_stick_y is standard — pushing forward returns a negative value in FTC, ' +
        'so negating it makes forward = positive power.',
    },

    // ── 2. Java-Anatomy — Anatomy of a Gamepad Input Line ───────────────────
    {
      id:    'p13-ex-2',
      title: 'Anatomy of a Gamepad Input Line',
      kind:  'java-anatomy',
      description:
        'Reading a joystick into a motor has four key parts. ' +
        'Click each colour-coded section to learn what it does.',
      javaAnatomy: {
        fullStatement:
`leftMotor.setPower(-gamepad1.left_stick_y);`,
        parts: [
          {
            id:         'p13-object',
            code:       'leftMotor',
            colorClass: 'text-sky-400',
            label:      'Motor Object',
            explanation:
              'leftMotor is the DcMotor object you declared and retrieved from hardwareMap. ' +
              'Calling setPower() on it controls the physical left wheel motor. ' +
              'The name must match what you used in hardwareMap.get().',
          },
          {
            id:         'p13-method',
            code:       'setPower',
            colorClass: 'text-cyan-400',
            label:      'Method',
            explanation:
              'setPower() takes a double from -1.0 to 1.0 and applies that power to the motor. ' +
              'You call it every loop iteration in a TeleOp OpMode so the robot instantly ' +
              'responds to driver input. Positive = forward, negative = reverse, 0.0 = stop.',
          },
          {
            id:         'p13-negate',
            code:       '-',
            colorClass: 'text-rose-400',
            label:      'Negation',
            explanation:
              'The minus sign flips the sign of left_stick_y. ' +
              'In FTC, pushing the joystick forward returns a negative value (-1.0). ' +
              'Negating it makes forward = +1.0, which is the natural "forward = positive" ' +
              'convention for setPower(). This one character is easy to forget — ' +
              'without it, pushing forward drives the robot backward.',
          },
          {
            id:         'p13-input',
            code:       'gamepad1.left_stick_y',
            colorClass: 'text-amber-400',
            label:      'Gamepad Input',
            explanation:
              'gamepad1 is the built-in object for Driver 1\'s controller. ' +
              'left_stick_y is the vertical axis of the left joystick — ' +
              'it returns a double from -1.0 (forward) to 1.0 (backward). ' +
              'Other common inputs: right_stick_x (horizontal), .a (button), ' +
              '.right_trigger (0.0 to 1.0).',
          },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'Click all four colour-coded parts: the motor, the method, the negation sign, and the gamepad input.',
      explanation:
        'leftMotor.setPower(-gamepad1.left_stick_y) — this single line is the core of every FTC drive routine. ' +
        'The gamepad reads driver input, negation corrects the FTC sign convention, ' +
        'and setPower() pushes the value directly to the motor. ' +
        'Put it inside a while(opModeIsActive()) loop and the robot responds to the driver in real time.',
    },

    // ── 3. Variable-Match — Match Controls to Robot Actions ──────────────────
    {
      id:    'p13-ex-3',
      title: 'Match Controls to Robot Actions',
      kind:  'variable-match',
      description:
        'Each gamepad input controls a specific robot action in TeleOp. ' +
        'Match each input to the action it performs. ' +
        'Click a gamepad input, then click the matching robot action.',
      variableMatch: {
        pairs: [
          {
            varId:   'gp-lstick',
            varName: 'gamepad1.left_stick_y',
            valueId: 'act-drive',
          },
          {
            varId:   'gp-rstick',
            varName: 'gamepad1.right_stick_x',
            valueId: 'act-turn',
          },
          {
            varId:   'gp-a',
            varName: 'gamepad1.a',
            valueId: 'act-claw-open',
          },
          {
            varId:   'gp-rtrig',
            varName: 'gamepad2.right_trigger',
            valueId: 'act-arm',
          },
        ],
        values: [
          { id: 'act-drive',     display: '⬆️ Drive Forward / Backward' },
          { id: 'act-turn',      display: '↩️ Turn the Robot'           },
          { id: 'act-claw-open', display: '✋ Open the Claw'            },
          { id: 'act-arm',       display: '💪 Raise the Arm'            },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 500 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 400 },
        { kind: 'idle',      duration: 300 },
      ],
      hint:
        'Joystick Y-axis = forward/backward drive. Joystick X-axis = turning. ' +
        'gamepad1.a is a button (true/false) — ideal for toggling a claw. ' +
        'Triggers (0.0–1.0) work like variable-speed levers — great for arm motors.',
      explanation:
        'left_stick_y is the standard drive axis for a tank-drive robot. ' +
        'right_stick_x is used for turning. ' +
        'Buttons like gamepad1.a return true/false — perfect for open/close toggle actions. ' +
        'Triggers like gamepad2.right_trigger return 0.0 to 1.0 — ideal for variable-speed arm control. ' +
        'Driver 1 typically drives; Driver 2 typically operates mechanisms.',
    },

    // ── 4. Predict-Value — Read the Gamepad Code ─────────────────────────────
    {
      id:    'p13-ex-4',
      title: 'Read the Gamepad Code',
      kind:  'predict-value',
      description:
        'The driver pushes the left joystick fully forward. ' +
        'Trace through each line and track the value that gets sent to leftMotor. ' +
        'What power level does the motor receive?',
      predictValue: {
        varName: 'leftMotor power',
        steps: [
          { code: '// Driver pushes left stick fully forward',     resultValue: 0.0  },
          { code: 'gamepad1.left_stick_y → -1.0 (FTC convention)', resultValue: -1.0 },
          { code: '-gamepad1.left_stick_y → -(-1.0)',              resultValue: -1.0 },
          { code: '-(-1.0) = 1.0',                                 resultValue: 1.0  },
          { code: 'leftMotor.setPower(1.0);',                      resultValue: 1.0  },
        ],
        options:  ['-1.0', '0.0', '0.5', '1.0'],
        correct:  '1.0',
      },
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 900 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'In FTC, pushing a joystick forward returns a negative value. ' +
        'The negation sign flips it to positive. ' +
        'Full forward joystick (-1.0) becomes setPower(1.0) — full speed forward.',
      explanation:
        'This is the famous FTC sign-flip: gamepad1.left_stick_y is -1.0 when pushed all the way forward. ' +
        'The leading minus sign in -gamepad1.left_stick_y turns -1.0 into +1.0. ' +
        'Result: setPower(1.0) — full speed forward. ' +
        'If you forget the minus sign, pushing forward drives the robot backward.',
    },

    // ── 5. Robot-Dashboard — Driver Simulator ────────────────────────────────
    {
      id:    'p13-ex-5',
      title: 'Driver Simulator',
      kind:  'robot-dashboard',
      description:
        'Press each gamepad action to see the Java property value, the code that executes, ' +
        'and how the robot hardware responds in real time.',
      robotDashboard: {
        variables: [
          { id: 'lm',   label: 'leftMotor.power',    value: '0.0'   },
          { id: 'rm',   label: 'rightMotor.power',   value: '0.0'   },
          { id: 'claw', label: 'clawServo.position', value: '0.0'   },
          { id: 'arm',  label: 'armMotor.power',     value: '0.0'   },
        ],
        actions: [
          {
            label:   'Left Stick Forward → Drive',
            updates: {
              lm: { op: 'set', value: '1.0' },
              rm: { op: 'set', value: '1.0' },
            },
            explanation:
              'gamepad1.left_stick_y returns -1.0 when pushed forward. ' +
              '-gamepad1.left_stick_y = 1.0. ' +
              'Both motors receive setPower(1.0) — the robot drives straight forward at full speed.',
          },
          {
            label:   'Right Stick Right → Turn',
            updates: {
              lm: { op: 'set', value: '1.0' },
              rm: { op: 'set', value: '-1.0' },
            },
            explanation:
              'gamepad1.right_stick_x returns 1.0 when pushed right. ' +
              'Left motor: setPower(1.0), Right motor: setPower(-1.0). ' +
              'Opposite motor directions spin the robot in place to the right.',
          },
          {
            label:   'A Button → Open Claw',
            updates: {
              claw: { op: 'set', value: '1.0' },
            },
            explanation:
              'gamepad1.a returns true when the A button is held down. ' +
              'if (gamepad1.a) { clawServo.setPosition(1.0); } ' +
              'The servo moves to its fully open position and holds there.',
          },
          {
            label:   'Right Trigger → Raise Arm',
            updates: {
              arm: { op: 'set', value: '0.8' },
            },
            explanation:
              'gamepad2.right_trigger returns 0.0 to 1.0 based on how far the trigger is pressed. ' +
              'armMotor.setPower(gamepad2.right_trigger) gives variable speed control. ' +
              'Press lightly for slow movement; press fully for full power — ' +
              'perfect for precise arm positioning.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 600 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 500 },
        { kind: 'idle',      duration: 300 },
      ],
      hint:    'Press all four actions and watch how each gamepad input maps to a specific hardware response.',
      explanation:
        'Each gamepad input type works differently: ' +
        'joysticks (double, -1.0 to 1.0) → motor power, ' +
        'buttons (boolean) → servo position or if-statement branches, ' +
        'triggers (double, 0.0 to 1.0) → variable-speed motor control. ' +
        'In a TeleOp OpMode this code runs in a loop dozens of times per second, ' +
        'giving the driver instant, responsive control.',
    },

    // ── 6. Drag-Blocks — Build the TeleOp Controls ───────────────────────────
    {
      id:    'p13-ex-6',
      title: 'Build the TeleOp Controls',
      kind:  'drag-blocks',
      description:
        'Arrange the four lines of code that make up a complete TeleOp drive loop. ' +
        'The left stick drives forward/backward, the A button opens the claw, ' +
        'and Driver 2\'s right trigger raises the arm. ' +
        'Drag them from the tray into the correct order.',
      blocks: [
        { id: 'db-lm',   label: 'Left motor',  code: 'leftMotor.setPower(-gamepad1.left_stick_y);'     },
        { id: 'db-rm',   label: 'Right motor', code: 'rightMotor.setPower(-gamepad1.left_stick_y);'    },
        { id: 'db-claw', label: 'Claw servo',  code: 'if (gamepad1.a) { clawServo.setPosition(1.0); }' },
        { id: 'db-arm',  label: 'Arm motor',   code: 'armMotor.setPower(gamepad2.right_trigger);'      },
        { id: 'db-dist', label: 'Distractor',  code: 'leftMotor.setPosition(1.0);'                     },
        { id: 'db-stop', label: 'Distractor',  code: 'gamepad1.setPower(0.0);'                         },
      ],
      solution: ['db-lm', 'db-rm', 'db-claw', 'db-arm'],
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 700 },
        { kind: 'idle',    duration: 200 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Drive motors use setPower() with a joystick value. ' +
        'The claw uses an if-statement with a boolean button. ' +
        'The arm uses setPower() with a trigger value. ' +
        'Ignore lines that call methods on the wrong object (motors don\'t have setPosition, gamepads don\'t have setPower).',
      explanation:
        'The complete TeleOp pattern: ' +
        'both drive motors read the same joystick axis, ' +
        'mechanism servos are controlled by buttons inside if-statements, ' +
        'and mechanism motors use trigger values for variable-speed control. ' +
        'Distractors like leftMotor.setPosition() and gamepad1.setPower() mix up methods between classes — ' +
        'DcMotors use setPower(), servos use setPosition(), and gamepads are read-only.',
    },

    // ── 7. Fill-Blanks — Debug the Driver Code ───────────────────────────────
    {
      id:    'p13-ex-7',
      title: 'Debug the Driver Code',
      kind:  'fill-blanks',
      description:
        'Each line below has one error. Choose the correct fix for each blank.',
      codeTemplate:
`// Error 1: wrong gamepad object — Driver 1 controls drive, not Driver 2
leftMotor.setPower(-%%BLANK_gp%%.left_stick_y);    // was: gamepad2

// Error 2: missing negation — this makes forward drive the robot backward
rightMotor.setPower(%%BLANK_neg%%gamepad1.left_stick_y); // was: no minus sign

// Error 3: wrong method — servos use setPosition(), not setPower()
clawServo.%%BLANK_method%%(1.0);                   // was: setPower()

// Error 4: button returns boolean — it cannot be used as a power value
armMotor.setPower(%%BLANK_trig%%);                 // was: gamepad2.a`,
      blanks: {
        gp: {
          options: ['gamepad1', 'gamepad2', 'gamepad', 'controller1'],
          correct:  'gamepad1',
        },
        neg: {
          options: ['-', '+', '!', ''],
          correct:  '-',
        },
        method: {
          options: ['setPosition', 'setPower', 'setAngle', 'move'],
          correct:  'setPosition',
        },
        trig: {
          options: ['gamepad2.right_trigger', 'gamepad2.a', 'gamepad1.a', 'gamepad2.left_stick_y'],
          correct:  'gamepad2.right_trigger',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'Drive motors belong to Driver 1 (gamepad1). ' +
        'The minus sign on left_stick_y is required — FTC joysticks invert the Y axis. ' +
        'Servos use setPosition(), not setPower(). ' +
        'Triggers return a double (0.0–1.0) — use them for variable motor speed, not boolean buttons.',
      explanation:
        'Four common TeleOp bugs: ' +
        '(1) using gamepad2 for driving when gamepad1 is Driver 1\'s controller, ' +
        '(2) forgetting the negation on left_stick_y causing inverted drive, ' +
        '(3) calling setPower() on a Servo — servos use setPosition(), ' +
        '(4) passing a boolean button value to setPower() — use a trigger for variable-speed motor control.',
    },

  ],

  quiz: [

    // Q1
    {
      question: 'Which code correctly reads the left joystick to drive a motor forward?',
      choices: [
        'leftMotor.setPower(gamepad1.left_stick_y);',
        'leftMotor.setPower(-gamepad1.left_stick_y);',
        'leftMotor.setPower(gamepad2.left_stick_y);',
        'leftMotor.setPower(gamepad1.left_stick_x);',
      ],
      correctIndex: 1,
      explanation:
        'In FTC, pushing the joystick forward returns a negative value for left_stick_y. ' +
        'The leading minus sign negates it so forward = positive power (the natural direction). ' +
        'Using left_stick_x reads the horizontal axis (turning), not forward/backward. ' +
        'gamepad2 is Driver 2\'s controller — drive motors are typically on gamepad1.',
    },

    // Q2
    {
      question: 'What does gamepad1.a return when the A button is NOT pressed?',
      choices: [
        '0.0',
        '1.0',
        'false',
        'null',
      ],
      correctIndex: 2,
      explanation:
        'Button properties like gamepad1.a return a boolean — true when pressed, false when not pressed. ' +
        'They do not return a number. ' +
        'This is why buttons are used inside if-statements rather than passed directly to setPower().',
    },

    // Q3
    {
      question: 'A team wants Driver 2 to control the arm motor with variable speed using the right trigger. Which code is correct?',
      choices: [
        'armMotor.setPower(gamepad2.a);',
        'armMotor.setPower(gamepad1.right_trigger);',
        'armMotor.setPosition(gamepad2.right_trigger);',
        'armMotor.setPower(gamepad2.right_trigger);',
      ],
      correctIndex: 3,
      explanation:
        'Driver 2\'s mechanisms use gamepad2. ' +
        'right_trigger returns a double from 0.0 to 1.0 — ideal for variable-speed motor control. ' +
        'gamepad2.a is a boolean button and cannot be passed to setPower(). ' +
        'setPosition() is for servos, not DcMotors.',
    },

    // Q4
    {
      question: 'What is the difference between Driver 1 (gamepad1) and Driver 2 (gamepad2) in FTC?',
      choices: [
        'gamepad1 controls servos; gamepad2 controls motors',
        'gamepad1 is used during Autonomous; gamepad2 is used during TeleOp',
        'gamepad1 typically drives the robot; gamepad2 typically operates mechanisms',
        'There is no difference — both controllers do the same thing',
      ],
      correctIndex: 2,
      explanation:
        'By convention, Driver 1 (gamepad1) controls the drive train — moving the robot. ' +
        'Driver 2 (gamepad2) controls mechanisms — the arm, claw, intake, and other attachments. ' +
        'This split lets one driver focus on navigation while the other focuses on scoring. ' +
        'The FTC SDK does not enforce this split — teams decide how to divide responsibilities.',
    },

    // Q5
    {
      question: 'Which gamepad property returns a value from 0.0 to 1.0 based on how far it is pressed?',
      choices: [
        'gamepad1.a',
        'gamepad1.left_stick_y',
        'gamepad1.right_trigger',
        'gamepad1.left_bumper',
      ],
      correctIndex: 2,
      explanation:
        'Triggers (right_trigger, left_trigger) return a double from 0.0 (not pressed) to 1.0 (fully pressed). ' +
        'Joystick axes (left_stick_y, right_stick_x) return -1.0 to 1.0. ' +
        'Buttons (a, b, x, y, left_bumper, right_bumper) return booleans (true/false). ' +
        'Triggers are perfect for variable-speed control — press lightly for slow, press fully for fast.',
    },

  ],
};
