import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-022 — "Build Your First Autonomous Program" ─────────────────────────
// Lesson P16 in the Programming series.
// Students learn how autonomous OpModes differ from TeleOp, read a real
// autonomous program, arrange a routine in order, build code from blocks,
// then execute a full Score and Park mission challenge.
// 200 XP · Autonomous Engineer badge · ~25-30 min

export const STUDIO_LESSON_P16: StudioLesson = {
  missionId:  'MSN-022',
  title:      'Build Your First Autonomous Program',
  subtitle:   'Write pre-programmed instructions that run without any driver input.',
  xp:         200,
  badge:      'autonomous-engineer',
  badgeEmoji: '🚀',
  badgeLabel: 'Autonomous Engineer',
  passThreshold: 4,

  completionMessage:
    'You\'ve built your first autonomous program. ' +
    'An Autonomous OpMode uses @Autonomous, LinearOpMode, waitForStart(), timed motor commands, ' +
    'sleep(), and servo calls — all executing in sequence without any driver. ' +
    'Real FTC autonomous routines add sensors, encoders, and vision systems to make ' +
    'smarter decisions, but every one of them starts with this exact foundation. ' +
    'Next up: the Programming Academy Final Challenge.',

  exercises: [

    // ── 1. Read-Only — TeleOp vs Autonomous ──────────────────────────────────
    {
      id:    'p16-ex-1',
      title: 'TeleOp vs Autonomous',
      kind:  'read-only',
      description:
        'In FTC, every match has two phases. ' +
        'The first 30 seconds are Autonomous — drivers cannot touch the controls. ' +
        'The remaining 2 minutes are Driver-Controlled (TeleOp). ' +
        'These two phases require completely different OpMode structures.',
      code:
`// ── TeleOp OpMode ──────────────────────────────────────────────────────────
@TeleOp(name = "Driver Control")
public class DriverControl extends LinearOpMode {
    public void runOpMode() {
        waitForStart();
        while (opModeIsActive()) {           // loop runs every tick
            leftMotor.setPower(-gamepad1.left_stick_y);   // driver input
            rightMotor.setPower(-gamepad1.right_stick_y); // driver input
        }
    }
}

// ── Autonomous OpMode ───────────────────────────────────────────────────────
@Autonomous(name = "Auto")
public class BasicAuto extends LinearOpMode {
    public void runOpMode() {
        waitForStart();
        leftMotor.setPower(0.5);   // no driver needed
        rightMotor.setPower(0.5);
        sleep(1000);               // drive for 1 second
        leftMotor.setPower(0);
        rightMotor.setPower(0);
    }
}`,
      highlightLines: [2, 12, 17, 18, 19, 20, 21, 22],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 800 },
        { kind: 'idle',    duration: 400 },
      ],
      explanation:
        'TeleOp uses @TeleOp + while(opModeIsActive()) + gamepad input. ' +
        'Autonomous uses @Autonomous + a straight sequence of commands + sleep() for timing. ' +
        'No while loop, no gamepad — just instructions executed one after another, top to bottom. ' +
        'The robot runs each line and moves to the next automatically.',
    },

    // ── 2. Variable-Match — Sort the Actions ─────────────────────────────────
    {
      id:    'p16-ex-2',
      title: 'Sort the Actions',
      kind:  'variable-match',
      description:
        'Each robot action belongs to either TeleOp (driver-controlled) or Autonomous (pre-programmed). ' +
        'Match each action to the correct mode.',
      variableMatch: {
        pairs: [
          { varId: 'act-joystick', varName: 'Driver pushes the left joystick forward',       valueId: 'mode-teleop-1'  },
          { varId: 'act-drive',    varName: 'Robot drives exactly 24 inches automatically',   valueId: 'mode-auto-1'   },
          { varId: 'act-button',   varName: 'Driver presses A to open the claw',              valueId: 'mode-teleop-2' },
          { varId: 'act-park',     varName: 'Robot navigates to the parking zone on its own', valueId: 'mode-auto-2'   },
        ],
        values: [
          { id: 'mode-teleop-1', display: '🕹️ TeleOp — live driver input'       },
          { id: 'mode-auto-1',   display: '🤖 Autonomous — pre-programmed'       },
          { id: 'mode-teleop-2', display: '🕹️ TeleOp — button triggers action'  },
          { id: 'mode-auto-2',   display: '🤖 Autonomous — no driver required'   },
        ],
      },
      robotBehavior: [
        { kind: 'idle',      duration: 400 },
        { kind: 'forward',   duration: 600 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'idle',      duration: 300 },
      ],
      hint:
        'TeleOp requires a human to push a button or joystick right now. ' +
        'Autonomous actions happen automatically — the robot was already told what to do before the match.',
      explanation:
        'Joystick input and button presses are always TeleOp — they require a driver reacting live. ' +
        'Driving a fixed distance and navigating to a parking zone are Autonomous — ' +
        'the robot follows pre-written instructions with no human input during execution.',
    },

    // ── 3. Java-Anatomy — Read the Autonomous Program ────────────────────────
    {
      id:    'p16-ex-3',
      title: 'Read the Autonomous Program',
      kind:  'java-anatomy',
      description:
        'Here is a complete FTC autonomous OpMode. ' +
        'Click each colour-coded section to understand what it does.',
      javaAnatomy: {
        fullStatement:
          `@Autonomous(name="Auto") → waitForStart() → setPower(0.5) → sleep(1000) → setPower(0)`,
        parts: [
          {
            id:         'p16-annotation',
            code:       '@Autonomous(name="Auto")',
            colorClass: 'text-amber-400',
            label:      'Annotation',
            explanation:
              '@Autonomous registers this class as an Autonomous OpMode in the FTC Driver Station. ' +
              'The name="Auto" parameter sets the display name you select before the match. ' +
              'Without @Autonomous, the Driver Station won\'t list this OpMode in the Autonomous slot — ' +
              'it works just like @TeleOp but for the pre-match autonomous period.',
          },
          {
            id:         'p16-waitforstart',
            code:       'waitForStart()',
            colorClass: 'text-sky-400',
            label:      'waitForStart()',
            explanation:
              'waitForStart() pauses the program at this line until the Driver Station presses START. ' +
              'Every FTC OpMode — TeleOp or Autonomous — must call waitForStart() before doing anything with hardware. ' +
              'Without it, the robot would immediately start moving during setup, which is illegal and dangerous. ' +
              'After START is pressed, execution resumes at the very next line.',
          },
          {
            id:         'p16-setpower',
            code:       'setPower(0.5)',
            colorClass: 'text-emerald-400',
            label:      'Motor Command',
            explanation:
              'leftMotor.setPower(0.5) and rightMotor.setPower(0.5) start both drive motors at 50% power. ' +
              'In TeleOp you read a joystick value every tick. ' +
              'In Autonomous you write the power value directly into the code. ' +
              'The robot will run at exactly that power until you call setPower() again or sleep() finishes.',
          },
          {
            id:         'p16-sleep',
            code:       'sleep(1000)',
            colorClass: 'text-violet-400',
            label:      'sleep()',
            explanation:
              'sleep(1000) pauses execution for 1000 milliseconds (1 second) without stopping the motors. ' +
              'This is how Autonomous programs control distance: run the motors at a set power, ' +
              'sleep for a calculated time, then cut power. ' +
              'sleep() is your timer — it\'s the core timing mechanism in basic FTC autonomous routines.',
          },
          {
            id:         'p16-stop',
            code:       'setPower(0)',
            colorClass: 'text-rose-400',
            label:      'Stop Motors',
            explanation:
              'leftMotor.setPower(0) and rightMotor.setPower(0) cut motor power to zero. ' +
              'In Autonomous you must explicitly stop every motor — they will keep running at their last setPower() value ' +
              'until you set them to 0 or the OpMode ends. ' +
              'Forgetting to stop motors is one of the most common bugs in first autonomous programs.',
          },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'Click all five colour-coded sections: annotation, waitForStart, motor command, sleep, and stop.',
      explanation:
        'The five parts of every basic Autonomous: @Autonomous (registers it), waitForStart() (holds until START), ' +
        'setPower() (starts the motors), sleep() (times the movement), setPower(0) (stops). ' +
        'These five building blocks can create any timed autonomous routine.',
    },

    // ── 4. Drag-Blocks — Arrange the Autonomous Routine ──────────────────────
    {
      id:    'p16-ex-4',
      title: 'Arrange the Autonomous Routine',
      kind:  'drag-blocks',
      description:
        'The robot needs to complete a full scoring routine. ' +
        'Drag the actions into the correct order — from waiting for the match to start, ' +
        'all the way through picking up and scoring the game element.',
      blocks: [
        { id: 'seq-wait',  label: 'Wait',       code: 'waitForStart();                         // wait for START' },
        { id: 'seq-drive', label: 'Drive',       code: 'leftMotor.setPower(0.5);  rightMotor.setPower(0.5);' },
        { id: 'seq-sleep', label: 'Timed Drive', code: 'sleep(1000);                            // drive for 1s'  },
        { id: 'seq-claw',  label: 'Close Claw',  code: 'clawServo.setPosition(0.0);             // grab element'  },
        { id: 'seq-arm',   label: 'Lift Arm',    code: 'armMotor.setPower(0.8);  sleep(600);    // lift'          },
        { id: 'seq-turn',  label: 'Turn Right',  code: 'leftMotor.setPower(0.5); rightMotor.setPower(0);' },
        { id: 'seq-open',  label: 'Open Claw',   code: 'clawServo.setPosition(1.0);             // release & score'},
        { id: 'seq-park',  label: 'Park',        code: 'leftMotor.setPower(0);   rightMotor.setPower(0);' },
        // distractors
        { id: 'seq-bad1',  label: 'Wrong',       code: 'while (opModeIsActive()) { /* wrong — TeleOp only */ }' },
        { id: 'seq-bad2',  label: 'Wrong',       code: 'gamepad1.left_stick_y;                  // no gamepads in Auto' },
      ],
      solution: ['seq-wait', 'seq-drive', 'seq-sleep', 'seq-claw', 'seq-arm', 'seq-turn', 'seq-open', 'seq-park'],
      robotBehavior: [
        { kind: 'idle',      duration: 300 },
        { kind: 'forward',   duration: 700 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 400 },
        { kind: 'idle',      duration: 300 },
      ],
      hint:
        'Start with waitForStart(). Then drive + sleep (time the movement). ' +
        'Pick up (close claw), lift, turn, score (open claw), then stop the motors to park. ' +
        'Autonomous never uses while(opModeIsActive()) or gamepad input.',
      explanation:
        'The correct sequence: waitForStart → drive both motors → sleep (timed movement) → ' +
        'close claw → lift arm + sleep → turn → open claw → stop motors (park). ' +
        'Every step happens automatically in order — no driver interaction at any point.',
    },

    // ── 5. Robot-Dashboard — Autonomous Simulator ────────────────────────────
    {
      id:    'p16-ex-5',
      title: 'Autonomous Simulator',
      kind:  'robot-dashboard',
      description:
        'Watch the autonomous hardware states update as each command runs — ' +
        'no driver input, just pre-programmed instructions executing in sequence.',
      robotDashboard: {
        variables: [
          { id: 'lm',    label: 'leftMotor.power',    value: '0.0' },
          { id: 'rm',    label: 'rightMotor.power',   value: '0.0' },
          { id: 'arm',   label: 'armMotor.power',     value: '0.0' },
          { id: 'claw',  label: 'clawServo.position', value: '0.5' },
          { id: 'timer', label: 'sleep() ms elapsed', value: '0'   },
        ],
        actions: [
          {
            label:   'waitForStart() → Match Begins',
            updates: {
              timer: { op: 'set', value: '0' },
            },
            explanation:
              'waitForStart() holds here until the referee presses START on the Driver Station. ' +
              'Hardware is initialized but all motors and servos stay at their default values. ' +
              'The moment START is pressed, execution drops to the next line immediately.',
          },
          {
            label:   'setPower(0.5) → Drive Forward',
            updates: {
              lm: { op: 'set', value: '0.5' },
              rm: { op: 'set', value: '0.5' },
            },
            explanation:
              'Both motors jump to 50% power at the same time. ' +
              'Unlike TeleOp where you read the joystick every loop tick, ' +
              'here the value is hardcoded — the robot drives at exactly 0.5 ' +
              'until the next setPower() call changes it.',
          },
          {
            label:   'sleep(1000) → 1 Second Elapses',
            updates: {
              timer: { op: 'set', value: '1000' },
            },
            explanation:
              'sleep(1000) pauses execution for 1 second while motors keep running. ' +
              'This is how Autonomous controls distance — power × time = distance traveled. ' +
              'At 50% power for 1 second, the robot moves a predictable distance forward.',
          },
          {
            label:   'setPosition(0.0) → Close Claw',
            updates: {
              claw: { op: 'set', value: '0.0' },
            },
            explanation:
              'clawServo.setPosition(0.0) closes the claw to grip the game element. ' +
              'In TeleOp you press B to close. In Autonomous the code closes it automatically ' +
              'at exactly this moment in the routine — no driver needed.',
          },
          {
            label:   'setPower(0.8) → Lift Arm',
            updates: {
              arm:   { op: 'set', value: '0.8' },
              timer: { op: 'set', value: '600'  },
            },
            explanation:
              'armMotor.setPower(0.8) lifts the arm at 80% speed, followed by sleep(600) for 0.6 seconds. ' +
              'After the sleep, the arm is at scoring height. ' +
              'Time-based arm control is the simplest form of autonomous mechanism control.',
          },
          {
            label:   'setPower(0) → Stop All & Park',
            updates: {
              lm:    { op: 'set', value: '0.0' },
              rm:    { op: 'set', value: '0.0' },
              arm:   { op: 'set', value: '0.0' },
              claw:  { op: 'set', value: '1.0' },
            },
            explanation:
              'All motors stop (0.0 power) and the claw opens (1.0) to release the game element and score. ' +
              'Stopping all motors at this point parks the robot — ' +
              'if your last command is setPower(0) in the parking zone, you score parking points. ' +
              'Never forget to stop your motors at the end of an autonomous routine.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'idle',      duration: 300 },
        { kind: 'forward',   duration: 700 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 400 },
        { kind: 'idle',      duration: 300 },
      ],
      hint:    'Press all six actions in order. Notice there is no while loop and no gamepad — just one command after another.',
      explanation:
        'The full autonomous hardware picture: waitForStart holds until START, ' +
        'both motors drive at 50%, sleep times the movement, claw closes, arm lifts, ' +
        'then everything stops and claw opens to score. ' +
        'Every line executes exactly once, in order — that\'s the power of autonomous.',
    },

    // ── 6. Mission-Sequence — ⭐ Score and Park Challenge ─────────────────────
    {
      id:    'p16-ex-6',
      title: '⭐ Mission Challenge — Score and Park',
      kind:  'mission-sequence',
      description:
        'The autonomous period has started — no driver input allowed. ' +
        'Select the correct Java command at each step to execute the full autonomous routine. ' +
        'Watch the robot console as each instruction runs.',
      missionSequence: {
        introMessage: '> Initializing Robot...\n> Robot Initialized — Awaiting START',
        steps: [
          {
            id:             'ms-wait',
            consoleMessage: '> Waiting for Start...',
            question:       'Step 1: Which method pauses the program until the Driver Station presses START?',
            choices: [
              'waitForStart();',
              'while (opModeIsActive()) { }',
              'sleep(0);',
              'runOpMode();',
            ],
            correct:     'waitForStart();',
            explanation: 'while (opModeIsActive()) is a TeleOp loop, not a start-pause. sleep(0) pauses for 0 ms — it doesn\'t wait for START. runOpMode() is the method the framework calls — you don\'t call it yourself. Only waitForStart() holds execution until the referee presses START.',
          },
          {
            id:             'ms-drive',
            consoleMessage: '> Driving to Game Element...',
            question:       'Step 2: Drive both motors forward at 50% power. Which pair of calls is correct?',
            choices: [
              'leftMotor.setPower(0.5); rightMotor.setPower(0.5);',
              'leftMotor.setPower(-gamepad1.left_stick_y);',
              'leftMotor.setPosition(0.5); rightMotor.setPosition(0.5);',
              'drive.setPower(0.5);',
            ],
            correct:     'leftMotor.setPower(0.5); rightMotor.setPower(0.5);',
            explanation: 'In Autonomous you hardcode the power value — no gamepad. setPosition() is for servos, not DcMotors. There is no built-in drive object in the FTC SDK. Both motors need individual setPower(0.5) calls.',
          },
          {
            id:             'ms-sleep',
            consoleMessage: '> Driving... (1 second)',
            question:       'Step 3: Time the drive for 1 second without stopping the motors. Which call is correct?',
            choices: [
              'sleep(1000);',
              'wait(1000);',
              'Thread.sleep(1000);',
              'pause(1000);',
            ],
            correct:     'sleep(1000);',
            explanation: 'wait() is not an FTC SDK method. Thread.sleep() is the raw Java method but it requires a try/catch — LinearOpMode wraps it safely in sleep(). pause() doesn\'t exist in the FTC SDK. Only sleep(1000) is the correct LinearOpMode timing method.',
          },
          {
            id:             'ms-claw',
            consoleMessage: '> Closing Claw...',
            question:       'Step 4: Close the claw to grip the game element. Which call is correct?',
            choices: [
              'clawServo.setPosition(0.0);',
              'clawServo.setPower(0.0);',
              'clawServo.setPosition(1.0);',
              'if (gamepad1.b) { clawServo.setPosition(0.0); }',
            ],
            correct:     'clawServo.setPosition(0.0);',
            explanation: 'setPower() is for DcMotors — servos use setPosition(). setPosition(1.0) opens the claw. The if (gamepad1.b) version uses driver input — that\'s TeleOp, not Autonomous. Only setPosition(0.0) closes the claw without any driver.',
          },
          {
            id:             'ms-arm',
            consoleMessage: '> Lifting Arm...',
            question:       'Step 5: Lift the arm motor at 80% power. Which call is correct?',
            choices: [
              'armMotor.setPower(0.8);',
              'armMotor.setPosition(0.8);',
              'armMotor.setPower(gamepad2.right_trigger);',
              'armServo.setPosition(0.8);',
            ],
            correct:     'armMotor.setPower(0.8);',
            explanation: 'setPosition() is for Servo, not DcMotor. In Autonomous you can\'t use gamepad2.right_trigger — no driver input is allowed. armServo doesn\'t exist if the arm is a DcMotor. Only armMotor.setPower(0.8) correctly lifts a DC motor arm at 80% in Autonomous.',
          },
          {
            id:             'ms-score',
            consoleMessage: '> Opening Claw — Scoring!',
            question:       'Step 6: Open the claw to release and score the game element.',
            choices: [
              'clawServo.setPosition(1.0);',
              'clawServo.setPosition(0.0);',
              'clawServo.setPower(1.0);',
              'if (gamepad1.a) { clawServo.setPosition(1.0); }',
            ],
            correct:     'clawServo.setPosition(1.0);',
            explanation: 'setPosition(0.0) closes the claw — we need to open it to score. setPower() is for motors. The if (gamepad1.a) version uses driver input, which is not allowed in Autonomous. setPosition(1.0) opens the claw automatically.',
          },
          {
            id:             'ms-park',
            consoleMessage: '> Stopping — Parked in Zone!',
            question:       'Step 7: Stop all drive motors to park the robot.',
            choices: [
              'leftMotor.setPower(0); rightMotor.setPower(0);',
              'leftMotor.setPower(0.5); rightMotor.setPower(0.5);',
              'drive.stop();',
              'while (!opModeIsActive()) { leftMotor.setPower(0); }',
            ],
            correct:     'leftMotor.setPower(0); rightMotor.setPower(0);',
            explanation: 'Setting power to 0.5 keeps driving — not stopped. drive.stop() is not an FTC SDK method. while (!opModeIsActive()) runs when the OpMode is NOT active — it never executes. Only setPower(0) on both motors cuts power and parks the robot.',
          },
        ],
        successMessage: '> 🏆 Autonomous Complete! Robot scored and parked.',
      },
      robotBehavior: [
        { kind: 'idle',      duration: 400 },
        { kind: 'forward',   duration: 700 },
        { kind: 'idle',      duration: 300 },
        { kind: 'forward',   duration: 500 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 400 },
        { kind: 'idle',      duration: 300 },
      ],
      hint:    'Every wrong answer uses either driver input (gamepad), the wrong method type (setPower vs setPosition), or a method that doesn\'t exist in the FTC SDK.',
      explanation:
        'The seven-step autonomous: waitForStart → drive both motors → sleep(1000) → ' +
        'close claw → lift arm → open claw (score) → stop both motors (park). ' +
        'Each distractor targets a specific confusion: TeleOp vs Autonomous, ' +
        'motor vs servo methods, or non-existent SDK calls.',
    },

    // ── 7. Fill-Blanks — Autonomous Knowledge Check ──────────────────────────
    {
      id:    'p16-ex-7',
      title: 'Autonomous Knowledge Check',
      kind:  'fill-blanks',
      description:
        'Complete the four blanks to finish this autonomous OpMode.',
      codeTemplate:
`// Q1: Register this as an Autonomous OpMode:
@%%BLANK_annotation%%(name = "Auto")
public class BasicAuto extends LinearOpMode {

    public void runOpMode() {

        // Q2: Pause until the Driver Station presses START:
        %%BLANK_wait%%();

        // Q3: Drive forward for 2 seconds using timed control:
        leftMotor.setPower(0.5);
        rightMotor.setPower(0.5);
        %%BLANK_sleep%%(2000);

        // Q4: Stop the motors to park:
        leftMotor.setPower(%%BLANK_stop%%);
        rightMotor.setPower(0);
    }
}`,
      blanks: {
        annotation: {
          options: ['Autonomous', 'TeleOp', 'OpMode', 'LinearOpMode'],
          correct:  'Autonomous',
        },
        wait: {
          options: ['waitForStart', 'sleep', 'wait', 'pause'],
          correct:  'waitForStart',
        },
        sleep: {
          options: ['sleep', 'wait', 'pause', 'delay'],
          correct:  'sleep',
        },
        stop: {
          options: ['0', '0.5', '1.0', '-1.0'],
          correct:  '0',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 800 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        '@Autonomous registers the OpMode (not @TeleOp). ' +
        'waitForStart() — not sleep() or wait() — holds until START. ' +
        'sleep(ms) times the movement. ' +
        'setPower(0) stops the motor.',
      explanation:
        '@Autonomous — waitForStart() — sleep() — setPower(0). ' +
        'These four building blocks appear in every timed FTC autonomous routine, ' +
        'from the simplest park-only program to complex multi-step scoring routines.',
    },

  ],

  quiz: [

    // Q1
    {
      question: 'What is the main difference between a TeleOp OpMode and an Autonomous OpMode?',
      choices: [
        'TeleOp uses @Autonomous; Autonomous uses @TeleOp',
        'TeleOp reads gamepad input in a loop; Autonomous executes pre-programmed instructions without driver input',
        'Autonomous runs for the full 2.5 minutes; TeleOp only runs for 30 seconds',
        'TeleOp uses sleep() for timing; Autonomous uses while(opModeIsActive())',
      ],
      correctIndex: 1,
      explanation:
        'TeleOp reads gamepad.left_stick_y, gamepad.a, etc. inside a while(opModeIsActive()) loop — ' +
        'the driver\'s input drives the robot in real time. ' +
        'Autonomous executes a fixed sequence of commands that were written before the match — ' +
        'no driver touches the controls. ' +
        'The annotations and timing methods are swapped in the wrong-answer choices.',
    },

    // Q2
    {
      question: 'What does the @Autonomous annotation do in an FTC OpMode?',
      choices: [
        'It makes the robot drive autonomously by itself without any other code',
        'It registers the OpMode in the Driver Station\'s Autonomous selection list',
        'It replaces waitForStart() so the program starts immediately',
        'It prevents the robot from reading gamepad input',
      ],
      correctIndex: 1,
      explanation:
        '@Autonomous(name="Auto") is a registration tag that tells the FTC framework ' +
        'to list this OpMode under the Autonomous slot on the Driver Station. ' +
        'It does not make the robot do anything by itself — all the autonomous behavior ' +
        'is in the code you write inside runOpMode(). ' +
        'The Driver Station reads these annotations to populate its selection menus.',
    },

    // Q3
    {
      question: 'Why must every FTC OpMode call waitForStart() before using hardware?',
      choices: [
        'It initializes the hardware map and connects sensors',
        'It prevents the robot from moving before the referee starts the match',
        'It starts the while(opModeIsActive()) loop automatically',
        'It downloads the OpMode from the Driver Station to the Control Hub',
      ],
      correctIndex: 1,
      explanation:
        'waitForStart() holds execution at that line until the Driver Station presses START. ' +
        'Without it, the robot would immediately begin executing motor and servo commands ' +
        'the instant the OpMode is initialized — before the match starts. ' +
        'This is both illegal in competition and dangerous during setup. ' +
        'Hardware map initialization happens in runOpMode() before waitForStart(), not inside it.',
    },

    // Q4
    {
      question: 'How does an Autonomous program control how far the robot drives?',
      choices: [
        'It reads the joystick to determine when to stop',
        'It uses sleep() to run the motors for a fixed time at a set power',
        'It calls drive.forward(distance) with the distance in centimetres',
        'It automatically stops when a sensor detects an obstacle',
      ],
      correctIndex: 1,
      explanation:
        'Basic autonomous distance control uses time: setPower(value) starts the motors, ' +
        'sleep(milliseconds) pauses execution for that duration (motors keep running), ' +
        'then setPower(0) stops them. Power × time ≈ distance. ' +
        'There is no drive.forward() method in the FTC SDK. ' +
        'Joystick input is not available in Autonomous. ' +
        'Sensor-based stopping is an advanced technique not covered in basic autonomous programs.',
    },

    // Q5
    {
      question: 'A student writes this autonomous code. What does the robot do?\n\nleftMotor.setPower(0.5);\nrightMotor.setPower(0);\nsleep(800);\nleftMotor.setPower(0);\nrightMotor.setPower(0);',
      choices: [
        'Drives straight forward for 0.8 seconds then stops',
        'Turns (curves) to the right for 0.8 seconds then stops',
        'Drives backward for 0.8 seconds then stops',
        'Spins in place to the left for 0.8 seconds then stops',
      ],
      correctIndex: 1,
      explanation:
        'leftMotor at 0.5, rightMotor at 0 creates unequal power — the robot curves toward the right ' +
        '(the slower/stopped side). This is a turn by differential power, not a spin in place. ' +
        'A spin in place would use equal but opposite powers (e.g. +0.5 and -0.5). ' +
        'Driving straight requires both motors at the same power. ' +
        'Driving backward requires negative power values.',
    },

  ],
};
