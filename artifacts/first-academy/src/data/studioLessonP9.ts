import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-015 — "Classes & Objects: Your Robot in Code" ───────────────────────
// Lesson P9 in the Programming series.
// Teaches what classes and objects are using FTC robot examples.
// Avoids heavy CS terminology — uses blueprint analogies and real hardware.
// 100 XP · Object Architect badge · ~20-25 min

export const STUDIO_LESSON_P9: StudioLesson = {
  missionId:  'MSN-015',
  title:      'Classes & Objects: Your Robot in Code',
  subtitle:   'Every robot part is an object — built from a class blueprint.',
  xp:         100,
  badge:      'object-architect',
  badgeEmoji: '🏗️',
  badgeLabel: 'Object Architect',
  passThreshold: 4,

  completionMessage:
    'Every physical component on your FTC robot — motors, servos, sensors, controllers — ' +
    'is represented by a Java object in your code. You now know how to read object declarations, ' +
    'match hardware to code, and call methods on objects to control your robot. ' +
    'This is the foundation of every FTC autonomous and TeleOp program.',

  exercises: [

    // ── 1. Read-Only — Class vs Object: The Blueprint Idea ────────────────────
    {
      id:    'p9-ex-1',
      title: 'Class vs Object: The Blueprint Idea',
      kind:  'read-only',
      description:
        'A class is like a blueprint — it describes what something looks like and what it can do. ' +
        'An object is the real thing built from that blueprint. ' +
        'In FTC, DcMotor is the class (the blueprint). leftMotor is the object (your actual motor).',
      code:
`// ── Blueprint (Class) ─────────────────────────────────
// DcMotor is Java's blueprint for any DC motor.
// It describes how every DC motor works in code.

// ── Real Things (Objects) ─────────────────────────────
DcMotor leftMotor;    // leftMotor is YOUR left motor object
DcMotor rightMotor;   // rightMotor is a DIFFERENT object

// One blueprint → many objects!
// Like one cookie cutter → many cookies 🍪
// Like one robot blueprint → many robots 🤖`,
      highlightLines: [6, 7],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 700 },
        { kind: 'idle',    duration: 300 },
      ],
      explanation:
        'One class, many objects. DcMotor describes how all DC motors work. ' +
        'leftMotor and rightMotor are two separate objects — both built from the DcMotor blueprint, ' +
        'but each controls a different physical motor on your robot.',
    },

    // ── 2. Variable-Match — Class Meets Object ────────────────────────────────
    {
      id:    'p9-ex-2',
      title: 'Class Meets Object',
      kind:  'variable-match',
      description:
        'Match each class (blueprint) on the left to the object (real thing) that was created from it. ' +
        'Click a class name, then click its matching object.',
      variableMatch: {
        pairs: [
          { varId: 'vm1', varName: 'Robot',   valueId: 'val-robot'   },
          { varId: 'vm2', varName: 'DcMotor', valueId: 'val-motor'   },
          { varId: 'vm3', varName: 'Servo',   valueId: 'val-servo'   },
          { varId: 'vm4', varName: 'Gamepad', valueId: 'val-gamepad' },
        ],
        values: [
          { id: 'val-robot',   display: 'Team Robot on the field'        },
          { id: 'val-motor',   display: 'leftMotor (left drive motor)'   },
          { id: 'val-servo',   display: 'claw (claw mechanism)'          },
          { id: 'val-gamepad', display: 'gamepad1 (driver 1 controller)' },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1200 }],
      hint:
        'The class is the category or type. The object is one specific instance of that type.',
      explanation:
        'A class describes a type of thing — an object is a specific one. ' +
        'DcMotor describes all DC motors; leftMotor is your specific left motor. ' +
        'Gamepad describes all gamepads; gamepad1 is driver 1\'s controller.',
    },

    // ── 3. Java-Anatomy — Anatomy of an Object Declaration ───────────────────
    {
      id:    'p9-ex-3',
      title: 'Anatomy of an Object Declaration',
      kind:  'java-anatomy',
      description:
        'Every FTC hardware object is declared with two things: its class (type) and its name. ' +
        'Click each colour-coded part to learn what it does.',
      javaAnatomy: {
        fullStatement: 'DcMotor leftMotor;',
        parts: [
          {
            id:         'p9-type',
            code:       'DcMotor',
            colorClass: 'text-sky-400',
            label:      'Class (Type)',
            explanation:
              'DcMotor is the class — the blueprint Java uses to create motor objects. ' +
              'It tells Java what this object IS and what it can do: ' +
              'setPower(), getCurrentPosition(), setDirection(), and more. ' +
              'Other FTC classes include Servo, DistanceSensor, ColorSensor, and Gamepad.',
          },
          {
            id:         'p9-name',
            code:       'leftMotor',
            colorClass: 'text-cyan-400',
            label:      'Object Name',
            explanation:
              'leftMotor is the name you choose for this specific motor object. ' +
              'Use this name every time you want to control this motor: leftMotor.setPower(1.0). ' +
              'FTC convention: camelCase — first word lowercase, each new word capitalised. ' +
              'Good names: leftMotor, rightMotor, armMotor, frontSensor, claw.',
          },
          {
            id:         'p9-semi',
            code:       ';',
            colorClass: 'text-amber-400',
            label:      'Statement End',
            explanation:
              'The semicolon ends every Java statement — like a full stop ends a sentence. ' +
              'Forgetting it is one of the most common Java errors. ' +
              'The compiler points exactly to the line where the semicolon is missing, ' +
              'so it\'s easy to fix once you know what to look for.',
          },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'Click all three coloured parts — class, name, and semicolon.',
      explanation:
        'DcMotor leftMotor; declares one hardware object. ' +
        'DcMotor is the class (what kind), leftMotor is the name (which one), ; ends the statement. ' +
        'You\'ll write one of these for every piece of hardware on your robot.',
    },

    // ── 4. Drag-Blocks — Build Your Robot's Hardware Map ─────────────────────
    {
      id:    'p9-ex-4',
      title: "Build Your Robot's Hardware Map",
      kind:  'drag-blocks',
      description:
        'A real FTC robot declares all its hardware objects at the top of the program. ' +
        'Assemble the four correct declarations for a robot with: left motor, right motor, claw servo, and distance sensor.',
      blocks: [
        { id: 'hw1', label: 'Left Motor',          code: 'DcMotor leftMotor;'           },
        { id: 'hw2', label: 'Right Motor',          code: 'DcMotor rightMotor;'          },
        { id: 'hw3', label: 'Claw Servo',           code: 'Servo claw;'                  },
        { id: 'hw4', label: 'Distance Sensor',      code: 'DistanceSensor frontSensor;'  },
        { id: 'hw5', label: 'Wrong — missing type', code: 'leftMotor;'                   },
        { id: 'hw6', label: 'Wrong — parentheses',  code: 'DcMotor leftMotor();'         },
      ],
      solution: ['hw1', 'hw2', 'hw3', 'hw4'],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'Every hardware declaration needs: ClassName objectName; ' +
        'Watch out for missing type names or wrong parentheses.',
      explanation:
        'DcMotor leftMotor; DcMotor rightMotor; Servo claw; DistanceSensor frontSensor; ' +
        'The FTC SDK provides the class names (DcMotor, Servo, DistanceSensor). ' +
        'You choose the object names — make them descriptive and consistent.',
    },

    // ── 5. Robot-Dashboard — Object Actions in Action ────────────────────────
    {
      id:    'p9-ex-5',
      title: 'Object Actions in Action',
      kind:  'robot-dashboard',
      description:
        'Each Java object has methods — actions it can perform. ' +
        'Press each method call to see which robot component responds and how its state changes.',
      robotDashboard: {
        variables: [
          { id: 'lm',   label: 'leftMotor.power',   value: '0.0'  },
          { id: 'rm',   label: 'rightMotor.power',  value: '0.0'  },
          { id: 'claw', label: 'claw.position',     value: '0.0'  },
          { id: 'dist', label: 'frontSensor value', value: '—'    },
        ],
        actions: [
          {
            label:   'leftMotor.setPower(1.0)',
            updates: { lm: { op: 'set', value: '1.0' } },
            explanation:
              'setPower(1.0) tells the left motor to run at full speed. ' +
              'Only leftMotor changes — rightMotor is a separate object and stays at 0.0. ' +
              'Objects are independent: calling a method on one never affects another.',
          },
          {
            label:   'rightMotor.setPower(0.5)',
            updates: { rm: { op: 'set', value: '0.5' } },
            explanation:
              'setPower(0.5) sets the right motor to half speed. ' +
              'Running motors at different powers lets the robot curve or turn. ' +
              'Each object controls only its own hardware.',
          },
          {
            label:   'claw.setPosition(1.0)',
            updates: { claw: { op: 'set', value: '1.0' } },
            explanation:
              'setPosition(1.0) moves the claw servo to its maximum position — fully open. ' +
              'Servo objects use setPosition() instead of setPower(). ' +
              'Methods belong to specific classes — you can\'t call setPosition() on a motor.',
          },
          {
            label:   'frontSensor.getDistance()',
            updates: { dist: { op: 'set', value: '23.4 cm' } },
            explanation:
              'getDistance() reads the distance sensor and returns a value. ' +
              'Sensor methods gather data instead of causing movement. ' +
              'Your code uses this value to make decisions, like stopping before a wall.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 600 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 500 },
        { kind: 'idle',      duration: 300 },
      ],
      hint:    'Press all four buttons. Notice that each method only affects its own object.',
      explanation:
        'Objects are independent — leftMotor.setPower() only moves the left motor. ' +
        'Each object remembers its own state. ' +
        'This separation makes FTC programs clean and predictable: ' +
        'one object, one job, one set of methods.',
    },

    // ── 6. Variable-Match — Who Owns This Method? ─────────────────────────────
    {
      id:    'p9-ex-6',
      title: 'Who Owns This Method?',
      kind:  'variable-match',
      description:
        'Every method belongs to a specific class. ' +
        'Match each method to the FTC object type that owns it.',
      variableMatch: {
        pairs: [
          { varId: 'mo1', varName: 'setPower()',    valueId: 'own-motor'   },
          { varId: 'mo2', varName: 'setPosition()', valueId: 'own-servo'   },
          { varId: 'mo3', varName: 'getDistance()', valueId: 'own-dsensor' },
          { varId: 'mo4', varName: 'isPressed()',   valueId: 'own-tsensor' },
        ],
        values: [
          { id: 'own-motor',   display: 'DcMotor (drive or arm motor)'    },
          { id: 'own-servo',   display: 'Servo (claw or arm servo)'        },
          { id: 'own-dsensor', display: 'DistanceSensor (range finder)'   },
          { id: 'own-tsensor', display: 'TouchSensor (limit switch)'       },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1200 }],
      hint:
        'Think about what each method does — power → motor, position → servo, ' +
        'distance → sensor, pressed → touch sensor.',
      explanation:
        'Methods belong to classes. You can only call setPower() on a DcMotor — ' +
        'trying to call it on a Servo causes a compile error because Servo doesn\'t have that method. ' +
        'Knowing the object type tells you exactly which methods are available.',
    },

    // ── 7. Read-Only — FTC Robot Explorer ────────────────────────────────────
    {
      id:    'p9-ex-7',
      title: 'FTC Robot Explorer',
      kind:  'read-only',
      description:
        'Here is a complete FTC hardware map. ' +
        'Every physical component on the robot has a matching Java object in code. ' +
        'This is what the top of a real FTC OpMode looks like.',
      code:
`// ── FTC Robot Hardware Map ─────────────────────────────
// Drive Motors
DcMotor leftMotor;           // Left drive wheel
DcMotor rightMotor;          // Right drive wheel
DcMotor armMotor;            // Arm lift

// Mechanisms
Servo   claw;                // Claw open / close

// Sensors
DistanceSensor frontSensor;  // Front distance sensor
ColorSensor    colorSensor;  // Field tile colour sensor

// Controls
Gamepad gamepad1;            // Driver 1 controller
Gamepad gamepad2;            // Driver 2 controller

// Every hardware component = one Java object in your program.`,
      highlightLines: [3, 4, 5, 8, 11, 12, 15, 16],
      explanation:
        'Real FTC teams declare all hardware at the top of their OpMode class. ' +
        'During robot initialisation, each object is linked to a physical port on the Control Hub. ' +
        'After that, the program controls all hardware through these named objects.',
    },

    // ── 8. Fill-Blanks — Complete the Declarations ────────────────────────────
    {
      id:    'p9-ex-8',
      title: 'Complete the Declarations',
      kind:  'fill-blanks',
      description:
        'Fill in the missing class names and object names to complete these Java hardware declarations.',
      codeTemplate:
`// Declare a left drive motor
%%BLANK_type1%% leftMotor;

// Declare a claw servo
Servo %%BLANK_name2%%;

// Declare a front distance sensor
%%BLANK_type3%% frontSensor;

// Declare driver 1's gamepad
Gamepad %%BLANK_name4%%;`,
      blanks: {
        'type1': {
          options: ['DcMotor', 'Servo', 'Motor', 'dcMotor'],
          correct: 'DcMotor',
        },
        'name2': {
          options: ['claw', 'Claw', 'servo1', 'Servo'],
          correct: 'claw',
        },
        'type3': {
          options: ['DistanceSensor', 'Distance', 'distanceSensor', 'RangeSensor'],
          correct: 'DistanceSensor',
        },
        'name4': {
          options: ['gamepad1', 'Gamepad1', 'controller', 'driver1'],
          correct: 'gamepad1',
        },
      },
      hint:
        'Class names start with a capital letter (DcMotor, Servo, DistanceSensor). ' +
        'Object names start lowercase and use camelCase (leftMotor, claw, gamepad1).',
      explanation:
        'Pattern: ClassName objectName; — class from the FTC SDK (capitalised), ' +
        'your chosen name (camelCase, descriptive). ' +
        'DcMotor leftMotor; Servo claw; DistanceSensor frontSensor; Gamepad gamepad1;',
    },

  ],

  quiz: [

    // Q1 — What is a class?
    {
      question: 'What is a class in Java?',
      choices: [
        'A physical robot component you can hold',
        'A blueprint that describes what an object looks like and can do',
        'A method that moves the robot',
        'A type of sensor on the robot',
      ],
      correctIndex: 1,
      explanation:
        'A class is a blueprint. DcMotor is a class — it describes what all DC motor objects ' +
        'look like and what methods they have. The actual object you control is an instance ' +
        'created from that class blueprint.',
    },

    // Q2 — Reading a declaration
    {
      question: 'What does this Java line create?\n\nDcMotor leftMotor;',
      choices: [
        'A new DcMotor class definition',
        'A method called leftMotor',
        'An object named leftMotor of type DcMotor',
        'A variable storing the number "DcMotor"',
      ],
      correctIndex: 2,
      explanation:
        'DcMotor leftMotor; declares an object. ' +
        'DcMotor is the class (type/blueprint), leftMotor is the name of the object, ' +
        'and the semicolon ends the statement.',
    },

    // Q3 — Correct syntax
    {
      question: 'Which line correctly declares an FTC hardware object?',
      choices: [
        'leftMotor DcMotor;',
        'DcMotor = leftMotor;',
        'DcMotor leftMotor;',
        'motor leftMotor();',
      ],
      correctIndex: 2,
      explanation:
        'The pattern is always: ClassName objectName; — class name first, then object name, ' +
        'then a semicolon. DcMotor leftMotor; is the only option that follows this exactly.',
    },

    // Q4 — Method ownership
    {
      question: 'Which method would you call on a Servo object?',
      choices: [
        'setPower()',
        'getDistance()',
        'setPosition()',
        'isPressed()',
      ],
      correctIndex: 2,
      explanation:
        'setPosition() belongs to the Servo class. ' +
        'setPower() is for DcMotor, getDistance() is for DistanceSensor, ' +
        'and isPressed() is for TouchSensor. ' +
        'Methods belong to specific classes — you can\'t mix them.',
    },

    // Q5 — Multiple objects from one class
    {
      question:
        'You declare:\n\nDcMotor leftMotor;\nDcMotor rightMotor;\n\nWhich statement is true?',
      choices: [
        'leftMotor and rightMotor are the same object',
        'You can only have one DcMotor object at a time',
        'Both are separate objects built from the same DcMotor class',
        'rightMotor automatically mirrors leftMotor',
      ],
      correctIndex: 2,
      explanation:
        'One class can create many independent objects. ' +
        'leftMotor and rightMotor are both DcMotor objects, but they are completely independent — ' +
        'each controls its own physical motor. Calling setPower() on one does not affect the other.',
    },

  ],
};
