import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-009 — "Variables: Storing Information" ───────────────────────────────
// Lesson P3 in the Programming series.
// Teaches what variables are, why they store information, the types of values
// they hold, and how variable values change while a program runs.
// 100 XP · Variable Master badge · ~15-20 min

export const STUDIO_LESSON_P3: StudioLesson = {
  missionId:  'MSN-009',
  title:      'Variables: Storing Information',
  subtitle:   'Containers, types, and live value updates.',
  xp:         100,
  badge:      'variable-master',
  badgeEmoji: '📦',
  badgeLabel: 'Variable Master',
  passThreshold: 4,

  completionMessage:
    'You understand variables — the memory of every program. ' +
    'You can define a variable, predict how its value changes step by step, ' +
    'match values to the right type, and read a live robot dashboard. ' +
    'These skills are the foundation of everything you will write in Java.',

  // ── Exercises ──────────────────────────────────────────────────────────────

  exercises: [

    // ── 1. Read-Only — What Is a Variable? ───────────────────────────────────
    {
      id:    'p3-ex-1',
      title: 'What Is a Variable?',
      kind:  'read-only',
      description:
        'A variable is a labeled storage box. You give it a name, put a value inside, ' +
        'and you can replace that value any time while the program runs. ' +
        'The name stays the same — only the contents change.',
      code:
`// A variable stores a value under a name.
// Think of it like a labeled box:

//   Speed
//   ┌─────────┐
//   │   0.5   │     ← current value
//   └─────────┘

double speed = 0.5;   // declare and assign

// Later in the program, the value changes:
speed = 1.0;          // same box, new contents

//   Speed
//   ┌─────────┐
//   │   1.0   │     ← updated value
//   └─────────┘`,
      highlightLines: [9, 12],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'In FTC, you use variables for motor power, servo positions, scores, ' +
        'battery voltage, match timers — anything that needs to be remembered ' +
        'or updated while the robot is running.',
    },

    // ── 2. Interactive Variable Box ───────────────────────────────────────────
    {
      id:    'p3-ex-2',
      title: 'Interactive Variable Box',
      kind:  'variable-box',
      description:
        'Here are three variables from an FTC program. Click each action button ' +
        'to change a variable and watch the value update live. ' +
        'Try all three actions to continue.',
      variableBox: {
        variables: [
          { id: 'speed',     name: 'speed',     value: 0.5   },
          { id: 'score',     name: 'score',     value: 0     },
          { id: 'robotName', name: 'robotName', value: 'Titan' },
        ],
        actions: [
          {
            label:   'Increase Speed',
            updates: { speed: { op: 'add', value: 0.5 } },
            explanation:
              'speed changed from 0.5 → 1.0. The variable still has the same name. ' +
              'Only the value inside the box changed. In FTC, increasing motor power ' +
              'is exactly this: motorLeft.setPower(speed).',
          },
          {
            label:   'Add 10 Points',
            updates: { score: { op: 'add', value: 10 } },
            explanation:
              'score changed from 0 → 10. The line score = score + 10 reads the ' +
              'old value (0), adds 10, and writes the result back into the same variable. ' +
              'This pattern — "read, modify, write" — appears everywhere in robot code.',
          },
          {
            label:   'Rename Robot',
            updates: { robotName: { op: 'set', value: 'Apex' } },
            explanation:
              'robotName changed from "Titan" → "Apex". String variables store text. ' +
              'The new value completely replaces the old one; there is no memory of ' +
              '"Titan" unless you saved it in another variable first.',
          },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1000 }],
      hint:    'Click each of the three buttons above the variable cards.',
      explanation:
        'Every time you clicked a button, one line of code ran and updated a ' +
        'variable. Your robot\'s OpMode does exactly this hundreds of times per ' +
        'second during a match.',
    },

    // ── 3. Predict the Value ──────────────────────────────────────────────────
    {
      id:    'p3-ex-3',
      title: 'Predict the Value',
      kind:  'predict-value',
      description:
        'This program runs three lines in order. Trace through the code ' +
        'step by step and predict the final value of the variable.',
      predictValue: {
        varName:      'score',
        steps: [
          { code: 'score = 0;',            resultValue: 0  },
          { code: 'score = score + 5;',    resultValue: 5  },
          { code: 'score = score + 10;',   resultValue: 15 },
        ],
        options:  ['5', '10', '15', '20'],
        correct:  '15',
      },
      robotBehavior: [{ kind: 'idle', duration: 1000 }],
      hint:    'Start at 0, add 5, then add 10. What is 0 + 5 + 10?',
      explanation:
        'score starts at 0. After line 2 it is 5. After line 3 it is 5 + 10 = 15. ' +
        'Each assignment reads the current value, applies the operation, and ' +
        'writes the new value back. This is why order matters!',
    },

    // ── 4. Match the Variable ─────────────────────────────────────────────────
    {
      id:    'p3-ex-4',
      title: 'Match the Variable',
      kind:  'variable-match',
      description:
        'Each variable name gives you a clue about the kind of value it stores. ' +
        'Click a value on the right, then click the variable it belongs to.',
      variableMatch: {
        pairs: [
          { varId: 'teamNumber',  varName: 'teamNumber',  valueId: 'v-8397' },
          { varId: 'driverName',  varName: 'driverName',  valueId: 'v-alex' },
          { varId: 'motorPower',  varName: 'motorPower',  valueId: 'v-075'  },
          { varId: 'isConnected', varName: 'isConnected', valueId: 'v-true' },
        ],
        values: [
          { id: 'v-8397', display: '8397'  },
          { id: 'v-alex', display: '"Alex"' },
          { id: 'v-075',  display: '0.75'  },
          { id: 'v-true', display: 'true'  },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1000 }],
      hint:
        'teamNumber is a whole number (int). driverName is text (String). ' +
        'motorPower is a decimal between 0.0 and 1.0 (double). ' +
        'isConnected is either true or false (boolean).',
      explanation:
        'In Java, every variable has a type: int for whole numbers, String for text, ' +
        'double for decimals, and boolean for true/false flags. ' +
        'FTC code uses all four types constantly in a single OpMode.',
    },

    // ── 5. FTC Robot Dashboard ────────────────────────────────────────────────
    {
      id:    'p3-ex-5',
      title: 'FTC Robot Dashboard',
      kind:  'robot-dashboard',
      description:
        'This panel shows four live variables from a running FTC robot. ' +
        'Press each button to update the robot\'s state and watch the variables ' +
        'change in real time — just like a real match.',
      robotDashboard: {
        variables: [
          { id: 'motorPower',      label: 'Motor Power',      value: 0.25, unit: ''   },
          { id: 'batteryVoltage',  label: 'Battery Voltage',  value: 13.4, unit: 'V'  },
          { id: 'score',           label: 'Score',            value: 0,    unit: ''   },
          { id: 'mode',            label: 'Mode',             value: 'TeleOp'          },
        ],
        actions: [
          {
            label:   'Increase Motor Power',
            updates: { motorPower: { op: 'add', value: 0.25 } },
            explanation:
              'motorPower: 0.25 → 0.50. In FTC: motor.setPower(motorPower). ' +
              'The variable holds the power level so you can adjust it without ' +
              'hardcoding a number every time.',
          },
          {
            label:   'Decrease Battery',
            updates: { batteryVoltage: { op: 'add', value: -0.3 } },
            explanation:
              'batteryVoltage: 13.4 → 13.1. The Control Hub reads voltage as a ' +
              'double. Watching this variable lets you warn the driver when ' +
              'power is getting low during a match.',
          },
          {
            label:   'Score Cone',
            updates: { score: { op: 'add', value: 5 } },
            explanation:
              'score: 0 → 5. Your robot tracks score in a variable so the driver ' +
              'station display stays current. score = score + 5 adds one cone\'s ' +
              'worth of points each time you call it.',
          },
          {
            label:   'Switch Mode',
            updates: { mode: { op: 'cycle', options: ['TeleOp', 'Autonomous', 'Disabled'] } },
            explanation:
              'mode cycles: TeleOp → Autonomous → Disabled → TeleOp. ' +
              'Storing the current mode in a String variable lets the robot ' +
              'behave differently depending on which phase of the match it is in.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 600 },
        { kind: 'turn-left', duration: 600 },
        { kind: 'forward',   duration: 600 },
        { kind: 'idle',      duration: 400 },
      ],
      hint:    'Press all four buttons — each one updates a different variable.',
      explanation:
        'In a real FTC OpMode, every variable in this panel is updated inside ' +
        'the main loop — hundreds of times per second. Variables are what allow ' +
        'your robot to react to changing conditions during a match.',
    },

    // ── 6a. Knowledge Check — Which values can change? ────────────────────────
    {
      id:    'p3-ex-6a',
      title: 'Knowledge Check: What Can Change?',
      kind:  'fill-blanks',
      description:
        'Quick check — variables are designed to hold values that change. ' +
        'Which of these can change while a program runs?',
      codeTemplate:
`// These are all variables in an FTC program:
double score          = 0;
String robotName      = "Titan";
double batteryVoltage = 13.4;

// Which ones can change while the robot is running?
%%BLANK_which%%`,
      blanks: {
        which: {
          options: [
            'All of the above',
            'Only score',
            'Only batteryVoltage',
            'None — variables are fixed',
          ],
          correct: 'All of the above',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'Think about the definition: a variable stores a value that can be changed.',
      explanation:
        'All of them can change. score updates when you score a game element. ' +
        'robotName could be updated if you rename the robot mid-season. ' +
        'batteryVoltage changes constantly as the robot draws power. ' +
        'That\'s why they are called variables — their values vary.',
    },

    // ── 6b. Knowledge Check — What does a variable store? ────────────────────
    {
      id:    'p3-ex-6b',
      title: 'Knowledge Check: What Does a Variable Store?',
      kind:  'fill-blanks',
      description:
        'In one word — what does a variable store?',
      codeTemplate:
`// Variable declaration:
int teamNumber = 8397;
//  ──────────   ────
//  name         value

// A variable stores a %%BLANK_stores%%
// that can be changed while the program runs.`,
      blanks: {
        stores: {
          options: ['value', 'command', 'loop', 'function'],
          correct: 'value',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'It stores the number, text, or true/false that you put inside it.',
      explanation:
        'A variable stores a value. The name identifies which box to look in; ' +
        'the value is what is inside. When you write teamNumber = 8397, ' +
        'the value 8397 goes into the box named teamNumber.',
    },

    // ── 6c. Knowledge Check — Can a variable change? ─────────────────────────
    {
      id:    'p3-ex-6c',
      title: 'Knowledge Check: Can a Variable Change?',
      kind:  'fill-blanks',
      description:
        'A student sets motorPower at the start of the match. Can it change later?',
      codeTemplate:
`// Start of match:
double motorPower = 0.5;

// ... match is running ...

// Driver pushes joystick further:
motorPower = 0.9;

// Can a variable change while the program runs?
// Yes — a variable %%BLANK_change%% during execution.`,
      blanks: {
        change: {
          options: [
            'can change at any time',
            'is fixed after declaration',
            'can only increase',
            'resets to zero every loop',
          ],
          correct: 'can change at any time',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'That is exactly what makes it a variable — not a constant.',
      explanation:
        'Variables can be updated at any point in the program. ' +
        'motorPower = 0.9 overwrites the previous value of 0.5. ' +
        'If you want a value that never changes, Java uses the "final" keyword — ' +
        'but that is called a constant, not a variable.',
    },

  ],

  // ── Final Quiz ──────────────────────────────────────────────────────────────

  quiz: [
    {
      question:
        'What is a variable?',
      choices: [
        'A command that moves the robot forward',
        'A labeled storage location that holds a value which can change',
        'A type of loop that repeats code',
        'A fixed number that never changes',
      ],
      correctIndex: 1,
      explanation:
        'A variable is a named storage location (like a labeled box) that holds a ' +
        'value. The value can be read, updated, or replaced at any time while the ' +
        'program runs. This is the core concept of variables in every programming language.',
    },
    {
      question:
        'A program runs these three lines:\n  score = 0;\n  score = score + 3;\n  score = score + 7;\nWhat is the final value of score?',
      choices: ['3', '7', '10', '0'],
      correctIndex: 2,
      explanation:
        'Line 1: score = 0. Line 2: score = 0 + 3 = 3. Line 3: score = 3 + 7 = 10. ' +
        'Each line reads the current value, applies the operation, and writes it back. ' +
        'Sequential execution means order matters: the result depends on running all three lines.',
    },
    {
      question:
        'Which Java variable declaration is correct for storing a team number like 8397?',
      choices: [
        'String teamNumber = 8397;',
        'boolean teamNumber = 8397;',
        'int teamNumber = 8397;',
        'double teamNumber = "8397";',
      ],
      correctIndex: 2,
      explanation:
        'int (integer) is the correct type for whole numbers like 8397. ' +
        'String is for text, boolean is for true/false, and double is for decimals. ' +
        'In FTC, teamNumber is always an int — it has no decimal point.',
    },
    {
      question:
        'In FTC, a driver\'s joystick input is stored in motorPower. ' +
        'During a match, the driver pushes the joystick from 0.0 to 0.8. What happens?',
      choices: [
        'The original value 0.0 is preserved; variables cannot change once set',
        'The program crashes because motorPower already has a value',
        'motorPower is updated to 0.8, and the motor runs at the new power',
        'motorPower becomes 0.0 + 0.8 = 0.8, but only after a restart',
      ],
      correctIndex: 2,
      explanation:
        'motorPower = 0.8 simply overwrites the old value. There is no crash — ' +
        'this is the entire point of variables. The new value takes effect ' +
        'immediately on the next line. FTC robot code does this every loop iteration.',
    },
    {
      question:
        'Why are variables essential for writing robot programs?',
      choices: [
        'They make the code longer and easier to read',
        'They allow programs to remember and react to changing information',
        'They replace the need for commands like Move Forward',
        'They prevent the robot from making mistakes',
      ],
      correctIndex: 1,
      explanation:
        'Variables are essential because robot programs must respond to changing conditions — ' +
        'joystick input, sensor readings, battery levels, match timers, scores. ' +
        'Without variables, a program can only do the same fixed thing every time. ' +
        'Variables are how a program remembers what is happening right now.',
    },
  ],
};
