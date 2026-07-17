import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-014 — "Methods: Reusable Robot Actions" ─────────────────────────────
// Lesson P8 in the Programming series.
// Teaches what methods are, why they reduce repeated code, the difference
// between defining and calling a method, and how to read a simple FTC
// autonomous routine composed of method calls.
// 100 XP · Method Master badge · ~20-25 min

export const STUDIO_LESSON_P8: StudioLesson = {
  missionId:  'MSN-014',
  title:      'Methods: Reusable Robot Actions',
  subtitle:   'Write once, call anywhere — the power of methods in FTC.',
  xp:         100,
  badge:      'method-master',
  badgeEmoji: '⚙️',
  badgeLabel: 'Method Master',
  passThreshold: 4,

  completionMessage:
    'You now understand methods — the building blocks of every FTC program. ' +
    'Instead of copying the same code over and over, you define a method once and ' +
    'call it from anywhere. driveForward(), turnLeft(), openClaw() are the exact ' +
    'same patterns real FTC teams use to write clean, readable autonomous routines.',

  exercises: [

    // ── 1. Read-Only — Why Methods? ───────────────────────────────────────────
    {
      id:    'p8-ex-1',
      title: 'Why Methods?',
      kind:  'read-only',
      description:
        'Imagine telling your robot to drive forward 10 different times. ' +
        'Without methods, you copy the same two motor lines over and over. ' +
        'With a method, you write the code once and call one name every time.',
      code:
`// ❌ Without methods — repeated code everywhere:
leftMotor.setPower(1.0);
rightMotor.setPower(1.0);
// ... do something ...
leftMotor.setPower(1.0);
rightMotor.setPower(1.0);
// ... do something else ...
leftMotor.setPower(1.0);
rightMotor.setPower(1.0);

// ✅ With a method — defined once, called everywhere:
void driveForward() {
    leftMotor.setPower(1.0);
    rightMotor.setPower(1.0);
}

// Now just call it:
driveForward();   // 1st time
driveForward();   // 2nd time
driveForward();   // 3rd time`,
      highlightLines: [11, 12, 13, 14, 17, 18, 19],
      robotBehavior: [
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 200 },
      ],
      explanation:
        'A method is a named, reusable block of code. Define it once — use it forever. ' +
        'If drive speed ever needs to change, you edit one method instead of hunting ' +
        'down every copy scattered through the file.',
    },

    // ── 2. Java-Anatomy — Anatomy of a Method ────────────────────────────────
    {
      id:    'p8-ex-2',
      title: 'Anatomy of a Method',
      kind:  'java-anatomy',
      description:
        'A Java method has four essential parts. ' +
        'Click each colour-coded part below to learn what it does.',
      javaAnatomy: {
        fullStatement: 'void driveForward() { }',
        parts: [
          {
            id:         'p8-void',
            code:       'void',
            colorClass: 'text-sky-400',
            label:      'Return Type',
            explanation:
              'void means this method does not return a value — it just runs its instructions. ' +
              'In FTC, most action methods are void: driveForward(), openClaw(), raiseArm(). ' +
              'When a method calculates a result (like a sensor reading), you replace void ' +
              'with the data type it returns (e.g. double getBatteryVoltage()).',
          },
          {
            id:         'p8-name',
            code:       'driveForward',
            colorClass: 'text-cyan-400',
            label:      'Method Name',
            explanation:
              'driveForward is the name you choose. Use this name every time you want to ' +
              'run these instructions. Java method names use camelCase — start lowercase, ' +
              'capitalise each new word. Good names describe the action: driveForward, ' +
              'openClaw, raiseArm, turnLeft.',
          },
          {
            id:         'p8-parens',
            code:       '()',
            colorClass: 'text-yellow-400',
            label:      'Parentheses',
            explanation:
              'The parentheses hold the method\'s parameters — inputs it can accept. ' +
              'Empty parentheses mean this method needs no input to run. ' +
              'You will later learn to pass values in: driveForward(0.5) for half power. ' +
              'The parentheses are always required, even when empty.',
          },
          {
            id:         'p8-braces',
            code:       '{ }',
            colorClass: 'text-orange-400',
            label:      'Method Body',
            explanation:
              'The curly braces mark the start { and end } of the method body. ' +
              'Every statement between them runs when the method is called — ' +
              'top to bottom, one at a time. ' +
              'You can put as many instructions as the task needs inside.',
          },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'Click all four parts — each must be visited before continuing.',
      explanation:
        'Every Java method follows this pattern: returnType name() { body }. ' +
        'For FTC robot actions: void (no return) + descriptive camelCase name + () + { instructions }.',
    },

    // ── 3. Variable-Match — Match the Method ─────────────────────────────────
    {
      id:    'p8-ex-3',
      title: 'Match the Method',
      kind:  'variable-match',
      description:
        'Each method name on the left describes a specific robot action. ' +
        'Click a method name, then click the action it performs.',
      variableMatch: {
        pairs: [
          { varId: 'mm1', varName: 'driveForward()', valueId: 'act-drive' },
          { varId: 'mm2', varName: 'turnLeft()',     valueId: 'act-turn'  },
          { varId: 'mm3', varName: 'openClaw()',     valueId: 'act-claw'  },
          { varId: 'mm4', varName: 'raiseArm()',     valueId: 'act-arm'   },
        ],
        values: [
          { id: 'act-drive', display: 'Moves robot forward' },
          { id: 'act-turn',  display: 'Rotates robot left'  },
          { id: 'act-claw',  display: 'Opens the claw'      },
          { id: 'act-arm',   display: 'Lifts the arm up'    },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 500 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'idle',      duration: 300 },
        { kind: 'forward',   duration: 400 },
      ],
      hint: 'Read the method name — it always describes exactly what the robot will do.',
      explanation:
        'FTC teams name methods after the action they perform. ' +
        'driveForward → drives, turnLeft → turns, openClaw → opens, raiseArm → raises. ' +
        'Clear names make code readable without comments.',
    },

    // ── 4. Drag-Blocks — Build the driveForward() Method ─────────────────────
    {
      id:    'p8-ex-4',
      title: 'Build the driveForward() Method',
      kind:  'drag-blocks',
      description:
        'Assemble a complete driveForward() method from the blocks below. ' +
        'Arrange them in the correct order.',
      blocks: [
        { id: 'bld1', label: 'Return Type',    code: 'void'                      },
        { id: 'bld2', label: 'Method Name',    code: 'driveForward()'            },
        { id: 'bld3', label: 'Open Brace',     code: '{'                         },
        { id: 'bld4', label: 'Left Motor',     code: 'leftMotor.setPower(1.0);'  },
        { id: 'bld5', label: 'Right Motor',    code: 'rightMotor.setPower(1.0);' },
        { id: 'bld6', label: 'Close Brace',    code: '}'                         },
        { id: 'bld7', label: 'Wrong — Call',   code: 'driveForward();'           },
        { id: 'bld8', label: 'Wrong — Power',  code: 'leftMotor.setPower(0.0);'  },
      ],
      solution: ['bld1', 'bld2', 'bld3', 'bld4', 'bld5', 'bld6'],
      robotBehavior: [
        { kind: 'forward', duration: 800 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'Start with void, then the method name with parentheses, ' +
        'open the brace, add both motor lines, then close the brace. ' +
        'driveForward(); is a call — not the definition.',
      explanation:
        'void driveForward() { leftMotor.setPower(1.0); rightMotor.setPower(1.0); } — ' +
        'this is the method definition. It tells Java what to do when driveForward() is called. ' +
        'driveForward(); is the call — it runs the body you just built.',
    },

    // ── 5. Predict-Value — Predict the Robot's Actions ───────────────────────
    {
      id:    'p8-ex-5',
      title: 'Predict the Robot\'s Actions',
      kind:  'predict-value',
      description:
        'This program calls four methods in sequence. Trace through each call. ' +
        'How many robot actions complete by the time the program ends?',
      predictValue: {
        varName: 'actionsComplete',
        steps: [
          { code: 'driveForward();',           resultValue: 1 },
          { code: '// ✓ Robot drives forward', resultValue: 1 },
          { code: 'turnLeft();',               resultValue: 2 },
          { code: '// ✓ Robot turns left',     resultValue: 2 },
          { code: 'driveForward();',           resultValue: 3 },
          { code: '// ✓ Robot drives forward', resultValue: 3 },
          { code: 'openClaw();',               resultValue: 4 },
          { code: '// ✓ Robot opens claw',     resultValue: 4 },
        ],
        options:  ['1', '2', '3', '4'],
        correct:  '4',
      },
      robotBehavior: [
        { kind: 'forward',   duration: 500 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 500 },
        { kind: 'idle',      duration: 400 },
      ],
      hint:
        'Count each method call as one completed action. ' +
        'Programs run top to bottom — each call finishes before the next one starts.',
      explanation:
        '4 actions complete: driveForward, turnLeft, driveForward again, openClaw. ' +
        'Methods execute in the order they are called, and each call runs the full ' +
        'body of the method before returning to the next line.',
    },

    // ── 6. Fill-Blanks — Spot the Repeated Code ──────────────────────────────
    {
      id:    'p8-ex-6',
      title: 'Spot the Repeated Code',
      kind:  'fill-blanks',
      description:
        'This program drives forward in three separate places using the same two motor lines. ' +
        'Replace each repeated block with the correct method call.',
      codeTemplate:
`// Repeated motor code replaced with a method call:
leftMotor.setPower(1.0);    // ← first drive
rightMotor.setPower(1.0);
turnLeft();
%%BLANK_rep1%%              // ← second drive
turnRight();
%%BLANK_rep2%%              // ← third drive
openClaw();`,
      blanks: {
        rep1: {
          options: [
            'driveForward();',
            'leftMotor.setPower(1.0);',
            'void driveForward() { }',
            'rightMotor.setPower(0.0);',
          ],
          correct: 'driveForward();',
        },
        rep2: {
          options: [
            'driveForward();',
            'leftMotor.setPower(1.0); rightMotor.setPower(1.0);',
            'turnLeft();',
            'void driveForward() { }',
          ],
          correct: 'driveForward();',
        },
      },
      robotBehavior: [
        { kind: 'forward',    duration: 500 },
        { kind: 'turn-left',  duration: 400 },
        { kind: 'forward',    duration: 500 },
        { kind: 'turn-right', duration: 400 },
        { kind: 'forward',    duration: 500 },
        { kind: 'idle',       duration: 300 },
      ],
      hint:
        'The two motor lines do exactly the same thing as driveForward(). ' +
        'Replace each repeated pair with a single method call.',
      explanation:
        'driveForward(); replaces both motor lines everywhere it appears. ' +
        'If you later tune motor power, you change one method — not every copy. ' +
        'Fewer lines + one place to change = methods working as designed.',
    },

    // ── 7. Drag-Blocks — Build an Autonomous Routine ─────────────────────────
    {
      id:    'p8-ex-7',
      title: 'Build an Autonomous Routine',
      kind:  'drag-blocks',
      description:
        'Build this FTC autonomous routine using method calls: ' +
        'drive forward → turn left → drive forward → open claw.',
      blocks: [
        { id: 'ar1',  label: 'Drive Forward', code: 'driveForward();' },
        { id: 'ar1b', label: 'Drive Forward', code: 'driveForward();' },
        { id: 'ar2',  label: 'Turn Left',     code: 'turnLeft();'     },
        { id: 'ar3',  label: 'Turn Right',    code: 'turnRight();'    },
        { id: 'ar4',  label: 'Open Claw',     code: 'openClaw();'     },
        { id: 'ar5',  label: 'Close Claw',    code: 'closeClaw();'    },
      ],
      solution: ['ar1', 'ar2', 'ar1b', 'ar4'],
      robotBehavior: [
        { kind: 'forward',   duration: 600 },
        { kind: 'turn-left', duration: 500 },
        { kind: 'forward',   duration: 600 },
        { kind: 'idle',      duration: 400 },
      ],
      hint:
        'The sequence is: drive → turn left → drive again → open claw. ' +
        'You can use the same block twice — that\'s the whole point of reusability!',
      explanation:
        'driveForward() appears twice in the routine — same method, two different calls. ' +
        'A real FTC autonomous reads exactly like this: a sequence of clearly-named method calls ' +
        'that anyone on the team can understand at a glance.',
    },

    // ── 8. Robot-Dashboard — FTC Execution Console ───────────────────────────
    {
      id:    'p8-ex-8',
      title: 'FTC Execution Console',
      kind:  'robot-dashboard',
      description:
        'Step through a real FTC autonomous routine one method at a time. ' +
        'Press each button to call the next method and watch the robot execute it.',
      robotDashboard: {
        variables: [
          { id: 'step',   label: 'Program Step',       value: 0,       unit: '/ 4' },
          { id: 'status', label: 'Robot Status',       value: 'Ready', unit: ''    },
          { id: 'method', label: 'Last Method Called', value: '—',     unit: ''    },
        ],
        actions: [
          {
            label:   'Call driveForward()',
            updates: {
              step:   { op: 'set',   value: 1 },
              status: { op: 'cycle', options: ['Driving forward…', 'Complete ✓'] },
              method: { op: 'set',   value: 'driveForward()' },
            },
            explanation:
              'Program Started → Calling driveForward() → ✓ Complete. ' +
              'The method runs leftMotor.setPower(1.0) and rightMotor.setPower(1.0) — ' +
              'exactly the instructions inside its braces.',
          },
          {
            label:   'Call turnLeft()',
            updates: {
              step:   { op: 'set',   value: 2 },
              status: { op: 'cycle', options: ['Turning left…', 'Complete ✓'] },
              method: { op: 'set',   value: 'turnLeft()' },
            },
            explanation:
              'Calling turnLeft() → ✓ Complete. ' +
              'The robot rotates left. The method runs its body, finishes, ' +
              'and returns — then the next line executes.',
          },
          {
            label:   'Call driveForward() again',
            updates: {
              step:   { op: 'set',   value: 3 },
              status: { op: 'cycle', options: ['Driving forward…', 'Complete ✓'] },
              method: { op: 'set',   value: 'driveForward()' },
            },
            explanation:
              'driveForward() is called a second time — same method, same instructions. ' +
              'No rewriting needed. The robot drives forward again from its new position. ' +
              'One definition, multiple calls.',
          },
          {
            label:   'Call openClaw()',
            updates: {
              step:   { op: 'set', value: 4 },
              status: { op: 'set', value: 'Mission Finished ✓' },
              method: { op: 'set', value: 'openClaw()' },
            },
            explanation:
              'Calling openClaw() → ✓ Complete → Mission Finished. ' +
              'The full autonomous executed 4 method calls — each doing its own job cleanly. ' +
              'Real FTC Driver Station consoles display output exactly like this.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 600 },
        { kind: 'turn-left', duration: 500 },
        { kind: 'forward',   duration: 600 },
        { kind: 'idle',      duration: 400 },
      ],
      hint:    'Press all four buttons in order to step through the full autonomous routine.',
      explanation:
        'driveForward() → turnLeft() → driveForward() → openClaw(): four calls, four actions. ' +
        'In a real FTC program, every autonomous period starts with runOpMode() and ' +
        'executes method calls in sequence, just like this.',
    },

    // ── 9. Fill-Blanks — Knowledge Check ─────────────────────────────────────
    {
      id:    'p8-ex-9',
      title: 'Knowledge Check',
      kind:  'fill-blanks',
      description: 'Three quick questions on methods.',
      codeTemplate:
`// Q1: What keyword marks a method that returns no value?
// %%BLANK_q1%%

// Q2: How do you execute (call) a method named openClaw?
// %%BLANK_q2%%

// Q3: Why do programmers use methods?
// %%BLANK_q3%%`,
      blanks: {
        q1: {
          options: ['void', 'int', 'return', 'method'],
          correct:  'void',
        },
        q2: {
          options: [
            'openClaw();',
            'void openClaw()',
            '{ openClaw }',
            'call openClaw',
          ],
          correct: 'openClaw();',
        },
        q3: {
          options: [
            'To avoid writing the same code more than once',
            'To make programs run faster',
            'To print output to the screen',
            'To declare variables',
          ],
          correct: 'To avoid writing the same code more than once',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:
        'void starts the definition. name(); runs it. ' +
        'Methods exist to make code reusable.',
      explanation:
        'void marks no-return methods. openClaw(); calls (runs) the method — ' +
        'name + parentheses + semicolon. ' +
        'The whole point of methods: define once, call many times.',
    },

  ],

  // ── Final Quiz ──────────────────────────────────────────────────────────────

  quiz: [
    {
      question: 'What is a method in Java?',
      choices: [
        'A variable that stores a robot action',
        'A reusable named block of code that performs a specific task',
        'A type of loop that runs code repeatedly',
        'A sensor reading from the robot hardware',
      ],
      correctIndex: 1,
      explanation:
        'A method is a named, reusable block of code. You define it once and call it ' +
        'as many times as needed. It\'s not a variable (which stores data), a loop ' +
        '(which repeats automatically), or a sensor — it\'s a reusable instruction set.',
    },
    {
      question: 'Which of these is a method CALL (not a definition)?',
      choices: [
        'void driveForward() { leftMotor.setPower(1.0); }',
        'driveForward();',
        '{ driveForward }',
        'method driveForward()',
      ],
      correctIndex: 1,
      explanation:
        'driveForward(); is a method call — name + () + semicolon. ' +
        'The void driveForward() { ... } block is the definition. ' +
        'Calling a method runs the instructions inside its definition.',
    },
    {
      question: 'Why does the driveForward() method start with the keyword void?',
      choices: [
        'void means the method is empty inside',
        'void means the method runs automatically at startup',
        'void means the method does not return a value',
        'void means the method controls motors',
      ],
      correctIndex: 2,
      explanation:
        'void is the return type — it means this method performs an action but does not ' +
        'send any value back to the caller. FTC robot action methods (driveForward, ' +
        'openClaw, turnLeft) are almost always void because you call them for their effect.',
    },
    {
      question:
        'A program calls driveForward() three times. How many times does the code inside the method execute?',
      choices: [
        'Once — the method is only defined once',
        'Twice',
        'Three times',
        'It depends on the motor power value',
      ],
      correctIndex: 2,
      explanation:
        'Every call to driveForward() executes all the code inside its body. ' +
        'Three calls → three full executions. This is the power of methods: ' +
        'write the body once, run it as many times as needed.',
    },
    {
      question:
        'An FTC team has leftMotor.setPower(1.0); rightMotor.setPower(1.0); repeated in five places. ' +
        'What is the best fix?',
      choices: [
        'Copy the lines one more time for safety',
        'Create void driveForward() { ... } and replace all five copies with driveForward();',
        'Delete four of the five copies and keep only one',
        'Wrap each copy inside its own differently-named method',
      ],
      correctIndex: 1,
      explanation:
        'Create void driveForward() { leftMotor.setPower(1.0); rightMotor.setPower(1.0); } ' +
        'and replace every copy with driveForward();. ' +
        'If drive speed ever changes, you edit one method — not five scattered locations. ' +
        'One definition, many calls: the core benefit of methods.',
    },
  ],
};
