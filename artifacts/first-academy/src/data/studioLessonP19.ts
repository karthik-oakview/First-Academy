import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-058 — "IMU & Advanced Sensors" ──────────────────────────────────────
// Lesson P19 in the Advanced Programming series.
// Students learn how an IMU provides orientation data, what heading/pitch/roll
// mean, how sensor feedback improves autonomous accuracy, and how to use sensor
// readings to stop a turn at a precise heading.
// 100 XP · IMU Navigator badge · ~20-25 min

export const STUDIO_LESSON_P19: StudioLesson = {
  missionId:  'MSN-058',
  title:      'IMU & Advanced Sensors',
  subtitle:   'Use sensor feedback to make your robot\'s autonomous behavior accurate and reliable.',
  xp:         100,
  badge:      'imu-navigator',
  badgeEmoji: '🧭',
  badgeLabel: 'IMU Navigator',
  passThreshold: 5,

  completionMessage:
    'You\'ve mastered IMU and sensor feedback. ' +
    'An IMU measures orientation — heading, pitch, and roll — giving the robot a sense of how it is positioned in space. ' +
    'Heading is the most important axis in FTC autonomous: it tells the robot which direction it is facing. ' +
    'Closed-loop control uses sensor feedback to correct the robot\'s behavior in real time, ' +
    'while open-loop control just sends a command and hopes for the best. ' +
    'Real sensors have noise, drift, and calibration error — good code accounts for all three. ' +
    'Next up: continue the Advanced Programming track.',

  exercises: [

    // ── 1. Robot-Dashboard — What Is an IMU? ──────────────────────────────────
    {
      id:    'p19-ex-1',
      title: 'What Is an IMU?',
      kind:  'robot-dashboard',
      description:
        'An IMU — Inertial Measurement Unit — tells the robot how it is oriented in space. ' +
        'It measures three axes of rotation. ' +
        'Click each axis below to see what it measures and how it moves the robot.',
      code:
`// Accessing the IMU in FTC:
IMU imu = hardwareMap.get(IMU.class, "imu");

// Reading orientation:
YawPitchRollAngles angles =
    imu.getRobotYawPitchRollAngles();

double heading = angles.getYaw();    // left/right
double pitch   = angles.getPitch();  // front/back tilt
double roll    = angles.getRoll();   // side tilt`,
      robotDashboard: {
        variables: [
          { id: 'axis',    label: 'Selected Axis',    value: '— click an axis below' },
          { id: 'what',    label: 'What it measures', value: '—'                     },
          { id: 'ftcUse',  label: 'Used in FTC for',  value: '—'                     },
        ],
        actions: [
          {
            label:   'Heading / Yaw — left/right rotation',
            updates: {
              axis:   { op: 'set', value: 'HEADING (YAW)'                                        },
              what:   { op: 'set', value: 'Left/right rotation around the robot\'s vertical axis'  },
              ftcUse: { op: 'set', value: 'Turning to a specific direction on the field'           },
            },
            explanation:
              'Heading — also called yaw — is the most important IMU axis for FTC autonomous. ' +
              'It measures which direction the robot is facing on the field. ' +
              '0° is the starting direction, 90° is a quarter-turn right, ' +
              '180° is fully reversed, and 270° (or -90°) is a quarter-turn left. ' +
              'getYaw() returns this value in degrees.',
          },
          {
            label:   'Pitch — front/back tilt',
            updates: {
              axis:   { op: 'set', value: 'PITCH'                                              },
              what:   { op: 'set', value: 'Front/back tilt around the robot\'s side-to-side axis' },
              ftcUse: { op: 'set', value: 'Detecting if the robot is going up or down a ramp'  },
            },
            explanation:
              'Pitch measures the forward/backward tilt of the robot. ' +
              'If the front of the robot dips down, pitch goes negative. ' +
              'If the robot climbs a ramp nose-up, pitch goes positive. ' +
              'Pitch is less commonly used in standard FTC autonomous but matters on uneven terrain.',
          },
          {
            label:   'Roll — side tilt',
            updates: {
              axis:   { op: 'set', value: 'ROLL'                                              },
              what:   { op: 'set', value: 'Side-to-side tilt around the robot\'s front-back axis' },
              ftcUse: { op: 'set', value: 'Detecting if the robot is leaning or tipping sideways' },
            },
            explanation:
              'Roll measures how much the robot is leaning left or right. ' +
              'On a flat field, roll stays near 0°. ' +
              'If the robot runs over a game element and tilts, roll changes. ' +
              'Like pitch, roll is rarely used in standard FTC programs, but it is good to know it exists.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'strafe-left',  duration: 500 },
        { kind: 'idle',         duration: 300 },
        { kind: 'strafe-right', duration: 500 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'Click all three axes in order — HEADING, PITCH, ROLL. ' +
        'Focus on HEADING, which is the axis FTC programmers use most in autonomous routines.',
      explanation:
        'An IMU measures three axes of rotation: heading (yaw), pitch, and roll. ' +
        'In FTC, heading is the critical value — it tells the robot which direction it is facing. ' +
        'getYaw() returns the heading angle in degrees. ' +
        'Pitch and roll matter when the robot encounters uneven terrain.',
    },

    // ── 2. Predict-Value — Heading ─────────────────────────────────────────────
    {
      id:    'p19-ex-2',
      title: 'Understanding Heading',
      kind:  'predict-value',
      description:
        'Heading — or yaw — tells the robot which direction it is facing relative to its starting orientation. ' +
        '0° is straight ahead. Positive angles turn clockwise. ' +
        'Trace through the compass below and identify what 90° means for the robot.',
      code:
`// Robot heading compass (top-down view):
//
//        0° (straight ahead)
//         ↑
//  270° ← 🤖 → 90°
//         ↓
//        180° (fully reversed)
//
// imu.getRobotYawPitchRollAngles().getYaw()`,
      predictValue: {
        varName: 'heading at 90°',
        steps: [
          {
            code:        'Robot starts facing the wall ahead  →  heading = 0°',
            resultValue: '0°',
          },
          {
            code:        'Robot turns clockwise (right)  →  halfway to 90°...',
            resultValue: '45°',
          },
          {
            code:        'Robot continues clockwise turn  →  heading = ?',
            resultValue: '90°',
          },
          {
            code:        'At 90°, which direction is the robot facing?',
            resultValue: 'RIGHT (90° clockwise from start)',
          },
        ],
        options: [
          'RIGHT (90° clockwise from start)',
          'LEFT (90° counter-clockwise)',
          'BACKWARDS (180° from start)',
          'STRAIGHT AHEAD (same as 0°)',
        ],
        correct: 'RIGHT (90° clockwise from start)',
      },
      robotBehavior: [
        { kind: 'strafe-right', duration: 700 },
        { kind: 'idle',         duration: 400 },
      ],
      hint:
        'Think about the compass: 0° is straight ahead. ' +
        'Turning clockwise adds degrees — 90° is a quarter-turn to the right.',
      explanation:
        '90° is a quarter-turn clockwise — the robot is now facing RIGHT relative to its starting direction. ' +
        'The heading compass in FTC works like a clock: ' +
        '0° = forward, 90° = right, 180° = reversed, 270° = left. ' +
        'When you call imu.getRobotYawPitchRollAngles().getYaw(), you get this angle in degrees.',
    },

    // ── 3. Variable-Box — Using the IMU to Turn ────────────────────────────────
    {
      id:    'p19-ex-3',
      title: '⭐ Using the IMU to Turn',
      kind:  'variable-box',
      description:
        'Instead of running a motor for a fixed time, the robot can use the IMU to stop turning ' +
        'exactly when it reaches the target heading. ' +
        'Step through the simulation below to see how a 90° turn works.',
      code:
`// IMU-controlled turn to 90°:
double targetHeading = 90.0;

while (imu.getYaw() < targetHeading) {
    // keep turning
    leftMotor.setPower(0.4);
    rightMotor.setPower(-0.4);
}
// stop exactly at target
leftMotor.setPower(0);
rightMotor.setPower(0);`,
      variableBox: {
        variables: [
          { id: 'target',  name: 'targetHeading', value: '—'   },
          { id: 'current', name: 'currentHeading', value: '—'  },
          { id: 'motor',   name: 'motorState',     value: '—'  },
        ],
        actions: [
          {
            label:   'Set target and begin turn',
            updates: {
              target:  { op: 'set', value: '90°'                      },
              current: { op: 'set', value: '0°  (starting position)'  },
              motor:   { op: 'set', value: 'TURNING  (power: 0.4)'    },
            },
            explanation:
              'targetHeading is set to 90°. The IMU currently reads 0°. ' +
              'The while loop condition (imu.getYaw() < 90.0) is TRUE — the motors start turning. ' +
              'Left motor forward, right motor backward = clockwise spin.',
          },
          {
            label:   'Checking heading... (mid-turn)',
            updates: {
              target:  { op: 'set', value: '90°'                  },
              current: { op: 'set', value: '42°  (still turning)' },
              motor:   { op: 'set', value: 'TURNING  (power: 0.4)' },
            },
            explanation:
              '42° < 90° — the while condition is still TRUE. ' +
              'Motors continue turning. The IMU reads every loop iteration. ' +
              'This is the key advantage: the robot checks its own heading in real time.',
          },
          {
            label:   'Approaching target heading',
            updates: {
              target:  { op: 'set', value: '90°'                    },
              current: { op: 'set', value: '88°  (almost there...)'  },
              motor:   { op: 'set', value: 'TURNING  (power: 0.4)'   },
            },
            explanation:
              '88° < 90° — still turning. The loop runs one more time. ' +
              'In real code you would reduce motor power as you approach the target ' +
              'to avoid overshooting, but for clarity this example uses constant speed.',
          },
          {
            label:   'Target reached — STOP!',
            updates: {
              target:  { op: 'set', value: '90°'                      },
              current: { op: 'set', value: '90° ✅  (target reached)' },
              motor:   { op: 'set', value: 'STOPPED  (power: 0)'      },
            },
            explanation:
              '90° is NOT less than 90° — the while loop condition is now FALSE. ' +
              'Execution exits the loop. Both motors are set to 0. ' +
              'The robot stopped at exactly 90°. ' +
              'Without the IMU, the robot would rely on time — and friction, load, and battery level ' +
              'all cause time-based turns to drift. The IMU removes that guesswork.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'strafe-right', duration: 600 },
        { kind: 'idle',         duration: 300 },
        { kind: 'strafe-right', duration: 600 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'Watch how currentHeading is compared to targetHeading each step. ' +
        'The while loop keeps turning until the two values match.',
      explanation:
        'The IMU turns the robot into its own feedback system. ' +
        'The while loop checks the heading every iteration — the robot stops the instant it reaches 90°. ' +
        'Compare this to "turn motor for 800ms" — tiny differences in battery charge, floor friction, or load ' +
        'all cause that approach to land somewhere between 85° and 95°. ' +
        'The IMU consistently hits exactly 90°.',
    },

    // ── 4. Predict-Value — Sensor Feedback ────────────────────────────────────
    {
      id:    'p19-ex-4',
      title: 'Open-Loop vs Closed-Loop',
      kind:  'predict-value',
      description:
        'Open-loop control sends a command without checking the result. ' +
        'Closed-loop control reads a sensor and corrects the robot\'s behavior based on what it measures. ' +
        'Trace through the comparison below and identify which approach is more reliable.',
      code:
`// Open-loop (no feedback):
leftMotor.setPower(0.4);
rightMotor.setPower(-0.4);
sleep(800);         // hope 800ms = 90°
leftMotor.setPower(0);
rightMotor.setPower(0);

// Closed-loop (IMU feedback):
while (imu.getYaw() < 90.0) {
    leftMotor.setPower(0.4);
    rightMotor.setPower(-0.4);
}
leftMotor.setPower(0);
rightMotor.setPower(0);`,
      predictValue: {
        varName: 'more reliable approach',
        steps: [
          {
            code:        'Open-loop: motor runs for 800ms  →  robot turns ~88°',
            resultValue: 'May overshoot or undershoot',
          },
          {
            code:        'Open-loop: battery at 80%  →  robot turns only 82°',
            resultValue: 'Error grows with each run',
          },
          {
            code:        'Closed-loop: IMU reads heading every loop  →  stops at exactly 90°',
            resultValue: 'Accurate every time',
          },
          {
            code:        'Which approach reaches an exact heading more reliably?',
            resultValue: 'Closed-loop (sensor feedback)',
          },
        ],
        options: [
          'Closed-loop (sensor feedback)',
          'Open-loop (fixed time)',
          'Both are equally reliable',
          'Neither — just estimate the angle',
        ],
        correct: 'Closed-loop (sensor feedback)',
      },
      robotBehavior: [
        { kind: 'strafe-left',  duration: 500 },
        { kind: 'idle',         duration: 400 },
        { kind: 'strafe-right', duration: 500 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'Think about what happens when the robot\'s battery is not fully charged. ' +
        'Which approach adjusts automatically?',
      explanation:
        'Closed-loop control is more reliable because it adjusts to real-world conditions. ' +
        'A time-based (open-loop) turn assumes constant motor speed, battery level, and floor friction — ' +
        'all of which change match to match. ' +
        'The IMU-based (closed-loop) turn checks the actual heading and stops when the goal is reached, ' +
        'regardless of those variables.',
    },

    // ── 5. Mission-Sequence — Sensor Accuracy ─────────────────────────────────
    {
      id:    'p19-ex-5',
      title: 'Sensor Accuracy: Noise, Drift, and Calibration',
      kind:  'mission-sequence',
      description:
        'Real sensors are not perfect. Three common issues affect IMU readings: ' +
        'noise (small random variations), drift (slow creep over time), and calibration error (constant offset at startup). ' +
        'Identify which problem each scenario describes.',
      missionSequence: {
        introMessage:
          '> Loading sensor diagnostics...\n' +
          '> IMU readings captured during autonomous.\n' +
          '> Identify each issue type.',
        steps: [
          {
            id:             'seq-noise',
            consoleMessage:
              '> Sensor log — robot stationary, target: 90°\n' +
              '> 89.7°  90.2°  89.9°  90.4°  89.8°  90.1°\n' +
              '> Small random variations around the target...',
            question:
              'The robot is stationary but the IMU readings bounce slightly around 90°. What is this called?',
            choices: [
              'Noise — small random variations in sensor readings',
              'Drift — slow creep away from the correct value over time',
              'Calibration error — a constant offset from the start',
              'Hardware failure',
            ],
            correct:     'Noise — small random variations in sensor readings',
            explanation:
              'Sensor noise is the natural, random fluctuation in any measurement device. ' +
              'The IMU oscillates by a fraction of a degree even when the robot is perfectly still. ' +
              'In code, you account for noise by checking if heading is within a tolerance band: ' +
              'if (Math.abs(heading - target) < 2.0) instead of if (heading == target).',
          },
          {
            id:             'seq-calibration',
            consoleMessage:
              '> Robot placed at 0°, IMU initialized.\n' +
              '> Before robot moves, IMU reads: 3.5°\n' +
              '> Robot has not moved at all...',
            question:
              'The IMU reads 3.5° before the robot has moved at all. What is this called?',
            choices: [
              'Calibration error — a fixed offset present from the start',
              'Noise — small random variations in sensor readings',
              'Drift — slow creep away from the correct value over time',
              'Normal behavior — all IMUs start at 3.5°',
            ],
            correct:     'Calibration error — a fixed offset present from the start',
            explanation:
              'Calibration error is a fixed offset that exists before any movement. ' +
              'It means the IMU\'s zero point does not align with the robot\'s actual starting orientation. ' +
              'FTC SDK handles most calibration automatically, but it is important to initialize the IMU ' +
              'while the robot is completely still at the start of autonomous.',
          },
          {
            id:             'seq-drift',
            consoleMessage:
              '> Robot facing 90°, autonomous starts.\n' +
              '> After 10 sec: 90.3°   After 20 sec: 91.2°\n' +
              '> After 30 sec: 92.8°   After 45 sec: 94.1°\n' +
              '> Robot has not turned — heading keeps climbing...',
            question:
              'The robot is stationary but the heading slowly increases over time. What is this called?',
            choices: [
              'Drift — a slow creep away from the correct value over time',
              'Noise — small random variations in sensor readings',
              'Calibration error — a fixed offset from the start',
              'A broken motor encoder',
            ],
            correct:     'Drift — a slow creep away from the correct value over time',
            explanation:
              'Drift is a gradual, accumulating error that grows the longer the IMU runs. ' +
              'It is caused by tiny integration errors inside the sensor. ' +
              'In a short FTC autonomous (30 seconds), drift is usually small enough to ignore. ' +
              'For longer periods, reset the IMU reference point periodically or use another sensor to correct it.',
          },
        ],
        successMessage:
          '> ✅ Sensor accuracy diagnostics complete!\n' +
          '> Noise: random fluctuation — use a tolerance band\n' +
          '> Calibration: constant offset — initialize IMU before moving\n' +
          '> Drift: slow creep — minimize autonomous duration or reset reference',
      },
      robotBehavior: [
        { kind: 'idle',         duration: 400 },
        { kind: 'strafe-left',  duration: 400 },
        { kind: 'idle',         duration: 400 },
        { kind: 'strafe-right', duration: 400 },
      ],
      hint:
        'Think about when the error occurs: ' +
        'random variation = noise, constant from the start = calibration, grows over time = drift.',
      explanation:
        'Three sensor accuracy issues every FTC programmer should know: ' +
        '(1) Noise — random fluctuations; handle with tolerance band (±2° is common). ' +
        '(2) Calibration error — constant offset; fix by initializing IMU while still. ' +
        '(3) Drift — slow creep over time; minimize by keeping autonomous short or re-referencing sensors.',
    },

    // ── 6. Variable-Match — Other FTC Sensors ─────────────────────────────────
    {
      id:    'p19-ex-6',
      title: 'Choosing the Right FTC Sensor',
      kind:  'variable-match',
      description:
        'The IMU is not the only sensor on an FTC robot. ' +
        'Each sensor is designed for a specific job. ' +
        'Match each FTC robot task to the sensor best suited for it.',
      code:
`// Common FTC sensors:
IMU           imu     = hardwareMap.get(IMU.class,           "imu");
DcMotor       motor   = hardwareMap.get(DcMotor.class,       "drive");
DistanceSensor dist   = hardwareMap.get(DistanceSensor.class,"front");
ColorSensor    color  = hardwareMap.get(ColorSensor.class,   "floor");
TouchSensor    touch  = hardwareMap.get(TouchSensor.class,   "limit");`,
      variableMatch: {
        pairs: [
          { varId: 's-imu',      varName: 'IMU',             valueId: 'v-imu'      },
          { varId: 's-encoder',  varName: 'Motor Encoder',   valueId: 'v-encoder'  },
          { varId: 's-distance', varName: 'Distance Sensor', valueId: 'v-distance' },
          { varId: 's-color',    varName: 'Color Sensor',    valueId: 'v-color'    },
          { varId: 's-touch',    varName: 'Touch Sensor',    valueId: 'v-touch'    },
        ],
        values: [
          { id: 'v-imu',      display: '🧭 Keep robot facing a specific heading'       },
          { id: 'v-encoder',  display: '🔢 Measure how far a drive wheel has rotated'  },
          { id: 'v-distance', display: '📏 Detect how far the robot is from a wall'    },
          { id: 'v-color',    display: '🎨 Identify the color of a field element'      },
          { id: 'v-touch',    display: '👉 Detect if the robot is pressing a wall'     },
        ],
      },
      robotBehavior: [
        { kind: 'forward',      duration: 500 },
        { kind: 'idle',         duration: 300 },
        { kind: 'strafe-right', duration: 500 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'Think about what each sensor physically detects: rotation, distance, color, orientation, or contact.',
      explanation:
        'Each FTC sensor has a purpose: ' +
        'IMU → heading/orientation; ' +
        'Motor encoder → wheel rotation distance; ' +
        'Distance sensor → range to an object; ' +
        'Color sensor → color of the field or game element; ' +
        'Touch sensor → physical contact with a surface. ' +
        'Choosing the right sensor is as important as the code that reads it.',
    },

    // ── 7. Fill-Blanks — FTC Application Code Challenge ───────────────────────
    {
      id:    'p19-ex-7',
      title: '⭐ FTC Code Challenge',
      kind:  'fill-blanks',
      description:
        'Complete the IMU turn routine below. ' +
        'Choose the correct target heading and the correct motor power for the turn.',
      codeTemplate:
`// Robot must turn to face right (90° from start):
IMU imu = hardwareMap.get(IMU.class, "imu");
double targetHeading = %%BLANK_target%%;

// Closed-loop: keep turning until IMU reaches target
while (imu.getRobotYawPitchRollAngles().getYaw()
         < targetHeading) {
    // turn clockwise: left forward, right backward
    leftMotor.setPower(%%BLANK_power%%);
    rightMotor.setPower(-%%BLANK_power%%);
}

// STOP — target heading reached!
leftMotor.setPower(0.0);
rightMotor.setPower(0.0);`,
      blanks: {
        target: {
          options: ['90.0', '180.0', '45.0', '0.0'],
          correct: '90.0',
        },
        power: {
          options: ['0.5', '0.0', '1.5', '-0.5'],
          correct: '0.5',
        },
      },
      robotBehavior: [
        { kind: 'strafe-right', duration: 600 },
        { kind: 'idle',         duration: 300 },
        { kind: 'strafe-right', duration: 600 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'The task says "turn to face right." On the FTC compass, right = 90°. ' +
        'Motor power of 0.5 gives a controlled, moderate-speed turn — ' +
        '0.0 would not move and 1.5 exceeds the motor maximum.',
      explanation:
        '90.0 is the correct target — facing right on the FTC heading compass. ' +
        '0.5 is the correct motor power — it gives a stable, controllable turn speed ' +
        'that is fast enough to complete the turn but slow enough to avoid overshooting. ' +
        'Using 0.0 would keep the motors stopped; 1.5 exceeds the valid power range (0.0–1.0). ' +
        'The closed-loop while loop stops the motors the instant getYaw() reaches 90.0.',
    },

  ],

  quiz: [

    // Q1 — What does an IMU measure?
    {
      question: 'What does an IMU help measure on an FTC robot?',
      choices: [
        'The robot\'s battery voltage',
        'The robot\'s orientation — heading, pitch, and roll',
        'The color of the field tiles',
        'The distance to the nearest wall',
      ],
      correctIndex: 1,
      explanation:
        'An IMU (Inertial Measurement Unit) measures orientation: ' +
        'heading (which direction the robot faces), pitch (front/back tilt), and roll (side tilt). ' +
        'In FTC autonomous, heading is the most-used value — it lets the robot turn to a precise angle.',
    },

    // Q2 — What is heading/yaw?
    {
      question: 'What is "heading" (or yaw) on an FTC robot?',
      choices: [
        'The speed of the drive motors',
        'The robot\'s front/back tilt angle',
        'Which direction the robot is facing relative to its starting orientation',
        'The distance the robot has traveled',
      ],
      correctIndex: 2,
      explanation:
        'Heading (yaw) is the rotational angle around the robot\'s vertical axis — ' +
        'in other words, which direction it is facing. ' +
        '0° = forward, 90° = right, 180° = backward, 270° = left. ' +
        'imu.getRobotYawPitchRollAngles().getYaw() returns this value.',
    },

    // Q3 — Why is sensor feedback useful?
    {
      question: 'Why is sensor feedback important in FTC autonomous programming?',
      choices: [
        'It makes the code shorter',
        'It allows the robot to correct its behavior based on actual measurements',
        'It removes the need for motors',
        'It lets the robot communicate with the Driver Station',
      ],
      correctIndex: 1,
      explanation:
        'Sensor feedback (closed-loop control) lets the robot check whether it has reached its goal ' +
        'and adjust if it has not. ' +
        'This is far more reliable than open-loop control, which sends a command and hopes the result is correct. ' +
        'Real-world factors like battery level and floor friction change match to match — sensor feedback compensates for all of them.',
    },

    // Q4 — Open-loop vs closed-loop
    {
      question: 'What is the difference between open-loop and closed-loop control?',
      choices: [
        'Open-loop uses a sensor; closed-loop does not',
        'Open-loop sends a command without checking the result; closed-loop uses sensor feedback to correct behavior',
        'Closed-loop is always faster than open-loop',
        'There is no difference — both use the IMU',
      ],
      correctIndex: 1,
      explanation:
        'Open-loop control: Command → Robot. ' +
        'No feedback — the code sends an instruction (e.g. "run motor for 800ms") and assumes the goal was reached. ' +
        'Closed-loop control: Command → Robot → Sensor → Feedback → Correction. ' +
        'The sensor confirms whether the goal was reached and the code adjusts until it is.',
    },

    // Q5 — Encoder
    {
      question: 'Which sensor measures how far a drive wheel has rotated?',
      choices: [
        'IMU',
        'Color sensor',
        'Motor encoder',
        'Touch sensor',
      ],
      correctIndex: 2,
      explanation:
        'A motor encoder counts the ticks (pulses) produced as the motor shaft rotates. ' +
        'Combined with the wheel diameter and gear ratio, you can calculate how far the robot has traveled. ' +
        'Encoders are used for distance-based driving — IMUs are used for heading-based turning.',
    },

    // Q6 — Best sensor for precise turn
    {
      question: 'Which sensor is most useful for turning a robot to a precise heading?',
      choices: [
        'Color sensor',
        'Touch sensor',
        'Distance sensor',
        'IMU',
      ],
      correctIndex: 3,
      explanation:
        'The IMU measures heading directly — it is the natural choice for precise turns. ' +
        'The robot reads the heading in a while loop and stops exactly when it reaches the target angle. ' +
        'No other sensor provides orientation information. ' +
        'Color, touch, and distance sensors measure completely different physical quantities.',
    },

  ],
};
