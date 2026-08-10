import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-056 — "Arrays & ArrayLists" ─────────────────────────────────────────
// Lesson P17 in the Programming series.
// Students learn how to store and work with multiple related values using Java
// arrays and ArrayLists, and understand when each is appropriate in FTC code.
// 100 XP · Arrays Expert badge · ~20-25 min

export const STUDIO_LESSON_P17: StudioLesson = {
  missionId:  'MSN-056',
  title:      'Arrays & ArrayLists',
  subtitle:   'Store and work with multiple related values in Java.',
  xp:         100,
  badge:      'arrays-expert',
  badgeEmoji: '📦',
  badgeLabel: 'Arrays Expert',
  passThreshold: 4,

  completionMessage:
    'You\'ve mastered arrays and ArrayLists. ' +
    'An array stores a fixed number of values in indexed slots starting at 0 — ' +
    'access elements with array[index] and find the count with array.length. ' +
    'An ArrayList can grow and shrink dynamically using .add(), .get(), .set(), .remove(), and .size(). ' +
    'In FTC, arrays keep four motor powers organized and loop-friendly. ' +
    'ArrayLists track sensor names, autonomous task queues, and anything that changes at runtime. ' +
    'Next up: the Programming Academy Final Challenge.',

  exercises: [

    // ── 1. Read-Only — Why Arrays? ─────────────────────────────────────────────
    {
      id:    'p17-ex-1',
      title: 'Why Arrays?',
      kind:  'read-only',
      description:
        'Imagine your FTC robot has four drive motors and you need to store each motor\'s speed. ' +
        'You could declare four separate variables — but that becomes hard to manage. ' +
        'An array stores multiple values of the same type in a single variable, each accessed by a numbered index.',
      code:
`// Without an array — four separate variables:
double motorSpeed0 = 0.5;
double motorSpeed1 = 0.6;
double motorSpeed2 = 0.7;
double motorSpeed3 = 0.8;

// With an array — one variable, four indexed slots:
double[] motorSpeeds = {0.5, 0.6, 0.7, 0.8};

//   Index:   [0]   [1]   [2]   [3]
//   Value:   0.5   0.6   0.7   0.8

// Read any slot using its index number:
System.out.println(motorSpeeds[0]);  // → 0.5
System.out.println(motorSpeeds[2]);  // → 0.7`,
      highlightLines: [8, 10, 11, 12, 14, 15],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 800 },
        { kind: 'idle',    duration: 400 },
      ],
      explanation:
        'An array is declared with square brackets after the type: double[] motorSpeeds. ' +
        'Values sit in curly braces, separated by commas. ' +
        'Java counts indexes starting at 0 — the first slot is always [0]. ' +
        'One array replaces four separate variables and makes loops possible.',
    },

    // ── 2. Predict-Value — Array Indexing ──────────────────────────────────────
    {
      id:    'p17-ex-2',
      title: 'Array Indexing — Zero-Based',
      kind:  'predict-value',
      description:
        'Java arrays use zero-based indexing — the first element is at index 0, not 1. ' +
        'Trace through the array below and predict what motorPower[2] holds.',
      predictValue: {
        varName: 'motorPower[2]',
        steps: [
          { code: 'int[] motorPower = {10, 20, 30, 40};',  resultValue: '{10, 20, 30, 40}' },
          { code: 'motorPower[0]  →  index 0  =  10',       resultValue: '10' },
          { code: 'motorPower[1]  →  index 1  =  20',       resultValue: '20' },
          { code: 'motorPower[2]  →  index 2  =  ???',      resultValue: '30' },
        ],
        options: ['10', '20', '30', '40'],
        correct: '30',
      },
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Count from 0, not 1. ' +
        'Index 0 → 10, index 1 → 20, index 2 → …',
      explanation:
        'Java indexes always start at 0. ' +
        'motorPower = {10, 20, 30, 40} means: [0]=10, [1]=20, [2]=30, [3]=40. ' +
        'motorPower[2] is 30, not 20. ' +
        'This off-by-one shift is the most common beginner array mistake in Java.',
    },

    // ── 3. Variable-Box — Loop Simulator ───────────────────────────────────────
    {
      id:    'p17-ex-3',
      title: 'Arrays + Loops',
      kind:  'variable-box',
      description:
        'A for loop is the most powerful way to work with arrays. ' +
        'The loop uses motorPower.length so it always stops at the right index, ' +
        'no matter how many elements the array holds. ' +
        'Press each step to watch i and the printed value change.',
      code:
`int[] motorPower = {10, 20, 30, 40};

for (int i = 0; i < motorPower.length; i++) {
    System.out.println(motorPower[i]);
}

// Output:
// 10
// 20
// 30
// 40`,
      variableBox: {
        variables: [
          { id: 'i',      name: 'i  (loop counter)',       value: '—'  },
          { id: 'output', name: 'motorPower[i]  printed',  value: '—'  },
          { id: 'length', name: 'motorPower.length',       value: '4'  },
        ],
        actions: [
          {
            label:   'i = 0  →  print motorPower[0]',
            updates: {
              i:      { op: 'set', value: '0' },
              output: { op: 'set', value: '10' },
            },
            explanation:
              'i starts at 0. motorPower[0] = 10. ' +
              'Condition (0 < 4) is true — the body runs and prints 10. ' +
              'Then i++ increments i to 1.',
          },
          {
            label:   'i = 1  →  print motorPower[1]',
            updates: {
              i:      { op: 'set', value: '1' },
              output: { op: 'set', value: '20' },
            },
            explanation:
              'i = 1. motorPower[1] = 20. ' +
              'Condition (1 < 4) is true — 20 is printed. ' +
              'i++ makes i = 2.',
          },
          {
            label:   'i = 2  →  print motorPower[2]',
            updates: {
              i:      { op: 'set', value: '2' },
              output: { op: 'set', value: '30' },
            },
            explanation:
              'i = 2. motorPower[2] = 30. ' +
              '(2 < 4) is still true — 30 is printed. ' +
              'i++ makes i = 3.',
          },
          {
            label:   'i = 3  →  print motorPower[3]',
            updates: {
              i:      { op: 'set', value: '3' },
              output: { op: 'set', value: '40' },
            },
            explanation:
              'i = 3. motorPower[3] = 40. ' +
              '(3 < 4) is true — 40 is printed. ' +
              'i++ makes i = 4.',
          },
          {
            label:   'i = 4  →  condition false, loop ends',
            updates: {
              i:      { op: 'set', value: '4' },
              output: { op: 'set', value: '(loop done)' },
            },
            explanation:
              'i = 4. Condition (4 < 4) is false — the loop exits. ' +
              '.length returns 4, so i < motorPower.length stops after index 3. ' +
              'You never hard-code the size — if the array grows, the loop adjusts automatically.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 200 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 200 },
      ],
      hint:
        'Press each step in order. ' +
        '.length gives the element count, so the loop knows exactly when to stop.',
      explanation:
        'The pattern for (int i = 0; i < array.length; i++) is the standard way to visit every element. ' +
        'It starts at 0 (first valid index), stops before .length (last valid index = length - 1), ' +
        'and increments by 1 each iteration. Use this exact pattern for all FTC array loops.',
    },

    // ── 4. Robot-Dashboard — FTC Wheel Powers ─────────────────────────────────
    {
      id:    'p17-ex-4',
      title: 'FTC Application — Four-Wheel Drive Array',
      kind:  'robot-dashboard',
      description:
        'A real FTC mecanum drive uses four motors. ' +
        'An array stores all four wheel powers together, making them easy to inspect and loop through. ' +
        'Click each index button to see which wheel it controls.',
      code:
`// Mecanum strafe-right command stored in an array:
double[] wheelPower = {0.6, 0.6, -0.6, -0.6};
//  Index:              [0]   [1]   [2]   [3]
//  Wheel:              FL    FR    BL    BR

// Apply all powers in a single loop:
for (int i = 0; i < motors.length; i++) {
    motors[i].setPower(wheelPower[i]);
}`,
      robotDashboard: {
        variables: [
          { id: 'fl', label: 'wheelPower[0] — Front Left',  value: '0.6'  },
          { id: 'fr', label: 'wheelPower[1] — Front Right', value: '0.6'  },
          { id: 'bl', label: 'wheelPower[2] — Back Left',   value: '-0.6' },
          { id: 'br', label: 'wheelPower[3] — Back Right',  value: '-0.6' },
        ],
        actions: [
          {
            label:   'index 0  →  Front Left motor',
            updates: { fl: { op: 'set', value: '▶ 0.6 (forward)' } },
            explanation:
              'wheelPower[0] = 0.6. The Front Left motor runs forward at 60% power. ' +
              'Positive values drive the motor in the forward direction.',
          },
          {
            label:   'index 1  →  Front Right motor',
            updates: { fr: { op: 'set', value: '▶ 0.6 (forward)' } },
            explanation:
              'wheelPower[1] = 0.6. The Front Right motor also drives forward at 60%. ' +
              'Both front wheels moving forward at matching power keeps the robot from yawing.',
          },
          {
            label:   'index 2  →  Back Left motor',
            updates: { bl: { op: 'set', value: '◀ -0.6 (reverse)' } },
            explanation:
              'wheelPower[2] = -0.6. The Back Left motor spins in reverse at 60% power. ' +
              'On mecanum wheels, combining forward front + reverse back on the same side ' +
              'creates the lateral force needed for strafing.',
          },
          {
            label:   'index 3  →  Back Right motor',
            updates: { br: { op: 'set', value: '◀ -0.6 (reverse)' } },
            explanation:
              'wheelPower[3] = -0.6. The Back Right motor also reverses at 60%. ' +
              'The full pattern {0.6, 0.6, -0.6, -0.6} strafes the robot to the right. ' +
              'All four values are visible in one line — easy to read and tune.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'strafe-right', duration: 1000 },
        { kind: 'idle',         duration: 400  },
      ],
      hint:
        'Click each index from [0] to [3]. ' +
        'Each index maps directly to one of the four drive motors.',
      explanation:
        'double[] wheelPower = {0.6, 0.6, -0.6, -0.6} stores all four motor powers together. ' +
        'A single loop applies them all — if you add a fifth motor, the loop handles it automatically. ' +
        'Tuning a wheel means changing one array value rather than hunting through four separate variables.',
    },

    // ── 5. Variable-Box — ArrayList Operations ─────────────────────────────────
    {
      id:    'p17-ex-5',
      title: 'ArrayList — Dynamic Lists',
      kind:  'variable-box',
      description:
        'Unlike arrays, an ArrayList can grow and shrink at runtime — its size is not fixed. ' +
        'Step through the five core ArrayList methods: .add(), .get(), .set(), .remove(), and .size().',
      code:
`import java.util.ArrayList;

ArrayList<String> sensors = new ArrayList<>();

sensors.add("IMU");             // append to end
sensors.add("Color Sensor");    // append to end
sensors.add("Distance Sensor"); // append to end

String first = sensors.get(0); // read index 0 → "IMU"
sensors.set(1, "Camera");       // replace index 1
sensors.remove(2);              // delete index 2, shift left
int count = sensors.size();     // → 2`,
      variableBox: {
        variables: [
          { id: 'size',   name: 'sensors.size()',  value: '0' },
          { id: 'idx0',   name: 'sensors.get(0)',  value: '—' },
          { id: 'idx1',   name: 'sensors.get(1)',  value: '—' },
          { id: 'idx2',   name: 'sensors.get(2)',  value: '—' },
        ],
        actions: [
          {
            label:   '.add("IMU")  —  size: 0 → 1',
            updates: {
              size:  { op: 'set', value: '1' },
              idx0:  { op: 'set', value: '"IMU"' },
            },
            explanation:
              'sensors.add("IMU") appends "IMU" at the end. ' +
              'The list was empty (size 0) — now index 0 = "IMU", size = 1. ' +
              '.add() always appends to the end unless you pass an insertion index.',
          },
          {
            label:   '.add("Color Sensor")  —  size: 1 → 2',
            updates: {
              size:  { op: 'set', value: '2' },
              idx1:  { op: 'set', value: '"Color Sensor"' },
            },
            explanation:
              '"Color Sensor" is appended at index 1. ' +
              'The ArrayList grew automatically — no pre-declared size required. ' +
              'This dynamic resizing is the key advantage over arrays.',
          },
          {
            label:   '.add("Distance Sensor")  —  size: 2 → 3',
            updates: {
              size:  { op: 'set', value: '3' },
              idx2:  { op: 'set', value: '"Distance Sensor"' },
            },
            explanation:
              'Three elements: [0]="IMU", [1]="Color Sensor", [2]="Distance Sensor". ' +
              'sensors.get(0) returns "IMU". ' +
              'sensors.size() returns 3 — the current element count.',
          },
          {
            label:   '.set(1, "Camera")  —  replace index 1',
            updates: {
              idx1:  { op: 'set', value: '"Camera"' },
            },
            explanation:
              'sensors.set(1, "Camera") replaces the element at index 1. ' +
              '"Color Sensor" is gone; "Camera" takes its place. ' +
              'size() stays at 3 — .set() replaces in-place, it does not add.',
          },
          {
            label:   '.remove(2)  —  delete index 2, size: 3 → 2',
            updates: {
              size:  { op: 'set', value: '2' },
              idx2:  { op: 'set', value: '—' },
            },
            explanation:
              'sensors.remove(2) deletes the element at index 2 ("Distance Sensor"). ' +
              'The list shrinks to size 2: [0]="IMU", [1]="Camera". ' +
              'Elements after the removed slot shift left automatically.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'Step through all five operations in order. ' +
        'Watch size() change with .add() and .remove() — but not with .set() or .get().',
      explanation:
        'The five core ArrayList methods: ' +
        '.add(value) appends to end; ' +
        '.get(index) reads without removing; ' +
        '.set(index, value) replaces in place (size unchanged); ' +
        '.remove(index) deletes and shifts remaining elements left; ' +
        '.size() returns the current element count. ' +
        'In FTC, ArrayLists appear in sensor registries, autonomous step queues, and error logs.',
    },

    // ── 6. Variable-Match — Array vs ArrayList ─────────────────────────────────
    {
      id:    'p17-ex-6',
      title: 'Array vs ArrayList — Choose the Right Tool',
      kind:  'variable-match',
      description:
        'Arrays and ArrayLists serve different purposes. ' +
        'Match each characteristic to the correct data structure.',
      variableMatch: {
        pairs: [
          { varId: 'char-fixed',   varName: 'Size is fixed at creation — cannot grow or shrink',  valueId: 'array-1'     },
          { varId: 'char-dynamic', varName: 'Size grows and shrinks dynamically at runtime',       valueId: 'alist-1'     },
          { varId: 'char-length',  varName: 'Use .length to get the number of elements',           valueId: 'array-2'     },
          { varId: 'char-size',    varName: 'Use .size() to get the number of elements',           valueId: 'alist-2'     },
          { varId: 'char-bracket', varName: 'Access elements with name[index]',                   valueId: 'array-3'     },
          { varId: 'char-get',     varName: 'Access elements with list.get(index)',                valueId: 'alist-3'     },
        ],
        values: [
          { id: 'array-1', display: '🗂️ Array'     },
          { id: 'alist-1', display: '📋 ArrayList' },
          { id: 'array-2', display: '🗂️ Array'     },
          { id: 'alist-2', display: '📋 ArrayList' },
          { id: 'array-3', display: '🗂️ Array'     },
          { id: 'alist-3', display: '📋 ArrayList' },
        ],
      },
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Arrays use [] and .length. ' +
        'ArrayLists use .get() and .size().',
      explanation:
        'Array: fixed size at compile time, int[]/double[], array[i], array.length, stores primitives. ' +
        'ArrayList: dynamic size at runtime, ArrayList<Type>, list.get(i), list.size(), stores objects only. ' +
        'FTC rule of thumb — use arrays for four motor powers (always exactly 4); ' +
        'use ArrayLists for sensor registries or task queues (count may change).',
    },

    // ── 7. Mission-Sequence — encoderTicks Challenge ───────────────────────────
    {
      id:    'p17-ex-7',
      title: '⭐ Mission Challenge — Encoder Tick Analysis',
      kind:  'mission-sequence',
      description:
        'Your robot\'s four drive motors have reported encoder ticks after a run. ' +
        'Answer three questions about the array to complete the mission.',
      missionSequence: {
        introMessage:
          '> Loading encoder data...\n' +
          '> int[] encoderTicks = {1200, 1180, 1210, 1195};\n' +
          '> Ready for analysis.',
        steps: [
          {
            id:             'enc-highest',
            consoleMessage: '> Scanning for highest encoder value...',
            question:       'Which index holds the highest tick count in encoderTicks = {1200, 1180, 1210, 1195}?',
            choices: [
              'Index 0  (value 1200)',
              'Index 1  (value 1180)',
              'Index 2  (value 1210)',
              'Index 3  (value 1195)',
            ],
            correct:     'Index 2  (value 1210)',
            explanation:
              '1210 is the largest value and it sits at index 2. ' +
              'Counting from 0: [0]=1200, [1]=1180, [2]=1210, [3]=1195. ' +
              'Scanning for the maximum requires comparing all elements — exactly what a for loop does.',
          },
          {
            id:             'enc-find',
            consoleMessage: '> Locating value 1195...',
            question:       'Which index in encoderTicks = {1200, 1180, 1210, 1195} contains the value 1195?',
            choices: [
              'Index 0',
              'Index 1',
              'Index 2',
              'Index 3',
            ],
            correct:     'Index 3',
            explanation:
              '[0]=1200, [1]=1180, [2]=1210, [3]=1195. ' +
              'The value 1195 is at index 3 — the last element. ' +
              'Its index is always length - 1 (4 - 1 = 3).',
          },
          {
            id:             'enc-count',
            consoleMessage: '> Counting stored values...',
            question:       'What does encoderTicks.length return for int[] encoderTicks = {1200, 1180, 1210, 1195}?',
            choices: [
              '3',
              '4',
              '1195',
              '1210',
            ],
            correct:     '4',
            explanation:
              'encoderTicks.length returns the total number of elements — not the last index. ' +
              'There are four elements, so .length = 4. ' +
              'The last valid index is 3 (length - 1). ' +
              'This is why for loops use i < array.length, not i <= array.length.',
          },
        ],
        successMessage:
          '> ✅ Encoder analysis complete! All four motors verified.\n' +
          '> Highest: encoderTicks[2] = 1210\n' +
          '> Value 1195 found at index 3\n' +
          '> Total motors: encoderTicks.length = 4',
      },
      robotBehavior: [
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Remember: indexes start at 0 and .length returns the element count, not the last index.',
      explanation:
        'Three facts reinforced: ' +
        '(1) The highest value 1210 is at index 2 — not index 3, because counting starts at 0. ' +
        '(2) The value 1195 is at the last index (3 = length - 1). ' +
        '(3) .length returns 4 — the element count. The last valid index is always .length - 1.',
    },

  ],

  quiz: [

    // Q1 — Zero-based indexing
    {
      question: 'What is the index of the first element in a Java array?',
      choices: [
        '1 — Java arrays count from 1',
        '0 — Java arrays are zero-indexed',
        '-1 — negative indexes access the beginning',
        'It depends on the array type',
      ],
      correctIndex: 1,
      explanation:
        'Java (and most programming languages) use zero-based indexing. ' +
        'The first element of any array is always at index 0. ' +
        'For int[] x = {10, 20, 30}, x[0] = 10, x[1] = 20, x[2] = 30. ' +
        'An array of length 4 has valid indexes 0, 1, 2, and 3.',
    },

    // Q2 — Accessing an array element
    {
      question: 'What does motorPower[3] return for int[] motorPower = {10, 20, 30, 40}?',
      choices: [
        '30 — the third element',
        '40 — the element at index 3',
        '3 — the index itself',
        'Error — index 3 is out of bounds for a 4-element array',
      ],
      correctIndex: 1,
      explanation:
        'int[] motorPower = {10, 20, 30, 40} has four elements at indexes 0, 1, 2, and 3. ' +
        'motorPower[3] is the fourth element: 40. ' +
        'The last valid index is always length - 1, which is 4 - 1 = 3. ' +
        'Accessing index 4 would throw an ArrayIndexOutOfBoundsException.',
    },

    // Q3 — .length property
    {
      question: 'What does motorPower.length return for int[] motorPower = {10, 20, 30, 40}?',
      choices: [
        '3 — the index of the last element',
        '40 — the value of the last element',
        '4 — the total number of elements',
        '0 — arrays start at index 0 so length starts there too',
      ],
      correctIndex: 2,
      explanation:
        '.length returns the total element count — not the last index. ' +
        '{10, 20, 30, 40} has 4 elements, so .length = 4. ' +
        'The last valid index is .length - 1 = 3. ' +
        'For loops use i < array.length (stops at index 3), not i <= array.length (which crashes at index 4).',
    },

    // Q4 — ArrayList .add() / .get()
    {
      question:
        'After ArrayList<String> list = new ArrayList<>();  list.add("IMU");  list.add("Camera"); — ' +
        'what does list.get(0) return?',
      choices: [
        '"Camera" — the most recently added item',
        '"IMU" — the first item added, at index 0',
        '2 — the current size of the list',
        'null — .get() requires a key, not an index',
      ],
      correctIndex: 1,
      explanation:
        '.add() always appends to the end. ' +
        '"IMU" was added first so it sits at index 0. ' +
        '"Camera" was added second so it is at index 1. ' +
        '.get(0) retrieves index 0, which is "IMU". ' +
        'ArrayList indexes work exactly like array indexes — both start at 0.',
    },

    // Q5 — Array vs ArrayList choice
    {
      question:
        'Your FTC robot always has exactly four drive motors. ' +
        'Which should you use to store their powers?',
      choices: [
        'ArrayList<Double> — because it is more flexible',
        'double[] — because the count is fixed and known in advance',
        'ArrayList<double> — because ArrayLists support all types',
        'String[] — because motor names are strings',
      ],
      correctIndex: 1,
      explanation:
        'Use an array when the size is fixed and known at compile time. ' +
        'A robot always has exactly four drive motors, so double[] wheelPower = new double[4] is ideal. ' +
        'ArrayList<Double> adds overhead and requires the Double wrapper class (no primitive double). ' +
        'ArrayList<double> is invalid Java — generics require object types, not primitives.',
    },

  ],
};
