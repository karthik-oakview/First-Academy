import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-010 — "Decisions: Teaching Robots to Make Choices" ──────────────────
// Lesson P4 in the Programming series.
// Teaches if/else statements: evaluating conditions, predicting branches,
// building simple decision logic, and wiring real FTC sensors to robot behavior.
// 100 XP · Logic Builder badge · ~20-25 min

export const STUDIO_LESSON_P4: StudioLesson = {
  missionId:  'MSN-010',
  title:      'Decisions: Teaching Robots to Make Choices',
  subtitle:   'If/else logic, branch prediction, and live sensor decisions.',
  xp:         100,
  badge:      'logic-builder',
  badgeEmoji: '🎯',
  badgeLabel: 'Logic Builder',
  passThreshold: 4,

  completionMessage:
    'You understand decisions — the power behind every smart robot program. ' +
    'You can read an if/else statement, predict which branch runs, build your own ' +
    'condition, and connect real FTC sensors to robot behavior. ' +
    'This is how robots stop at walls, turn for colors, and react to the world.',

  // ── Exercises ──────────────────────────────────────────────────────────────

  exercises: [

    // ── 1. Read-Only — What Is a Decision? ───────────────────────────────────
    {
      id:    'p4-ex-1',
      title: 'What Is a Decision?',
      kind:  'read-only',
      description:
        'Programs can make decisions by checking conditions. ' +
        'When the condition is TRUE the robot takes one path; when FALSE it takes another. ' +
        'This is called an if/else statement.',
      code:
`// Real-life decision:
//
//   Is the battery low?
//         │
//      Yes │ No
//         ↓   ↓
//   Stop    Continue
//   Robot   Driving
//
// In Java, we write it like this:

if (batteryVolts < 12.0) {
    stopRobot();        // ← TRUE branch: battery is low
} else {
    continueDriving();  // ← FALSE branch: battery is fine
}

// The robot does NOT guess.
// It checks the condition and follows the rule — every time.`,
      highlightLines: [12, 13, 14, 15],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'This is the key insight: a robot is not intelligent. It simply evaluates ' +
        'the condition (is batteryVolts < 12.0 true or false?) and runs exactly ' +
        'one branch. The programmer writes both branches in advance.',
    },

    // ── 2. Fill-Blanks — Everyday Decisions ──────────────────────────────────
    {
      id:    'p4-ex-2',
      title: 'Everyday Decisions',
      kind:  'fill-blanks',
      description:
        'If/else decisions happen in real life too. Choose the correct outcome for each scenario.',
      codeTemplate:
`// Scenario 1: Is it raining?
if (isRaining == true)
    action = %%BLANK_rain%%;
else
    action = "Wear sunglasses";

// Scenario 2: Is the robot battery low?
if (batteryVolts < 12.0)
    action = %%BLANK_battery%%;
else
    action = "Continue driving";`,
      blanks: {
        rain: {
          options: [
            '"Take an umbrella"',
            '"Wear sunglasses"',
            '"Go swimming"',
            '"Stay inside"',
          ],
          correct: '"Take an umbrella"',
        },
        battery: {
          options: [
            '"Stop robot"',
            '"Continue driving"',
            '"Drive faster"',
            '"Ignore warning"',
          ],
          correct: '"Stop robot"',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:
        'When a condition is TRUE the code inside the if block runs. ' +
        'Raining → umbrella. Low battery → stop.',
      explanation:
        'IF the condition evaluates to true, the if-branch runs and the else-branch is skipped. ' +
        'IF the condition is false, the if-branch is skipped and the else-branch runs. ' +
        'Only one branch ever executes per decision.',
    },

    // ── 3. If-Simulator — FTC Robot Decisions ────────────────────────────────
    {
      id:    'p4-ex-3',
      title: 'FTC Robot Decisions',
      kind:  'if-simulator',
      description:
        'This FTC robot reads two sensors. Drag each slider to change the reading ' +
        'and watch which branch the robot takes in real time.',
      ifSimulator: {
        sensors: [
          {
            id:    'battery',
            label: 'Battery Voltage',
            value: 13.2,
            min:   10.0,
            max:   15.0,
            step:  0.1,
            unit:  'V',
          },
          {
            id:    'distance',
            label: 'Distance Sensor',
            value: 28,
            min:   0,
            max:   60,
            step:  1,
            unit:  'cm',
          },
        ],
        rules: [
          {
            id:          'battery-check',
            label:       'Battery Check',
            sensorId:    'battery',
            condition:   'batteryVolts < 12.0',
            operator:    '<',
            threshold:   12.0,
            trueAction:  'Stop Robot',
            falseAction: 'Continue Driving',
          },
          {
            id:          'obstacle-check',
            label:       'Obstacle Check',
            sensorId:    'distance',
            condition:   'distanceCM < 20',
            operator:    '<',
            threshold:   20,
            trueAction:  'Stop Motor',
            falseAction: 'Full Speed Ahead',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 600 },
        { kind: 'idle',      duration: 400 },
        { kind: 'forward',   duration: 600 },
      ],
      hint:
        'Drag the Battery slider below 12 V to trigger the battery check. ' +
        'Drag the Distance slider below 20 cm to trigger the obstacle check.',
      explanation:
        'Both sensors evaluate independently. The battery check and the obstacle check ' +
        'each have their own if/else. In a real OpMode, every sensor is checked every loop — ' +
        'the robot re-evaluates all conditions dozens of times per second.',
    },

    // ── 4. If-Branch — Which Branch Runs? #1 (motorPower) ────────────────────
    {
      id:    'p4-ex-4',
      title: 'Which Branch Runs? — Motor Power',
      kind:  'if-branch',
      description:
        'Trace through the code and decide which branch will execute.',
      ifBranch: {
        code:
`double motorPower = 0.8;

if (motorPower > 0.5) {
    telemetry.addData("Speed", "High Speed");
} else {
    telemetry.addData("Speed", "Low Speed");
}`,
        question: 'motorPower is 0.8. What will the robot display?',
        options:  ['High Speed', 'Low Speed'],
        correct:  'High Speed',
        trueBranchLines:  [3, 4, 5],
        falseBranchLines: [5, 6, 7],
      },
      robotBehavior: [{ kind: 'forward', duration: 800 }],
      hint:    'Is 0.8 greater than 0.5? If yes, the true branch runs.',
      explanation:
        'motorPower (0.8) > 0.5 is TRUE, so the if-branch runs and prints "High Speed". ' +
        'The else-branch is completely skipped — the robot never even looks at it.',
    },

    // ── 5. If-Branch — Which Branch Runs? #2 (distance sensor) ───────────────
    {
      id:    'p4-ex-5',
      title: 'Which Branch Runs? — Distance Sensor',
      kind:  'if-branch',
      description:
        'The distance sensor reports 10 cm. Trace the code and choose the correct action.',
      ifBranch: {
        code:
`int distanceCM = 10;

if (distanceCM < 20) {
    motor.setPower(0.0);   // Stop — obstacle nearby
} else {
    motor.setPower(1.0);   // Full speed ahead
}`,
        question: 'The distance sensor reads 10 cm. What does the robot do?',
        options:  ['Stop — obstacle nearby', 'Full speed ahead'],
        correct:  'Stop — obstacle nearby',
        trueBranchLines:  [3, 4, 5],
        falseBranchLines: [5, 6, 7],
      },
      robotBehavior: [{ kind: 'idle', duration: 600 }],
      hint:    'Is 10 less than 20? If yes, the robot stops.',
      explanation:
        'distanceCM (10) < 20 is TRUE, so the robot stops. This is exactly how ' +
        'collision-avoidance works in a real FTC autonomous program. ' +
        'When the distance clears 20 cm, the condition becomes false and the robot drives again.',
    },

    // ── 6. Fill-Blanks — Build Your Own If Statement ──────────────────────────
    {
      id:    'p4-ex-6',
      title: 'Build Your Own If Statement',
      kind:  'fill-blanks',
      description:
        'Complete the if/else statements by choosing the correct condition for each rule.',
      codeTemplate:
`// Rule 1: Drive forward only when battery is healthy
if (%%BLANK_cond1%%)
    motor.setPower(1.0);   // Drive forward
else
    motor.setPower(0.0);   // Stop

// Rule 2: Turn left when color sensor sees red
if (%%BLANK_cond2%%)
    turnLeft();
else
    turnRight();`,
      blanks: {
        cond1: {
          options: [
            'batteryVolts > 12.0',
            'batteryVolts < 12.0',
            'batteryVolts == 12.0',
            'batteryVolts != 12.0',
          ],
          correct: 'batteryVolts > 12.0',
        },
        cond2: {
          options: [
            'colorSensor == "Red"',
            'colorSensor == "Blue"',
            'colorSensor != "Red"',
            'colorSensor > "Red"',
          ],
          correct: 'colorSensor == "Red"',
        },
      },
      robotBehavior: [
        { kind: 'forward',    duration: 600 },
        { kind: 'turn-left',  duration: 600 },
        { kind: 'idle',       duration: 400 },
      ],
      hint:
        'For Rule 1, a healthy battery voltage is above 12 V. ' +
        'For Rule 2, == checks equality — the sensor must equal "Red" exactly.',
      explanation:
        'Choosing the right operator is the key skill. > means "greater than", < means ' +
        '"less than", and == means "exactly equal to". ' +
        'In FTC, color sensor comparison always uses == with a quoted String like "Red".',
    },

    // ── 7. Fill-Blanks — Knowledge Check A ───────────────────────────────────
    {
      id:    'p4-ex-7',
      title: 'Knowledge Check: False Conditions',
      kind:  'fill-blanks',
      description:
        'Two quick checks on how if/else execution works.',
      codeTemplate:
`// Q1: What happens when an if condition is false?
//
if (condition == false)
    // The if-block is %%BLANK_skip%%
    runElseBranch();

// Q2: How many branches can run for one if/else?
//
// Answer: exactly %%BLANK_count%% branch runs each time.`,
      blanks: {
        skip: {
          options: [
            'skipped entirely',
            'run anyway',
            'run after the else',
            'repeated twice',
          ],
          correct: 'skipped entirely',
        },
        count: {
          options: ['one', 'two', 'zero', 'all'],
          correct: 'one',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:
        'When the condition is false the if-block never runs. ' +
        'For any single if/else only one of the two branches executes.',
      explanation:
        'When the condition is FALSE, the entire if-block is skipped — not slowed down, ' +
        'not partially run, but completely skipped. And for every if/else exactly one ' +
        'branch runs: either the if-branch or the else-branch, never both.',
    },

    // ── 8. Fill-Blanks — Knowledge Check B ───────────────────────────────────
    {
      id:    'p4-ex-8',
      title: 'Knowledge Check: Robot Intelligence',
      kind:  'fill-blanks',
      description:
        'One final check on how robot decision-making actually works.',
      codeTemplate:
`// Does the robot "think" or "guess" when it makes a decision?
//
// No — the robot %%BLANK_think%% the condition.
// It does not think, guess, or learn.
//
// An if/else statement is simply a rule:
// IF the condition is %%BLANK_true%%, run this block.
// OTHERWISE, run the other block.`,
      blanks: {
        think: {
          options: ['evaluates', 'guesses', 'learns', 'memorizes'],
          correct: 'evaluates',
        },
        true: {
          options: ['true', 'false', 'null', 'random'],
          correct: 'true',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'A robot follows rules — it evaluates (checks) conditions precisely.',
      explanation:
        'The robot evaluates the condition — it checks whether it is true or false — ' +
        'then follows the matching branch. There is no guessing, learning, or randomness. ' +
        'This is why FTC robots are predictable: same inputs always produce same outputs.',
    },

  ],

  // ── Final Quiz ──────────────────────────────────────────────────────────────

  quiz: [
    {
      question: 'What does an if statement do?',
      choices: [
        'Repeats a block of code a fixed number of times',
        'Checks a condition and runs one block of code if it is true',
        'Stores a value under a name',
        'Moves the robot forward one step',
      ],
      correctIndex: 1,
      explanation:
        'An if statement evaluates a condition. If the condition is TRUE, the if-block runs. ' +
        'If the condition is FALSE, the if-block is skipped (and the else-block runs if one exists). ' +
        'It is not a loop, not a variable, and not a movement command.',
    },
    {
      question:
        'A robot program contains:\n  batteryVolts = 11.5;\n  if (batteryVolts < 12.0) { stopRobot(); }\n  else { continueDriving(); }\nWhat happens?',
      choices: [
        'Both stopRobot() and continueDriving() are called',
        'Neither branch runs because 11.5 is close to 12',
        'stopRobot() runs because 11.5 < 12.0 is true',
        'continueDriving() runs because the battery still has charge',
      ],
      correctIndex: 2,
      explanation:
        '11.5 < 12.0 is TRUE, so the if-branch (stopRobot) executes and the else-branch is skipped. ' +
        'The robot does not reason about "still having charge" — it only checks the condition as written.',
    },
    {
      question: 'Which operator checks whether two values are exactly equal?',
      choices: ['=', '>', '==', '!='],
      correctIndex: 2,
      explanation:
        'In Java (and most languages) = is the assignment operator (sets a value) while ' +
        '== is the equality operator (compares two values). ' +
        'So colorSensor == "Red" asks "is the sensor reading exactly Red?" whereas ' +
        'colorSensor = "Red" would overwrite the variable.',
    },
    {
      question:
        'An FTC robot uses this code:\n  if (distanceCM < 30) { motor.setPower(0.0); }\n  else { motor.setPower(1.0); }\nThe distance sensor reads 45 cm. What does the robot do?',
      choices: [
        'Sets motor power to 0.0 — obstacle nearby',
        'Sets motor power to 1.0 — path is clear',
        'Sets motor power to both 0.0 and 1.0',
        'Crashes because 45 > 30',
      ],
      correctIndex: 1,
      explanation:
        '45 < 30 is FALSE, so the if-branch is skipped and the else-branch runs: ' +
        'motor.setPower(1.0). The robot drives at full speed because the path is clear. ' +
        'The robot cannot crash from a false condition — that would make if/else useless.',
    },
    {
      question: 'How does a robot "decide" which branch of an if/else to run?',
      choices: [
        'It guesses based on what worked last time',
        'It evaluates the condition to see if it is true or false',
        'It runs the if-branch first, then the else-branch',
        'It asks the driver which branch to take',
      ],
      correctIndex: 1,
      explanation:
        'The robot evaluates the condition — a comparison like batteryVolts < 12 — and gets ' +
        'either true or false. If true: if-branch. If false: else-branch. ' +
        'There is no guessing, learning, memory, or driver input involved in this decision.',
    },
  ],
};
