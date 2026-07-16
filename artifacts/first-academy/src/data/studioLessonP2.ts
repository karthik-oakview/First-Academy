import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-008 — "Commands & Sequences" ────────────────────────────────────────
// Lesson P2 in the Programming series.
// Teaches that a program is a sequence of commands executed in order,
// and that changing the order changes the result.
// 100 XP · Command Builder badge · ~15-20 min

export const STUDIO_LESSON_P2: StudioLesson = {
  missionId:  'MSN-008',
  title:      'Commands & Sequences',
  subtitle:   'Sequential execution, order, and debugging.',
  xp:         100,
  badge:      'command-builder',
  badgeEmoji: '🔧',
  badgeLabel: 'Command Builder',
  passThreshold: 4, // 4/5 or 5/5 → pass; ≤3/5 → review + retry

  completionMessage:
    "You understand sequential execution — the foundation of every program ever written. " +
    "You know that computers execute commands in order, that changing one command changes " +
    "the result, and that debugging means finding the command that broke the sequence. " +
    "You're ready for Programming Academy.",

  // ── Exercises ──────────────────────────────────────────────────────────────

  exercises: [

    // ── 1. Read-Only — What Is Sequential Execution? ─────────────────────────
    {
      id:    'p2-ex-1',
      title: 'Sequential Execution',
      kind:  'read-only',
      description:
        'A computer program is a list of commands. The computer reads the list from top ' +
        'to bottom and executes each command one at a time — in order, every time. ' +
        'Read through these rules — they apply to every robot program you will ever write.',
      code:
`// RULE 1 — Commands run top to bottom.
//   The first command runs first.
//   The last command runs last.
//   No exceptions.

// RULE 2 — Every command runs exactly once.
//   The computer never skips a command.
//   The computer never repeats a command (unless told to).

// RULE 3 — Order determines the result.
//   Move Forward → Turn Right → Move Forward
//   is NOT the same as
//   Turn Right → Move Forward → Move Forward
//   Same commands, different order, different outcome.`,
      highlightLines: [2, 6, 10],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'In FTC, your OpMode is a sequence of commands. The Control Hub reads them ' +
        'top-to-bottom at match speed. If STEP 1 is wrong, everything after it is also ' +
        'wrong — there is no "undo" during a match.',
    },

    // ── 2. Fill-Blanks — Predict the Output ──────────────────────────────────
    {
      id:    'p2-ex-2',
      title: 'Predict the Output',
      kind:  'fill-blanks',
      description:
        'A robot starts facing North and runs these three commands in order. ' +
        'Trace the sequence step by step and predict what direction the robot faces at the end.',
      codeTemplate:
`// Robot starts facing: NORTH
COMMAND 1: Move Forward   // still facing North
COMMAND 2: Turn Right     // now facing ___?
COMMAND 3: Move Forward   // still facing ___?

After these three commands, the robot faces: %%BLANK_dir%%`,
      blanks: {
        dir: {
          options: ['North', 'South', 'East', 'West'],
          correct: 'East',
        },
      },
      robotBehavior: [
        { kind: 'forward',    duration: 700 },
        { kind: 'turn-right', duration: 700 },
        { kind: 'forward',    duration: 700 },
      ],
      hint:
        'Start at North. Turning Right once from North points you toward which compass direction?',
      explanation:
        'North → Turn Right → East. Move Forward does not change the direction the robot ' +
        'faces, only its position. After COMMAND 2 the robot faces East, and it stays ' +
        'facing East through COMMAND 3.',
    },

    // ── 3. Drag-Blocks — Reach the Charging Station ──────────────────────────
    {
      id:    'p2-ex-3',
      title: 'Reach the Charging Station',
      kind:  'drag-blocks',
      description:
        'The robot starts facing North. The charging station is 1 block north, then ' +
        '2 blocks west. Drag the five commands into the correct order to navigate there and stop.',
      blocks: [
        { id: 'fwd-1',    label: 'Command', code: 'Move Forward' },
        { id: 'turn-l',   label: 'Command', code: 'Turn Left'    },
        { id: 'fwd-2',    label: 'Command', code: 'Move Forward' },
        { id: 'fwd-3',    label: 'Command', code: 'Move Forward' },
        { id: 'stop',     label: 'Command', code: 'Stop'         },
      ],
      solution: ['fwd-1', 'turn-l', 'fwd-2', 'fwd-3', 'stop'],
      robotBehavior: [
        { kind: 'forward',   duration: 700 },
        { kind: 'turn-left', duration: 700 },
        { kind: 'forward',   duration: 700 },
        { kind: 'forward',   duration: 700 },
        { kind: 'idle',      duration: 500 },
      ],
      hint:
        'First travel one block north to clear the obstacle, then turn to face the ' +
        'charging station before driving the remaining two blocks west.',
      explanation:
        'Move Forward (go north) → Turn Left (now facing west) → Move Forward → ' +
        'Move Forward (travel 2 west) → Stop. Turning too early or too late lands ' +
        'the robot in the wrong cell entirely.',
    },

    // ── 4. Fill-Blanks — Debug the Program ───────────────────────────────────
    {
      id:    'p2-ex-4',
      title: 'Debug the Program',
      kind:  'fill-blanks',
      description:
        'This robot program should navigate the robot north then east. ' +
        'But after running it, the robot ends up facing west instead of east. ' +
        'Read each command carefully and identify the one that caused the wrong result.',
      codeTemplate:
`// Goal: go north then turn east
STEP 1: Move Forward
STEP 2: Turn Left    // ← suspect?
STEP 3: Move Forward
STEP 4: Stop

The incorrect command is: %%BLANK_bug%%`,
      blanks: {
        bug: {
          options: [
            'STEP 2 — Turn Left (should be Turn Right)',
            'STEP 1 — Move Forward',
            'STEP 3 — Move Forward',
            'STEP 4 — Stop',
          ],
          correct: 'STEP 2 — Turn Left (should be Turn Right)',
        },
      },
      robotBehavior: [
        { kind: 'forward',   duration: 700 },
        { kind: 'turn-left', duration: 700 },
        { kind: 'forward',   duration: 700 },
        { kind: 'idle',      duration: 500 },
      ],
      hint:
        'The robot starts facing North. Which turn takes you East — left or right?',
      explanation:
        'From North, Turn Right → East. Turn Left → West. Because STEP 2 says ' +
        '"Turn Left", the robot ends up facing — and travelling — west instead of east. ' +
        'One wrong command is all it takes to send the robot the completely wrong direction.',
    },

    // ── 5. Drag-Blocks — Reorder the Scrambled Sequence ──────────────────────
    {
      id:    'p2-ex-5',
      title: 'Reorder the Sequence',
      kind:  'drag-blocks',
      description:
        'This navigation sequence has been scrambled. The robot should travel north, ' +
        'then east, then stop facing north again. Drag the commands into the correct order.',
      blocks: [
        { id: 'turn-r',   label: 'Command', code: 'Turn Right'   },
        { id: 'fwd-a',    label: 'Command', code: 'Move Forward' },
        { id: 'stop-b',   label: 'Command', code: 'Stop'         },
        { id: 'fwd-b',    label: 'Command', code: 'Move Forward' },
        { id: 'turn-l2',  label: 'Command', code: 'Turn Left'    },
      ],
      solution: ['fwd-a', 'turn-r', 'fwd-b', 'turn-l2', 'stop-b'],
      robotBehavior: [
        { kind: 'forward',    duration: 700 },
        { kind: 'turn-right', duration: 700 },
        { kind: 'forward',    duration: 700 },
        { kind: 'turn-left',  duration: 700 },
        { kind: 'idle',       duration: 500 },
      ],
      hint:
        'The robot starts facing North. It needs to travel north first, then turn to ' +
        'face east, travel east, then face north again before stopping.',
      explanation:
        'Move Forward (north) → Turn Right (face east) → Move Forward (east) → ' +
        'Turn Left (face north again) → Stop. Putting Turn Right before Move Forward ' +
        'sends the robot east immediately, skipping the north segment entirely.',
    },

    // ── 6a. Fill-Blanks — Knowledge Check: No Skipping ───────────────────────
    {
      id:    'p2-ex-6a',
      title: 'Knowledge Check: No Skipping',
      kind:  'fill-blanks',
      description:
        'Computers execute programs in order. Quick check — does the computer ever skip a command?',
      codeTemplate:
`// Robot program — 4 commands:
Move Forward
Turn Right
Move Forward
Stop

A computer will %%BLANK_skip%% any commands.`,
      blanks: {
        skip: {
          options: ['never skip', 'sometimes skip', 'always skip the last', 'skip broken'],
          correct: 'never skip',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Think about Rule 2 from the first exercise.',
      explanation:
        'A computer never skips commands. Every line executes in sequence. ' +
        'If you want a command to not run, you must remove it from the program — ' +
        'the computer will not decide for you.',
    },

    // ── 6b. Fill-Blanks — Knowledge Check: Change One Command ────────────────
    {
      id:    'p2-ex-6b',
      title: 'Knowledge Check: One Change',
      kind:  'fill-blanks',
      description:
        'You have a working program. You change just one command — Turn Right to Turn Left. Does anything change?',
      codeTemplate:
`// Before:
Move Forward
Turn Right   ← changed to Turn Left
Move Forward
Stop

Changing a single command %%BLANK_effect%% the final result.`,
      blanks: {
        effect: {
          options: ['always affects', 'never affects', 'sometimes affects', 'rarely affects'],
          correct: 'always affects',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Turn Right goes East; Turn Left goes West — completely opposite directions.',
      explanation:
        'Every command contributes to the final result. Changing Turn Right to Turn Left ' +
        'reverses the robot\'s direction for every step that follows. In a computer ' +
        'program, every command matters — there are no "cosmetic" changes.',
    },

    // ── 6c. Fill-Blanks — Knowledge Check: Wrong Order ───────────────────────
    {
      id:    'p2-ex-6c',
      title: 'Knowledge Check: Wrong Order',
      kind:  'fill-blanks',
      description:
        'A student accidentally puts "Stop" as the first command. What happens?',
      codeTemplate:
`// Broken program:
Stop          // ← first command!
Move Forward
Turn Right
Move Forward

The robot will %%BLANK_result%% and never complete the route.`,
      blanks: {
        result: {
          options: [
            'stop immediately',
            'skip Stop and continue',
            'ask the driver what to do',
            'run the other commands first',
          ],
          correct: 'stop immediately',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Commands run top to bottom. What is the very first command in this program?',
      explanation:
        'The robot executes Stop as COMMAND 1, halting before it ever moves. ' +
        'The remaining three commands are unreachable. ' +
        'Misplacing one command — even a small one — can disable the entire program.',
    },

  ],

  // ── Final Quiz ──────────────────────────────────────────────────────────────
  // 5 scenario-based questions. Pass threshold = 4/5.

  quiz: [
    {
      question:
        'A robot runs this program: Turn Right → Move Forward → Stop → Move Forward. ' +
        'What is the problem?',
      choices: [
        'The robot stops before finishing its second move',
        'Turn Right runs before Move Forward — wrong direction',
        'Stop is a valid last command, nothing is wrong',
        'Move Forward needs to come before Turn Right',
      ],
      correctIndex: 0,
      explanation:
        'Stop is COMMAND 3, so the robot halts after the first Move Forward. ' +
        'The second Move Forward never runs — it comes after Stop. ' +
        'Execution order is literal: Stop means stop, immediately, wherever it appears.',
    },
    {
      question:
        'What does "sequential execution" mean?',
      choices: [
        'The computer picks the most efficient order on its own',
        'Commands run simultaneously to save time',
        'The computer executes commands one at a time, top to bottom, in order',
        'Only movement commands run in sequence; turns happen instantly',
      ],
      correctIndex: 2,
      explanation:
        'Sequential execution means every command runs in the exact order written, ' +
        'one after another. The computer never reorders, skips, or combines commands ' +
        'unless you explicitly program it to do so.',
    },
    {
      question:
        'A robot starts facing North. It runs: Move Forward → Turn Left → Move Forward → Stop. ' +
        'Which direction is the robot moving on its second Move Forward?',
      choices: [
        'North — Move Forward always goes north',
        'West — Turn Left from North points west',
        'East — Turn Left from North points east',
        'South — the robot reverses after turning',
      ],
      correctIndex: 1,
      explanation:
        'From North, Turn Left points the robot West. ' +
        'The second Move Forward then travels West. ' +
        'Move Forward always travels in whatever direction the robot is currently facing — ' +
        'not some fixed compass direction.',
    },
    {
      question:
        'Your teammate changes one command in a working program: Turn Right becomes Turn Left. ' +
        'The rest of the program is unchanged. What happens?',
      choices: [
        'Nothing — one command cannot change the whole path',
        'The path after that point changes completely',
        'The robot asks the driver which way to go',
        'The Control Hub corrects the direction automatically',
      ],
      correctIndex: 1,
      explanation:
        'Every command that runs after the changed command is now operating in a ' +
        'different direction. Turn Right → East; Turn Left → West. The entire remaining ' +
        'path is mirrored. There is no auto-correction in an OpMode — what you write is what runs.',
    },
    {
      question:
        'Which sequence correctly navigates a robot 1 block north then 1 block east?',
      choices: [
        'Turn Right → Move Forward → Move Forward → Stop',
        'Move Forward → Move Forward → Turn Right → Stop',
        'Move Forward → Turn Right → Move Forward → Stop',
        'Turn Right → Turn Right → Move Forward → Stop',
      ],
      correctIndex: 2,
      explanation:
        'Move Forward (go north) → Turn Right (now facing east) → Move Forward (go east) → Stop. ' +
        'Option A turns right before moving north, so the first move goes east, not north. ' +
        'Option B goes north twice before turning — ending up 2 north, 1 east instead of 1 and 1. ' +
        'Option D turns right twice (ending up south) before moving.',
    },
  ],
};
