import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-057 — "State Machines" ───────────────────────────────────────────────
// Lesson P18 in the Advanced Programming series.
// Students learn how to structure complex FTC autonomous behavior using states
// and transitions — enum RobotState, switch(state), and a full simulator.
// 100 XP · State Machine Pro badge · ~20-25 min

export const STUDIO_LESSON_P18: StudioLesson = {
  missionId:  'MSN-057',
  title:      'State Machines',
  subtitle:   'Structure complex robot behavior with states and transitions.',
  xp:         100,
  badge:      'state-machine-pro',
  badgeEmoji: '🔄',
  badgeLabel: 'State Machine Pro',
  passThreshold: 4,

  completionMessage:
    'You\'ve mastered state machines. ' +
    'A state describes what the robot is currently doing; ' +
    'a transition is the condition that moves it to the next state. ' +
    'Java enums define every possible state in one clean list. ' +
    'A switch(state) block maps each enum value to a behavior — ' +
    'readable, debuggable, and easy to extend. ' +
    'In FTC autonomous, DRIVE → INTAKE → SCORE → PARK is the classic four-state pattern. ' +
    'Next up: continue the Advanced Programming track.',

  exercises: [

    // ── 1. Robot-Dashboard — What Is a State? ─────────────────────────────────
    {
      id:    'p18-ex-1',
      title: 'What Is a State?',
      kind:  'robot-dashboard',
      description:
        'A state represents what the robot is currently doing. ' +
        'A well-designed FTC autonomous routine is made up of a small set of clearly named states. ' +
        'Click each state below to see what behavior it represents.',
      code:
`// A four-state autonomous routine:
enum RobotState {
    DRIVE,   // moving to the game element
    INTAKE,  // collecting the game element
    SCORE,   // depositing into the goal
    PARK     // driving to the parking zone
}

RobotState currentState = RobotState.DRIVE;`,
      robotDashboard: {
        variables: [
          { id: 'state',  label: 'currentState',  value: '— select a state below' },
          { id: 'action', label: 'Robot is doing', value: '—' },
        ],
        actions: [
          {
            label:   'DRIVE — moving to game element',
            updates: {
              state:  { op: 'set', value: 'DRIVE' },
              action: { op: 'set', value: 'Running drive motors toward the game element position' },
            },
            explanation:
              'DRIVE is the entry state. The robot runs its motors to approach the game element. ' +
              'When it reaches the target distance, a condition fires and the state changes to INTAKE.',
          },
          {
            label:   'INTAKE — collecting the element',
            updates: {
              state:  { op: 'set', value: 'INTAKE' },
              action: { op: 'set', value: 'Spinning intake rollers to collect the game element' },
            },
            explanation:
              'INTAKE tells the robot to run its collector mechanism. ' +
              'The robot stays in INTAKE until the game element is securely held — ' +
              'then the state changes to SCORE.',
          },
          {
            label:   'SCORE — depositing into goal',
            updates: {
              state:  { op: 'set', value: 'SCORE' },
              action: { op: 'set', value: 'Lifting the arm and depositing element into the goal' },
            },
            explanation:
              'SCORE activates the lift motor and deposit mechanism. ' +
              'Each state\'s behavior is self-contained — the robot only does one thing at a time, ' +
              'which makes debugging much easier.',
          },
          {
            label:   'PARK — driving to parking zone',
            updates: {
              state:  { op: 'set', value: 'PARK' },
              action: { op: 'set', value: 'Driving to the designated parking zone to claim points' },
            },
            explanation:
              'PARK is the final active state. The robot drives to the parking zone. ' +
              'After reaching the zone, the autonomous period ends. ' +
              'Four clear states, each doing exactly one thing — that is the power of state machines.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'Click each state in order — DRIVE, INTAKE, SCORE, PARK. ' +
        'Notice how each one describes a single, focused robot behavior.',
      explanation:
        'A state is what the robot is currently doing. ' +
        'Good states are: short, clearly named, and focused on one behavior. ' +
        'DRIVE, INTAKE, SCORE, and PARK each describe a complete phase of the autonomous routine. ' +
        'The robot is always in exactly one state at any moment.',
    },

    // ── 2. Predict-Value — States and Transitions ──────────────────────────────
    {
      id:    'p18-ex-2',
      title: 'States and Transitions',
      kind:  'predict-value',
      description:
        'A transition is the condition that causes the robot to move from one state to the next. ' +
        'Without transitions, the robot would stay in DRIVE forever. ' +
        'Trace through the logic below and identify the correct transition from DRIVE to INTAKE.',
      predictValue: {
        varName: 'transition: DRIVE → INTAKE',
        steps: [
          {
            code:        'currentState = DRIVE  →  robot is driving toward game element',
            resultValue: 'DRIVE',
          },
          {
            code:        'every loop: check if transition condition is true...',
            resultValue: 'checking',
          },
          {
            code:        'if (distance <= target)  →  close enough to collect!',
            resultValue: 'condition true',
          },
          {
            code:        'transition fires  →  currentState = ???',
            resultValue: 'INTAKE',
          },
        ],
        options: [
          'distance <= target',
          'timer > 5.0',
          'liftEncoder > 2000',
          'colorSensor.red() > 200',
        ],
        correct: 'distance <= target',
      },
      robotBehavior: [
        { kind: 'forward', duration: 800 },
        { kind: 'idle',    duration: 500 },
      ],
      hint:
        'The transition from DRIVE to INTAKE fires when the robot is close enough to pick up the element. ' +
        'Which condition checks distance?',
      explanation:
        'distance <= target is the correct transition. ' +
        'The robot stays in DRIVE while its distance sensor reads greater than the target. ' +
        'The moment distance drops to or below target, the condition becomes true, ' +
        'the transition fires, and currentState becomes INTAKE. ' +
        'Every state change in a state machine is triggered by exactly this kind of condition check.',
    },

    // ── 3. Read-Only — Why Use State Machines? ─────────────────────────────────
    {
      id:    'p18-ex-3',
      title: 'Why Use State Machines?',
      kind:  'read-only',
      description:
        'Without a state machine, autonomous code becomes a wall of nested if-else statements ' +
        'that is nearly impossible to debug. ' +
        'Compare the two approaches below.',
      code:
`// ❌ Without a state machine — tangled nested conditions:
if (driving) {
    if (distanceSensor.getDistance() <= 30) {
        driving = false;
        intaking = true;
        if (intaking) {
            if (clawClosed) {
                intaking = false;
                scoring = true;
                // ... keeps growing, deeply nested
            }
        }
    }
}

// ✅ With a state machine — clean and readable:
switch (state) {
    case DRIVE:
        driveToPiece();
        if (distance <= target) state = RobotState.INTAKE;
        break;
    case INTAKE:
        collectPiece();
        if (clawClosed)         state = RobotState.SCORE;
        break;
    case SCORE:
        depositPiece();
        if (liftAtTop)          state = RobotState.PARK;
        break;
    case PARK:
        driveToZone();
        break;
}`,
      highlightLines: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31],
      robotBehavior: [
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
      ],
      explanation:
        'The nested version adds a new boolean variable for every phase — ' +
        'driving, intaking, scoring, parking — and they all interact. ' +
        'One bug anywhere can cascade through the whole routine. ' +
        'The state machine version has one variable (state) and one place per state to make changes. ' +
        'Adding a fifth state means adding one new case — nothing else changes.',
    },

    // ── 4. Variable-Match — Java Enums for Robot States ────────────────────────
    {
      id:    'p18-ex-4',
      title: 'Java Enums for Robot States',
      kind:  'variable-match',
      description:
        'A Java enum defines all the possible states of the robot in one declaration. ' +
        'Match each RobotState enum constant to the behavior it represents.',
      code:
`enum RobotState {
    DRIVE,
    INTAKE,
    SCORE,
    PARK
}`,
      variableMatch: {
        pairs: [
          { varId: 'state-drive',  varName: 'DRIVE',  valueId: 'val-drive'  },
          { varId: 'state-intake', varName: 'INTAKE', valueId: 'val-intake' },
          { varId: 'state-score',  varName: 'SCORE',  valueId: 'val-score'  },
          { varId: 'state-park',   varName: 'PARK',   valueId: 'val-park'   },
        ],
        values: [
          { id: 'val-drive',  display: '🚗 Moving toward game element' },
          { id: 'val-intake', display: '🤏 Collecting game element'    },
          { id: 'val-score',  display: '🏆 Depositing into goal'       },
          { id: 'val-park',   display: '🅿️ Driving to parking zone'    },
        ],
      },
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Think about what each word means for an FTC robot — ' +
        'DRIVE moves, INTAKE collects, SCORE deposits, PARK finishes.',
      explanation:
        'enum RobotState { DRIVE, INTAKE, SCORE, PARK } creates a named type with exactly four valid values. ' +
        'You can only assign these four constants — the compiler rejects anything else. ' +
        'This prevents typos (no "DRVE" bugs) and makes every valid state visible in one place. ' +
        'In FTC, the convention is SCREAMING_SNAKE_CASE for enum constants.',
    },

    // ── 5. Variable-Box — State Machine Simulator ──────────────────────────────
    {
      id:    'p18-ex-5',
      title: '⭐ State Machine Simulator',
      kind:  'variable-box',
      description:
        'Watch the full autonomous routine execute one state at a time. ' +
        'Press each step to advance the state machine from START through COMPLETE. ' +
        'Track the current state, what the robot is doing, and what triggers the next transition.',
      code:
`RobotState state = RobotState.DRIVE;

while (opModeIsActive()) {
    switch (state) {
        case DRIVE:
            driveToPiece();
            if (distance <= 30)    state = RobotState.INTAKE;
            break;
        case INTAKE:
            collectPiece();
            if (clawClosed)        state = RobotState.SCORE;
            break;
        case SCORE:
            depositPiece();
            if (liftAtTop)         state = RobotState.PARK;
            break;
        case PARK:
            driveToZone();
            // autonomous ends
            break;
    }
}`,
      variableBox: {
        variables: [
          { id: 'state',      name: 'currentState',       value: 'START' },
          { id: 'action',     name: 'Robot is doing',     value: '—'     },
          { id: 'transition', name: 'Next transition',    value: '—'     },
        ],
        actions: [
          {
            label:   'Enter DRIVE state',
            updates: {
              state:      { op: 'set', value: 'DRIVE'                           },
              action:     { op: 'set', value: 'driveToPiece() — running motors toward element' },
              transition: { op: 'set', value: 'distance <= 30  →  switch to INTAKE' },
            },
            explanation:
              'State machine starts in DRIVE. ' +
              'driveToPiece() runs every loop iteration until distance drops to 30 cm or less. ' +
              'The robot does exactly one thing: move toward the element.',
          },
          {
            label:   'Transition: DRIVE → INTAKE',
            updates: {
              state:      { op: 'set', value: 'INTAKE'                              },
              action:     { op: 'set', value: 'collectPiece() — spinning intake rollers'       },
              transition: { op: 'set', value: 'clawClosed == true  →  switch to SCORE' },
            },
            explanation:
              'distance <= 30 became true — the transition fired. ' +
              'state is now INTAKE. collectPiece() runs the intake mechanism. ' +
              'The robot waits until clawClosed is true before moving on.',
          },
          {
            label:   'Transition: INTAKE → SCORE',
            updates: {
              state:      { op: 'set', value: 'SCORE'                               },
              action:     { op: 'set', value: 'depositPiece() — raising lift, opening claw'    },
              transition: { op: 'set', value: 'liftAtTop == true   →  switch to PARK' },
            },
            explanation:
              'clawClosed became true — the element is secure. ' +
              'state is now SCORE. The lift motor raises the arm to the goal height. ' +
              'When liftAtTop is true, the claw opens and the next transition fires.',
          },
          {
            label:   'Transition: SCORE → PARK',
            updates: {
              state:      { op: 'set', value: 'PARK'                               },
              action:     { op: 'set', value: 'driveToZone() — navigating to parking zone'    },
              transition: { op: 'set', value: '(autonomous period ends in parking zone)' },
            },
            explanation:
              'liftAtTop became true — scoring is done. ' +
              'state is now PARK. driveToZone() navigates to the parking area. ' +
              'There is no further transition; when the timer runs out, autonomous ends.',
          },
          {
            label:   'PARK complete — routine finished',
            updates: {
              state:      { op: 'set', value: '✅ COMPLETE'                },
              action:     { op: 'set', value: 'Robot is parked — all states executed' },
              transition: { op: 'set', value: '(no further transitions)'              },
            },
            explanation:
              'The full routine — DRIVE → INTAKE → SCORE → PARK — executed in exactly four states. ' +
              'Each state had one job and one exit condition. ' +
              'To add a second scoring cycle, insert two new states between SCORE and PARK. ' +
              'Nothing else needs to change.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',     duration: 600 },
        { kind: 'idle',        duration: 300 },
        { kind: 'forward',     duration: 600 },
        { kind: 'idle',        duration: 300 },
        { kind: 'strafe-left', duration: 500 },
        { kind: 'idle',        duration: 300 },
      ],
      hint:
        'Click through all five steps in order. ' +
        'Notice how the state name, robot action, and next transition all change together at each step.',
      explanation:
        'The state machine ran through five transitions in sequence. ' +
        'At each step, exactly one case in the switch statement executed. ' +
        'The transition condition for each state checked a single boolean or comparison. ' +
        'This structure works for 4 states or 40 — you just add more case blocks.',
    },

    // ── 6. Mission-Sequence — Build the Robot Sequence ─────────────────────────
    {
      id:    'p18-ex-6',
      title: 'Build the Robot Sequence',
      kind:  'mission-sequence',
      description:
        'The robot must drive to a game element, collect it, score it, and then park. ' +
        'Answer two questions to wire up the state machine.',
      missionSequence: {
        introMessage:
          '> Loading autonomous task...\n' +
          '> Mission: collect and score one game element, then park.\n' +
          '> Define state machine sequence.',
        steps: [
          {
            id:             'seq-order',
            consoleMessage: '> Selecting state execution order...',
            question:
              'Which state sequence correctly models: drive to element, collect it, score it, then park?',
            choices: [
              'DRIVE → INTAKE → SCORE → PARK',
              'INTAKE → DRIVE → PARK → SCORE',
              'SCORE → DRIVE → INTAKE → PARK',
              'DRIVE → SCORE → INTAKE → PARK',
            ],
            correct:     'DRIVE → INTAKE → SCORE → PARK',
            explanation:
              'DRIVE → INTAKE → SCORE → PARK follows the physical order of the task. ' +
              'You must reach the element before collecting it (DRIVE first), ' +
              'collect before scoring (INTAKE before SCORE), ' +
              'and score before parking (SCORE before PARK). ' +
              'Order matters — states must match the real-world sequence of robot actions.',
          },
          {
            id:             'seq-transition',
            consoleMessage: '> Configuring INTAKE → SCORE transition...',
            question:
              'What is the best transition condition to move from INTAKE to SCORE?',
            choices: [
              'timer > 10.0',
              'clawClosed && gameElementDetected',
              'leftMotor.isBusy()',
              'encoderTicks > 5000',
            ],
            correct:     'clawClosed && gameElementDetected',
            explanation:
              'clawClosed && gameElementDetected confirms the robot actually has the element. ' +
              'Using a timer (timer > 10.0) is risky — the element might not be collected yet. ' +
              'leftMotor.isBusy() checks the wrong mechanism. ' +
              'A good transition condition verifies the previous state\'s goal was achieved ' +
              'before entering the next state.',
          },
        ],
        successMessage:
          '> ✅ State machine configured successfully!\n' +
          '> Sequence: DRIVE → INTAKE → SCORE → PARK\n' +
          '> INTAKE → SCORE transition: clawClosed && gameElementDetected\n' +
          '> Ready to run autonomous routine.',
      },
      robotBehavior: [
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'Think about what physically needs to happen before each state can start.',
      explanation:
        'Two key lessons: ' +
        '(1) State order must match the real-world task sequence — DRIVE before INTAKE, INTAKE before SCORE. ' +
        '(2) Transitions should verify completion, not just time out. ' +
        'Sensor-based transitions (clawClosed, distanceSensor) are more reliable than timers ' +
        'because they confirm the actual robot condition.',
    },

    // ── 7. Fill-Blanks — FTC Code Challenge ────────────────────────────────────
    {
      id:    'p18-ex-7',
      title: '⭐ FTC Code Challenge',
      kind:  'fill-blanks',
      description:
        'Complete the state machine code below. ' +
        'Choose the correct initial state and the correct state to transition to after SCORE.',
      codeTemplate:
`enum RobotState { DRIVE, INTAKE, SCORE, PARK }

// Robot starts at the beginning of the autonomous routine:
RobotState state = RobotState.%%BLANK_initial%%;

switch (state) {
    case DRIVE:
        driveToPiece();
        if (distance <= 30) state = RobotState.INTAKE;
        break;
    case INTAKE:
        collectPiece();
        if (clawClosed) state = RobotState.SCORE;
        break;
    case SCORE:
        depositPiece();
        if (liftAtTop) state = RobotState.%%BLANK_after_score%%;
        break;
    case PARK:
        driveToZone();
        break;
}`,
      blanks: {
        initial: {
          options: ['DRIVE', 'PARK', 'INTAKE', 'SCORE'],
          correct: 'DRIVE',
        },
        after_score: {
          options: ['PARK', 'DRIVE', 'INTAKE', 'SCORE'],
          correct: 'PARK',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'The robot starts at the very first task — and after scoring, it needs to claim parking points.',
      explanation:
        'RobotState.DRIVE is the correct initial state — ' +
        'the robot must drive to the element before it can do anything else. ' +
        'After SCORE, the robot transitions to PARK to claim the end-game parking bonus. ' +
        'These two choices determine the entry point and the exit path of the routine. ' +
        'Getting them backwards would send the robot to the wrong location at the worst time.',
    },

  ],

  quiz: [

    // Q1 — What is a state?
    {
      question: 'In an FTC state machine, what does a "state" represent?',
      choices: [
        'A Java variable that stores a number',
        'What the robot is currently doing',
        'The speed of the drive motors',
        'A sensor reading from the field',
      ],
      correctIndex: 1,
      explanation:
        'A state represents what the robot is currently doing — its current behavior or mode. ' +
        'Examples: DRIVE (moving to element), INTAKE (collecting), SCORE (depositing), PARK (end position). ' +
        'At any moment during autonomous, the robot is in exactly one state.',
    },

    // Q2 — What is a transition?
    {
      question: 'What is a "transition" in a state machine?',
      choices: [
        'A Java method that returns void',
        'The color of an LED on the robot',
        'A condition that moves the robot from one state to the next',
        'The maximum speed of the drive motors',
      ],
      correctIndex: 2,
      explanation:
        'A transition is a condition — usually a sensor check or boolean — that, when true, ' +
        'causes the robot to leave the current state and enter the next one. ' +
        'Example: if (distance <= 30) state = RobotState.INTAKE; ' +
        'When this line is true, the robot stops driving and starts intaking.',
    },

    // Q3 — Why are state machines useful?
    {
      question: 'Why are state machines useful in FTC autonomous programming?',
      choices: [
        'They make the robot run faster',
        'They reduce the need for sensors',
        'They make complex behavior organized, readable, and easy to debug',
        'They automatically connect to the Driver Station',
      ],
      correctIndex: 2,
      explanation:
        'State machines replace deeply nested if-else chains with a clean switch(state) structure. ' +
        'Each case handles one behavior. Adding or removing a phase means adding or removing one case — ' +
        'nothing else changes. When something goes wrong, you know exactly which state failed ' +
        'and what condition it was waiting for.',
    },

    // Q4 — What does the enum represent?
    {
      question: 'What does "enum RobotState { DRIVE, INTAKE, SCORE, PARK }" represent?',
      choices: [
        'A list of motor power values',
        'All the possible states the robot can be in',
        'An array of sensor readings',
        'The order of OpMode methods to call',
      ],
      correctIndex: 1,
      explanation:
        'The enum defines every valid state the robot can be in — nothing more, nothing less. ' +
        'You cannot assign a state that is not in the enum (the compiler prevents it). ' +
        'Each constant is a named value: RobotState.DRIVE, RobotState.INTAKE, etc. ' +
        'The enum makes all possible states visible in one line of code.',
    },

    // Q5 — Correct sequence
    {
      question:
        'An FTC autonomous routine must drive to a game element, collect it, score it, and then park. ' +
        'Which state sequence is correct?',
      choices: [
        'INTAKE → DRIVE → SCORE → PARK',
        'DRIVE → SCORE → INTAKE → PARK',
        'DRIVE → INTAKE → SCORE → PARK',
        'PARK → DRIVE → INTAKE → SCORE',
      ],
      correctIndex: 2,
      explanation:
        'DRIVE → INTAKE → SCORE → PARK matches the physical task order. ' +
        'The robot must reach the element (DRIVE) before collecting it (INTAKE). ' +
        'It must have the element (INTAKE) before scoring it (SCORE). ' +
        'It scores before going to the parking zone (PARK). ' +
        'State sequence in code must mirror state sequence in reality.',
    },

  ],
};
