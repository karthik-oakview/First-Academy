import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-013 — "Java Variables and Data Types" ───────────────────────────────
// Lesson P7 in the Programming series.
// Teaches int, double, boolean, and String through declaration anatomy,
// data-type matching, value prediction, statement assembly, type-error spotting,
// and a live FTC robot dashboard.
// 100 XP · Data Keeper badge · ~20-25 min

export const STUDIO_LESSON_P7: StudioLesson = {
  missionId:  'MSN-013',
  title:      'Java Variables and Data Types',
  subtitle:   'int, double, boolean, String — storing information in FTC programs.',
  xp:         100,
  badge:      'data-keeper',
  badgeEmoji: '🗄️',
  badgeLabel: 'Data Keeper',
  passThreshold: 4,

  completionMessage:
    'You now understand how Java stores information. int for whole numbers, double ' +
    'for decimals, boolean for true/false, and String for text — these four types ' +
    'appear in every FTC OpMode you will ever write. You can declare variables, ' +
    'predict how their values change, and spot common type errors before the ' +
    'compiler does.',

  exercises: [

    // ── 1. Java-Anatomy — Declaration Dissection ──────────────────────────────
    {
      id:    'p7-ex-1',
      title: 'Anatomy of a Variable Declaration',
      kind:  'java-anatomy',
      description:
        'Java stores information inside variables. ' +
        'Click each colour-coded part of this declaration to learn what it does.',
      javaAnatomy: {
        fullStatement: 'int score = 0;',
        parts: [
          {
            id:         'p7-type',
            code:       'int',
            colorClass: 'text-sky-400',
            label:      'Data Type',
            explanation:
              'int means integer — a whole number with no decimal point. ' +
              'Use int for match scores, cone counts, team numbers, and ' +
              'anything that is always a whole number. ' +
              'Java needs to know the type so it can set aside the right amount of memory.',
          },
          {
            id:         'p7-name',
            code:       'score',
            colorClass: 'text-cyan-400',
            label:      'Variable Name',
            explanation:
              'score is the name you choose for this variable. ' +
              'You use this name everywhere you want to read or change the value. ' +
              'Good names describe what they store: score, motorPower, teamName. ' +
              'Java names are case-sensitive — Score and score are different.',
          },
          {
            id:         'p7-assign',
            code:       '=',
            colorClass: 'text-white',
            label:      'Assignment Operator',
            explanation:
              'The = sign stores the value on the right into the variable on the left. ' +
              'In Java, = means "assign" — not "is equal to". ' +
              'Think of it as a command: "put 0 into score". ' +
              'It always runs right-to-left: compute the right side, store it on the left.',
          },
          {
            id:         'p7-value',
            code:       '0',
            colorClass: 'text-orange-400',
            label:      'Initial Value',
            explanation:
              '0 is the starting value. When the program begins, score holds 0. ' +
              'You change it later with another = assignment. ' +
              'Always initialise variables when you declare them — ' +
              'Java will refuse to use a variable that has never been given a value.',
          },
          {
            id:         'p7-semi',
            code:       ';',
            colorClass: 'text-rose-400',
            label:      'Semicolon',
            explanation:
              'The semicolon marks the end of a Java statement. ' +
              'Every declaration, assignment, and method call must end with one. ' +
              'Missing a semicolon is a compile error — the program will not run.',
          },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'Click all five tokens — each one must be visited before continuing.',
      explanation:
        'int score = 0; in full: "Declare a variable of type int, name it score, ' +
        'and store the value 0 in it." This exact pattern — type name = value; — ' +
        'is how every Java variable is created.',
    },

    // ── 2. Read-Only — Meet the Data Types ───────────────────────────────────
    {
      id:    'p7-ex-2',
      title: 'Meet the Java Data Types',
      kind:  'read-only',
      description:
        'Java has four data types you will use in almost every FTC program. ' +
        'Each one is designed for a specific kind of information.',
      code:
`// int — whole numbers
int conesScored = 5;
// FTC uses: match score, team number, number of cones

// double — decimal numbers
double motorPower = 0.75;
// FTC uses: motor power, servo position, battery voltage

// boolean — true or false only
boolean isTouchPressed = false;
// FTC uses: touch sensor, is arm at top?, is robot enabled?

// String — text (always in double-quotes)
String teamName = "Robo Titans";
// FTC uses: driver name, robot name, telemetry messages

// Each type reserves exactly the right amount of memory
// and prevents you from storing the wrong kind of value.`,
      highlightLines: [2, 6, 10, 14],
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      explanation:
        'Choosing the right type matters: if you store a motor power (0.75) in an ' +
        'int, Java silently drops the decimal → 0 — the robot does not move. ' +
        'Types are Java\'s way of making sure the value always makes sense.',
    },

    // ── 3. Variable-Match — Match the Data Type ───────────────────────────────
    {
      id:    'p7-ex-3',
      title: 'Match Each Variable to Its Type',
      kind:  'variable-match',
      description:
        'Each variable declaration on the left needs to be matched to its correct ' +
        'Java data type on the right. Click a variable, then click its matching type.',
      variableMatch: {
        pairs: [
          { varId: 'vm1', varName: 'conesScored = 5',          valueId: 'type-int'     },
          { varId: 'vm2', varName: 'motorPower = 0.75',        valueId: 'type-double'  },
          { varId: 'vm3', varName: 'teamName = "Robo Titans"', valueId: 'type-string'  },
          { varId: 'vm4', varName: 'touchPressed = false',     valueId: 'type-boolean' },
        ],
        values: [
          { id: 'type-int',     display: 'int'     },
          { id: 'type-double',  display: 'double'  },
          { id: 'type-string',  display: 'String'  },
          { id: 'type-boolean', display: 'boolean' },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:
        'Whole numbers → int. Decimals → double. ' +
        'true/false → boolean. Text in quotes → String.',
      explanation:
        '5 is a whole number → int. 0.75 has a decimal → double. ' +
        '"Robo Titans" is text in quotes → String. false is a truth value → boolean. ' +
        'Look at the value being stored — it always tells you the correct type.',
    },

    // ── 4. Predict-Value — Score Accumulator ─────────────────────────────────
    {
      id:    'p7-ex-4',
      title: 'Predict the Variable Value',
      kind:  'predict-value',
      description:
        'Trace this code line by line. Each assignment changes the value of score. ' +
        'What is the final value?',
      predictValue: {
        varName: 'score',
        steps: [
          { code: 'int score = 0;',           resultValue: 0  },
          { code: '// score holds 0',          resultValue: 0  },
          { code: 'score = score + 5;',        resultValue: 5  },
          { code: '// score + 5 = 0 + 5 = 5', resultValue: 5  },
          { code: 'score = score + 10;',       resultValue: 15 },
          { code: '// score + 10 = 5 + 10 = 15', resultValue: 15 },
        ],
        options:  ['5', '10', '15', '20'],
        correct:  '15',
      },
      robotBehavior: [
        { kind: 'forward',   duration: 400 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 400 },
        { kind: 'idle',      duration: 400 },
      ],
      hint:
        'Each = assignment replaces the old value. ' +
        'score = score + 5 means: read the current score (0), add 5, store the result (5).',
      explanation:
        'score starts at 0. After score = score + 5, it holds 5. ' +
        'After score = score + 10, it holds 15. ' +
        'In FTC autonomous, this is how your robot tracks points — ' +
        'add the cone\'s value every time one is scored.',
    },

    // ── 5. Drag-Blocks — Build a Variable Declaration ─────────────────────────
    {
      id:    'p7-ex-5',
      title: 'Build a Variable Declaration',
      kind:  'drag-blocks',
      description:
        'Assemble a valid Java declaration for motor power at half speed. ' +
        'Arrange the blocks in the correct order.',
      blocks: [
        { id: 'db1', label: 'Type',        code: 'double'      },
        { id: 'db2', label: 'Name',        code: 'motorPower'  },
        { id: 'db3', label: 'Assign',      code: '='           },
        { id: 'db4', label: 'Value',       code: '0.5'         },
        { id: 'db5', label: 'End',         code: ';'           },
        { id: 'db6', label: 'Wrong Type',  code: 'int'         },
        { id: 'db7', label: 'Wrong Value', code: '5'           },
      ],
      solution: ['db1', 'db2', 'db3', 'db4', 'db5'],
      robotBehavior: [
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'A Java declaration reads: type name = value; ' +
        'Motor power is a decimal, so it needs double, not int. ' +
        '0.5 is half power.',
      explanation:
        'double motorPower = 0.5; — type (double, because motor power has decimals), ' +
        'variable name (motorPower), assignment (=), initial value (0.5 = half speed), ' +
        'semicolon (;). In FTC: motor.setPower(motorPower) would then use this value.',
    },

    // ── 6. Fill-Blanks — Fix the Type Error ──────────────────────────────────
    {
      id:    'p7-ex-6',
      title: 'Fix the Type Error',
      kind:  'fill-blanks',
      description:
        'Each statement below has a type mismatch. Identify what is wrong.',
      codeTemplate:
`// Error A:
int power = 0.5;
// Problem: %%BLANK_err1%%

// Error B:
String teamName = 8397;
// Problem: %%BLANK_err2%%

// Error C:
boolean running = "true";
// Problem: %%BLANK_err3%%`,
      blanks: {
        err1: {
          options: [
            'int cannot store decimals — use double for 0.5',
            'Missing semicolon at the end',
            'power is not a valid variable name',
            'The value should be in quotes',
          ],
          correct: 'int cannot store decimals — use double for 0.5',
        },
        err2: {
          options: [
            'String stores text in quotes — use "8397" or an int variable',
            'Missing semicolon at the end',
            'teamName should be all lowercase',
            '8397 is too large for a String',
          ],
          correct: 'String stores text in quotes — use "8397" or an int variable',
        },
        err3: {
          options: [
            '"true" is a String — boolean uses true without quotes',
            'Missing semicolon at the end',
            'boolean variables must start with is or has',
            'running is not a valid variable name',
          ],
          correct: '"true" is a String — boolean uses true without quotes',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:
        'int → whole numbers only. String → text in double-quotes. ' +
        'boolean → true or false without any quotes.',
      explanation:
        'These are the three most common Java type errors. ' +
        '0.5 cannot be stored in an int (it gets truncated to 0). ' +
        'A number literal like 8397 is not a String — wrap it in quotes or use int. ' +
        '"true" in quotes is text, not the boolean value true.',
    },

    // ── 7. Robot-Dashboard — Live FTC Variables ───────────────────────────────
    {
      id:    'p7-ex-7',
      title: 'FTC Robot Dashboard',
      kind:  'robot-dashboard',
      description:
        'These are live variables from a running FTC robot. ' +
        'Press each button to update the robot\'s state and watch the values ' +
        'change — notice which data type each variable uses.',
      robotDashboard: {
        variables: [
          { id: 'score',          label: 'Score (int)',            value: 0,       unit: 'pts' },
          { id: 'motorPower',     label: 'Motor Power (double)',   value: 0.5,     unit: ''    },
          { id: 'touchSensor',    label: 'Touch Sensor (boolean)', value: 'false', unit: ''    },
          { id: 'teamName',       label: 'Team Name (String)',     value: 'Titan', unit: ''    },
        ],
        actions: [
          {
            label:   'Score Cone (+10)',
            updates: { score: { op: 'add', value: 10 } },
            explanation:
              'score: 0 → 10 → 20 … (int). ' +
              'int is perfect here — cone scores are always whole numbers. ' +
              'In your OpMode: score = score + 10;',
          },
          {
            label:   'Increase Power',
            updates: { motorPower: { op: 'cycle', options: [0.25, 0.5, 0.75, 1.0] } },
            explanation:
              'motorPower: 0.5 → 0.75 → 1.0 → 0.25 … (double). ' +
              'Motor power needs a decimal — int could only store 0 or 1. ' +
              'In your OpMode: motor.setPower(motorPower);',
          },
          {
            label:   'Press Touch Sensor',
            updates: { touchSensor: { op: 'cycle', options: ['false', 'true'] } },
            explanation:
              'touchSensor: false → true → false … (boolean). ' +
              'A touch sensor is either pressed or not — exactly two states, ' +
              'which is what boolean is designed for. ' +
              'In your OpMode: if (touchSensor) { motor.setPower(0); }',
          },
          {
            label:   'Rename Robot',
            updates: { teamName: { op: 'cycle', options: ['Titan', 'Robo Titans', 'IronClad', 'Storm'] } },
            explanation:
              'teamName: "Titan" → "Robo Titans" … (String). ' +
              'Team and driver names are text — that\'s what String is for. ' +
              'In your OpMode: telemetry.addData("Team", teamName);',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 500 },
        { kind: 'turn-left', duration: 500 },
        { kind: 'forward',   duration: 500 },
        { kind: 'idle',      duration: 400 },
      ],
      hint:    'Press all four buttons at least once to see all four data types in action.',
      explanation:
        'In a real FTC OpMode, all four of these variables exist at the same time — ' +
        'score tracks points, motorPower controls speed, touchSensor reacts to hardware, ' +
        'and teamName appears in telemetry. Choosing the right type for each one ' +
        'is what makes the robot program reliable.',
    },

    // ── 8. Fill-Blanks — Knowledge Check ─────────────────────────────────────
    {
      id:    'p7-ex-8',
      title: 'Knowledge Check',
      kind:  'fill-blanks',
      description:
        'Three quick checks on Java data types.',
      codeTemplate:
`// Q1: Which type stores decimal numbers like motor power?
// %%BLANK_q1%%

// Q2: Which type stores only true or false?
// %%BLANK_q2%%

// Q3: Which type stores text like a team name?
// %%BLANK_q3%%`,
      blanks: {
        q1: {
          options: ['double', 'int', 'boolean', 'String'],
          correct:  'double',
        },
        q2: {
          options: ['boolean', 'int', 'double', 'String'],
          correct:  'boolean',
        },
        q3: {
          options: ['String', 'boolean', 'double', 'int'],
          correct:  'String',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:
        'Decimal numbers → double. True/false → boolean. Text in quotes → String.',
      explanation:
        'double handles decimals. boolean handles two-state logic (true/false). ' +
        'String stores any text — always surrounded by double-quotes in Java. ' +
        'int is left for whole numbers like scores and counts.',
    },

  ],

  // ── Final Quiz ──────────────────────────────────────────────────────────────

  quiz: [
    {
      question: 'How do you correctly declare an integer variable named score starting at zero?',
      choices: [
        'int score = 0;',
        'score int = 0;',
        'integer score = 0;',
        'int score == 0;',
      ],
      correctIndex: 0,
      explanation:
        'Java declarations follow the pattern: type name = value; ' +
        'So int score = 0; is correct. "integer" is not a Java keyword — use int. ' +
        '== is the comparison operator; = is assignment.',
    },
    {
      question: 'A variable needs to store motorPower = 0.75. Which data type should you use?',
      choices: [
        'int — because 0 and 1 are whole numbers',
        'double — because 0.75 is a decimal number',
        'boolean — because the motor is either on or off',
        'String — because "0.75" is a series of characters',
      ],
      correctIndex: 1,
      explanation:
        '0.75 is a decimal number, so double is correct. ' +
        'If you used int, Java would truncate it to 0 and the motor would stop. ' +
        'The FTC SDK\'s setPower() parameter is a double — matching your variable type matters.',
    },
    {
      question:
        'After this code runs:\n  int score = 0;\n  score = score + 5;\n  score = score + 10;\nWhat is the value of score?',
      choices: ['5', '10', '15', '20'],
      correctIndex: 2,
      explanation:
        'score starts at 0. score = score + 5 → 0 + 5 = 5. ' +
        'score = score + 10 → 5 + 10 = 15. ' +
        'Each assignment replaces the previous value. This pattern — ' +
        'score = score + n — is how you accumulate points in FTC autonomous.',
    },
    {
      question: 'Which of these variable declarations has a type error?',
      choices: [
        'double batteryVoltage = 13.2;',
        'boolean isTouchPressed = false;',
        'int motorPower = 0.75;',
        'String teamName = "Robo Titans";',
      ],
      correctIndex: 2,
      explanation:
        'int motorPower = 0.75; is wrong because int cannot store decimals. ' +
        'Java would either refuse to compile or silently truncate 0.75 to 0 ' +
        '— the motor would never move. The fix: double motorPower = 0.75;',
    },
    {
      question: 'You want a variable that tracks whether the touch sensor is pressed. Which type is correct?',
      choices: [
        'int — store 1 for pressed, 0 for not pressed',
        'String — store "pressed" or "not pressed"',
        'boolean — stores exactly true or false',
        'double — store 1.0 or 0.0',
      ],
      correctIndex: 2,
      explanation:
        'boolean is designed for exactly two states: true or false. ' +
        'A touch sensor is either pressed (true) or not (false). ' +
        'Using int or String would work technically, but boolean is clearer and ' +
        'lets you write natural code like: if (isTouchPressed) { motor.setPower(0); }',
    },
  ],
};
