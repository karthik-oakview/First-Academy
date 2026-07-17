import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-020 — "Sensors – Helping the Robot Make Decisions" ──────────────────
// Lesson P14 in the Programming series.
// Teaches what sensors do, the difference between inputs (sensors) and outputs
// (motors/servos), how Touch, Color, Distance, and IMU sensors are used,
// and how sensor values drive if-statement decisions in FTC code.
// 100 XP · Sensor Specialist badge · ~20-25 min

export const STUDIO_LESSON_P14: StudioLesson = {
  missionId:  'MSN-020',
  title:      'Sensors – Helping the Robot Make Decisions',
  subtitle:   'TouchSensor, ColorSensor, DistanceSensor, IMU — the robot\'s eyes and ears.',
  xp:         100,
  badge:      'sensor-specialist',
  badgeEmoji: '🔬',
  badgeLabel: 'Sensor Specialist',
  passThreshold: 4,

  completionMessage:
    'You can now read FTC sensors in Java. ' +
    'Sensors turn a robot from a machine that blindly follows commands into one that reacts to the world. ' +
    'touch.isPressed(), distance.getDistance(), color.red() — read a value, check it in an if-statement, ' +
    'respond with a motor or servo. That three-step pattern powers every smart FTC robot. ' +
    'Next up: combining motors, servos, gamepads, and sensors into a complete TeleOp program.',

  exercises: [

    // ── 1. Read-Only — Meet the FTC Sensors ──────────────────────────────────
    {
      id:    'p14-ex-1',
      title: 'Meet the FTC Sensors',
      kind:  'read-only',
      description:
        'Sensors are the robot\'s inputs — they gather information about the world. ' +
        'Motors and servos are outputs — they act on that information. ' +
        'The FTC SDK provides four sensor classes you\'ll use most often.',
      code:
`// ── Inputs (sensors) — gather information ──────────────────────────────
TouchSensor    touch;     // pressed or not pressed (true/false)
ColorSensor    color;     // red, green, blue light levels (0–255)
DistanceSensor distance;  // distance to nearest object (cm / inches)
IMU            imu;       // robot heading, pitch, roll (degrees)

// ── Declare and map (same pattern as DcMotor and Servo) ─────────────────
touch    = hardwareMap.get(TouchSensor.class,    "touch_sensor");
color    = hardwareMap.get(ColorSensor.class,    "color_sensor");
distance = hardwareMap.get(DistanceSensor.class, "front_distance");
// IMU is built into the Control Hub — no port name needed

// ── Read sensor values ───────────────────────────────────────────────────
boolean pressed  = touch.isPressed();                         // true / false
double  cm       = distance.getDistance(DistanceUnit.CM);     // e.g. 23.7
int     redLevel = color.red();                               // 0 – 255
// Use values in if-statements to make the robot react:
if (pressed) { armMotor.setPower(0); }`,
      highlightLines: [2, 3, 4, 5, 8, 9, 10, 14, 15, 16, 18],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      explanation:
        'Every sensor follows the same three-step pattern: declare the object, ' +
        'retrieve it from hardwareMap, then call its read method in a loop. ' +
        'Sensors are inputs — they return values. Motors are outputs — they receive values. ' +
        'Connecting a sensor read to a motor command is the core of autonomous decision-making.',
    },

    // ── 2. Java-Anatomy — Anatomy of a Sensor Decision ───────────────────────
    {
      id:    'p14-ex-2',
      title: 'Anatomy of a Sensor Decision',
      kind:  'java-anatomy',
      description:
        'A sensor if-statement has four key parts. ' +
        'Click each colour-coded section to learn what it does.',
      javaAnatomy: {
        fullStatement:
`if (distance.getDistance(DistanceUnit.CM) < 10) { leftMotor.setPower(0); }`,
        parts: [
          {
            id:         'p14-sensor',
            code:       'distance.getDistance(DistanceUnit.CM)',
            colorClass: 'text-sky-400',
            label:      'Sensor Read',
            explanation:
              'distance is a DistanceSensor object retrieved from hardwareMap. ' +
              'getDistance(DistanceUnit.CM) asks the sensor: "how far is the nearest object, in centimetres?" ' +
              'It returns a double — e.g. 23.7. ' +
              'You must pass a unit (DistanceUnit.CM or DistanceUnit.INCH); otherwise the method won\'t compile.',
          },
          {
            id:         'p14-operator',
            code:       '< 10',
            colorClass: 'text-rose-400',
            label:      'Comparison',
            explanation:
              '< 10 checks whether the sensor reading is less than 10 cm. ' +
              'The result is a boolean: true if the object is closer than 10 cm, false otherwise. ' +
              'Common FTC comparisons: < (less than), > (greater than), == (equal to). ' +
              'This threshold (10) is a number you choose to match your robot\'s stopping distance.',
          },
          {
            id:         'p14-branch',
            code:       'leftMotor.setPower(0)',
            colorClass: 'text-emerald-400',
            label:      'Robot Action',
            explanation:
              'This is the output: if the condition is true, stop the left motor. ' +
              'In a real OpMode you\'d stop both motors: leftMotor.setPower(0); rightMotor.setPower(0). ' +
              'The action can be anything — set a servo position, run a different motor, log telemetry. ' +
              'Sensors decide; motors and servos act.',
          },
          {
            id:         'p14-if',
            code:       'if (...)',
            colorClass: 'text-amber-400',
            label:      'if-Statement',
            explanation:
              'The if-statement is the bridge between a sensor value and a robot action. ' +
              'Without it the robot never reacts — it just follows fixed commands. ' +
              'With it, the robot evaluates the sensor every loop iteration and responds in real time. ' +
              'This is what makes autonomous and reactive TeleOp programs possible.',
          },
        ],
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint:    'Click all four colour-coded parts: the sensor read, the comparison, the robot action, and the if keyword.',
      explanation:
        'if (distance.getDistance(DistanceUnit.CM) < 10) { leftMotor.setPower(0); } — ' +
        'read the sensor, compare to a threshold, execute a robot action. ' +
        'This three-part pattern is the foundation of every FTC autonomous routine. ' +
        'Change the sensor object and the threshold to make any decision-based behavior.',
    },

    // ── 3. Variable-Match — Match Sensor to Its Job ───────────────────────────
    {
      id:    'p14-ex-3',
      title: 'Match Sensor to Its Job',
      kind:  'variable-match',
      description:
        'Each FTC sensor has a specific purpose. ' +
        'Match each sensor to the job it performs on the robot. ' +
        'Click a sensor, then click its matching purpose.',
      variableMatch: {
        pairs: [
          {
            varId:   'snr-touch',
            varName: 'TouchSensor',
            valueId: 'job-pressed',
          },
          {
            varId:   'snr-color',
            varName: 'ColorSensor',
            valueId: 'job-color',
          },
          {
            varId:   'snr-dist',
            varName: 'DistanceSensor',
            valueId: 'job-distance',
          },
          {
            varId:   'snr-imu',
            varName: 'IMU',
            valueId: 'job-heading',
          },
        ],
        values: [
          { id: 'job-pressed',  display: '👆 Detects when a button is pressed'      },
          { id: 'job-color',    display: '🎨 Detects red, green, and blue levels'   },
          { id: 'job-distance', display: '📏 Measures distance to an object'        },
          { id: 'job-heading',  display: '🧭 Measures robot heading & orientation'  },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 500 },
        { kind: 'turn-left', duration: 400 },
        { kind: 'forward',   duration: 400 },
        { kind: 'idle',      duration: 300 },
      ],
      hint:
        'Touch sensors detect physical contact (pressed/not pressed). ' +
        'Color sensors read red, green, and blue light intensity. ' +
        'Distance sensors measure how far away the nearest object is. ' +
        'The IMU (Inertial Measurement Unit) is built into the Control Hub and measures heading.',
      explanation:
        'TouchSensor.isPressed() → true/false button press. ' +
        'ColorSensor.red() / .blue() / .green() → 0–255 light intensity. ' +
        'DistanceSensor.getDistance() → centimetres or inches. ' +
        'IMU → robot heading in degrees — critical for straight-line driving and turning to a specific angle.',
    },

    // ── 4. If-Branch — Which Branch Runs? ────────────────────────────────────
    {
      id:    'p14-ex-4',
      title: 'Read the Sensor Code',
      kind:  'if-branch',
      description:
        'The distance sensor reads 6 cm. Trace through the code and decide which branch will execute.',
      ifBranch: {
        code:
`double cm = distance.getDistance(DistanceUnit.CM);
// sensor currently reads: 6.0 cm

if (cm < 10) {
    leftMotor.setPower(0);
    rightMotor.setPower(0);
} else {
    leftMotor.setPower(0.5);
    rightMotor.setPower(0.5);
}`,
        question: 'The distance sensor reads 6 cm. What does the robot do?',
        options:  ['Stop both motors', 'Drive forward at half speed'],
        correct:  'Stop both motors',
        trueBranchLines:  [4, 5, 6],
        falseBranchLines: [7, 8, 9],
      },
      robotBehavior: [
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 600 },
        { kind: 'forward', duration: 400 },
      ],
      hint:    '6 cm < 10 cm is true — so the if-branch runs. The else-branch is skipped.',
      explanation:
        '6 < 10 evaluates to true, so the if-branch executes: both motors stop. ' +
        'The else-branch (drive at half speed) is skipped completely. ' +
        'If the sensor had read 15 cm, the condition would be false — motors would keep driving. ' +
        'This is how distance-based stopping works in FTC autonomous programs.',
    },

    // ── 5. If-Simulator — Sensor Simulator ───────────────────────────────────
    {
      id:    'p14-ex-5',
      title: 'Sensor Simulator',
      kind:  'if-simulator',
      description:
        'This FTC robot reads two sensors every loop. ' +
        'Drag each slider to change the sensor reading and watch the robot react in real time.',
      ifSimulator: {
        sensors: [
          {
            id:    'dist',
            label: 'Distance Sensor (cm)',
            value: 35,
            min:   0,
            max:   60,
            step:  1,
            unit:  'cm',
          },
          {
            id:    'redLevel',
            label: 'Color Sensor – Red',
            value: 50,
            min:   0,
            max:   255,
            step:  5,
            unit:  '',
          },
        ],
        rules: [
          {
            id:          'distance-stop',
            label:       'Distance Check',
            sensorId:    'dist',
            condition:   'distance < 10 cm',
            operator:    '<',
            threshold:   10,
            trueAction:  'Stop Drive Motors',
            falseAction: 'Continue Driving',
          },
          {
            id:          'color-claw',
            label:       'Color Check',
            sensorId:    'redLevel',
            condition:   'color.red() > 150',
            operator:    '>',
            threshold:   150,
            trueAction:  'Open Claw (red game piece detected)',
            falseAction: 'Keep Claw Closed',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',   duration: 600 },
        { kind: 'idle',      duration: 400 },
        { kind: 'forward',   duration: 500 },
        { kind: 'turn-left', duration: 300 },
      ],
      hint:
        'Drag Distance below 10 cm to trigger the stop. ' +
        'Drag Red above 150 to simulate detecting a red game piece and opening the claw.',
      explanation:
        'Both sensors evaluate independently every loop iteration — dozens of times per second. ' +
        'The distance check prevents the robot from colliding with walls or field elements. ' +
        'The color check lets the robot identify and react to specific game pieces. ' +
        'Combining sensor checks is how FTC robots perform complex autonomous behaviors.',
    },

    // ── 6. Drag-Blocks — Build the Decision ──────────────────────────────────
    {
      id:    'p14-ex-6',
      title: 'Build the Sensor Decision',
      kind:  'drag-blocks',
      description:
        'Objective: "If the touch sensor is pressed, stop the arm motor." ' +
        'Arrange the correct code lines from the tray into the right order.',
      blocks: [
        { id: 'db-if',    label: 'if-check',   code: 'if (touch.isPressed()) {'          },
        { id: 'db-stop',  label: 'stop arm',   code: '    armMotor.setPower(0);'          },
        { id: 'db-close', label: 'close brace', code: '}'                                 },
        { id: 'db-dist',  label: 'Distractor', code: 'if (distance.getDistance() < 10) {' },
        { id: 'db-run',   label: 'Distractor', code: '    armMotor.setPower(1.0);'        },
        { id: 'db-col',   label: 'Distractor', code: 'if (color.red() > 150) {'           },
      ],
      solution: ['db-if', 'db-stop', 'db-close'],
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 500 },
      ],
      hint:
        'You need three lines: the if-statement checking touch.isPressed(), ' +
        'the arm stop inside the braces, and the closing brace. ' +
        'Ignore the distance and color checks — the objective is about the touch sensor.',
      explanation:
        'if (touch.isPressed()) { armMotor.setPower(0); } — ' +
        'three lines that implement a physical limit switch for the arm. ' +
        'When the touch sensor is pressed (e.g., the arm hits a hard stop), the motor cuts power. ' +
        'This prevents the arm from burning out its motor by pushing against a mechanical limit.',
    },

    // ── 7. Fill-Blanks — Debug the Sensor Code ───────────────────────────────
    {
      id:    'p14-ex-7',
      title: 'Debug the Sensor Code',
      kind:  'fill-blanks',
      description:
        'Each line below has one error. Choose the correct fix for each blank.',
      codeTemplate:
`// Error 1: wrong method name — isPress() does not exist on TouchSensor
if (touch.%%BLANK_method%%()) {
    armMotor.setPower(0);
}

// Error 2: missing DistanceUnit argument — getDistance() requires a unit
double cm = distance.getDistance(%%BLANK_unit%%);

// Error 3: wrong sensor for detecting color — which object reads colour?
if (%%BLANK_sensor%%.red() > 150) {
    clawServo.setPosition(1.0);
}

// Error 4: wrong comparison — to stop when distance is LESS than 10, use:
if (distance.getDistance(DistanceUnit.CM) %%BLANK_op%% 10) {
    leftMotor.setPower(0);
}`,
      blanks: {
        method: {
          options: ['isPressed', 'isPress', 'pressed', 'isActive'],
          correct:  'isPressed',
        },
        unit: {
          options: ['DistanceUnit.CM', 'DistanceUnit', '"cm"', 'CM'],
          correct:  'DistanceUnit.CM',
        },
        sensor: {
          options: ['color', 'distance', 'touch', 'imu'],
          correct:  'color',
        },
        op: {
          options: ['<', '>', '==', '>='],
          correct:  '<',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 500 },
      ],
      hint:
        'TouchSensor uses isPressed() — not isPress(). ' +
        'getDistance() requires DistanceUnit.CM or DistanceUnit.INCH as an argument. ' +
        'color.red() is a method on ColorSensor — not distance or touch. ' +
        'To stop when something is closer than 10 cm, use < (less than).',
      explanation:
        'Four common sensor bugs: ' +
        '(1) isPress() — the correct method is isPressed() with a "d". ' +
        '(2) getDistance() without a unit throws a compile error — always pass DistanceUnit.CM or INCH. ' +
        '(3) Calling .red() on the wrong object — only ColorSensor has colour methods. ' +
        '(4) Using > instead of < for "stop when close" — the robot would stop only when far away.',
    },

  ],

  quiz: [

    // Q1
    {
      question: 'Which FTC sensor detects whether a physical button or limit has been pressed?',
      choices: [
        'ColorSensor',
        'DistanceSensor',
        'TouchSensor',
        'IMU',
      ],
      correctIndex: 2,
      explanation:
        'TouchSensor.isPressed() returns true when the sensor is physically contacted and false otherwise. ' +
        'It acts like a button or limit switch — useful for stopping a motor when the arm reaches its maximum travel. ' +
        'ColorSensor reads light, DistanceSensor measures range, and the IMU measures orientation.',
    },

    // Q2
    {
      question: 'What does distance.getDistance(DistanceUnit.CM) return?',
      choices: [
        'true or false depending on proximity',
        'A double representing the distance to the nearest object in centimetres',
        'The color of the nearest object',
        'The robot\'s current heading in degrees',
      ],
      correctIndex: 1,
      explanation:
        'getDistance(DistanceUnit.CM) returns a double — for example 23.7. ' +
        'It is not a boolean; you compare the returned value inside an if-statement. ' +
        'You must pass a unit argument (DistanceUnit.CM or DistanceUnit.INCH) — ' +
        'calling getDistance() without one will not compile.',
    },

    // Q3
    {
      question: 'A team wants the robot to stop when an object is closer than 15 cm. Which code is correct?',
      choices: [
        'if (distance.getDistance(DistanceUnit.CM) > 15) { leftMotor.setPower(0); }',
        'if (distance.isPressed()) { leftMotor.setPower(0); }',
        'if (distance.getDistance(DistanceUnit.CM) < 15) { leftMotor.setPower(0); }',
        'if (distance.getDistance() < 15) { leftMotor.setPower(0); }',
      ],
      correctIndex: 2,
      explanation:
        '"Closer than 15 cm" means the reading is less than 15 — use < not >. ' +
        'isPressed() belongs to TouchSensor, not DistanceSensor. ' +
        'getDistance() without a unit argument will not compile. ' +
        'The correct and complete line is: distance.getDistance(DistanceUnit.CM) < 15.',
    },

    // Q4
    {
      question: 'In FTC programming, which of the following is an INPUT?',
      choices: [
        'leftMotor.setPower(1.0)',
        'clawServo.setPosition(0.5)',
        'color.red()',
        'armMotor.setPower(0.8)',
      ],
      correctIndex: 2,
      explanation:
        'Sensors are inputs — they return values that your code reads. ' +
        'Motors and servos are outputs — they receive values that make them move. ' +
        'color.red() reads a value from the color sensor (input). ' +
        'setPower() and setPosition() send commands to hardware (output). ' +
        'The distinction matters: outputs never return useful data on their own.',
    },

    // Q5
    {
      question: 'A robot arm keeps burning out because it hits a hard stop. Which sensor and code would fix this?',
      choices: [
        'IMU — if (imu.getHeading() > 90) { armMotor.setPower(0); }',
        'TouchSensor — if (touch.isPressed()) { armMotor.setPower(0); }',
        'ColorSensor — if (color.red() > 200) { armMotor.setPower(0); }',
        'DistanceSensor — if (distance.getDistance(DistanceUnit.CM) < 5) { armMotor.setPower(0); }',
      ],
      correctIndex: 1,
      explanation:
        'A TouchSensor mounted at the arm\'s limit acts as a physical stop switch. ' +
        'When the arm reaches its maximum travel it presses the sensor, isPressed() returns true, ' +
        'and the motor is immediately cut to zero power — preventing burnout. ' +
        'This is one of the most common and reliable limit-switch patterns in FTC.',
    },

  ],
};
