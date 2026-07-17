import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-017 — "Controlling Motors – Making the Robot Move" ──────────────────
// Lesson P11 in the Programming series.
// Teaches what a DcMotor object is, how motors are mapped in code,
// how setPower() controls motor speed, the valid power range (-1.0 to 1.0),
// and how multiple motors work together to move an FTC robot.
// 100 XP · Motor Commander badge · ~20-25 min

export const STUDIO_LESSON_P11: StudioLesson = {
  missionId:  'MSN-017',
  title:      'Controlling Motors – Making the Robot Move',
  subtitle:   'DcMotor, setPower(), and the range that drives every FTC robot.',
  xp:         100,
  badge:      'motor-commander',
  badgeEmoji: '🏎️',
  badgeLabel: 'Motor Commander',
  passThreshold: 4,

  completionMessage:
    'You can now control FTC motors in Java. ' +
    'Every robot at a FIRST Tech Challenge competition uses DcMotor objects and setPower() ' +
    'exactly the way you practised here. ' +
    'Declare the object, map it to a port, call setPower() — that\'s the complete pattern. ' +
    'Next up: servo motors for precise, positional control.',

  exercises: [

    // ── 1. Read-Only — What is a DcMotor? ────────────────────────────────────
    {
      id:    'p11-ex-1',
      title: 'What is a DcMotor?',
      kind:  'read-only',
      description:
        'A DcMotor is a Java object in the FTC SDK that represents one physical motor on your robot. ' +
        'Before you can control a motor, you must declare an object for it and then ' +
        'link that object to the correct port on the Control Hub.',
      code:
`// Step 1 — Declare motor objects (inside the class, outside runOpMode):
DcMotor leftMotor;
DcMotor rightMotor;
DcMotor armMotor;

// Step 2 — Map them to physical ports (inside runOpMode, before waitForStart):
leftMotor  = hardwareMap.get(DcMotor.class, "left_drive");
rightMotor = hardwareMap.get(DcMotor.class, "right_drive");
armMotor   = hardwareMap.get(DcMotor.class, "arm_motor");

// Step 3 — Control them (after waitForStart):
leftMotor.setPower(1.0);    // left wheel — full speed forward
rightMotor.setPower(1.0);   // right wheel — full speed forward
armMotor.setPower(0.5);     // arm — half speed`,
      highlightLines: [2, 3, 4, 7, 8, 9, 12, 13, 14],
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 800 },
        { kind: 'idle',    duration: 300 },
      ],
      explanation:
        'Every FTC drive train uses at least two DcMotor objects — one per side. ' +
        'The string in hardwareMap.get() must match the port name you configured in the Driver Station app. ' +
        'Once mapped, you own the motor: setPower() is all you need to make it move.',
    },

    // ── 2. Java-Anatomy — Anatomy of a Motor Declaration ─────────────────────
    {
      id:    'p11-ex-2',
      title: 'Anatomy of a Motor Declaration',
      kind:  'java-anatomy',
      description:
        'A motor object has four key parts. ' +
        'Click each colour-coded section to learn what it does.',
      javaAnatomy: {
        fullStatement:
`DcMotor leftMotor = hardwareMap.get(DcMotor.class, "left_drive");`,
        parts: [
          {
            id:         'p11-type',
            code:       'DcMotor',
            colorClass: 'text-sky-400',
            label:      'Type',
            explanation:
              'DcMotor is a class provided by the FTC SDK. ' +
              'It represents one brushed DC motor connected to the Control Hub. ' +
              'Declaring a variable of type DcMotor creates a reference — ' +
              'a named handle you use to control that physical motor.',
          },
          {
            id:         'p11-name',
            code:       'leftMotor',
            colorClass: 'text-cyan-400',
            label:      'Variable Name',
            explanation:
              'leftMotor is the name you give the object in Java. ' +
              'Choose descriptive names: leftMotor, rightMotor, armMotor. ' +
              'You use this exact name every time you call a method: leftMotor.setPower(1.0). ' +
              'A typo here causes a compile error.',
          },
          {
            id:         'p11-hmap',
            code:       'hardwareMap.get',
            colorClass: 'text-emerald-400',
            label:      'Hardware Map',
            explanation:
              'hardwareMap is provided by LinearOpMode. ' +
              'It is a registry that maps your Java objects to physical Control Hub ports. ' +
              'hardwareMap.get(DcMotor.class, ...) looks up the port with the given name ' +
              'and returns a live DcMotor object connected to that hardware.',
          },
          {
            id:         'p11-port',
            code:       '"left_drive"',
            colorClass: 'text-amber-400',
            label:      'Port Name',
            explanation:
              '"left_drive" is the configuration name you enter in the Driver Station app. ' +
              'It must match exactly — capitalisation and underscores matter. ' +
              'If the name doesn\'t match, the SDK throws a hardware exception when your OpMode starts. ' +
              'Every motor on the robot needs a unique port name.',
          },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'Click all four colour-coded parts: type, name, hardwareMap, and port name.',
      explanation:
        'DcMotor leftMotor = hardwareMap.get(DcMotor.class, "left_drive") — ' +
        'declare the type, choose a name, retrieve it from the hardware map using the port name. ' +
        'This one line connects your Java code to a physical motor port on the Control Hub.',
    },

    // ── 3. Predict-Value — Trace the Motor Power ─────────────────────────────
    {
      id:    'p11-ex-3',
      title: 'Trace the Motor Power',
      kind:  'predict-value',
      description:
        'Step through each setPower() call and track the current power value of leftMotor. ' +
        'What is the final power level after all four lines execute?',
      predictValue: {
        varName: 'leftMotor power',
        steps: [
          { code: 'leftMotor.setPower(0.0);',   resultValue: 0.0  },
          { code: '// power is now: 0.0 — stopped', resultValue: 0.0 },
          { code: 'leftMotor.setPower(1.0);',   resultValue: 1.0  },
          { code: '// power is now: 1.0 — full forward', resultValue: 1.0 },
          { code: 'leftMotor.setPower(-1.0);',  resultValue: -1.0 },
          { code: '// power is now: -1.0 — full reverse', resultValue: -1.0 },
          { code: 'leftMotor.setPower(0.5);',   resultValue: 0.5  },
          { code: '// power is now: 0.5 — half forward', resultValue: 0.5 },
        ],
        options:  ['-1.0', '0.0', '0.5', '1.0'],
        correct:  '0.5',
      },
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 200 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 200 },
      ],
      hint:
        'Each setPower() call replaces the previous value. ' +
        'Only the last call determines the current power level.',
      explanation:
        'setPower() sets an immediate new value — it does not add to the previous one. ' +
        'The final call is setPower(0.5), so the motor runs at half speed forward. ' +
        'Valid values range from -1.0 (full reverse) to 1.0 (full forward). 0.0 is a stop.',
    },

    // ── 4. Variable-Match — Match Code to Movement ───────────────────────────
    {
      id:    'p11-ex-4',
      title: 'Match Code to Movement',
      kind:  'variable-match',
      description:
        'Each code snippet sets power on both drive motors. ' +
        'Match each snippet to the robot movement it produces. ' +
        'Click a code block, then click the matching movement.',
      variableMatch: {
        pairs: [
          {
            varId:   'mv1',
            varName: 'left: 1.0  right: 1.0',
            valueId: 'dir-forward',
          },
          {
            varId:   'mv2',
            varName: 'left: -1.0  right: -1.0',
            valueId: 'dir-reverse',
          },
          {
            varId:   'mv3',
            varName: 'left: 1.0  right: 0.0',
            valueId: 'dir-right',
          },
          {
            varId:   'mv4',
            varName: 'left: 0.0  right: 0.0',
            valueId: 'dir-stop',
          },
        ],
        values: [
          { id: 'dir-forward', display: '⬆️ Drive Forward'     },
          { id: 'dir-reverse', display: '⬇️ Drive Reverse'     },
          { id: 'dir-right',   display: '↪️ Curve Right'       },
          { id: 'dir-stop',    display: '🛑 Stop'              },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 500 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 500 },
        { kind: 'idle',      duration: 300 },
      ],
      hint:
        'Both motors forward = drive forward. Both negative = reverse. ' +
        'One motor faster than the other = curve toward the slower side. Both zero = stop.',
      explanation:
        'In tank drive, direction comes from the relationship between the two motors. ' +
        'Equal positive power → forward. Equal negative → reverse. ' +
        'One side faster than the other → curve toward the slower side. ' +
        'Both at 0.0 → stop. This four-pattern logic controls every FTC tank-drive robot.',
    },

    // ── 5. Drag-Blocks — Build the Drive Code ────────────────────────────────
    {
      id:    'p11-ex-5',
      title: 'Build the Drive-Forward Code',
      kind:  'drag-blocks',
      description:
        'Arrange the two lines of code needed to drive the robot forward at full speed. ' +
        'Drag them from the tray into the correct order.',
      blocks: [
        { id: 'db-left',  label: 'Left motor',  code: 'leftMotor.setPower(1.0);'   },
        { id: 'db-right', label: 'Right motor', code: 'rightMotor.setPower(1.0);'  },
        { id: 'db-lrev',  label: 'Distractor',  code: 'leftMotor.setPower(-1.0);'  },
        { id: 'db-arm',   label: 'Distractor',  code: 'armMotor.setPower(0.5);'    },
      ],
      solution: ['db-left', 'db-right'],
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 900 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:    'Drive Forward needs both drive motors at +1.0. Ignore the arm motor.',
      explanation:
        'leftMotor.setPower(1.0) followed by rightMotor.setPower(1.0) drives the robot straight forward. ' +
        'Both wheels turn at full speed in the same direction. ' +
        'The order of the two lines does not matter here — both must be present to drive straight.',
    },

    // ── 6. Fill-Blanks — Debug the Motor Code ────────────────────────────────
    {
      id:    'p11-ex-6',
      title: 'Debug the Motor Code',
      kind:  'fill-blanks',
      description:
        'Each line below has one error. Choose the correct fix for each blank.',
      codeTemplate:
`// Error 1: power value is outside the valid range (-1.0 to 1.0)
leftMotor.setPower(%%BLANK_power%%);     // was: 2.0

// Error 2: wrong method name — which method controls motor speed?
rightMotor.%%BLANK_method%%(1.0);        // was: setSpeed()

// Error 3: to stop a motor, pass this value to setPower()
armMotor.setPower(%%BLANK_stop%%);       // was: stop()`,
      blanks: {
        power: {
          options: ['1.0', '2.0', '10.0', '-5.0'],
          correct:  '1.0',
        },
        method: {
          options: ['setPower', 'setSpeed', 'drive', 'move'],
          correct:  'setPower',
        },
        stop: {
          options: ['0.0', '1.0', '-1.0', 'stop()'],
          correct:  '0.0',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'setPower() accepts -1.0 to 1.0 only. Any value outside that range is invalid. ' +
        'The method is always setPower() — not setSpeed, not drive. ' +
        'Pass 0.0 to stop, never call stop().',
      explanation:
        'Three of the most common motor errors: power out of range (valid: -1.0 to 1.0), ' +
        'wrong method name (always setPower), and trying to call stop() instead of setPower(0.0). ' +
        'The FTC SDK does not have a stop() method on DcMotor.',
    },

    // ── 7. Fill-Blanks — Knowledge Check ─────────────────────────────────────
    {
      id:    'p11-ex-7',
      title: 'Knowledge Check',
      kind:  'fill-blanks',
      description: 'Three quick questions on DcMotor and setPower().',
      codeTemplate:
`// Q1: What is the valid power range for setPower()?
// %%BLANK_range%%

// Q2: Which FTC SDK class represents a motor?
// %%BLANK_class%%

// Q3: What power value stops a motor?
leftMotor.setPower(%%BLANK_zero%%);`,
      blanks: {
        range: {
          options: ['-1.0 to 1.0', '0 to 100', '-100 to 100', '0.0 to 1.0'],
          correct:  '-1.0 to 1.0',
        },
        class: {
          options: ['DcMotor', 'Motor', 'DriveMotor', 'MotorController'],
          correct:  'DcMotor',
        },
        zero: {
          options: ['0.0', '1.0', '-1.0', 'null'],
          correct:  '0.0',
        },
      },
      hint:    'Power range is -1.0 to 1.0. The class is DcMotor. Stop = setPower(0.0).',
      explanation:
        'setPower() accepts -1.0 (full reverse) through 0.0 (stop) to 1.0 (full forward). ' +
        'The FTC SDK class is DcMotor — not Motor or DriveMotor. ' +
        'To stop a motor cleanly, always call setPower(0.0).',
    },

  ],

  quiz: [

    // Q1
    {
      question: 'What is the valid range of values for setPower()?',
      choices: [
        '0 to 100 (percentage)',
        '-1.0 to 1.0',
        '0.0 to 1.0 (positive only)',
        '-10.0 to 10.0',
      ],
      correctIndex: 1,
      explanation:
        'setPower() accepts any double from -1.0 to 1.0. ' +
        '-1.0 is full reverse, 0.0 is stopped, and 1.0 is full forward. ' +
        'Values outside this range are invalid — the SDK will clamp or ignore them.',
    },

    // Q2
    {
      question: 'Which FTC SDK class represents a motor connected to the Control Hub?',
      choices: [
        'Motor',
        'DriveMotor',
        'DcMotor',
        'MotorController',
      ],
      correctIndex: 2,
      explanation:
        'DcMotor is the correct FTC SDK class. "DC" stands for Direct Current — ' +
        'the type of motor used in FTC robots. ' +
        'You declare DcMotor objects, retrieve them from hardwareMap, and call setPower() on them.',
    },

    // Q3
    {
      question: 'Which code makes an FTC robot drive forward in a straight line?',
      choices: [
        'leftMotor.setPower(1.0);  rightMotor.setPower(-1.0);',
        'leftMotor.setPower(1.0);  rightMotor.setPower(1.0);',
        'leftMotor.setPower(0.5);  rightMotor.setPower(1.0);',
        'leftMotor.setPower(-1.0); rightMotor.setPower(-1.0);',
      ],
      correctIndex: 1,
      explanation:
        'Both motors at +1.0 means both wheels spin forward at full speed — the robot goes straight. ' +
        'If only one motor is at +1.0, the robot curves. ' +
        'Both at -1.0 would drive straight in reverse.',
    },

    // Q4
    {
      question: 'What does leftMotor.setPower(0.0) do?',
      choices: [
        'Drives the robot in reverse at full speed',
        'Removes power to the motor — it stops',
        'Throws a Java error',
        'Makes the motor spin at half speed',
      ],
      correctIndex: 1,
      explanation:
        'setPower(0.0) sends zero power to the motor, which stops it. ' +
        '0.0 is the "off" state for a DcMotor. ' +
        'You should always set motors to 0.0 at the end of a program to leave the robot stationary.',
    },

    // Q5
    {
      question: 'Which of the following motor code lines contains an error?',
      choices: [
        'leftMotor.setPower(0.75);',
        'rightMotor.setPower(-1.0);',
        'armMotor.setPower(2.0);',
        'leftMotor.setPower(0.0);',
      ],
      correctIndex: 2,
      explanation:
        'armMotor.setPower(2.0) is invalid — 2.0 is outside the allowed range of -1.0 to 1.0. ' +
        'The other three lines are all valid: 0.75 is between 0 and 1, -1.0 is full reverse, ' +
        'and 0.0 stops the motor.',
    },

  ],
};
