import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-011 — "Loops: Making Robots Repeat Actions" ─────────────────────────
// Lesson P6 in the Programming series.
// Teaches for loops and while loops: why robots need repetition, how to trace
// loop execution, how to assemble and complete loop structures, and how the
// FTC OpMode loop() method works.
// 100 XP · Loop Master badge · ~20 min

export const STUDIO_LESSON_P6: StudioLesson = {
  missionId:  'MSN-011',
  title:      'Loops: Making Robots Repeat Actions',
  subtitle:   'For loops, while loops, and the FTC OpMode loop.',
  xp:         100,
  badge:      'loop-master',
  badgeEmoji: '🔁',
  badgeLabel: 'Loop Master',
  passThreshold: 4,

  completionMessage:
    'You understand loops — the engine behind every robot that keeps moving, sensing, ' +
    'and reacting. You can trace a for loop step by step, assemble a while loop from ' +
    'blocks, and write timed autonomous sequences. These patterns appear in every ' +
    'OpMode you will ever write.',

  // ── Exercises ──────────────────────────────────────────────────────────────

  exercises: [

    // ── 1. Read-Only — What Is a Loop? ───────────────────────────────────────
    {
      id:    'p6-ex-1',
      title: 'What Is a Loop?',
      kind:  'read-only',
      description:
        'Instead of writing the same code ten times, you write it once and let a ' +
        'loop repeat it. Loops are how robots drive for a set time, scan sensors ' +
        'continuously, and respond to drivers throughout a match.',
      code:
`// Without a loop — tedious and fragile:
motor.setPower(1.0); sleep(500);
motor.setPower(1.0); sleep(500);
motor.setPower(1.0); sleep(500);
// ... copy-paste 7 more times ...

// With a FOR loop — clean and controlled:
for (int i = 0; i < 10; i++) {
    motor.setPower(1.0);  // run once per iteration
    sleep(500);           // 10 × 500 ms = 5 seconds total
}
motor.setPower(0.0);      // stop after the loop

// FOR loop anatomy:
//   for (start; condition; step) { body }
//       ↑       ↑           ↑      ↑
//   int i=0  i<10        i++   code to repeat`,
      highlightLines: [8, 9, 10, 11],
      robotBehavior: [
        { kind: 'forward',   duration: 600 },
        { kind: 'forward',   duration: 600 },
        { kind: 'forward',   duration: 600 },
        { kind: 'idle',      duration: 400 },
      ],
      explanation:
        'In FTC, the TeleOp loop() method is itself called repeatedly by the SDK — ' +
        'about 50 times per second. Understanding loops explains why your robot ' +
        'responds smoothly to the gamepad: every iteration reads the stick, updates ' +
        'the motor, and repeats.',
    },

    // ── 2. Predict-Value — Trace the For Loop ────────────────────────────────
    {
      id:    'p6-ex-2',
      title: 'Trace the For Loop',
      kind:  'predict-value',
      description:
        'This for loop runs 3 times. Trace each iteration step by step and ' +
        'predict the final value of count.',
      predictValue: {
        varName: 'count',
        steps: [
          { code: 'int count = 0;',                    resultValue: 0  },
          { code: '// Iteration 1 (i=0): 0 < 3 → true', resultValue: 0  },
          { code: 'count = count + 1;',                 resultValue: 1  },
          { code: '// Iteration 2 (i=1): 1 < 3 → true', resultValue: 1  },
          { code: 'count = count + 1;',                 resultValue: 2  },
          { code: '// Iteration 3 (i=2): 2 < 3 → true', resultValue: 2  },
          { code: 'count = count + 1;',                 resultValue: 3  },
          { code: '// i=3: 3 < 3 → false — loop ends',  resultValue: 3  },
        ],
        options:  ['1', '2', '3', '4'],
        correct:  '3',
      },
      robotBehavior: [{ kind: 'idle', duration: 1000 }],
      hint:    'The loop runs while i < 3, so i takes values 0, 1, 2 — three iterations total.',
      explanation:
        'count starts at 0 and increases by 1 each iteration. After 3 iterations it equals 3. ' +
        'The loop stops because i reaches 3 and the condition (3 < 3) is false. ' +
        'In FTC, you use this exact pattern to run a motor for a fixed number of steps.',
    },

    // ── 3. Fill-Blanks — Complete the For Loop ───────────────────────────────
    {
      id:    'p6-ex-3',
      title: 'Complete the For Loop',
      kind:  'fill-blanks',
      description:
        'Fill in the missing parts to make the robot drive forward for exactly 5 steps.',
      codeTemplate:
`// Drive the robot forward for exactly 5 steps:
for (%%BLANK_init%%; i < 5; i++) {
    motor.setPower(1.0);    // drive forward
    sleep(%%BLANK_time%%);  // pause 500 ms per step
}
motor.setPower(0.0);        // stop after 5 steps`,
      blanks: {
        init: {
          options: ['int i = 0', 'i = 1', 'int i = 5', 'int i = -1'],
          correct:  'int i = 0',
        },
        time: {
          options: ['500', '5000', '50', '5'],
          correct:  '500',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 500 },
        { kind: 'forward', duration: 500 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'For loops always start their counter at 0. ' +
        'sleep() takes milliseconds — 500 ms is half a second.',
      explanation:
        'int i = 0 declares the loop variable starting at 0, matching the convention ' +
        'i < 5 uses (0, 1, 2, 3, 4 → five iterations). sleep(500) pauses for half a second ' +
        'each step, so the total drive time is 5 × 500 ms = 2.5 seconds.',
    },

    // ── 4. Drag-Blocks — Build a Sensor Loop ─────────────────────────────────
    {
      id:    'p6-ex-4',
      title: 'Build a Sensor Loop',
      kind:  'drag-blocks',
      description:
        'Arrange the blocks to build a while loop: drive forward until the touch ' +
        'sensor is pressed, then stop. Put them in the correct order.',
      blocks: [
        {
          id:    'lb1',
          label: 'While Condition',
          code:  'while (!touchSensor.isPressed()) {',
        },
        {
          id:    'lb2',
          label: 'Drive Forward',
          code:  '    motor.setPower(1.0);',
        },
        {
          id:    'lb3',
          label: 'Close Brace',
          code:  '}',
        },
        {
          id:    'lb4',
          label: 'Stop Motor',
          code:  'motor.setPower(0.0);',
        },
        {
          id:    'lb5',
          label: 'If Condition',
          code:  'if (!touchSensor.isPressed()) {',
        },
        {
          id:    'lb6',
          label: 'Reverse Motor',
          code:  '    motor.setPower(-1.0);',
        },
      ],
      solution: ['lb1', 'lb2', 'lb3', 'lb4'],
      robotBehavior: [
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 600 },
      ],
      hint:
        'A while loop needs: the while(...) header → the body → the closing brace → code after the loop. ' +
        'The motor stops AFTER the loop exits, not inside it.',
      explanation:
        'The while header comes first, followed by the body (what repeats), then the closing brace. ' +
        'motor.setPower(0.0) runs AFTER the loop because the robot should stop when the ' +
        'sensor is pressed — not keep driving. This is a classic collision-avoidance pattern in FTC.',
    },

    // ── 5. Predict-Value — Trace the While Loop ───────────────────────────────
    {
      id:    'p6-ex-5',
      title: 'Trace the While Loop',
      kind:  'predict-value',
      description:
        'A robot scores 10 points per cone. The loop runs until all 3 cones are scored. ' +
        'Trace the loop and predict the final score.',
      predictValue: {
        varName: 'score',
        steps: [
          { code: 'int score = 0;',                          resultValue: 0  },
          { code: '// cones=3: 3 > 0 → true, enter loop',   resultValue: 0  },
          { code: 'score = score + 10;',                     resultValue: 10 },
          { code: '// cones=2: 2 > 0 → true',               resultValue: 10 },
          { code: 'score = score + 10;',                     resultValue: 20 },
          { code: '// cones=1: 1 > 0 → true',               resultValue: 20 },
          { code: 'score = score + 10;',                     resultValue: 30 },
          { code: '// cones=0: 0 > 0 → false — loop ends',  resultValue: 30 },
        ],
        options:  ['10', '20', '30', '40'],
        correct:  '30',
      },
      robotBehavior: [
        { kind: 'forward',    duration: 400 },
        { kind: 'turn-left',  duration: 400 },
        { kind: 'forward',    duration: 400 },
        { kind: 'idle',       duration: 400 },
      ],
      hint:    'The loop runs 3 times — once per cone. Each run adds 10 to score.',
      explanation:
        'score accumulates: 0 → 10 → 20 → 30. The while loop continues as long as cones > 0, ' +
        'and each iteration scores one cone (cones = cones - 1). ' +
        'In a real FTC OpMode you might use a similar pattern to process a queue of game elements.',
    },

    // ── 6. Fill-Blanks — Build Your Own While Loop ────────────────────────────
    {
      id:    'p6-ex-6',
      title: 'Build Your Own While Loop',
      kind:  'fill-blanks',
      description:
        'Complete the FTC autonomous code: drive forward for exactly 3 seconds, then stop.',
      codeTemplate:
`// Autonomous: drive forward for 3 seconds
double startTime = getRuntime(); // time in seconds

while (%%BLANK_cond%%) {
    motorLeft.setPower(1.0);
    motorRight.setPower(1.0);
}

// Stop both motors
motorLeft.setPower(%%BLANK_stop%%);
motorRight.setPower(0.0);`,
      blanks: {
        cond: {
          options: [
            'getRuntime() - startTime < 3.0',
            'startTime < 3.0',
            'getRuntime() < 3.0',
            'getRuntime() > 3.0',
          ],
          correct: 'getRuntime() - startTime < 3.0',
        },
        stop: {
          options: ['0.0', '1.0', '-1.0', '0.5'],
          correct: '0.0',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 800 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'Elapsed time = current time − start time. ' +
        'To stop the motor, set power to 0.0.',
      explanation:
        'getRuntime() - startTime gives the elapsed time since the loop started. ' +
        'As long as it\'s less than 3.0 seconds the robot drives; when it hits 3 seconds ' +
        'the condition becomes false and the loop exits. Setting power to 0.0 stops the motor. ' +
        'This timed-drive pattern is used in almost every FTC autonomous program.',
    },

    // ── 7. Fill-Blanks — Knowledge Check A ───────────────────────────────────
    {
      id:    'p6-ex-7',
      title: 'Knowledge Check: Loop Types',
      kind:  'fill-blanks',
      description:
        'Two quick checks on for loops vs while loops.',
      codeTemplate:
`// Q1: Which loop is best for "repeat exactly N times"?
// A %%BLANK_kind%% loop runs a fixed, known number of times.

// Q2: What makes a while loop dangerous if written incorrectly?
// A while loop whose condition is always true
// becomes an %%BLANK_infinite%% loop and freezes the robot.`,
      blanks: {
        kind: {
          options: ['for', 'while', 'do-while', 'if'],
          correct:  'for',
        },
        infinite: {
          options: ['infinite', 'empty', 'nested', 'broken'],
          correct:  'infinite',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:
        'for loops are used when you know the count. ' +
        'A loop that never stops is called infinite.',
      explanation:
        'Use a for loop when the number of iterations is known in advance (drive 5 steps, ' +
        'scan 10 positions). Use a while loop when you\'re waiting for a condition ' +
        '(sensor triggers, time limit, button press). An infinite loop hangs the program — ' +
        'always make sure the while condition can eventually become false.',
    },

    // ── 8. Fill-Blanks — Knowledge Check B ───────────────────────────────────
    {
      id:    'p6-ex-8',
      title: 'Knowledge Check: FTC Loop',
      kind:  'fill-blanks',
      description:
        'Check your understanding of how loops work inside an FTC OpMode.',
      codeTemplate:
`// In a TeleOp OpMode, loop() is called
// approximately %%BLANK_freq%% per second by the SDK.

// A while loop stops executing when its
// condition evaluates to %%BLANK_stop%%.

// In a LinearOpMode, the main drive loop looks like:
while (opModeIsActive()) {
    // update motors, read sensors, etc.
}`,
      blanks: {
        freq: {
          options: ['50 times', '1 time', '1000 times', '5 times'],
          correct:  '50 times',
        },
        stop: {
          options: ['false', 'true', 'null', 'zero'],
          correct:  'false',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:
        'The FTC SDK targets ~50 Hz for the control loop. ' +
        'A loop stops when its boolean condition is false.',
      explanation:
        'The FTC SDK calls loop() roughly 50 times per second in iterative OpModes. ' +
        'In LinearOpMode you write the loop yourself: while(opModeIsActive()). ' +
        'When the driver presses STOP, opModeIsActive() returns false and the loop exits cleanly.',
    },

  ],

  // ── Final Quiz ──────────────────────────────────────────────────────────────

  quiz: [
    {
      question: 'What is the purpose of a loop in a robot program?',
      choices: [
        'To store a value that changes over time',
        'To make a one-time decision based on a condition',
        'To repeat a block of code automatically without copy-pasting',
        'To declare a variable with a specific type',
      ],
      correctIndex: 2,
      explanation:
        'A loop repeats a block of code — without it you would have to write the same ' +
        'command many times. Loops are how robots drive for a duration, scan sensors ' +
        'continuously, and process game elements one by one.',
    },
    {
      question:
        'This code runs:\n  int count = 0;\n  for (int i = 0; i < 4; i++) {\n    count++;\n  }\nWhat is the final value of count?',
      choices: ['3', '4', '5', '0'],
      correctIndex: 1,
      explanation:
        'The loop runs with i = 0, 1, 2, 3 (four values where i < 4 is true). ' +
        'Each iteration increments count by 1: 0 → 1 → 2 → 3 → 4. ' +
        'When i reaches 4, the condition (4 < 4) is false and the loop exits.',
    },
    {
      question:
        'You want a robot to keep driving until the distance sensor reads less than 20 cm. ' +
        'Which loop fits best?',
      choices: [
        'A for loop — because you know the exact number of iterations',
        'A while loop — because the stopping point depends on a condition, not a fixed count',
        'An if statement — because it only checks once',
        'A variable — because you need to store the sensor reading',
      ],
      correctIndex: 1,
      explanation:
        'A while loop is ideal when you don\'t know the iteration count in advance and ' +
        'you\'re waiting for an external condition to change (sensor trigger, time limit, ' +
        'button press). A for loop is better when you know the count upfront.',
    },
    {
      question: 'In a FTC TeleOp OpMode, which method is called repeatedly during the match?',
      choices: ['init()', 'start()', 'loop()', 'stop()'],
      correctIndex: 2,
      explanation:
        'loop() is called by the FTC SDK roughly 50 times per second throughout the match. ' +
        'init() runs once during initialization, start() once when START is pressed, ' +
        'and stop() once when STOP is pressed. Your driving and sensor-reading code goes in loop().',
    },
    {
      question: 'What happens if a while loop\'s condition is always true?',
      choices: [
        'The loop runs exactly once then exits',
        'The loop never exits — it becomes an infinite loop and freezes the program',
        'The loop runs exactly 100 times then stops automatically',
        'The program skips the loop and continues',
      ],
      correctIndex: 1,
      explanation:
        'If the condition never becomes false, the loop runs forever — an infinite loop. ' +
        'The program hangs and the robot stops responding to the driver station. ' +
        'Always ensure your while condition can eventually be false, or include a ' +
        'time-based exit like opModeIsActive() which the SDK sets to false on STOP.',
    },
  ],
};
