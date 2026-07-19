import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-037 — "Sensors – Giving Robots Awareness" (E4) ──────────────────────
// Electrical Academy lesson 4 — how FTC sensors work, where they connect,
// what information they provide, and how robots use sensor data to make decisions.
// 100 XP · Sensor Specialist badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_E4: StudioLesson = {
  missionId:  'MSN-037',
  title:      'Sensors – Giving Robots Awareness',
  subtitle:   'Learn how FTC sensors work, where they connect, what data they provide, and how to choose the right sensor for each task.',
  xp:         100,
  badge:      'e4-sensor-specialist',
  badgeEmoji: '🔬',
  badgeLabel: 'Sensor Specialist',
  passThreshold: 4,

  completionMessage:
    'Excellent work, Engineer. You can now identify every common FTC sensor, explain what each one measures, ' +
    'wire it to the correct Control Hub port, pick the right sensor for any autonomous task, ' +
    'and diagnose the most common sensor failures in the pit. ' +
    'Your robot now has awareness — and so do you.',

  exercises: [

    // ── 1. Fill-Blanks — Meet the Sensors ────────────────────────────────────
    {
      id:    'e4-ex-1',
      title: 'Activity 1 — Meet the Sensors',
      kind:  'fill-blanks',
      description:
        'FTC robots rely on five main sensor types to perceive the world. ' +
        'Each sensor measures something different, connects to a specific port, and has unique limitations. ' +
        'For each sensor, identify what it measures, which port it uses, and its key limitation.',
      codeTemplate:
`// ── FTC SENSOR REFERENCE ──────────────────────────────────────────────────
//    Robot: APEX-7 · Autonomous Sensor Suite Documentation

// ── SENSOR 1: Touch Sensor ────────────────────────────────────────────────
//
//   What it measures:
//   %%BLANK_touch_measures%%
//
//   Typical FTC uses: arm home position, limit switches, bumper detection
//   Control Hub port: %%BLANK_touch_port%%
//   Advantage: simple, reliable, requires no calibration or configuration
//   Limitation: detects only contact — cannot measure distance or angle

// ── SENSOR 2: Color Sensor (e.g. REV Color Sensor V3) ────────────────────
//
//   What it measures:
//   %%BLANK_color_measures%%
//
//   Typical FTC uses: game piece identification, line following, proximity
//   Control Hub port: I2C Port (default address 0x52)
//   Advantage: reads color, light intensity, and close-range proximity
//   Limitation: %%BLANK_color_limit%%

// ── SENSOR 3: Distance Sensor (e.g. REV 2m Distance Sensor) ──────────────
//
//   What it measures:
//   %%BLANK_distance_measures%%
//
//   Typical FTC uses: wall detection, obstacle avoidance, backdrop alignment
//   Control Hub port: I2C Port (different address from Color Sensor)
//   Advantage: non-contact measurement up to 2m; works in full darkness
//   Limitation: transparent or highly reflective surfaces return inaccurate readings

// ── SENSOR 4: IMU — Built into the Control Hub ────────────────────────────
//
//   What it measures:
//   %%BLANK_imu_measures%%
//
//   Typical FTC uses: driving straight, turning to exact headings, field-centric drive
//   Control Hub port: Internal — no external wiring or cable required
//   Advantage: always available; measures all three rotation axes simultaneously
//   Limitation: heading drifts over time; provides no information about position

// ── SENSOR 5: Motor Encoder — Built into Most FTC Motors ─────────────────
//
//   What it measures:
//   %%BLANK_encoder_measures%%
//
//   Typical FTC uses: measuring drive wheel travel, controlling slide height
//   Control Hub port: Encoder Port (4-pin JST — separate from the motor power cable)
//   Advantage: high resolution; enables position-based control via setTargetPosition()
//   Limitation: measures shaft rotation only — not absolute robot position on the field`,
      blanks: {
        touch_measures: {
          options: [
            'Physical contact — whether an object is currently pressing the sensor button; the sensor returns a simple boolean: true when pressed, false when released',
            'Proximity in centimeters — the touch sensor emits a short sonar pulse and measures how long it takes to bounce back, returning a distance value between 0cm and 400cm',
            'Force in Newtons — the internal load cell measures how hard an object presses the sensor surface, allowing the robot to distinguish between a light tap and a firm contact',
            'Electrical continuity — the sensor detects whether a metal object is completing a circuit across its two terminals, useful for detecting metal game pieces without direct mechanical contact',
          ],
          correct: 'Physical contact — whether an object is currently pressing the sensor button; the sensor returns a simple boolean: true when pressed, false when released',
        },
        touch_port: {
          options: [
            'Digital Port — the touch sensor outputs a simple HIGH (not pressed) or LOW (pressed) logic signal that the Control Hub reads on a digital input pin',
            'I2C Port — the touch sensor communicates over the I2C bus and supports multiple sensors on the same two-wire connection using different device addresses',
            'Analog Port — the touch sensor outputs a voltage between 0V and 3.3V proportional to how hard it is pressed, giving the robot variable force feedback',
            'Servo Port — the touch sensor draws its power from the regulated 5V servo bus and sends its digital signal over the PWM signal line to the Control Hub',
          ],
          correct: 'Digital Port — the touch sensor outputs a simple HIGH (not pressed) or LOW (pressed) logic signal that the Control Hub reads on a digital input pin',
        },
        color_measures: {
          options: [
            'The color of a surface (as RGB or hue value), the ambient light intensity, and the close-range proximity to an object — the built-in LED illuminates the target and the sensor reads the reflected light spectrum',
            'The exact wavelength of light in nanometers emitted by an object, which the robot uses to distinguish field elements under any lighting condition with sub-nanometer accuracy',
            'The temperature of a surface in degrees Celsius using infrared thermometry — this data is used to detect overheating game elements or to distinguish warm robot parts from cool field elements',
            'The chemical composition of a surface using spectroscopy — the sensor identifies materials such as foam, metal, and plastic by analyzing how each absorbs specific light frequencies',
          ],
          correct: 'The color of a surface (as RGB or hue value), the ambient light intensity, and the close-range proximity to an object — the built-in LED illuminates the target and the sensor reads the reflected light spectrum',
        },
        color_limit: {
          options: [
            'Sensitive to ambient light — field lights, camera flashes, and other robots\' LEDs shift the readings; a color that reads correctly in the pit can misidentify on the competition field; always calibrate color thresholds under actual match lighting conditions',
            'Limited to three colors — the color sensor can only distinguish red, green, and blue; it cannot detect yellow, orange, or any mixed-wavelength color without custom firmware loaded via the REV Hardware Client',
            'Requires physical contact — the sensor\'s LED must be within 2mm of the target surface or the light scatters before reaching the detector, making all color readings unreliable for stand-off mounting distances greater than a business card thickness',
            'Single-use per OpMode — the sensor\'s onboard microcontroller resets after each reading, introducing a 500ms warm-up delay between readings that limits color detection to approximately two samples per second',
          ],
          correct: 'Sensitive to ambient light — field lights, camera flashes, and other robots\' LEDs shift the readings; a color that reads correctly in the pit can misidentify on the competition field; always calibrate color thresholds under actual match lighting conditions',
        },
        distance_measures: {
          options: [
            'The distance to the nearest object — the sensor emits an infrared pulse, measures the time for the reflection to return (time-of-flight), and converts it to a distance value in centimeters, inches, or meters',
            'The speed of a moving object — the sensor emits a continuous infrared beam and measures the Doppler shift of the returning signal to calculate how fast an object is approaching or retreating from the robot',
            'The angle to the nearest object — the sensor emits a fan-shaped infrared beam and reports the azimuth angle (0° to 360°) of the nearest detected object relative to the sensor\'s forward direction',
            'Electrical field strength — the sensor measures how the nearby conductive objects distort the weak electrical field it emits, producing distance estimates without any moving parts or emitted light',
          ],
          correct: 'The distance to the nearest object — the sensor emits an infrared pulse, measures the time for the reflection to return (time-of-flight), and converts it to a distance value in centimeters, inches, or meters',
        },
        imu_measures: {
          options: [
            'Robot heading (yaw), pitch, and roll — the three-axis gyroscope and accelerometer inside the Control Hub track orientation in all three dimensions; heading (yaw) is most commonly used in FTC to drive straight and turn to precise angles',
            'Robot position on the field in X and Y coordinates — the IMU integrates acceleration over time to calculate how far the robot has moved from its starting position, providing absolute field coordinates without any external reference',
            'Robot velocity in meters per second — the IMU measures the rate of change of position using Hall-effect sensors, reporting current driving speed so the OpMode can enforce a maximum velocity limit for safe autonomous operation',
            'Battery voltage under load — the IMU\'s accelerometer doubles as a current sensor; when battery voltage drops under motor load the IMU reports an estimated remaining charge level that the OpMode uses to reduce motor power near the end of a match',
          ],
          correct: 'Robot heading (yaw), pitch, and roll — the three-axis gyroscope and accelerometer inside the Control Hub track orientation in all three dimensions; heading (yaw) is most commonly used in FTC to drive straight and turn to precise angles',
        },
        encoder_measures: {
          options: [
            'Motor shaft rotation in encoder counts (ticks) — as the motor shaft rotates, a magnetic or optical encoder generates pulses that the Control Hub counts; the count is used in code to calculate distance traveled or mechanism position',
            'Motor current draw in milliamps — the encoder\'s Hall-effect sensor measures the magnetic field generated by the current flowing through the motor windings, reporting load conditions so the code can detect stalls before damage occurs',
            'Motor temperature in degrees Celsius — the encoder\'s thermistor tracks winding temperature and reports it as a scaled count value; the team maps these counts to temperature using a lookup table calibrated in the REV Hardware Client',
            'Motor RPM only — the encoder reports the instantaneous rotation speed in revolutions per minute but does not accumulate position over time; the team must integrate RPM over time in software to estimate total distance traveled',
          ],
          correct: 'Motor shaft rotation in encoder counts (ticks) — as the motor shaft rotates, a magnetic or optical encoder generates pulses that the Control Hub counts; the count is used in code to calculate distance traveled or mechanism position',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Touch Sensor → boolean (pressed/not pressed) → Digital Port. ' +
        'Color Sensor → color + proximity → I2C Port; sensitive to ambient light. ' +
        'Distance Sensor → range in cm → I2C Port; fails on transparent surfaces. ' +
        'IMU → heading/pitch/roll → built into Control Hub; no wiring needed. ' +
        'Motor Encoder → shaft rotation counts → Encoder Port (4-pin JST, separate cable).',
      explanation:
        'Five sensors, five jobs — and no overlap:\n\n' +
        '**Touch Sensor** is the simplest: one bit of information (pressed or not). It goes on a Digital Port ' +
        'and needs zero configuration. Perfect for hard limits and home-position detection.\n\n' +
        '**Color Sensor** uses I2C to send rich data: RGB values, light intensity, and proximity. ' +
        'The built-in LED helps, but ambient light still shifts readings — always calibrate at match lighting.\n\n' +
        '**Distance Sensor** also uses I2C and can share the same port bus as the Color Sensor ' +
        '(different I2C address). It works up to 2m without touching anything — ideal for wall-following ' +
        'and obstacle avoidance.\n\n' +
        '**IMU** is the only sensor with no wiring — it lives inside the Control Hub. ' +
        'It tells you which direction the robot is pointed (yaw/heading), but not where on the field it is. ' +
        'Reset it at the start of every autonomous to prevent drift from carry-over.\n\n' +
        '**Motor Encoder** requires two cables: the XT30 power cable and a separate 4-pin JST encoder cable. ' +
        'If only the power cable is connected, the motor runs but `getCurrentPosition()` always returns 0.',
    },

    // ── 2. Fill-Blanks — Choose the Right Sensor ─────────────────────────────
    {
      id:    'e4-ex-2',
      title: 'Activity 2 — Choose the Right Sensor',
      kind:  'fill-blanks',
      description:
        'Five FTC autonomous scenarios. For each one, identify the correct sensor and understand ' +
        'why the others would fail. Picking the wrong sensor in autonomous leads to crashes, missed scores, or field violations.',
      codeTemplate:
`// ── SENSOR SELECTION GUIDE ────────────────────────────────────────────────
//    Choose from: Touch Sensor | Color Sensor | Distance Sensor | IMU | Motor Encoder

// ── Scenario 1: Stop Before the Wall ─────────────────────────────────────
//   During autonomous, the robot must detect when it is within 25cm of
//   the field wall and stop before colliding. The sensor must work
//   without touching the wall. Range up to 2m must be supported.
//   Correct sensor: %%BLANK_wall%%

// ── Scenario 2: Identify a Game Piece ────────────────────────────────────
//   The robot must determine whether a game piece is from the red alliance
//   or the blue alliance before deciding which scoring zone to target.
//   The piece is stationary and close to the sensor (within 5cm).
//   Correct sensor: %%BLANK_gamepiece%%

// ── Scenario 3: Arm Home Position ────────────────────────────────────────
//   The robot's arm must return to a "home" position reliably at the start
//   of each autonomous run. The team wants a physical confirmation that the
//   arm is fully retracted — simple and reliable with no code calibration.
//   Correct sensor: %%BLANK_arm%%

// ── Scenario 4: Drive Straight During Autonomous ─────────────────────────
//   The robot must drive in a perfectly straight line for 3 meters.
//   Due to friction differences between wheels, it drifts left without
//   correction. The team needs to measure heading and correct continuously.
//   Correct sensor: %%BLANK_straight%%

// ── Scenario 5: Travel an Exact Distance ─────────────────────────────────
//   The robot must drive exactly 1.5 meters forward to reach the scoring
//   zone. The team wants to measure how far the wheels have actually
//   rotated so the robot stops at the correct position every time.
//   Correct sensor: %%BLANK_travel%%`,
      blanks: {
        wall: {
          options: [
            'Distance Sensor — the only sensor that measures range without contact; it can detect the wall from up to 2m away and report the distance in centimeters so the OpMode can stop at exactly 25cm; a Touch Sensor requires physical contact and the IMU measures orientation, not distance',
            'Touch Sensor — reliable and simple; the robot drives until the touch sensor bumper contacts the wall, then reverses 25cm using the motor encoder to reach the correct stopping distance',
            'IMU — the IMU tracks how far the robot has rotated toward the wall; when heading reaches 0° (facing the wall directly) and the robot has been driving for more than 2 seconds, the code infers it must be within 25cm and stops',
            'Color Sensor — the field wall is a distinctive gray color; the color sensor detects when the gray value exceeds a threshold, indicating proximity to the wall; this approach is more reliable than the distance sensor because it is immune to reflective surface errors',
          ],
          correct: 'Distance Sensor — the only sensor that measures range without contact; it can detect the wall from up to 2m away and report the distance in centimeters so the OpMode can stop at exactly 25cm; a Touch Sensor requires physical contact and the IMU measures orientation, not distance',
        },
        gamepiece: {
          options: [
            'Color Sensor — the only sensor that can distinguish color; it reads the RGB values of the game piece surface and compares them against calibrated thresholds for red and blue to determine which alliance the piece belongs to',
            'Distance Sensor — by measuring the exact distance to each game piece color marker, the sensor determines which alliance owns the piece; red pieces are placed closer to the robot and blue pieces farther, so distance encodes alliance',
            'IMU — the game piece is placed at a known heading relative to the robot; by measuring the heading change required to face the piece directly, the code infers its color because red pieces are always to the left and blue pieces are always to the right',
            'Touch Sensor — red alliance game pieces are heavier than blue alliance pieces; the touch sensor\'s pressure reading (in Newtons) distinguishes them because the code knows red pieces exert more than 1.5N and blue pieces exert less',
          ],
          correct: 'Color Sensor — the only sensor that can distinguish color; it reads the RGB values of the game piece surface and compares them against calibrated thresholds for red and blue to determine which alliance the piece belongs to',
        },
        arm: {
          options: [
            'Touch Sensor — provides a physical binary confirmation that the arm is fully retracted; no calibration or position counting required; the code simply loops until isPressed() returns true; this is the most reliable approach for a home-position limit switch',
            'Motor Encoder — set the arm\'s home position to encoder count 0 at the start of the match; when the encoder returns to 0 the arm is home; this requires careful initialization but is more accurate than a touch sensor for repeated precision',
            'IMU — the arm is attached to the robot chassis; when the arm returns to home its weight shifts the robot\'s pitch slightly; the code monitors pitch angle and declares home position when pitch is within 0.5° of the level starting value',
            'Distance Sensor — mount the sensor on the arm pointing at the chassis; when the arm is fully retracted the sensor reads less than 2cm; this threshold reliably detects home position regardless of battery voltage or motor wear',
          ],
          correct: 'Touch Sensor — provides a physical binary confirmation that the arm is fully retracted; no calibration or position counting required; the code simply loops until isPressed() returns true; this is the most reliable approach for a home-position limit switch',
        },
        straight: {
          options: [
            'IMU — the only sensor that measures robot heading (direction the robot is pointing); the code reads the yaw angle and applies a correction factor to the left and right motor powers to steer the robot back to the target heading whenever it drifts; this is the standard FTC approach for straight-line autonomous driving',
            'Motor Encoder — by comparing the left and right encoder counts, the code detects drift and corrects by slowing the faster-spinning side; this approach works for short distances but does not account for wheel slip or surface variations over 3 meters',
            'Distance Sensor — mount one sensor on each side of the robot pointing at the side walls; by keeping both distances equal the robot stays centered on the field and drives straight; this requires the robot to be between two parallel walls the entire time',
            'Color Sensor — FTC fields have a center line painted on the floor; by keeping the color sensor centered over the line the robot follows a straight path; this requires the target path to coincide with the painted center line',
          ],
          correct: 'IMU — the only sensor that measures robot heading (direction the robot is pointing); the code reads the yaw angle and applies a correction factor to the left and right motor powers to steer the robot back to the target heading whenever it drifts; this is the standard FTC approach for straight-line autonomous driving',
        },
        travel: {
          options: [
            'Motor Encoder — counts shaft rotation pulses as the wheel turns; the code converts counts to distance using the wheel circumference and encoder resolution; when the count reaches the target value for 1.5m of travel, the code stops the motors; this is the standard FTC approach for distance-based autonomous movement',
            'IMU — the IMU integrates acceleration over time to estimate distance traveled; by double-integrating the accelerometer output the code calculates position; this approach works for short distances but accumulates significant error over 1.5 meters due to integration drift',
            'Touch Sensor — place a touch sensor at the 1.5m mark on the field; the robot drives until its bumper presses the sensor and stops; this is the most accurate approach because it uses a physical reference point instead of counting wheel rotations',
            'Distance Sensor — mount the sensor on the robot pointing forward; when the distance to the front wall decreases from the starting value by 1.5m the code stops the robot; this approach requires a wall at a known position directly in front of the robot at all times',
          ],
          correct: 'Motor Encoder — counts shaft rotation pulses as the wheel turns; the code converts counts to distance using the wheel circumference and encoder resolution; when the count reaches the target value for 1.5m of travel, the code stops the motors; this is the standard FTC approach for distance-based autonomous movement',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 600 },
      ],
      hint:
        'Wall detection (no contact) → Distance Sensor. ' +
        'Color identification → Color Sensor (only sensor that reads color). ' +
        'Physical home limit → Touch Sensor (simple and reliable). ' +
        'Driving straight → IMU (measures heading/yaw). ' +
        'Measuring distance traveled → Motor Encoder (counts wheel rotations).',
      explanation:
        'Each sensor has exactly one job it does best:\n\n' +
        '**Distance Sensor** owns non-contact range detection. Nothing else can measure 25cm to a wall without touching it.\n\n' +
        '**Color Sensor** is the only sensor that can identify red vs. blue. ' +
        'No other FTC sensor reads color. Always calibrate under match lighting.\n\n' +
        '**Touch Sensor** is the right tool for a physical home position. ' +
        'It requires zero programming to set up and never drifts — when pressed, the arm is home. Period.\n\n' +
        '**IMU** owns heading control. Encoder comparison can detect drift, but it doesn\'t tell you ' +
        'the robot\'s absolute direction. The IMU gives you a heading you can hold precisely over any distance.\n\n' +
        '**Motor Encoder** owns distance measurement. It is the only sensor that counts how many times ' +
        'the wheel has rotated — multiply rotations by wheel circumference and you get distance. ' +
        'This is how every competitive FTC team measures autonomous travel.',
    },

    // ── 3. Variable-Match — Match Sensors to Ports ───────────────────────────
    {
      id:    'e4-ex-3',
      title: 'Activity 3 — Match Sensors to Ports',
      kind:  'variable-match',
      description:
        'Connect each sensor to the correct Control Hub port. ' +
        'Plugging a sensor into the wrong port is one of the most common pre-match errors — ' +
        'the sensor will not respond and the OpMode will throw a hardware configuration error.',
      variableMatch: {
        pairs: [
          { varId: 'vm-touch',    varName: '🔲 Touch Sensor',          valueId: 'val-digital'   },
          { varId: 'vm-color',    varName: '🌈 Color Sensor V3',       valueId: 'val-i2c-52'    },
          { varId: 'vm-distance', varName: '📡 Distance Sensor (2m)',  valueId: 'val-i2c-diff'  },
          { varId: 'vm-encoder',  varName: '🔢 Motor Encoder Cable',   valueId: 'val-enc-port'  },
          { varId: 'vm-imu',      varName: '🧭 IMU / Gyroscope',       valueId: 'val-internal'  },
        ],
        values: [
          { id: 'val-digital',  display: 'Digital Port — 3-pin connector (GND/3.3V/SIG); reads a HIGH or LOW logic level from the sensor' },
          { id: 'val-i2c-52',  display: 'I2C Port — 4-pin JST; default address 0x52; communicates RGB, light, and proximity data over the I2C bus' },
          { id: 'val-i2c-diff', display: 'I2C Port — same physical port type as Color Sensor but different I2C device address; multiple I2C sensors can share one bus' },
          { id: 'val-enc-port', display: 'Encoder Port — 4-pin JST connector; carries pulse signals from the motor\'s magnetic or optical encoder back to the Control Hub; separate from the XT30 motor power cable' },
          { id: 'val-internal', display: 'Internal — soldered directly onto the Control Hub PCB; no cable or port required; accessed in code via imu.getRobotYawPitchRollAngles()' },
        ],
      },
      hint:
        'Touch Sensor → Digital Port (3-pin, simple HIGH/LOW). ' +
        'Color Sensor → I2C Port (address 0x52). ' +
        'Distance Sensor → I2C Port (different address — can share same bus). ' +
        'Motor Encoder cable → Encoder Port (4-pin JST, NOT the motor power XT30). ' +
        'IMU → Internal, built into Control Hub — no wiring.',
      explanation:
        'The most common confusion:\n\n' +
        '**Color and Distance Sensors both use I2C ports** — same physical connector, same two-wire bus. ' +
        'They can be on the same port bus because they have different I2C addresses (0x52 for Color, 0x53 for Distance by default). ' +
        'You can chain multiple I2C sensors on one bus as long as no two share the same address.\n\n' +
        '**The Touch Sensor uses a Digital Port**, not I2C. It\'s a simple circuit: ' +
        'when pressed, it pulls the signal line LOW; when released, it reads HIGH. ' +
        'No communication protocol, no address — just one bit of data.\n\n' +
        '**The Motor Encoder Cable is separate from the motor power cable.** ' +
        'The XT30 power cable carries 12V to spin the motor. ' +
        'The 4-pin JST encoder cable carries position pulses back to the Control Hub. ' +
        'Both must be connected for position-based control to work.\n\n' +
        '**The IMU requires no wiring** — it\'s soldered inside the Control Hub. ' +
        'Just initialize it in code with `imu.initialize(parameters)` and call `getRobotYawPitchRollAngles()`.',
    },

    // ── 4. Fill-Blanks — Sensor Troubleshooting ──────────────────────────────
    {
      id:    'e4-ex-4',
      title: 'Activity 4 — Sensor Troubleshooting',
      kind:  'fill-blanks',
      description:
        'Five sensor problems occur during pit setup or a match. ' +
        'For each one, identify the most likely cause and the best fix. ' +
        'Sensor faults are among the hardest bugs to diagnose because they produce no error messages — ' +
        'the robot just behaves unexpectedly.',
      codeTemplate:
`// ── SENSOR DIAGNOSTICS LOG ────────────────────────────────────────────────
//    Robot: APEX-7 · Field Crew Troubleshooting Log

// ── Problem 1: Robot Never Detects Objects ────────────────────────────────
//   The distance sensor is configured to stop the robot 25cm from the wall.
//   The robot drives straight into the wall at full speed every time.
//   The sensor is plugged into an I2C port. The port number in the
//   hardware configuration matches the physical connection.
//   Most likely cause and fix: %%BLANK_no_detect%%

// ── Problem 2: Color Readings Change Unexpectedly ─────────────────────────
//   In the pit, the color sensor correctly identifies red game pieces.
//   On the competition field, the same pieces consistently read as blue.
//   No code changes were made between pit testing and the match.
//   Most likely cause and fix: %%BLANK_color_shift%%

// ── Problem 3: Touch Sensor Always Reports Pressed ────────────────────────
//   The arm touch sensor reports "pressed" even when the arm is fully
//   extended and nowhere near the limit switch. The OpMode uses this
//   reading to reset the encoder, so the arm resets at random times.
//   Most likely cause and fix: %%BLANK_touch_stuck%%

// ── Problem 4: Encoder Values Never Change ────────────────────────────────
//   The left drive motor spins normally when power is applied, but
//   getCurrentPosition() always returns 0. The XT30 motor power cable
//   is fully seated. The OpMode sets RUN_USING_ENCODER without errors.
//   Most likely cause and fix: %%BLANK_encoder_zero%%

// ── Problem 5: Robot Heading Is Inaccurate ────────────────────────────────
//   The autonomous routine commands the robot to turn to 90°.
//   In practice, the robot ends up between 83° and 97°, with a different
//   offset every run. The team confirmed the IMU is initialized in code.
//   Most likely cause and fix: %%BLANK_imu_drift%%`,
      blanks: {
        no_detect: {
          options: [
            'The I2C address of the distance sensor conflicts with another device on the same port bus, or the sensor is not being queried correctly in code — check that no two I2C devices share the same address, verify the sensor object name in the hardware map matches the configuration file, and confirm the code calls getDistance(DistanceUnit.CM) on the correct sensor object',
            'The distance sensor is out of range — the sensor\'s maximum detection range is 50cm, so objects farther than 50cm return an invalid reading that the code treats as "no object detected"; move the sensor to a mounting position closer to the expected detection zone',
            'The distance sensor requires a warm-up period — the infrared emitter needs 10 seconds to reach operating temperature before it can produce valid readings; add a 10-second wait at the start of the autonomous OpMode before entering the main sensor loop',
            'The distance sensor\'s lens is fogged — competition halls are often air-conditioned, causing condensation on the sensor lens; wipe the lens with a dry cloth before each match to restore accurate distance readings',
          ],
          correct: 'The I2C address of the distance sensor conflicts with another device on the same port bus, or the sensor is not being queried correctly in code — check that no two I2C devices share the same address, verify the sensor object name in the hardware map matches the configuration file, and confirm the code calls getDistance(DistanceUnit.CM) on the correct sensor object',
        },
        color_shift: {
          options: [
            'The competition field has different ambient lighting than the pit — color sensors are highly sensitive to the amount and color of ambient light; match field lights are brighter and may have a different color temperature than pit fluorescents; re-calibrate color thresholds by running the robot on the competition field or under lights that match the match environment',
            'The game pieces were replaced between pit testing and the match — competition fields use a different batch of game pieces that are a slightly different shade; the only fix is to re-calibrate the color thresholds using the actual competition game pieces before the match',
            'The color sensor\'s I2C address changed after a firmware update applied by the REV Hardware Client — the sensor now defaults to address 0x54 instead of 0x52, so the Control Hub is reading from a different (nonexistent) device and returning random color data',
            'The color sensor\'s built-in LED burned out during transport — without the LED the sensor reads only ambient reflected light, which varies with distance and angle; replace the sensor and re-run calibration to restore consistent color identification',
          ],
          correct: 'The competition field has different ambient lighting than the pit — color sensors are highly sensitive to the amount and color of ambient light; match field lights are brighter and may have a different color temperature than pit fluorescents; re-calibrate color thresholds by running the robot on the competition field or under lights that match the match environment',
        },
        touch_stuck: {
          options: [
            'The touch sensor signal wire has a short to ground — a damaged cable, a wire pinched by a moving mechanism, or a loose terminal contact can hold the signal line permanently LOW, which the Control Hub reads as "pressed"; inspect the cable along its entire run for damage and test with a replacement cable before replacing the sensor',
            'The touch sensor spring inside the button housing has compressed permanently from overuse — after approximately 10,000 actuations the spring loses tension and holds the button in the pressed state; replace the sensor with a new unit and note the actuation count going forward',
            'The digital port\'s internal pull-up resistor failed — without the pull-up the signal line floats at an indeterminate voltage that the Control Hub\'s digital comparator reads as LOW (pressed) regardless of the sensor\'s actual state; replace the Control Hub to restore correct pull-up behavior',
            'The OpMode is using the wrong digital port input mode — the code must call setMode(DigitalChannel.Mode.INPUT) before reading the sensor; without this call the port defaults to OUTPUT mode and the Control Hub drives the signal line LOW, making it always appear pressed',
          ],
          correct: 'The touch sensor signal wire has a short to ground — a damaged cable, a wire pinched by a moving mechanism, or a loose terminal contact can hold the signal line permanently LOW, which the Control Hub reads as "pressed"; inspect the cable along its entire run for damage and test with a replacement cable before replacing the sensor',
        },
        encoder_zero: {
          options: [
            'The encoder cable (4-pin JST) is not connected — the motor power XT30 cable only carries drive current; the encoder pulses travel over a separate 4-pin JST cable that must be connected from the motor\'s encoder port to the Control Hub\'s encoder input; locate the 4-pin JST connector on the motor and seat it firmly into the matching port',
            'The motor\'s encoder is not supported by the current FTC SDK version — GoBilda 5203 encoders require SDK 8.2 or higher; update the SDK via Android Studio and redeploy the OpMode to restore encoder functionality',
            'The encoder reset command ran too late — if runToPosition() or resetEncoder() is called after the motor has already started moving, the Control Hub discards all encoder counts received before the reset and begins counting from 0 at the current position; move the reset call to the hardware initialization block before any motor power is applied',
            'The motor\'s encoder is locked to a different OpMode — the Control Hub\'s encoder state persists between OpMode runs; if a previous OpMode left the encoder in a stopped state, the current OpMode must call motor.setMode(STOP_AND_RESET_ENCODER) at initialization to clear the residual count and begin fresh',
          ],
          correct: 'The encoder cable (4-pin JST) is not connected — the motor power XT30 cable only carries drive current; the encoder pulses travel over a separate 4-pin JST cable that must be connected from the motor\'s encoder port to the Control Hub\'s encoder input; locate the 4-pin JST connector on the motor and seat it firmly into the matching port',
        },
        imu_drift: {
          options: [
            'The IMU heading is not being reset to zero at the start of each autonomous run — if the Control Hub has been on for a while, the IMU has accumulated gyroscope drift from vibration and temperature changes; call imu.resetYaw() at the very beginning of the autonomous OpMode and wait for initialization to complete before reading any heading values',
            'The Control Hub is mounted at a non-standard angle — the IMU is calibrated for the Control Hub mounted flat with the logo facing up; any tilt introduces a trigonometric error in the heading calculation; remount the Control Hub level and re-run the autonomous to restore accurate headings',
            'The robot\'s drive motors are too close to the IMU — the strong magnetic field from the motor windings saturates the IMU\'s magnetometer and adds a constant bias to all heading readings; move the Control Hub to a location at least 15cm from any motor or cable carrying more than 5A',
            'The IMU requires a three-minute warm-up period at operating temperature — running autonomous within three minutes of powering the Control Hub means the IMU\'s temperature compensation has not stabilized, producing headings that drift until the sensor reaches thermal equilibrium',
          ],
          correct: 'The IMU heading is not being reset to zero at the start of each autonomous run — if the Control Hub has been on for a while, the IMU has accumulated gyroscope drift from vibration and temperature changes; call imu.resetYaw() at the very beginning of the autonomous OpMode and wait for initialization to complete before reading any heading values',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Robot ignores objects → I2C address conflict or wrong sensor object name in code. ' +
        'Color shifts between pit and field → ambient light difference — recalibrate at match lighting. ' +
        'Touch sensor always pressed → cable short to ground — check wire routing. ' +
        'Encoder always 0 → 4-pin JST encoder cable not connected (separate from XT30). ' +
        'IMU heading varies each run → IMU not reset with imu.resetYaw() at autonomous start.',
      explanation:
        'Five problems, five patterns:\n\n' +
        '1. **Sensor never detects** = almost always a configuration issue, not a broken sensor. ' +
        'Check I2C address conflicts and sensor object names before replacing hardware.\n\n' +
        '2. **Color shifts at the field** = ambient light changed. The competition field is brighter ' +
        'than most pits. Always run color calibration under match lighting — not fluorescent pit lights.\n\n' +
        '3. **Touch sensor stuck pressed** = likely a pinched wire, not a broken sensor. ' +
        'A short to ground looks identical to "button pressed" in code. Inspect the cable run first.\n\n' +
        '4. **Encoder always 0** = the encoder cable is missing. The motor running means the power cable ' +
        'is connected. A zero encoder count means the *encoder* cable is not. Two cables, both required.\n\n' +
        '5. **IMU heading varies** = gyroscope drift. Every IMU drifts over time when powered. ' +
        '`imu.resetYaw()` at the start of autonomous zeros the heading so drift from sit-time does not carry over. ' +
        'This is the single most common autonomous IMU bug in FTC.',
    },

    // ── 5. Read-Only — Mission Challenge Intro ────────────────────────────────
    {
      id:    'e4-ex-5',
      title: '⭐ Mission Challenge — Sensor Readiness Check',
      kind:  'read-only',
      description:
        'You have completed all four activities. Now apply your knowledge in the Mission Challenge. ' +
        'Robot APEX-7 must pass a full sensor readiness check before autonomous mode begins. ' +
        'Your task: verify all sensor connections, identify incorrect ports, test each sensor, ' +
        'and confirm encoder feedback before the match clock starts.',
      code:
`// ── SENSOR READINESS INSPECTION ───────────────────────────────────────────
//    Robot: APEX-7 · Target: Pass Sensor Inspection Before Autonomous
//    Time to match: 15 minutes

// ── Step 1: Verify Sensor Connections ─────────────────────────────────────
//   → Touch Sensor: confirm 3-pin cable in Digital Port 0 (not an I2C port)
//   → Color Sensor: confirm 4-pin JST in I2C Port 0 at address 0x52
//   → Distance Sensor: confirm 4-pin JST in I2C Port 1 at address 0x53
//   → Motor Encoder cables: confirm 4-pin JST from each drive motor
//     to the matching encoder input (SEPARATE from motor power cables)
//   → IMU: no cable needed — built into the Control Hub

// ── Step 2: Identify Incorrect Ports ──────────────────────────────────────
//   → Open REV Hardware Client and scan connected devices
//   → Confirm no I2C address conflicts (each device must have a unique address)
//   → Confirm touch sensor appears under "Digital Devices," not "I2C Devices"
//   → Confirm encoder counts change in the Hardware Client when wheels are spun by hand

// ── Step 3: Test Sensor Operation ─────────────────────────────────────────
//   → Run SensorTest OpMode:
//       - Press the touch sensor: "Touch: PRESSED" appears in telemetry
//       - Hold a red piece to the color sensor: hue < 30 or hue > 340
//       - Place a hand 20cm from the distance sensor: reading shows 18–22cm
//       - Tilt the robot left: IMU pitch changes in the correct direction

// ── Step 4: Confirm Encoder Feedback ──────────────────────────────────────
//   → Run EncoderTest OpMode:
//       - Push the robot forward by hand
//       - All four drive encoder values should increase
//       - Push the robot backward: values should decrease
//       - Any encoder stuck at 0 → find and seat the 4-pin JST encoder cable

// ── Step 5: Reset IMU Before Autonomous ────────────────────────────────────
//   → In the autonomous OpMode initialization block, confirm this line exists:
//         imu.resetYaw();
//   → Place robot in starting position and run autonomous:
//         IMU heading should read 0.0° at OpMode start

// Sensor Readiness Score:
//   5/5 steps complete = 100% — Cleared for autonomous
//   4/5 steps = 80%  — Complete remaining step before the match
//   ≤3/5 steps = Fail — Robot is not autonomous-ready

// Press Continue to begin the Knowledge Check Quiz.`,
      highlightLines: [19],
    },

  ],

  // ── Knowledge Check Quiz — 5 Questions ───────────────────────────────────────
  quiz: [
    {
      question: 'Which FTC sensor measures the distance to the nearest object without making physical contact with it?',
      choices: [
        'Distance Sensor — emits an infrared pulse and measures the time-of-flight of the reflection to calculate range up to 2 meters, returning the value in centimeters, inches, or meters',
        'Touch Sensor — detects objects by physical contact only; it cannot report range and returns only a pressed/not-pressed boolean',
        'IMU — measures how fast the robot is accelerating toward an object and integrates over time to estimate the closing distance',
        'Motor Encoder — counts wheel rotations as the robot drives toward an object; when the count stops increasing the robot must have reached the object',
      ],
      correctIndex: 0,
      explanation:
        'The Distance Sensor (e.g. REV 2m Distance Sensor) uses infrared time-of-flight to measure range without touching anything. ' +
        'It can detect objects from a few centimeters up to 2 meters away and returns the value in your chosen unit. ' +
        'The Touch Sensor only works when physically pressed. ' +
        'The IMU measures orientation, not distance. ' +
        'The Motor Encoder measures how far the robot has moved, not how far away an object is.',
    },
    {
      question: 'During autonomous, the robot needs to decide whether to score in the red or blue alliance zone based on a game piece it picks up. Which sensor identifies the color?',
      choices: [
        'Color Sensor — reads the RGB values of the surface illuminated by its built-in LED and compares them against calibrated thresholds to identify red vs. blue',
        'Distance Sensor — red game pieces are placed 10cm from the robot and blue pieces 20cm away; the distance value determines the alliance color',
        'IMU — the robot turns toward the game piece; a heading between 0° and 180° means red, between 180° and 360° means blue',
        'Touch Sensor — the sensor\'s pressure reading distinguishes the two alliance pieces because red pieces are firmer than blue pieces due to material differences',
      ],
      correctIndex: 0,
      explanation:
        'The Color Sensor is the only FTC sensor that can identify color. ' +
        'It illuminates the target surface with its built-in LED and reads how much red, green, and blue light reflects back. ' +
        'The Distance Sensor measures range, not color. ' +
        'The IMU measures the robot\'s own heading, not anything about a game piece. ' +
        'The Touch Sensor returns only pressed or not-pressed — no color information.',
    },
    {
      question: 'Which sensor measures the robot\'s heading (the direction it is pointing) so the OpMode can drive straight and turn to exact angles?',
      choices: [
        'IMU (Inertial Measurement Unit) — the three-axis gyroscope inside the Control Hub tracks heading (yaw), pitch, and roll; heading is used to drive straight and turn to precise angles during autonomous',
        'Motor Encoder — by comparing left and right encoder counts, the code calculates how much the robot has turned and uses that to steer straight',
        'Distance Sensor — by measuring the distance to both side walls simultaneously, the code keeps both distances equal to maintain a straight-line heading',
        'Touch Sensor — a touch sensor mounted on the front of the robot triggers when the robot drifts into the wall, alerting the code to steer back to center',
      ],
      correctIndex: 0,
      explanation:
        'The IMU is the correct sensor for heading control. It contains a gyroscope and accelerometer that track orientation in all three dimensions. ' +
        'Heading (yaw) tells the code which direction the robot is pointing, enabling straight-line driving (hold heading constant) and precise turns (drive to a target heading). ' +
        'Motor encoder comparison can detect drift but does not give an absolute heading. ' +
        'Wall distance comparison only works when surrounded by walls. ' +
        'A touch sensor triggers only on contact — it cannot guide proactive steering.',
    },
    {
      question: 'A drive motor spins normally but getCurrentPosition() always returns 0. The XT30 motor power cable is fully seated. What is the most likely cause?',
      choices: [
        'The 4-pin JST encoder cable is not connected — motor rotation data travels on a separate encoder cable, not the motor power cable; connect the 4-pin JST cable from the motor\'s encoder port to the Control Hub encoder input',
        'The motor\'s encoder type is not compatible with the current FTC SDK version — downgrade to SDK 7.0 to restore encoder functionality for older GoBilda and REV motors',
        'The OpMode is missing a setMode(RUN_USING_ENCODER) call — without this call the Control Hub discards all encoder pulses and always reports 0',
        'The encoder is built into the motor port, not the motor itself — if the port\'s encoder circuit is damaged, all motors on that hub will return 0 regardless of which motor is connected',
      ],
      correctIndex: 0,
      explanation:
        'A motor that spins but always reports position 0 is missing its encoder cable. ' +
        'FTC motors require two physical connections: the XT30 power cable (12V, carries drive current) and the 4-pin JST encoder cable (carries position pulses). ' +
        'The motor runs on power alone, but `getCurrentPosition()` reads from the encoder cable, which is separate. ' +
        'Without the encoder cable connected, the Control Hub receives no pulses and reports 0 forever. ' +
        'Find the 4-pin JST connector on the motor body and seat it into the matching encoder input on the Control Hub.',
    },
    {
      question: 'Which Control Hub port does a Touch Sensor connect to?',
      choices: [
        'Digital Port — the touch sensor outputs a simple HIGH or LOW logic level; when pressed it pulls the signal LOW, when released it reads HIGH; no I2C protocol, no address, just a one-bit signal',
        'I2C Port — the touch sensor communicates over the two-wire I2C bus and uses address 0x48 by default; multiple touch sensors can be chained on the same port with different addresses',
        'Analog Port — the touch sensor outputs a voltage proportional to how hard it is pressed, ranging from 0V (not pressed) to 3.3V (fully pressed)',
        'Servo Port — the touch sensor draws its power from the regulated 5V servo bus and sends its pressed/not-pressed signal over the PWM signal wire at 50Hz',
      ],
      correctIndex: 0,
      explanation:
        'The Touch Sensor connects to a Digital Port. It works like a light switch: ' +
        'when the button is pressed, the signal wire is pulled to ground (LOW); ' +
        'when released, the Control Hub\'s internal pull-up resistor holds it HIGH. ' +
        'The code reads this as `true` (pressed) or `false` (not pressed). ' +
        'There is no I2C communication, no analog voltage, and no PWM signal — just a simple digital logic level. ' +
        'This simplicity is what makes the Touch Sensor extremely reliable and easy to use.',
    },
  ],
};
