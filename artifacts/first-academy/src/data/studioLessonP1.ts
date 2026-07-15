import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-007 — "Think Like a Programmer" ─────────────────────────────────────
// Lesson P1 in the Programming series.
// Teaches algorithmic thinking: what an algorithm is, why order matters,
// how to debug a sequence, and how to spot a missing step.
// 100 XP · Algorithm Explorer badge · ~15-20 min

export const STUDIO_LESSON_P1: StudioLesson = {
  missionId:  'MSN-007',
  title:      'Think Like a Programmer',
  subtitle:   'Algorithms, order, and step-by-step thinking.',
  xp:         100,
  badge:      'algorithm-explorer',
  badgeEmoji: '🧠',
  badgeLabel: 'Algorithm Explorer',
  passThreshold: 4, // 4/5 or 5/5 → immediate pass; ≤3/5 → review + retry

  completionMessage:
    "You think like a programmer now. You know what an algorithm is, why order matters, " +
    "and how to debug a broken sequence. You're ready for Programming Lesson P2.",

  // ── Exercises ──────────────────────────────────────────────────────────────

  exercises: [

    // ── 1. Read-Only — What Is an Algorithm? ─────────────────────────────────
    {
      id:    'p1-ex-1',
      title: 'What Is an Algorithm?',
      kind:  'read-only',
      description:
        'Before you write a single line of code, you need to think like a programmer. ' +
        'Read through these three big ideas — they power every program ever written.',
      code:
`// IDEA 1 — Computers only follow instructions.
//   A computer never guesses. It does exactly
//   what you tell it to, nothing more.

// IDEA 2 — A program is a list of instructions.
//   Instructions run one at a time, top to bottom.

// IDEA 3 — An algorithm is a step-by-step solution.
//   Example: make a peanut butter sandwich.
Step 1: Get two slices of bread
Step 2: Open the peanut butter jar
Step 3: Spread peanut butter on bread
Step 4: Put the slices together
//   Every step matters. Skip one and it fails.`,
      highlightLines: [2, 5, 8],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'Every FTC program you write is an algorithm — a precise sequence of ' +
        'steps the robot executes in order. If a step is wrong or missing, the ' +
        'robot will do the wrong thing (or crash). Precision is everything.',
    },

    // ── 2. Drag-Blocks — Make a Sandwich ─────────────────────────────────────
    {
      id:    'p1-ex-2',
      title: 'Make a Sandwich',
      kind:  'drag-blocks',
      description:
        'Arrange these four steps in the correct order to make a peanut butter sandwich. ' +
        'Drag each block into the numbered slots below.',
      blocks: [
        { id: 'bread',    label: 'Step',   code: 'Get two slices of bread' },
        { id: 'jar',      label: 'Step',   code: 'Open the peanut butter jar' },
        { id: 'spread',   label: 'Step',   code: 'Spread peanut butter on bread' },
        { id: 'together', label: 'Step',   code: 'Put the slices together' },
      ],
      solution: ['bread', 'jar', 'spread', 'together'],
      robotBehavior: [{ kind: 'idle', duration: 3000 }],
      hint:
        'Think about what you physically need before each action. ' +
        'You cannot spread peanut butter before the jar is open.',
      explanation:
        'Correct order: get bread → open jar → spread → put together. ' +
        'Computers execute every step in the exact sequence you provide. ' +
        'Swapping even two steps breaks the result.',
    },

    // ── 3. Drag-Blocks — Robot Pickup ─────────────────────────────────────────
    {
      id:    'p1-ex-3',
      title: 'Robot Pickup',
      kind:  'drag-blocks',
      description:
        'Your robot needs to drive to a game element and pick it up. ' +
        'Arrange these five robot commands in the correct order.',
      blocks: [
        { id: 'drive-fwd',   label: 'Movement', code: 'Drive Forward' },
        { id: 'open-claw',   label: 'Mechanism', code: 'Open Claw' },
        { id: 'close-claw',  label: 'Mechanism', code: 'Close Claw' },
        { id: 'lift-arm',    label: 'Mechanism', code: 'Lift Arm' },
        { id: 'stop',        label: 'Movement', code: 'Stop' },
      ],
      solution: ['drive-fwd', 'open-claw', 'close-claw', 'lift-arm', 'stop'],
      robotBehavior: [
        { kind: 'forward',   duration: 900 },
        { kind: 'idle',      duration: 600 },
        { kind: 'idle',      duration: 600 },
        { kind: 'idle',      duration: 600 },
        { kind: 'idle',      duration: 500 },
      ],
      hint:
        'Ask yourself: can the robot close its claw before opening it? ' +
        'Can it lift the arm before it has grabbed anything?',
      explanation:
        'Drive Forward → Open Claw → Close Claw → Lift Arm → Stop. ' +
        'The robot must reach the element first, then open the claw, grab it, ' +
        'lift it clear of the ground, and finally stop — in that exact order.',
    },

    // ── 4. Fill-Blanks — Debug the Program ───────────────────────────────────
    {
      id:    'p1-ex-4',
      title: 'Debug the Program',
      kind:  'fill-blanks',
      description:
        'A student wrote this robot pickup program, but something is wrong. ' +
        'Read each step carefully and identify the incorrect one.',
      codeTemplate:
`STEP 1: Lift Arm
STEP 2: Drive Forward
STEP 3: Close Claw
STEP 4: Stop

The step that breaks this algorithm is:
%%BLANK_bug%%`,
      blanks: {
        bug: {
          options: [
            'STEP 1 — Lift Arm',
            'STEP 2 — Drive Forward',
            'STEP 3 — Close Claw',
            'STEP 4 — Stop',
          ],
          correct: 'STEP 1 — Lift Arm',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Think about what needs to happen BEFORE the arm can lift anything. ' +
        'Can the robot lift a game element it has not reached yet?',
      explanation:
        'STEP 1 is the problem. The robot tries to lift the arm before driving ' +
        'to the game element or even opening the claw. A correct sequence would be: ' +
        'Drive Forward → Open Claw → Close Claw → Lift Arm → Stop.',
    },

    // ── 5. Fill-Blanks — Missing Step ─────────────────────────────────────────
    {
      id:    'p1-ex-5',
      title: 'Missing Step',
      kind:  'fill-blanks',
      description:
        'This pickup sequence is almost correct, but one critical step is missing. ' +
        'Choose the step that completes the algorithm.',
      codeTemplate:
`STEP 1: Drive Forward
STEP 2: Open Claw
STEP 3: %%BLANK_missing%%
STEP 4: Lift Arm
STEP 5: Stop`,
      blanks: {
        missing: {
          options: ['Close Claw', 'Reverse', 'Wait', 'Turn Right'],
          correct: 'Close Claw',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 900 },
        { kind: 'idle',    duration: 600 },
        { kind: 'idle',    duration: 600 },
        { kind: 'idle',    duration: 600 },
        { kind: 'idle',    duration: 500 },
      ],
      hint:
        'After the claw is open and in position, what must happen before the arm lifts?',
      explanation:
        'Close Claw! After opening the claw around the game element you must close ' +
        'it to grip the piece. Without that step the robot lifts the arm with nothing ' +
        'in the claw. "Reverse", "Wait", and "Turn Right" would all abandon the pickup.',
    },

    // ── 6a. Fill-Blanks — Knowledge Check: Algorithm Definition ──────────────
    {
      id:    'p1-ex-6a',
      title: 'Knowledge Check: Algorithms',
      kind:  'fill-blanks',
      description:
        'Quick check — complete the sentence with the right term.',
      codeTemplate:
`An algorithm is a %%BLANK_def%% solution to a problem.

Every FTC robot program you write is an algorithm.
The robot follows your steps in the exact order given.`,
      blanks: {
        def: {
          options: ['step-by-step', 'random', 'one-step', 'approximate'],
          correct: 'step-by-step',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Think about how you arranged the sandwich and robot steps.',
      explanation:
        'An algorithm is a step-by-step solution. "Random" is the opposite of ' +
        'how computers work. "One-step" misses the sequential nature. ' +
        '"Approximate" misses the precision requirement.',
    },

    // ── 6b. Fill-Blanks — Knowledge Check: Order Matters ─────────────────────
    {
      id:    'p1-ex-6b',
      title: 'Knowledge Check: Order Matters',
      kind:  'fill-blanks',
      description:
        'Does the order of steps in a robot algorithm matter? Complete the line.',
      codeTemplate:
`// Robot program (broken):
Close Claw  // ← runs before Open Claw!
Drive Forward
Open Claw
Lift Arm
Stop

Running Close Claw BEFORE Open Claw will %%BLANK_order%% the task.`,
      blanks: {
        order: {
          options: ['fail', 'complete', 'skip', 'improve'],
          correct: 'fail',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Can you close a claw that is already closed around nothing?',
      explanation:
        'It will fail. Closing a claw before it is open and positioned around the ' +
        'element means the robot grabs air. Order is not just a style preference — ' +
        'it determines whether the algorithm achieves its goal at all.',
    },

    // ── 6c. Fill-Blanks — Knowledge Check: No Guessing ───────────────────────
    {
      id:    'p1-ex-6c',
      title: 'Knowledge Check: No Guessing',
      kind:  'fill-blanks',
      description:
        'Computers are very literal. What happens when a required step is missing?',
      codeTemplate:
`// Incomplete program — Open Claw was deleted:
Drive Forward
// Open Claw  ← missing!
Close Claw
Lift Arm
Stop

If a step is missing, the computer will %%BLANK_guess%%.`,
      blanks: {
        guess: {
          options: [
            'fail or produce wrong output',
            'guess what to do',
            'skip it automatically',
            'ask the programmer',
          ],
          correct: 'fail or produce wrong output',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Remember: a computer only does exactly what you tell it.',
      explanation:
        'Computers never guess. They execute the instructions you give them, ' +
        'nothing more. A missing step means that action simply does not happen — ' +
        'the robot will try to close a claw that was never opened.',
    },

  ],

  // ── Final Quiz ──────────────────────────────────────────────────────────────
  // 5 scenario-based questions. Pass threshold = 4/5.

  quiz: [
    {
      question:
        'A student writes this program: Stop → Drive Forward → Open Claw → Close Claw → Lift Arm. ' +
        'What is the problem?',
      choices: [
        'The robot stops immediately before it moves',
        'The claw opens too early',
        'The arm lift is in the wrong place',
        'Nothing is wrong — all steps are present',
      ],
      correctIndex: 0,
      explanation:
        'Stop is the first instruction, so the robot halts right away and never ' +
        'drives forward. All the remaining steps become unreachable. In a computer ' +
        'program, order is execution order — not just a suggestion.',
    },
    {
      question:
        'Which robot pickup sequence is correct?',
      choices: [
        'Lift Arm → Drive Forward → Open Claw → Close Claw → Stop',
        'Drive Forward → Open Claw → Close Claw → Lift Arm → Stop',
        'Drive Forward → Close Claw → Open Claw → Lift Arm → Stop',
        'Open Claw → Lift Arm → Drive Forward → Close Claw → Stop',
      ],
      correctIndex: 1,
      explanation:
        'Drive Forward gets the robot to the element, Open Claw positions the ' +
        'gripper, Close Claw grabs the piece, Lift Arm raises it, and Stop ends ' +
        'the sequence. Every other option has at least one step out of order.',
    },
    {
      question:
        'What is an algorithm?',
      choices: [
        'A type of robot motor used in FTC',
        'A random collection of robot actions',
        'A step-by-step solution to a problem',
        'The name of the Java class in an OpMode',
      ],
      correctIndex: 2,
      explanation:
        'An algorithm is a step-by-step solution. It must be precise, ordered, ' +
        'and complete. Every FTC OpMode you write is an algorithm that tells the ' +
        'robot exactly what to do and in what order.',
    },
    {
      question:
        'Your robot program runs Open Claw, then immediately tries to Lift Arm, ' +
        'skipping "Close Claw". What happens to the game element?',
      choices: [
        'The robot holds the element — Open Claw is enough',
        'The computer fills in Close Claw automatically',
        'The robot lifts the arm but the element stays on the ground',
        'The program crashes with an error message',
      ],
      correctIndex: 2,
      explanation:
        'With the claw still open, there is nothing gripping the element. The arm ' +
        'moves up but the piece is not attached. Computers do not fill in missing ' +
        'steps and do not produce error messages for logical bugs like this — the ' +
        'code simply runs without achieving the goal.',
    },
    {
      question:
        'Your teammate says: "The order of steps does not matter as long as all ' +
        'the steps are in the program." Are they correct?',
      choices: [
        'Yes — computers figure out the best order on their own',
        'No — order is critical; the wrong order causes the wrong result',
        'Sometimes — only movement steps have to be in order',
        'Yes — the Control Hub has a built-in sequence planner',
      ],
      correctIndex: 1,
      explanation:
        'Your teammate is wrong. Order is everything. A computer executes ' +
        'instructions top to bottom in the exact sequence you wrote. ' +
        'Closing the claw before opening it, or stopping before moving, ' +
        'produces a completely different (broken) behavior even though ' +
        'all the "steps" are present.',
    },
  ],
};
