import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-012 — "Java Basics: Writing Your First FTC Program" ─────────────────
// Lesson P6 in the Programming series.
// Bridges the gap between programming concepts and real Java code: statement
// anatomy, semicolons, case-sensitivity, reading simple programs, and matching
// FTC code to robot actions.
// 100 XP · Java Explorer badge · ~20-25 min

export const STUDIO_LESSON_JAVA_BASICS: StudioLesson = {
  missionId:  'MSN-012',
  title:      'Java Basics: Writing Your First FTC Program',
  subtitle:   'Statements, syntax, semicolons, and reading real FTC code.',
  xp:         100,
  badge:      'java-explorer',
  badgeEmoji: '☕',
  badgeLabel: 'Java Explorer',
  passThreshold: 4,

  completionMessage:
    'You can read Java code. Every concept you have learned — algorithms, variables, ' +
    'decisions, loops — is expressed in Java when you program an FTC robot. ' +
    'You now recognise a Java statement, know why the semicolon matters, and can ' +
    'spot common syntax mistakes. You are ready to write your first real OpMode.',

  // ── Exercises ──────────────────────────────────────────────────────────────

  exercises: [

    // ── 1. Read-Only — From Algorithm to Java ────────────────────────────────
    {
      id:    'p6-ex-1',
      title: 'From Algorithm to Java',
      kind:  'read-only',
      description:
        'Everything you have learned — algorithms, variables, decisions, and loops — ' +
        'is written in Java when programming an FTC robot. ' +
        'Java is simply another way of writing instructions that a computer can understand.',
      code:
`// Step 1 — Algorithm (plain English):
//   "Drive the robot forward at full speed."

// Step 2 — Java Code:
leftMotor.setPower(1.0);
rightMotor.setPower(1.0);

// Step 3 — Robot Action:
//   Both drive motors spin at full power
//   → the robot drives forward.

// That is all Java is: a precise language
// for telling hardware exactly what to do.`,
      highlightLines: [5, 6],
      robotBehavior: [
        { kind: 'forward', duration: 800 },
        { kind: 'idle',    duration: 400 },
      ],
      explanation:
        'Every Java statement is a single instruction. The robot executes them in order, ' +
        'top to bottom — just like the algorithms you studied in P1. ' +
        'Java just gives each instruction a precise, unambiguous form that a computer can run.',
    },

    // ── 2. Java-Anatomy — Your First Java Statement ──────────────────────────
    {
      id:    'p6-ex-2',
      title: 'Your First Java Statement',
      kind:  'java-anatomy',
      description:
        'Every Java statement has distinct parts. ' +
        'Click each coloured token to learn what it does.',
      javaAnatomy: {
        fullStatement: 'motor.setPower(1.0);',
        parts: [
          {
            id:         'part-object',
            code:       'motor',
            colorClass: 'text-sky-400',
            label:      'Object',
            explanation:
              'motor is the hardware object — the variable name you gave your DcMotor ' +
              'when you configured the robot. It represents the physical motor on the robot. ' +
              'In FTC you declare it as: DcMotor motor;',
          },
          {
            id:         'part-dot',
            code:       '.',
            colorClass: 'text-muted-foreground',
            label:      'Dot Operator',
            explanation:
              'The dot connects an object to its method. Think of it as "belonging to": ' +
              'motor.setPower means "the setPower action that belongs to motor". ' +
              'You will see dots everywhere in Java.',
          },
          {
            id:         'part-method',
            code:       'setPower',
            colorClass: 'text-emerald-400',
            label:      'Method',
            explanation:
              'setPower is the command — it tells the motor how fast to spin. ' +
              'In FTC, DcMotor.setPower() is one of the most used methods. ' +
              'Java calls these actions "methods" (other languages call them functions).',
          },
          {
            id:         'part-arg',
            code:       '(1.0)',
            colorClass: 'text-orange-400',
            label:      'Argument',
            explanation:
              '1.0 is the argument — the value you pass to setPower. ' +
              'The range is -1.0 (full reverse) to 1.0 (full forward). ' +
              '0.0 stops the motor. 0.5 is half power. Parentheses wrap the argument.',
          },
          {
            id:         'part-semi',
            code:       ';',
            colorClass: 'text-rose-400',
            label:      'Semicolon',
            explanation:
              'The semicolon marks the end of a Java statement — like a period at the ' +
              'end of a sentence. Every Java statement must end with one. ' +
              'Forgetting the semicolon is the most common beginner mistake.',
          },
        ],
      },
      robotBehavior: [{ kind: 'forward', duration: 800 }],
      hint:    'Click every coloured token — all five must be visited to continue.',
      explanation:
        'motor.setPower(1.0); reads: "On the object named motor, call the setPower ' +
        'method with argument 1.0, and end the statement." This single line sets the ' +
        'motor to full forward speed — one hardware action, one Java statement.',
    },

    // ── 3. Fill-Blanks — Match Code to Action ────────────────────────────────
    {
      id:    'p6-ex-3',
      title: 'Match Code to Action',
      kind:  'fill-blanks',
      description:
        'Read each Java statement and choose the robot action it produces.',
      codeTemplate:
`// Statement A:
motor.setPower(1.0);
// Robot action → %%BLANK_a%%

// Statement B:
motor.setPower(0.0);
// Robot action → %%BLANK_b%%

// Statement C:
claw.setPosition(1.0);
// Robot action → %%BLANK_c%%`,
      blanks: {
        a: {
          options: [
            'Move motor at full speed forward',
            'Stop the motor',
            'Close the claw',
            'Reverse the motor',
          ],
          correct: 'Move motor at full speed forward',
        },
        b: {
          options: [
            'Stop the motor',
            'Move motor at full speed',
            'Open the claw',
            'Run at half power',
          ],
          correct: 'Stop the motor',
        },
        c: {
          options: [
            'Open the claw fully',
            'Close the claw',
            'Drive forward',
            'Spin the arm',
          ],
          correct: 'Open the claw fully',
        },
      },
      robotBehavior: [
        { kind: 'forward',   duration: 400 },
        { kind: 'idle',      duration: 400 },
        { kind: 'forward',   duration: 400 },
      ],
      hint:
        'setPower(1.0) = full forward speed. setPower(0.0) = stop. ' +
        'setPosition(1.0) on a servo means fully open.',
      explanation:
        'Motor power 1.0 is full forward, 0.0 is stopped. ' +
        'Servo position 1.0 moves the servo to its fully-open position (0.0 would close it). ' +
        'Reading the method name and argument together tells you exactly what the robot does.',
    },

    // ── 4. Drag-Blocks — Build a Java Statement ───────────────────────────────
    {
      id:    'p6-ex-4',
      title: 'Build a Java Statement',
      kind:  'drag-blocks',
      description:
        'Assemble the correct Java statement to drive the arm motor at half power. ' +
        'Drag the tokens into the right order.',
      blocks: [
        { id: 'jb1', label: 'Object',      code: 'armMotor'    },
        { id: 'jb2', label: 'Dot',         code: '.'           },
        { id: 'jb3', label: 'Method Call', code: 'setPower('   },
        { id: 'jb4', label: 'Argument',    code: '0.5'         },
        { id: 'jb5', label: 'End',         code: ');'          },
        { id: 'jb6', label: 'Wrong Cmd',   code: 'getPower('   },
        { id: 'jb7', label: 'Wrong Value', code: '2.0'         },
      ],
      solution: ['jb1', 'jb2', 'jb3', 'jb4', 'jb5'],
      robotBehavior: [{ kind: 'idle', duration: 800 }],
      hint:
        'A Java method call reads: object . methodName( argument ); ' +
        'All five correct tokens are needed — in this exact order.',
      explanation:
        'armMotor.setPower(0.5); — the object (armMotor), dot, method name (setPower), ' +
        'opening paren, argument (0.5 = half power), closing paren, and semicolon. ' +
        'Every piece is required. Missing any one of them is a syntax error.',
    },

    // ── 5. Fill-Blanks — Find the Error ──────────────────────────────────────
    {
      id:    'p6-ex-5',
      title: 'Find the Syntax Error',
      kind:  'fill-blanks',
      description:
        'Each statement below has one syntax mistake. Identify what is wrong.',
      codeTemplate:
`// Error A — spot the problem:
motor.setPower(1.0)
// Missing: %%BLANK_err1%%

// Error B — spot the problem:
Motor.setPower(1.0);
// Wrong: %%BLANK_err2%%

// Error C — spot the problem:
motor.Setpower(1.0);
// Wrong: %%BLANK_err3%%`,
      blanks: {
        err1: {
          options: [
            'Semicolon at the end of the statement',
            'Opening parenthesis',
            'The number 1.0',
            'The dot before setPower',
          ],
          correct: 'Semicolon at the end of the statement',
        },
        err2: {
          options: [
            'Capital M — Java is case-sensitive; must be motor not Motor',
            'Missing semicolon',
            'Wrong method name',
            'Missing parentheses',
          ],
          correct: 'Capital M — Java is case-sensitive; must be motor not Motor',
        },
        err3: {
          options: [
            'Wrong capitalisation — Java requires setPower not Setpower',
            'Missing semicolon',
            'Wrong argument value',
            'Wrong object name',
          ],
          correct: 'Wrong capitalisation — Java requires setPower not Setpower',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:
        'Check: Does the statement end with ;? Is every word spelled and capitalised exactly right? ' +
        'Java treats motor and Motor as completely different names.',
      explanation:
        'Three of the most common beginner Java mistakes: missing semicolon, wrong capitalisation ' +
        'of the object name, and wrong capitalisation of the method name. ' +
        'Java is 100% case-sensitive — a single wrong capital letter causes a compile error.',
    },

    // ── 6. Fill-Blanks — Read the Program ────────────────────────────────────
    {
      id:    'p6-ex-6',
      title: 'Read the Program',
      kind:  'fill-blanks',
      description:
        'Read this three-statement program from top to bottom and predict what the robot does.',
      codeTemplate:
`leftMotor.setPower(1.0);    // Statement 1
rightMotor.setPower(1.0);   // Statement 2
claw.setPosition(1.0);      // Statement 3

// Java runs every statement in order.
// After all three statements, the robot will:
// %%BLANK_result%%`,
      blanks: {
        result: {
          options: [
            'Drive forward at full speed and open the claw',
            'Stop all motors and close the claw',
            'Only open the claw — motors are ignored',
            'Drive backward and close the claw',
          ],
          correct: 'Drive forward at full speed and open the claw',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'setPower(1.0) on both motors → full speed forward. ' +
        'setPosition(1.0) on a servo → open.',
      explanation:
        'Statements 1 and 2 set both drive motors to full power → the robot drives forward. ' +
        'Statement 3 opens the claw. All three happen in order. ' +
        'Sequential execution means every statement matters — none are skipped unless you use ' +
        'an if/else or break.',
    },

    // ── 7. Read-Only — Java Syntax Rules ─────────────────────────────────────
    {
      id:    'p6-ex-7',
      title: 'Java Syntax Rules',
      kind:  'read-only',
      description:
        'Five rules that apply to every Java statement you will ever write in FTC.',
      code:
`// Rule 1 — Every statement ends with a semicolon:
motor.setPower(1.0);   ✓
motor.setPower(1.0)    ✗  (missing ;)

// Rule 2 — Java is case-sensitive:
motor.setPower(1.0);   ✓
Motor.setPower(1.0);   ✗  (capital M)
motor.Setpower(1.0);   ✗  (capital S, lowercase p)

// Rule 3 — Spelling matters — exactly:
motor.setPower(1.0);   ✓
moter.setPower(1.0);   ✗  (typo in object name)

// Rule 4 — Arguments go inside parentheses:
motor.setPower(1.0);   ✓
motor.setPower 1.0;    ✗  (missing parens)

// Rule 5 — The computer cannot guess:
// If your code has an error, it stops.
// It will not try to "figure out what you meant."`,
      highlightLines: [2, 6, 11, 15, 19],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'These five rules explain 90 % of the syntax errors beginners make. ' +
        'When your robot code does not compile, check the semicolons first, ' +
        'then spelling and capitalisation, then the parentheses.',
    },

    // ── 8. Fill-Blanks — Knowledge Check ─────────────────────────────────────
    {
      id:    'p6-ex-8',
      title: 'Knowledge Check',
      kind:  'fill-blanks',
      description:
        'Three quick checks on Java syntax fundamentals.',
      codeTemplate:
`// Q1: What character must end every Java statement?
// Answer: a %%BLANK_end%%

// Q2: Is Java case-sensitive?
// "motor" and "Motor" are %%BLANK_case%% in Java.

// Q3: Which statement is correctly written?
// %%BLANK_correct%%`,
      blanks: {
        end: {
          options: ['semicolon ;', 'period .', 'colon :', 'comma ,'],
          correct:  'semicolon ;',
        },
        case: {
          options: [
            'completely different identifiers',
            'the same — Java ignores case',
            'interchangeable',
            'identical',
          ],
          correct: 'completely different identifiers',
        },
        correct: {
          options: [
            'motor.setPower(1.0);',
            'motor.setPower(1.0)',
            'Motor.setpower(1.0);',
            'motor setPower(1.0);',
          ],
          correct: 'motor.setPower(1.0);',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:
        'Every Java statement ends with ;. Case matters — always. ' +
        'The dot connects the object to the method.',
      explanation:
        'Semicolons, case-sensitivity, and correct dot notation are the three pillars ' +
        'of Java syntax. Get these right and most of your FTC code will compile ' +
        'on the first try.',
    },

  ],

  // ── Final Quiz ──────────────────────────────────────────────────────────────

  quiz: [
    {
      question: 'What does every Java statement end with?',
      choices: [
        'A period ( . )',
        'A semicolon ( ; )',
        'A colon ( : )',
        'A closing bracket ( } )',
      ],
      correctIndex: 1,
      explanation:
        'Java uses the semicolon to mark the end of a statement — like a period ends ' +
        'an English sentence. Missing a semicolon is a compile error that prevents the ' +
        'program from running. Every statement, on every line, must end with ;',
    },
    {
      question:
        'What does this FTC Java statement do?\n  motor.setPower(0.0);',
      choices: [
        'Drives the motor at full speed forward',
        'Drives the motor at full speed in reverse',
        'Stops the motor',
        'Disconnects the motor from the controller',
      ],
      correctIndex: 2,
      explanation:
        'setPower(0.0) sets the motor power to zero — the motor stops. ' +
        'The argument is the power level: 1.0 = full forward, 0.0 = stopped, ' +
        '-1.0 = full reverse. Understanding the argument value is the key to reading ' +
        'FTC motor code.',
    },
    {
      question:
        'A student writes:\n  Motor.setPower(1.0);\nWhat is wrong?',
      choices: [
        'Nothing — this is correct Java',
        'The semicolon should be inside the parentheses',
        'Java is case-sensitive — Motor should be motor',
        'setPower needs two arguments',
      ],
      correctIndex: 2,
      explanation:
        'Java is fully case-sensitive. If the motor variable was declared as motor ' +
        '(lowercase m), then Motor is a different name — the compiler will report an ' +
        '"cannot find symbol" error. Every character must match the declaration exactly.',
    },
    {
      question:
        'Which of the following correctly builds a Java statement to open a claw servo?',
      choices: [
        'claw.setPosition(1.0);',
        'claw.setPosition(1.0)',
        'Claw.setposition(1.0);',
        'claw setPosition(1.0);',
      ],
      correctIndex: 0,
      explanation:
        'claw.setPosition(1.0); is correct: object (claw), dot, method (setPosition), ' +
        'argument in parentheses (1.0), semicolon. ' +
        'Option B is missing the semicolon. Option C has wrong capitalisation. ' +
        'Option D is missing the dot.',
    },
    {
      question:
        'A student\'s program contains these statements in order:\n  leftMotor.setPower(1.0);\n  claw.setPosition(0.0);\n  leftMotor.setPower(0.0);\nWhat does the robot do?',
      choices: [
        'Drives forward, then closes the claw, then stops — simultaneously',
        'Drives forward while closing the claw at the same time',
        'Drives forward, closes the claw, then stops the motor — one after another',
        'Only closes the claw — motors are ignored',
      ],
      correctIndex: 2,
      explanation:
        'Java executes statements sequentially — one at a time, in order. ' +
        'Statement 1 starts the motor. Statement 2 closes the claw. Statement 3 stops the motor. ' +
        'They do not run simultaneously. This sequential execution is why order matters so much ' +
        'when writing FTC autonomous programs.',
    },
  ],
};
