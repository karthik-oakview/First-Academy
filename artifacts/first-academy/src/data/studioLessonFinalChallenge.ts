import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-023 — "Programming Academy Final Challenge" ─────────────────────────
// Certification lesson assessing everything from P1–P16.
// 500 XP · Master FTC Programmer badge · ~35-45 min
// Pass threshold: 8/10 (80%) on the final exam.

export const STUDIO_LESSON_FINAL_CHALLENGE: StudioLesson = {
  missionId:  'MSN-023',
  title:      'Programming Academy Final Challenge',
  subtitle:   'Competition Ready — prove you can program a real FTC robot.',
  xp:         500,
  badge:      'master-ftc-programmer',
  badgeEmoji: '🏆',
  badgeLabel: 'Master FTC Programmer',
  passThreshold: 8,

  completionMessage:
    'You\'ve earned the Programming Academy Certificate. ' +
    'You can read FTC Java code, control motors and servos, handle gamepad input, ' +
    'use sensors, and write both TeleOp and Autonomous programs. ' +
    'You are competition-ready. Good luck on the field!',

  exercises: [

    // ── 1. Hardware Check — variable-match ───────────────────────────────────
    {
      id:    'fc-ex-1',
      title: 'Robot Hardware Check',
      kind:  'variable-match',
      description:
        'Before a match, your mentor quizzes you on the hardware. ' +
        'Match each Java declaration or usage to the correct FTC hardware type.',
      variableMatch: {
        pairs: [
          {
            varId:   'hw-motor',
            varName: 'leftMotor.setPower(0.5)',
            valueId: 'val-motor',
          },
          {
            varId:   'hw-servo',
            varName: 'clawServo.setPosition(0.0)',
            valueId: 'val-servo',
          },
          {
            varId:   'hw-sensor',
            varName: 'touchSensor.isPressed()',
            valueId: 'val-sensor',
          },
          {
            varId:   'hw-gamepad',
            varName: 'gamepad1.left_stick_y',
            valueId: 'val-gamepad',
          },
        ],
        values: [
          { id: 'val-motor',   display: '⚙️ DcMotor — speed & direction (−1.0 to 1.0)' },
          { id: 'val-servo',   display: '🦾 Servo — position control (0.0 to 1.0)' },
          { id: 'val-sensor',  display: '🔬 Sensor — reads the physical environment' },
          { id: 'val-gamepad', display: '🎮 Gamepad — reads live driver input' },
        ],
      },
      hint:
        'DcMotors use setPower(), Servos use setPosition(), ' +
        'Sensors have type-specific read methods (isPressed, getDistance…), ' +
        'and Gamepads expose joystick/button properties.',
      explanation:
        'leftMotor.setPower() controls a DcMotor. clawServo.setPosition() controls a Servo. ' +
        'touchSensor.isPressed() reads a Sensor. gamepad1.left_stick_y reads the Driver 1 left joystick. ' +
        'Knowing which object type owns which method prevents the most common FTC SDK errors.',
    },

    // ── 2. Fix the Robot Code — code-fix ─────────────────────────────────────
    {
      id:    'fc-ex-2',
      title: 'Fix the Robot Code',
      kind:  'code-fix',
      description:
        'Your mentor has planted five bugs in FTC code snippets. ' +
        'Click the buggy line in each snippet, then select the correct fix.',
      codeFix: {
        rounds: [
          {
            id:    'fix-1',
            title: 'Bug 1 of 5 — Wrong motor power value',
            code:
`@TeleOp(name = "Driver Control")
public class DriverControl extends LinearOpMode {
    DcMotor leftMotor, rightMotor;
    public void runOpMode() {
        leftMotor  = hardwareMap.get(DcMotor.class, "leftMotor");
        rightMotor = hardwareMap.get(DcMotor.class, "rightMotor");
        waitForStart();
        while (opModeIsActive()) {
            leftMotor.setPower(2.0);
            rightMotor.setPower(-gamepad1.right_stick_y);
        }
    }
}`,
            bugLineIndex: 8,
            fixOptions: [
              'leftMotor.setPower(-gamepad1.left_stick_y);',
              'leftMotor.setPower(2.0);',
              'leftMotor.setPower(1.0);',
              'leftMotor.setPower(gamepad1.left_stick_y);',
            ],
            correctFix:  'leftMotor.setPower(-gamepad1.left_stick_y);',
            explanation:
              'DcMotor.setPower() only accepts values from −1.0 to 1.0. ' +
              '2.0 is out of range — the SDK clamps it but the intent is wrong. ' +
              'For TeleOp, the power should come from the joystick: -gamepad1.left_stick_y ' +
              '(negated because forward on the stick is negative).',
          },
          {
            id:    'fix-2',
            title: 'Bug 2 of 5 — Wrong servo method',
            code:
`// Close claw when A button is pressed
if (gamepad1.a) {
    clawServo.setPower(0.0);
    sleep(200);
}`,
            bugLineIndex: 2,
            fixOptions: [
              '    clawServo.setPosition(0.0);',
              '    clawServo.setPower(0.0);',
              '    clawServo.setPosition(1.0);',
              '    clawMotor.setPower(-1.0);',
            ],
            correctFix:  '    clawServo.setPosition(0.0);',
            explanation:
              'Servo objects use setPosition(double), not setPower(). ' +
              'setPower() belongs to DcMotor. Calling setPower() on a Servo compiles ' +
              'but does nothing — the claw never moves. setPosition(0.0) closes it correctly.',
          },
          {
            id:    'fix-3',
            title: 'Bug 3 of 5 — Wrong gamepad property',
            code:
`// Arm control — right stick up/down
double armPower = -gamepad2.right_stick;
armMotor.setPower(armPower);`,
            bugLineIndex: 1,
            fixOptions: [
              'double armPower = -gamepad2.right_stick_y;',
              'double armPower = -gamepad2.right_stick;',
              'double armPower = gamepad2.right_trigger;',
              'double armPower = -gamepad2.left_stick_y;',
            ],
            correctFix:  'double armPower = -gamepad2.right_stick_y;',
            explanation:
              'Gamepad joysticks expose two axes: right_stick_x (horizontal) and right_stick_y (vertical). ' +
              'right_stick (without _x or _y) is not a valid Gamepad field — this causes a compile error. ' +
              'For arm control you want right_stick_y, negated so that pushing up raises the arm.',
          },
          {
            id:    'fix-4',
            title: 'Bug 4 of 5 — Wrong loop condition',
            code:
`waitForStart();
while (!opModeIsActive()) {
    leftMotor.setPower(-gamepad1.left_stick_y);
    rightMotor.setPower(-gamepad1.right_stick_y);
}`,
            bugLineIndex: 1,
            fixOptions: [
              'while (opModeIsActive()) {',
              'while (!opModeIsActive()) {',
              'while (true) {',
              'while (opModeIsActive() == false) {',
            ],
            correctFix:  'while (opModeIsActive()) {',
            explanation:
              '!opModeIsActive() is true when the OpMode is NOT running, so the loop body ' +
              'would only execute after the match ends — the robot does nothing during the match. ' +
              'The correct condition is opModeIsActive() (without the ! negation), ' +
              'which keeps the loop alive while the match is in progress.',
          },
          {
            id:    'fix-5',
            title: 'Bug 5 of 5 — Wrong stop power in Autonomous',
            code:
`// Drive forward 1.5 seconds, then stop
leftMotor.setPower(0.5);
rightMotor.setPower(0.5);
sleep(1500);
leftMotor.setPower(0);
rightMotor.setPower(-1);`,
            bugLineIndex: 5,
            fixOptions: [
              'rightMotor.setPower(0);',
              'rightMotor.setPower(-1);',
              'rightMotor.setPower(0.5);',
              'rightMotor.stop();',
            ],
            correctFix:  'rightMotor.setPower(0);',
            explanation:
              'To stop a motor in Autonomous you set its power to 0, not -1. ' +
              'setPower(-1) drives the motor at full speed in reverse — the robot would spin. ' +
              'rightMotor.stop() is not a valid DcMotor method. Only setPower(0) cuts power.',
          },
        ],
      },
      hint:
        'Click a line, then pick the correct replacement from the options. ' +
        'Common bugs: out-of-range power (>1.0), wrong method (setPower vs setPosition), ' +
        'bad property name (_y missing), wrong loop condition (! negation), wrong stop value.',
      explanation:
        'Five bugs covered: power out of range, setPower on a Servo, missing _y on a joystick, ' +
        '! negating the loop condition, and -1 instead of 0 to stop. ' +
        'These are the five most common beginner FTC programming mistakes.',
    },

    // ── 3. Build a TeleOp — drag-blocks ──────────────────────────────────────
    {
      id:    'fc-ex-3',
      title: 'Build a TeleOp Program',
      kind:  'drag-blocks',
      description:
        'Arrange the code blocks to create a working TeleOp OpMode. ' +
        'The program must drive the robot, control the claw, and lift the arm. ' +
        'Remove any blocks that do not belong in a TeleOp.',
      blocks: [
        { id: 'tp-wait',  label: 'waitForStart',   code: 'waitForStart();' },
        { id: 'tp-while', label: 'TeleOp Loop',    code: 'while (opModeIsActive()) {' },
        { id: 'tp-drive', label: 'Drive',           code: 'double drive = -gamepad1.left_stick_y;' },
        { id: 'tp-lm',    label: 'Left Motor',      code: 'leftMotor.setPower(drive);' },
        { id: 'tp-rm',    label: 'Right Motor',     code: 'rightMotor.setPower(drive);' },
        { id: 'tp-closa', label: 'Close Claw',      code: 'if (gamepad1.a) { clawServo.setPosition(0.0); }' },
        { id: 'tp-openb', label: 'Open Claw',       code: 'if (gamepad1.b) { clawServo.setPosition(1.0); }' },
        { id: 'tp-close', label: 'Close Brace',     code: '}' },
        // distractors
        { id: 'tp-bad1',  label: 'Wrong',           code: 'sleep(1000);' },
        { id: 'tp-bad2',  label: 'Wrong',           code: '@Autonomous(name = "Auto")' },
      ],
      solution: ['tp-wait', 'tp-while', 'tp-drive', 'tp-lm', 'tp-rm', 'tp-closa', 'tp-openb', 'tp-close'],
      robotBehavior: [
        { kind: 'idle',       duration: 300 },
        { kind: 'forward',    duration: 500 },
        { kind: 'turn-right', duration: 300 },
        { kind: 'forward',    duration: 400 },
        { kind: 'idle',       duration: 300 },
      ],
      hint:
        'TeleOp always starts with waitForStart() then while(opModeIsActive()). ' +
        'Inside the loop: read joystick → set motor powers → check buttons for claw. ' +
        'sleep() and @Autonomous do not belong in a TeleOp main loop.',
      explanation:
        'A TeleOp: waitForStart → while(opModeIsActive()) loop → read left_stick_y for drive → ' +
        'setPower on both motors → if(gamepad1.a) close claw → if(gamepad1.b) open claw → ' +
        'close brace. sleep() belongs in Autonomous, and @Autonomous is the wrong annotation.',
    },

    // ── 4. Build an Autonomous Routine — mission-sequence ────────────────────
    {
      id:    'fc-ex-4',
      title: '⭐ Build an Autonomous Routine',
      kind:  'mission-sequence',
      description:
        'The autonomous period has started. ' +
        'Select the correct Java command at each step to complete the full mission: ' +
        'leave the starting tile, pick up a game piece, score it, and park.',
      missionSequence: {
        introMessage: '> Autonomous Initialised — Awaiting START signal',
        steps: [
          {
            id:             'auto-wait',
            consoleMessage: '> START received — Executing autonomous...',
            question:       'Step 1: Hold execution until the Driver Station presses START.',
            choices: [
              'waitForStart();',
              'sleep(30000);',
              'opModeIsActive();',
              'runOpMode();',
            ],
            correct:     'waitForStart();',
            explanation: 'sleep(30000) waits 30 seconds unconditionally — it doesn\'t respond to START. opModeIsActive() is a check, not a pause. runOpMode() is called by the framework. Only waitForStart() pauses until the referee presses START.',
          },
          {
            id:             'auto-drive',
            consoleMessage: '> Motors engaged — Driving to game piece...',
            question:       'Step 2: Drive both motors forward at 60% power.',
            choices: [
              'leftMotor.setPower(0.6); rightMotor.setPower(0.6);',
              'leftMotor.setPower(-gamepad1.left_stick_y);',
              'drive.forward(0.6);',
              'leftMotor.setPosition(0.6); rightMotor.setPosition(0.6);',
            ],
            correct:     'leftMotor.setPower(0.6); rightMotor.setPower(0.6);',
            explanation: 'In Autonomous you hardcode the power — no gamepad. drive.forward() is not an SDK method. setPosition() is for Servo, not DcMotor. Both motors need individual setPower(0.6) calls.',
          },
          {
            id:             'auto-sleep',
            consoleMessage: '> Moving... 1.5 seconds elapsed',
            question:       'Step 3: Time the drive for 1.5 seconds without stopping the motors.',
            choices: [
              'sleep(1500);',
              'wait(1500);',
              'delay(1500);',
              'Thread.sleep(1500);',
            ],
            correct:     'sleep(1500);',
            explanation: 'wait() is not an FTC SDK method. delay() does not exist. Thread.sleep() requires a try/catch which LinearOpMode\'s sleep() handles for you. Only sleep(1500) is the correct SDK timing call.',
          },
          {
            id:             'auto-grab',
            consoleMessage: '> Claw closed — Game piece secured',
            question:       'Step 4: Close the claw servo to grab the game piece.',
            choices: [
              'clawServo.setPosition(0.0);',
              'clawServo.setPower(0.0);',
              'clawServo.setPosition(1.0);',
              'if (gamepad1.a) { clawServo.setPosition(0.0); }',
            ],
            correct:     'clawServo.setPosition(0.0);',
            explanation: 'setPower() is for DcMotor — Servo uses setPosition(). setPosition(1.0) opens the claw. The if(gamepad1.a) version uses driver input which is forbidden in Autonomous. setPosition(0.0) closes the claw automatically.',
          },
          {
            id:             'auto-score',
            consoleMessage: '> Claw open — Game piece scored!',
            question:       'Step 5: Open the claw to release and score the game piece.',
            choices: [
              'clawServo.setPosition(1.0);',
              'clawServo.setPosition(0.0);',
              'clawServo.setPower(1.0);',
              'clawServo.open();',
            ],
            correct:     'clawServo.setPosition(1.0);',
            explanation: 'setPosition(0.0) closes the claw — wrong direction for scoring. setPower() is for DcMotor. clawServo.open() is not an FTC SDK method. setPosition(1.0) opens the claw to release the game piece.',
          },
          {
            id:             'auto-park',
            consoleMessage: '> Motors stopped — Robot parked! 🏆',
            question:       'Step 6: Stop all drive motors to park in the parking zone.',
            choices: [
              'leftMotor.setPower(0); rightMotor.setPower(0);',
              'leftMotor.setPower(0.6); rightMotor.setPower(0.6);',
              'motors.stop();',
              'while (!opModeIsActive()) { leftMotor.setPower(0); }',
            ],
            correct:     'leftMotor.setPower(0); rightMotor.setPower(0);',
            explanation: 'Setting power to 0.6 keeps driving — the robot won\'t stop. motors.stop() is not an SDK method. while(!opModeIsActive()) runs only when the OpMode is NOT active. Only setPower(0) on both motors cuts power and parks the robot.',
          },
        ],
        successMessage: '> 🏆 Mission Complete — Left tile ✓ | Scored ✓ | Parked ✓',
      },
      robotBehavior: [
        { kind: 'idle',      duration: 400 },
        { kind: 'forward',   duration: 800 },
        { kind: 'idle',      duration: 300 },
        { kind: 'forward',   duration: 400 },
        { kind: 'idle',      duration: 400 },
      ],
      hint:    'Every distractor targets a specific error: TeleOp vs Autonomous, motor vs servo methods, non-existent SDK calls, or wrong claw direction.',
      explanation:
        'The six-step autonomous: waitForStart → setPower(0.6) on both → sleep(1500) → ' +
        'clawServo.setPosition(0.0) (close) → clawServo.setPosition(1.0) (score) → setPower(0) (park). ' +
        'This is the complete leave-pick-score-park routine every FTC team writes in their first season.',
    },

    // ── 5. Debugging Challenge — code-fix ─────────────────────────────────────
    {
      id:    'fc-ex-5',
      title: 'Debugging Challenge',
      kind:  'code-fix',
      description:
        'Five short FTC code snippets — each has exactly one bug. ' +
        'Identify the buggy line and pick the correct fix.',
      codeFix: {
        rounds: [
          {
            id:    'dbg-1',
            title: 'Snippet 1 — Servo method error',
            code:
`// Lift arm servo to scoring position
armServo.setPower(0.75);
sleep(800);`,
            bugLineIndex: 1,
            fixOptions: [
              'armServo.setPosition(0.75);',
              'armServo.setPower(0.75);',
              'armMotor.setPosition(0.75);',
              'armServo.setSpeed(0.75);',
            ],
            correctFix:  'armServo.setPosition(0.75);',
            explanation:
              'Servo objects use setPosition(double), which takes a value from 0.0 to 1.0. ' +
              'setPower() is the DcMotor method — calling it on a Servo compiles but does nothing. ' +
              'armMotor would be a DcMotor, not a Servo. setSpeed() is not an FTC SDK method.',
          },
          {
            id:    'dbg-2',
            title: 'Snippet 2 — Wrong sensor method',
            code:
`// Emergency stop if wall detected
if (distanceSensor.isPressed()) {
    leftMotor.setPower(0);
    rightMotor.setPower(0);
}`,
            bugLineIndex: 1,
            fixOptions: [
              'if (distanceSensor.getDistance(DistanceUnit.CM) < 10) {',
              'if (distanceSensor.isPressed()) {',
              'if (distanceSensor.getColor() == Color.RED) {',
              'if (distanceSensor.getValue() < 10) {',
            ],
            correctFix:  'if (distanceSensor.getDistance(DistanceUnit.CM) < 10) {',
            explanation:
              'isPressed() belongs to TouchSensor, not DistanceSensor. ' +
              'getColor() is a ColorSensor method. getValue() is not a DistanceSensor API. ' +
              'DistanceSensor uses getDistance(DistanceUnit) to return a numeric distance — ' +
              'compare it to a threshold (e.g. < 10 cm) to detect a nearby wall.',
          },
          {
            id:    'dbg-3',
            title: 'Snippet 3 — Wrong loop type for TeleOp',
            code:
`// Main TeleOp drive loop
for (int i = 0; i < 100; i++) {
    leftMotor.setPower(-gamepad1.left_stick_y);
    rightMotor.setPower(-gamepad1.right_stick_y);
}`,
            bugLineIndex: 1,
            fixOptions: [
              'while (opModeIsActive()) {',
              'for (int i = 0; i < 100; i++) {',
              'while (true) {',
              'while (!opModeIsActive()) {',
            ],
            correctFix:  'while (opModeIsActive()) {',
            explanation:
              'A for loop runs a fixed number of times (100 here) and then exits — the robot stops responding. ' +
              'while(true) never exits cleanly and can crash the OpMode. ' +
              'while(!opModeIsActive()) runs when the match is NOT active. ' +
              'Only while(opModeIsActive()) keeps the TeleOp loop running for the entire match.',
          },
          {
            id:    'dbg-4',
            title: 'Snippet 4 — Wrong gamepad button',
            code:
`// Comment says B opens the claw
if (gamepad1.a) {
    clawServo.setPosition(1.0);
}`,
            bugLineIndex: 1,
            fixOptions: [
              'if (gamepad1.b) {',
              'if (gamepad1.a) {',
              'if (gamepad2.b) {',
              'if (gamepad1.y) {',
            ],
            correctFix:  'if (gamepad1.b) {',
            explanation:
              'The comment explicitly says "B opens the claw" but the code checks gamepad1.a (the A button). ' +
              'gamepad2.b would check Driver 2\'s controller. gamepad1.y is the Y button. ' +
              'Only gamepad1.b matches what the comment and game design intend.',
          },
          {
            id:    'dbg-5',
            title: 'Snippet 5 — Motor power out of range',
            code:
`// Reverse at full speed
leftMotor.setPower(-2.0);
rightMotor.setPower(-2.0);`,
            bugLineIndex: 1,
            fixOptions: [
              'leftMotor.setPower(-1.0);',
              'leftMotor.setPower(-2.0);',
              'leftMotor.setPower(-0.5);',
              'leftMotor.setPower(1.0);',
            ],
            correctFix:  'leftMotor.setPower(-1.0);',
            explanation:
              'DcMotor.setPower() accepts values from −1.0 to 1.0. ' +
              'Passing −2.0 is out of range — the SDK silently clamps it to −1.0 but the intent is unclear. ' +
              'setPower(1.0) is full speed forward, not reverse. ' +
              'setPower(-0.5) is half-speed reverse. Only setPower(-1.0) is full-speed reverse and valid.',
          },
        ],
      },
      hint:
        'Each snippet has exactly one bug. Look at: method names (setPower vs setPosition), ' +
        'sensor APIs (isPressed is TouchSensor only), loop types, button names, and power ranges.',
      explanation:
        'Five debugging patterns: wrong servo method, wrong sensor method, wrong loop construct, ' +
        'wrong button name, and out-of-range motor power. ' +
        'Recognising these patterns quickly is a core competition-day programming skill.',
    },

    // ── 6. Final Certification Exam — quiz ───────────────────────────────────
    {
      id:    'fc-ex-6',
      title: 'Final Certification Exam',
      kind:  'read-only',
      description:
        'You have reached the Final Certification Exam — 10 questions covering everything ' +
        'from P1 to P16. You need 8/10 (80%) to earn your Programming Academy Certificate. ' +
        'Read each question carefully. You may retake the exam if you score below 80%. ' +
        'Good luck, Cadet!',
      code:
`// The exam covers:
//  • Java basics: variables, types, methods, classes
//  • FTC SDK: OpModes, annotations, LinearOpMode
//  • Motors:   DcMotor, hardwareMap, setPower()
//  • Servos:   Servo, setPosition()
//  • Gamepads: gamepad1 / gamepad2, joysticks, buttons
//  • Sensors:  TouchSensor, ColorSensor, DistanceSensor
//  • TeleOp:   @TeleOp, while(opModeIsActive())
//  • Autonomous: @Autonomous, waitForStart(), sleep()
//
// Passing score: 8 / 10  (80%)
// Press Continue when ready.`,
      highlightLines: [11],
    },

  ],

  // ── Final Certification Exam Quiz ────────────────────────────────────────────
  quiz: [
    {
      question:     'Which annotation registers a class as a driver-controlled OpMode?',
      choices:      ['@TeleOp', '@Autonomous', '@LinearOpMode', '@OpMode'],
      correctIndex: 0,
      explanation:
        '@TeleOp registers the class for the driver-controlled period on the Driver Station. ' +
        '@Autonomous is for the autonomous period. @LinearOpMode and @OpMode are not real FTC annotations.',
    },
    {
      question:     'What is the valid range for DcMotor.setPower()?',
      choices:      ['-1.0 to 1.0', '0 to 100', '0.0 to 1.0', '-100 to 100'],
      correctIndex: 0,
      explanation:
        'DcMotor.setPower() accepts −1.0 (full reverse) to 1.0 (full forward), with 0 meaning stopped. ' +
        'Values outside this range are silently clamped by the SDK.',
    },
    {
      question:     'Which method controls a Servo\'s position?',
      choices:      ['setPosition(double)', 'setPower(double)', 'setAngle(double)', 'moveTo(double)'],
      correctIndex: 0,
      explanation:
        'Servo.setPosition(double) moves the servo to a position from 0.0 to 1.0. ' +
        'setPower() belongs to DcMotor. setAngle() and moveTo() are not FTC SDK methods.',
    },
    {
      question:     'What does waitForStart() do in a LinearOpMode?',
      choices:      [
        'Pauses execution until the Driver Station presses START',
        'Starts the motors immediately',
        'Waits 5 seconds regardless of the Driver Station',
        'Calls runOpMode() again',
      ],
      correctIndex: 0,
      explanation:
        'waitForStart() blocks execution at that line until the referee presses START on the Driver Station. ' +
        'It does not set a fixed delay — it responds to the actual START signal.',
    },
    {
      question:     'Which Java data type stores a true/false value?',
      choices:      ['boolean', 'int', 'String', 'double'],
      correctIndex: 0,
      explanation:
        'boolean stores true or false. int stores whole numbers, double stores decimals, ' +
        'and String stores text. Gamepad button properties like gamepad1.a are booleans.',
    },
    {
      question:     'Which object provides access to Driver 1\'s gamepad input?',
      choices:      ['gamepad1', 'gamepad2', 'controller1', 'driverStation'],
      correctIndex: 0,
      explanation:
        'gamepad1 is the built-in LinearOpMode field for Driver 1\'s controller. ' +
        'gamepad2 is Driver 2\'s. controller1 and driverStation are not FTC SDK fields.',
    },
    {
      question:     'Which annotation registers an OpMode for the autonomous period?',
      choices:      ['@Autonomous', '@TeleOp', '@Auto', '@LinearOpMode'],
      correctIndex: 0,
      explanation:
        '@Autonomous places the OpMode in the Autonomous slot on the Driver Station. ' +
        '@TeleOp is for driver control. @Auto and @LinearOpMode are not valid FTC annotations.',
    },
    {
      question:     'What is the valid range for Servo.setPosition()?',
      choices:      ['0.0 to 1.0', '-1.0 to 1.0', '0 to 180', '0 to 360'],
      correctIndex: 0,
      explanation:
        'Servo.setPosition() accepts 0.0 (one extreme) to 1.0 (other extreme). ' +
        'The underlying angle depends on the servo type but the SDK always uses 0.0–1.0.',
    },
    {
      question:     'Which FTC SDK method pauses an autonomous routine for 2 seconds?',
      choices:      ['sleep(2000)', 'wait(2000)', 'pause(2000)', 'Thread.sleep(2000)'],
      correctIndex: 0,
      explanation:
        'LinearOpMode.sleep(long ms) pauses for the given milliseconds. ' +
        'wait() is not an FTC SDK method. pause() does not exist. ' +
        'Thread.sleep() is the raw Java method — it compiles but requires a try/catch that LinearOpMode handles for you.',
    },
    {
      question:     'Which loop keeps a TeleOp program running as long as the OpMode is active?',
      choices:      [
        'while (opModeIsActive())',
        'while (true)',
        'for (int i = 0; i < 120; i++)',
        'while (!opModeIsActive())',
      ],
      correctIndex: 0,
      explanation:
        'opModeIsActive() returns true while the match is running and false when it ends (time up or STOP pressed). ' +
        'while(true) never exits cleanly. A for loop runs a fixed number of times. ' +
        'while(!opModeIsActive()) runs when the match is NOT active.',
    },
  ],
};
