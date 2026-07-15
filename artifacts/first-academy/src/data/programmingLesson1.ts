import type { PlaygroundLesson, QuizQuestion } from '@/components/playground/types';

// ─── MSN-006 — "Your First OpMode" ───────────────────────────────────────────
// Six hands-on exercises + a 5-question quiz.
// Each exercise is pure data — no JSX required.

export const PROGRAMMING_LESSON_1: PlaygroundLesson = {
  id: 'pl-001',
  title: 'Your First OpMode',
  subtitle: 'Write real Java code that moves an FTC robot.',

  exercises: [
    // ── 1. Read-Only — What is an OpMode? ──────────────────────────────────
    {
      id: 'ex-1',
      title: 'What Is an OpMode?',
      description:
        'An OpMode is a Java program that tells your robot what to do. ' +
        'Every FTC program must extend LinearOpMode and override runOpMode(). ' +
        'Read through this skeleton — you\'ll build one yourself in the next steps.',
      kind: 'read-only',
      code: `// The @TeleOp annotation registers this OpMode with the Driver Station.
@TeleOp(name = "MyFirstBot", group = "Rookie")
public class MyFirstBot extends LinearOpMode {

    // runOpMode() is the entry point — like main() in a normal Java program.
    @Override
    public void runOpMode() {

        // 1. Set up hardware HERE (before the game starts).
        telemetry.addData("Status", "Initialized");
        telemetry.update();

        // 2. Wait until the referee presses the PLAY button.
        waitForStart();

        // 3. Main loop — runs until STOP is pressed.
        while (opModeIsActive()) {
            telemetry.addData("Status", "Running");
            telemetry.update();
        }
    }
}`,
      highlightLines: [2, 3, 6, 14, 17],
      robotBehavior: [
        { kind: 'idle', duration: 2000 },
      ],
      explanation:
        '@TeleOp registers your class so it appears in the Driver Station menu. ' +
        'waitForStart() pauses execution until the match begins. ' +
        'opModeIsActive() returns false the moment the referee presses Stop.',
    },

    // ── 2. Fill-Blanks — OpMode Anatomy ────────────────────────────────────
    {
      id: 'ex-2',
      title: 'OpMode Anatomy',
      description:
        'Fill in the three blanks to complete a valid TeleOp OpMode declaration. ' +
        'Click each blank to see the choices.',
      kind: 'fill-blanks',
      codeTemplate: `%%BLANK_annotation%%(name = "MyFirstBot")
public class MyFirstBot %%BLANK_superclass%% LinearOpMode {

    @Override
    public void %%BLANK_method%%() {
        waitForStart();
        telemetry.addData("Status", "Ready!");
        telemetry.update();
    }
}`,
      blanks: {
        annotation: {
          options: ['@TeleOp', '@Autonomous', '@Override'],
          correct:  '@TeleOp',
        },
        superclass: {
          options: ['extends', 'implements', 'inherits'],
          correct:  'extends',
        },
        method: {
          options: ['runOpMode', 'main', 'start'],
          correct:  'runOpMode',
        },
      },
      robotBehavior: [
        { kind: 'idle', duration: 1500 },
      ],
      hint:
        'The annotation goes before the class and starts with @. ' +
        'Java uses "extends" for class inheritance. ' +
        'The FTC SDK always calls runOpMode() — not main().',
      explanation:
        '@TeleOp (not @Override) registers the class with the driver station. ' +
        'LinearOpMode is a parent class you extend — Java only has "extends" for classes. ' +
        'The SDK always calls runOpMode() as the entry point.',
    },

    // ── 3. Drag-Blocks — Drive Forward ─────────────────────────────────────
    {
      id: 'ex-3',
      title: 'Drive Forward',
      description:
        'Arrange the six code blocks in the correct order to make the robot ' +
        'drive forward for one second, then stop. ' +
        'Drag blocks from the tray into the numbered slots.',
      kind: 'drag-blocks',
      blocks: [
        {
          id: 'ex3-b1',
          label: '① Get left motor',
          code:  'DcMotor left = hardwareMap.get(\n    DcMotor.class, "left_drive");',
        },
        {
          id: 'ex3-b2',
          label: '② Get right motor',
          code:  'DcMotor right = hardwareMap.get(\n    DcMotor.class, "right_drive");',
        },
        {
          id: 'ex3-b3',
          label: '③ Wait for start',
          code:  'waitForStart();',
        },
        {
          id: 'ex3-b4',
          label: '④ Drive forward',
          code:  'left.setPower(0.8);\nright.setPower(0.8);',
        },
        {
          id: 'ex3-b5',
          label: '⑤ Pause 1 second',
          code:  'sleep(1000);',
        },
        {
          id: 'ex3-b6',
          label: '⑥ Stop motors',
          code:  'left.setPower(0);\nright.setPower(0);',
        },
        // Decoys
        {
          id: 'ex3-d1',
          label: 'Decoy — reverse',
          code:  'left.setPower(-0.8);\nright.setPower(-0.8);',
        },
        {
          id: 'ex3-d2',
          label: 'Decoy — half power',
          code:  'left.setPower(0.4);\nright.setPower(0.4);',
        },
      ],
      solution: ['ex3-b1', 'ex3-b2', 'ex3-b3', 'ex3-b4', 'ex3-b5', 'ex3-b6'],
      robotBehavior: [
        { kind: 'forward', duration: 1800 },
        { kind: 'idle',    duration: 300  },
      ],
      hint:
        'Declare hardware first, then wait for start, set power, pause, stop. ' +
        'Negative power reverses the motor — avoid those decoy blocks!',
      explanation:
        'Motors must be retrieved from hardwareMap before the match starts. ' +
        'Always call waitForStart() so your code doesn\'t run during initialisation. ' +
        'Setting power to 0 stops the motors — without this the robot keeps moving.',
    },

    // ── 4. Fill-Blanks — Gamepad Input ─────────────────────────────────────
    {
      id: 'ex-4',
      title: 'Gamepad Input',
      description:
        'Fill in the correct gamepad axis fields to create a tank-drive control loop. ' +
        'In tank drive, the left stick controls the left wheels and the right stick ' +
        'controls the right wheels.',
      kind: 'fill-blanks',
      codeTemplate: `while (opModeIsActive()) {
    // Read joystick axes (negated because up = -1.0 on most gamepads)
    double leftPower  = -gamepad1.%%BLANK_laxis%%;
    double rightPower = -gamepad1.%%BLANK_raxis%%;

    // Send power to motors
    leftMotor.setPower(%%BLANK_lvar%%);
    rightMotor.setPower(%%BLANK_rvar%%);
}`,
      blanks: {
        laxis: {
          options: ['left_stick_y', 'left_stick_x', 'right_stick_y', 'left_bumper'],
          correct:  'left_stick_y',
        },
        raxis: {
          options: ['right_stick_y', 'left_stick_y', 'right_stick_x', 'right_bumper'],
          correct:  'right_stick_y',
        },
        lvar: {
          options: ['leftPower', 'rightPower', '0.5', '1.0'],
          correct:  'leftPower',
        },
        rvar: {
          options: ['rightPower', 'leftPower', '-1.0', '0.5'],
          correct:  'rightPower',
        },
      },
      robotBehavior: [
        { kind: 'forward',    duration: 900 },
        { kind: 'turn-right', duration: 800 },
        { kind: 'forward',    duration: 700 },
      ],
      hint:
        'Joystick axes follow left/right naming: left_stick_y for the left joystick\'s Y axis. ' +
        'Send leftPower to the left motor and rightPower to the right motor — don\'t swap them!',
      explanation:
        'Gamepad joystick Y axes return -1.0 (fully up) to +1.0 (fully down). ' +
        'Negating them maps "push forward" to positive power. ' +
        'Tank drive uses two independent sticks — one per side.',
    },

    // ── 5. Drag-Blocks — Autonomous Sequence ───────────────────────────────
    {
      id: 'ex-5',
      title: 'Autonomous Sequence',
      description:
        'Build an autonomous routine: drive forward 1 second, turn right 90°, ' +
        'drive forward 1 more second, then stop. ' +
        'Order the seven blocks correctly.',
      kind: 'drag-blocks',
      blocks: [
        {
          id: 'ex5-b1',
          label: '① Drive forward',
          code:  'left.setPower(0.7);\nright.setPower(0.7);',
        },
        {
          id: 'ex5-b2',
          label: '② Run 1 second',
          code:  'sleep(1000);',
        },
        {
          id: 'ex5-b3',
          label: '③ Turn right',
          code:  'left.setPower(0.7);\nright.setPower(-0.7);',
        },
        {
          id: 'ex5-b4',
          label: '④ Turn for 650 ms',
          code:  'sleep(650);',
        },
        {
          id: 'ex5-b5',
          label: '⑤ Drive forward again',
          code:  'left.setPower(0.7);\nright.setPower(0.7);',
        },
        {
          id: 'ex5-b6',
          label: '⑥ Run 1 more second',
          code:  'sleep(1000);',
        },
        {
          id: 'ex5-b7',
          label: '⑦ Stop all motors',
          code:  'left.setPower(0);\nright.setPower(0);',
        },
        // Decoys
        {
          id: 'ex5-d1',
          label: 'Decoy — turn left',
          code:  'left.setPower(-0.7);\nright.setPower(0.7);',
        },
        {
          id: 'ex5-d2',
          label: 'Decoy — pause 500 ms',
          code:  'sleep(500);',
        },
      ],
      solution: ['ex5-b1', 'ex5-b2', 'ex5-b3', 'ex5-b4', 'ex5-b5', 'ex5-b6', 'ex5-b7'],
      robotBehavior: [
        { kind: 'forward',    duration: 1100 },
        { kind: 'turn-right', duration: 900  },
        { kind: 'forward',    duration: 1100 },
        { kind: 'idle',       duration: 300  },
      ],
      hint:
        'Power + sleep = move. Turning right means opposite power on each side. ' +
        'Always stop motors at the end — otherwise they\'ll keep running!',
      explanation:
        'Autonomous sequences are just timed power commands. ' +
        'A right turn is achieved by running the left motor forward and the right motor backward. ' +
        'The stop block at the end is critical — unchecked motors drain the battery and may violate rules.',
    },

    // ── 6. Editable — Tune the Speed ───────────────────────────────────────
    {
      id: 'ex-6',
      title: 'Tune the Speed',
      description:
        'The robot is too slow at 0.3 power. ' +
        'Edit the power constant on the highlighted line to a value of 0.7 or higher ' +
        '(max 1.0) to pass the speed test.',
      kind: 'editable',
      code: `// Change DRIVE_POWER to make the robot move faster.
// Valid range: 0.0 (stopped) to 1.0 (full speed)

double DRIVE_POWER = 0.3;   // ← edit this value

left.setPower(DRIVE_POWER);
right.setPower(DRIVE_POWER);
sleep(1500);
left.setPower(0);
right.setPower(0);`,
      editableLines: [4],
      highlightLines: [4],
      validatePattern: 'DRIVE_POWER\\s*=\\s*(0\\.([7-9]\\d*)|1(\\.0?)?)',
      robotBehavior: [
        { kind: 'forward', duration: 2200 },
        { kind: 'idle',    duration: 300  },
      ],
      hint:
        'Change only the number after the = sign. ' +
        'A value of 0.7, 0.8, 0.9, or 1.0 will pass.',
      explanation:
        'Motor power of 1.0 is full speed. In competition, teams often use values ' +
        'between 0.6 and 1.0 for autonomous and full power for TeleOp. ' +
        'Smooth acceleration is better for delicate game elements!',
    },
  ],
};

// ─── Quiz ─────────────────────────────────────────────────────────────────────

export const PROGRAMMING_QUIZ_1: QuizQuestion[] = [
  {
    question:     'Which annotation registers a TeleOp OpMode with the Driver Station?',
    choices:      ['@Override', '@TeleOp', '@LinearOpMode', '@Autonomous'],
    correctIndex: 1,
    explanation:  '@TeleOp marks the class so it appears in the TeleOp menu on the Driver Station. @Autonomous does the same for autonomous programs.',
  },
  {
    question:     'What does waitForStart() do?',
    choices:      [
      'Shuts down the robot',
      'Pauses code until the referee presses Start',
      'Initialises all hardware',
      'Starts the main driving loop',
    ],
    correctIndex: 1,
    explanation:  'waitForStart() blocks execution until the match officially begins. Without it, your code would run during the initialization phase, which is against FTC rules.',
  },
  {
    question:     'What is the valid range for DcMotor.setPower()?',
    choices:      ['0 to 100', '-100 to 100', '0.0 to 1.0', '-1.0 to 1.0'],
    correctIndex: 3,
    explanation:  'Motor power accepts values from -1.0 (full reverse) to 1.0 (full forward). 0.0 stops the motor. Values outside this range are clamped by the SDK.',
  },
  {
    question:     'Which method is the entry point of a LinearOpMode?',
    choices:      ['main()', 'start()', 'runOpMode()', 'init()'],
    correctIndex: 2,
    explanation:  'The FTC SDK always calls runOpMode() after the OpMode is selected and initialized. It is analogous to main() in a standard Java program.',
  },
  {
    question:     'In tank drive, what happens when you negate the left_stick_y value?',
    choices:      [
      'The robot reverses direction',
      'Pushing the stick forward produces positive (forward) power',
      'The left and right motors are swapped',
      'The gamepad rumbles',
    ],
    correctIndex: 1,
    explanation:  'Joystick Y axes return -1.0 when pushed fully forward. Negating converts that to +1.0 so "push forward = drive forward" — a much more intuitive control scheme.',
  },
];
