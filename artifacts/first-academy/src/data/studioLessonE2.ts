import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-035 — "FTC Control System – The Robot's Brain" (E2) ──────────────────
// Electrical Academy lesson 2 — how the major FTC control system components
// work together, what ports they use, and how to diagnose common failures.
// 100 XP · Control System Specialist badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_E2: StudioLesson = {
  missionId:  'MSN-035',
  title:      'FTC Control System – The Robot\'s Brain',
  subtitle:   'Understand how the Control Hub, Driver Hub, and devices communicate to run your robot.',
  xp:         100,
  badge:      'control-system-specialist',
  badgeEmoji: '🧠',
  badgeLabel: 'Control System Specialist',
  passThreshold: 4,

  completionMessage:
    'Outstanding work, Engineer. You can now identify every major FTC control system component, ' +
    'explain how the Driver Hub communicates with the Control Hub, match devices to the correct ' +
    'ports, and diagnose the most common control system failures. ' +
    'A robot with a properly wired and configured control system is a robot that competes.',

  exercises: [

    // ── 1. Fill-Blanks — Meet the Control System ──────────────────────────────
    {
      id:    'e2-ex-1',
      title: 'Activity 1 — Meet the Control System',
      kind:  'fill-blanks',
      description:
        'Before you can wire or troubleshoot a robot, you must know what each component does. ' +
        'For each major FTC control system component, identify its purpose. ' +
        '(Note: Older FTC teams used Android phones instead of the Control Hub and Driver Hub — ' +
        'this lesson focuses on the modern hardware.)',
      codeTemplate:
`// ── FTC CONTROL SYSTEM OVERVIEW ──────────────────────────────────────────
//    Robot: APEX-7 · Pre-Match System Documentation

// ── COMPONENT 1: REV Control Hub ─────────────────────────────────────────
// Purpose: %%BLANK_hub%%

// ── COMPONENT 2: REV Driver Hub ──────────────────────────────────────────
// Purpose: %%BLANK_driver_hub%%

// ── COMPONENT 3: Drive Motors ────────────────────────────────────────────
// Purpose: %%BLANK_motor%%

// ── COMPONENT 4: Servos ──────────────────────────────────────────────────
// Purpose: %%BLANK_servo%%

// ── COMPONENT 5: Sensors (Distance, Touch, Color, IMU, Encoder) ──────────
// Purpose: %%BLANK_sensor%%

// ── COMPONENT 6: 12V LiPo Battery ────────────────────────────────────────
// Purpose: %%BLANK_battery%%

// ── LEGACY NOTE (Pre-2021 FTC) ────────────────────────────────────────────
//   Older robots used an Android phone as the Robot Controller (ran OpMode code,
//   communicated with the Expansion Hub) and a second Android phone as the Driver
//   Station (replaced the Driver Hub). Modern teams use the Control Hub + Driver Hub
//   combination for better reliability and fewer cable connections.`,
      blanks: {
        hub: {
          options: [
            'The central computer of the robot — runs the Java OpMode code, distributes 12V power to motor ports and 5V to servo/sensor ports, communicates with the Driver Hub over Wi-Fi Direct, and reports sensor readings; if the Control Hub crashes or loses power the entire robot stops immediately',
            'The wireless antenna that relays signals from the field perimeter to the robot\'s drive motors; if the Control Hub fails, a backup signal path through the REV Expansion Hub keeps the robot moving',
            'The device that processes gamepad input from the drivers and converts analog stick positions into motor speed commands; it must be paired with the Driver Hub before the match or it cannot receive any commands',
            'A passive power distribution board that receives 12V from the battery and routes it to eight motor controllers; it does not run any code and does not need to be programmed',
          ],
          correct: 'The central computer of the robot — runs the Java OpMode code, distributes 12V power to motor ports and 5V to servo/sensor ports, communicates with the Driver Hub over Wi-Fi Direct, and reports sensor readings; if the Control Hub crashes or loses power the entire robot stops immediately',
        },
        driver_hub: {
          options: [
            'A handheld Android device used at the field perimeter by the human drivers — connects to the Control Hub over Wi-Fi Direct, runs the Driver Station app, receives gamepad input from up to two USB gamepads, displays robot telemetry, and allows the drive coach to start and stop OpModes; if it disconnects during a match the robot enters a safe stop state',
            'A second Control Hub mounted on the robot chassis that provides redundant processing power for autonomous driving routines; if the primary Control Hub overheats, the Driver Hub takes over OpMode execution automatically',
            'The device that physically converts USB gamepad signals to Bluetooth signals and transmits them directly to the robot\'s motors without going through the Control Hub, reducing input latency during driver-controlled periods',
            'A monitor mounted on the alliance station that displays real-time field sensor data for the referees; teams connect to it via Wi-Fi to upload their autonomous paths before the match begins',
          ],
          correct: 'A handheld Android device used at the field perimeter by the human drivers — connects to the Control Hub over Wi-Fi Direct, runs the Driver Station app, receives gamepad input from up to two USB gamepads, displays robot telemetry, and allows the drive coach to start and stop OpModes; if it disconnects during a match the robot enters a safe stop state',
        },
        motor: {
          options: [
            'Electromechanical actuators that convert electrical energy from the motor ports into rotational mechanical motion; used for drive wheels, arms, and lifts; each motor port on the Control Hub delivers up to 12V and the Control Hub can read encoder pulses from the motor shaft to track position and speed',
            'Electrostatic devices that store charge from the battery and release it in short high-current bursts to give motors extra torque during acceleration; they must be reset between each match by cycling the main power switch',
            'Passive resistors wired between the Control Hub and the drive wheels that limit top speed to prevent the robot from exceeding FTC field boundary rules; motor speed is set by changing the resistor values before each match',
            'Sensors embedded inside the drive wheels that measure ground contact force and send feedback to the Control Hub to prevent wheel spin during acceleration; they use the encoder port on the Control Hub for data transmission',
          ],
          correct: 'Electromechanical actuators that convert electrical energy from the motor ports into rotational mechanical motion; used for drive wheels, arms, and lifts; each motor port on the Control Hub delivers up to 12V and the Control Hub can read encoder pulses from the motor shaft to track position and speed',
        },
        servo: {
          options: [
            'Small actuators that move to a precise angular position (0° to ~270°) based on a PWM signal from the Control Hub servo ports; used for claws, flippers, and other mechanisms requiring accurate positioning rather than continuous rotation; powered by the regulated 5V servo bus',
            'High-torque motors that run at fixed speed and cannot be position-controlled; used on the drive train when the team needs consistent velocity without using encoder feedback; powered directly by the 12V motor ports',
            'Spring-loaded actuators that store mechanical energy between matches and release it during autonomous to extend the robot\'s reach beyond the starting perimeter without using any electrical power during the match',
            'Wireless position transmitters that attach to game elements on the field and report their location to the Control Hub over Bluetooth, allowing the autonomous OpMode to track scoring element positions in real time',
          ],
          correct: 'Small actuators that move to a precise angular position (0° to ~270°) based on a PWM signal from the Control Hub servo ports; used for claws, flippers, and other mechanisms requiring accurate positioning rather than continuous rotation; powered by the regulated 5V servo bus',
        },
        sensor: {
          options: [
            'Devices that measure the physical world and report data back to the Control Hub — examples include the Rev 2m distance sensor (I2C), digital touch sensor (Digital port), REV color sensor (I2C), built-in IMU (measures robot heading and tilt over I2C), and encoder sensors in motors (encoder port); if a sensor disconnects mid-match, the OpMode may crash or behave unpredictably depending on how the code handles the failure',
            'Passive output devices that convert Control Hub PWM signals into physical measurements; each sensor draws its power from the motor ports and sends analog voltage back to the Control Hub to indicate measurement values between 0V and 12V',
            'Network adapters that extend the Control Hub\'s Wi-Fi range on large fields; they connect to the I2C port on the Control Hub and relay gamepad signals from the Driver Hub when the robot drives behind field walls that block the direct Wi-Fi connection',
            'Internal firmware modules inside the Control Hub that simulate physical sensors during software testing; the Control Hub automatically activates them when no physical sensor is connected to a port, preventing NullPointerException crashes during competition',
          ],
          correct: 'Devices that measure the physical world and report data back to the Control Hub — examples include the Rev 2m distance sensor (I2C), digital touch sensor (Digital port), REV color sensor (I2C), built-in IMU (measures robot heading and tilt over I2C), and encoder sensors in motors (encoder port); if a sensor disconnects mid-match, the OpMode may crash or behave unpredictably depending on how the code handles the failure',
        },
        battery: {
          options: [
            'The sole power source for the entire robot — supplies 12V DC to the Control Hub, which distributes it to all motor ports and regulates it to 5V for servo and sensor ports; a low or failing battery causes the Control Hub to become power-starved, which breaks the Wi-Fi Direct link to the Driver Hub and makes the robot uncontrollable, even if the code is perfect',
            'A secondary power source that activates automatically when the primary LiPo drops below 9V, keeping the Control Hub running at reduced power so the robot can limp back to the safe zone at the end of a match without losing Wi-Fi connection',
            'A capacitor bank that filters voltage spikes from the motor ports to protect the Control Hub processor; it stores enough energy to keep the Control Hub running for 30 seconds after the main battery is disconnected',
            'A regulated power supply mounted inside the Control Hub that converts the unregulated battery voltage to a stable 12.6V for the motor ports and 5.0V for the servo ports; the battery itself only provides an input voltage of approximately 7–9V which the hub boosts internally',
          ],
          correct: 'The sole power source for the entire robot — supplies 12V DC to the Control Hub, which distributes it to all motor ports and regulates it to 5V for servo and sensor ports; a low or failing battery causes the Control Hub to become power-starved, which breaks the Wi-Fi Direct link to the Driver Hub and makes the robot uncontrollable, even if the code is perfect',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Control Hub = robot brain (runs code + distributes power). ' +
        'Driver Hub = handheld at the field (Driver Station app + gamepads). ' +
        'Motors = rotation. Servos = precise position. Sensors = measure the world. ' +
        'Battery = sole power source — low battery breaks Wi-Fi to the Driver Hub.',
      explanation:
        'Modern FTC robots use two REV devices: the Control Hub (on the robot) and the Driver Hub ' +
        '(held by drivers at the perimeter). They communicate over Wi-Fi Direct — a direct device-to-device ' +
        'connection that does not need a router.\n\n' +
        'Before 2021, teams used two Android phones for the same job. ' +
        'The Robot Controller phone ran the OpMode code and talked to the Expansion Hub over USB. ' +
        'The Driver Station phone ran the Driver Station app. ' +
        'Modern teams use the Control Hub + Driver Hub for better reliability.\n\n' +
        '🧠 Key Insight: The Control Hub is the single most important component. ' +
        'If it loses power, Wi-Fi drops, and the robot stops — even with a healthy Driver Hub and gamepads.',
    },

    // ── 2. Drag-Blocks — Build the Robot Network ──────────────────────────────
    {
      id:    'e2-ex-2',
      title: 'Activity 2 — Build the Robot Network',
      kind:  'drag-blocks',
      description:
        'Arrange the FTC communication chain in the correct order — ' +
        'from the drivers at the field perimeter down to the devices on the robot. ' +
        'Remove any blocks that are not part of this communication path.',
      blocks: [
        { id: 'rn-drivers',   label: 'Drivers + Gamepads',    code: '🎮 Human Drivers — hold gamepads at the field perimeter, press buttons and move sticks to control the robot' },
        { id: 'rn-driverhub', label: 'Driver Hub',            code: '📱 REV Driver Hub — runs Driver Station app, reads gamepad input, sends commands to robot over Wi-Fi Direct' },
        { id: 'rn-wifi',      label: 'Wi-Fi Direct',          code: '📡 Wi-Fi Direct — encrypted wireless link between Driver Hub and Control Hub; carries OpMode commands and telemetry' },
        { id: 'rn-hub',       label: 'Control Hub',           code: '🧠 REV Control Hub — receives commands, runs OpMode code, sends power/PWM signals to motors, servos, and sensors' },
        { id: 'rn-devices',   label: 'Motors / Servos / Sensors', code: '⚙️ Motors · Servos · Sensors — receive commands and power from Control Hub ports; physical robot movement and feedback' },
        // distractors
        { id: 'rn-bad1',      label: 'Wrong',                 code: '🌐 Team Wi-Fi Router — used for programming laptops, not part of the match communication chain' },
        { id: 'rn-bad2',      label: 'Wrong',                 code: '💻 Programming Laptop — used for coding in Android Studio, not connected during a match' },
      ],
      solution: ['rn-drivers', 'rn-driverhub', 'rn-wifi', 'rn-hub', 'rn-devices'],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 800 },
      ],
      hint:
        'Start at the humans (drivers + gamepads) → the device they hold (Driver Hub) → ' +
        'the wireless link (Wi-Fi Direct) → the device on the robot (Control Hub) → ' +
        'what the robot actually moves (motors, servos, sensors). ' +
        'The Wi-Fi router and laptop are used for programming sessions, not during matches.',
      explanation:
        'Drivers → Driver Hub → Wi-Fi Direct → Control Hub → Motors/Servos/Sensors.\n\n' +
        'Every gamepad input travels this five-step path in under 20 milliseconds. ' +
        'If any link breaks — a dead Driver Hub battery, Wi-Fi interference, a Control Hub crash, ' +
        'a loose motor cable — the chain fails and the robot stops or behaves unexpectedly.\n\n' +
        'The Wi-Fi router and programming laptop are not in this path during a match. ' +
        'The router is used during practice for uploading code from Android Studio; ' +
        'during competition, the Driver Hub connects directly to the Control Hub with no router.\n\n' +
        '🧠 Coach Tip: During robot inspection, physically trace this path from the gamepads all the ' +
        'way to each motor and servo. A complete chain check takes 60 seconds and prevents 80% of ' +
        'in-match communication failures.',
    },

    // ── 3. Variable-Match — Match the Ports ───────────────────────────────────
    {
      id:    'e2-ex-3',
      title: 'Activity 3 — Match the Ports',
      kind:  'variable-match',
      description:
        'The Control Hub has six port types. Each device must be plugged into the correct port, ' +
        'or it will not function — and in some cases, wrong ports can damage hardware. ' +
        'Match each device on the left to the port type on the right where it belongs.',
      variableMatch: {
        pairs: [
          { varId: 'vm-motor',    varName: '⚙️ Drive Motor',          valueId: 'val-motor-port'   },
          { varId: 'vm-servo',    varName: '🦾 Servo',                 valueId: 'val-servo-port'   },
          { varId: 'vm-distance', varName: '📏 REV 2m Distance Sensor', valueId: 'val-i2c-port'     },
          { varId: 'vm-touch',    varName: '👆 Digital Touch Sensor',  valueId: 'val-digital-port' },
          { varId: 'vm-analog',   varName: '📊 Analog Potentiometer',  valueId: 'val-analog-port'  },
          { varId: 'vm-usb',      varName: '🔌 REV USB Expansion Hub', valueId: 'val-usb-port'     },
        ],
        values: [
          { id: 'val-motor-port',   display: 'Motor Port — 4 ports, 12V each, XT30 connector, also reads encoder pulses' },
          { id: 'val-servo-port',   display: 'Servo Port — 6 ports, 5V regulated, 3-pin PWM connector (GND/PWR/SIG)' },
          { id: 'val-i2c-port',     display: 'I2C Port — 4 ports, supports distance sensors, color sensors, IMU, and other I2C devices' },
          { id: 'val-digital-port', display: 'Digital Port — 8 channels, reads HIGH/LOW signal from touch sensors and limit switches' },
          { id: 'val-analog-port',  display: 'Analog Port — 4 channels, reads 0–5V signal from potentiometers and analog sensors' },
          { id: 'val-usb-port',     display: 'USB Port — connects REV Expansion Hub (adds extra motor/servo ports) or USB camera' },
        ],
      },
      hint:
        'Motor → Motor Port (12V, XT30). Servo → Servo Port (5V, 3-pin). ' +
        'Distance sensor → I2C (most REV sensors use I2C). Touch sensor → Digital (HIGH/LOW only). ' +
        'Potentiometer → Analog (variable voltage 0–5V). ' +
        'Expansion Hub or camera → USB.',
      explanation:
        'Port assignment is not optional — it is determined by the electrical protocol each device uses:\n\n' +
        '• **Motor Port**: 12V power + PWM speed signal. Also receives encoder pulses from the motor. ' +
        'Do NOT plug a servo here — 12V will destroy a 5V servo immediately.\n\n' +
        '• **Servo Port**: 5V regulated + PWM position signal. The 5V is shared across all servo ports — ' +
        'too many servos at once can brown out the bus.\n\n' +
        '• **I2C Port**: Data protocol with clock and data lines. Most REV sensors use I2C because it ' +
        'supports device addressing — multiple sensors can share one port with different addresses.\n\n' +
        '• **Digital Port**: Reads only HIGH (button pressed) or LOW (not pressed). Simple and reliable.\n\n' +
        '• **Analog Port**: Reads a continuous voltage between 0V and 5V. A potentiometer on a rotating ' +
        'arm uses this to report arm angle.\n\n' +
        '• **USB Port**: Expansion Hub adds up to 4 more motor ports and 6 more servo ports. ' +
        'Also used for USB webcams in computer vision OpModes.',
    },

    // ── 4. Fill-Blanks — Communication Problems ───────────────────────────────
    {
      id:    'e2-ex-4',
      title: 'Activity 4 — Communication Problems',
      kind:  'fill-blanks',
      description:
        'Five situations arise during competition setup or a match. ' +
        'For each one, choose the most likely cause or the correct fix. ' +
        'Getting this right during the 12-minute pit window separates competitive teams from eliminated ones.',
      codeTemplate:
`// ── CONTROL SYSTEM DIAGNOSTICS ────────────────────────────────────────────
//    Robot: APEX-7 · Field Crew Analysis

// ── Problem 1 ─────────────────────────────────────────────────────────────
//   The Driver Hub shows "Robot Disconnected" even though the robot is powered
//   on and the Control Hub's LED is green. Both devices were working fine in
//   practice yesterday.
//   Most likely cause: %%BLANK_disconnect%%

// ── Problem 2 ─────────────────────────────────────────────────────────────
//   The claw servo was just replaced. After reconnecting all cables, the claw
//   does not respond to gamepad input, but the drive motors work fine.
//   Most likely cause: %%BLANK_servo_port%%

// ── Problem 3 ─────────────────────────────────────────────────────────────
//   During the autonomous period, the robot stops navigating correctly after
//   the second turn. Telemetry shows all motors running, but heading data
//   reads "0.0" for every sensor check after the failure.
//   Most likely cause: %%BLANK_sensor%%

// ── Problem 4 ─────────────────────────────────────────────────────────────
//   A drive motor was swapped and reconnected. The robot code runs, but the
//   left front wheel does not move. The other three wheels work correctly.
//   Most likely cause: %%BLANK_motor_port%%

// ── Problem 5 ─────────────────────────────────────────────────────────────
//   The robot worked perfectly in practice. In the match, it becomes
//   unresponsive 30 seconds in. The Driver Hub shows "Battery Low" on the
//   telemetry panel. After the match, the battery reads 8.9V.
//   Most likely cause: %%BLANK_battery%%`,
      blanks: {
        disconnect: {
          options: [
            'The Wi-Fi Direct connection dropped — this is most commonly caused by the Driver Hub\'s Wi-Fi network name (SSID) or password being changed, the Control Hub\'s Wi-Fi being reset to factory defaults, or the two devices no longer being paired; fix by re-pairing the Driver Hub to the Control Hub in the REV Hardware Client or Driver Station app settings',
            'The Control Hub\'s OpMode is stuck in an infinite loop — a code bug is using 100% of the processor and preventing the Wi-Fi subsystem from responding to the Driver Hub connection request; fix by force-stopping the OpMode via the Driver Hub emergency stop button',
            'The motor cables are interfering with the Wi-Fi antenna — motor cables routed near the Control Hub create electromagnetic noise that blocks the 2.4GHz Wi-Fi Direct signal; re-route all motor cables at least 15cm from the Control Hub antenna',
            'The Control Hub is overheating — above 75°C the Control Hub throttles the Wi-Fi radio to reduce power consumption; install a small heatsink on the Control Hub before the match to prevent thermal throttling',
          ],
          correct: 'The Wi-Fi Direct connection dropped — this is most commonly caused by the Driver Hub\'s Wi-Fi network name (SSID) or password being changed, the Control Hub\'s Wi-Fi being reset to factory defaults, or the two devices no longer being paired; fix by re-pairing the Driver Hub to the Control Hub in the REV Hardware Client or Driver Station app settings',
        },
        servo_port: {
          options: [
            'The servo cable was plugged into the wrong port number, into a motor port by mistake, or is not fully seated in the 3-pin connector; verify the servo is in a servo port (not motor port), confirm the 3-pin connector is oriented correctly (GND to ground rail), and check that the correct servo port number matches the port name used in the OpMode code',
            'The servo is drawing too much current and tripping the servo bus brownout protection — the 5V bus shuts down automatically when total servo current exceeds 2A; reduce the number of servos powered at the same time or add a REV Servo Power Module',
            'The OpMode must be re-deployed to the Control Hub after any hardware change — replacing a servo invalidates the servo calibration stored in the Control Hub\'s firmware; use the REV Hardware Client to re-calibrate before the match',
            'The servo type is incompatible with the REV Control Hub — continuous-rotation servos require a separate servo controller and cannot be powered directly from the Control Hub servo bus',
          ],
          correct: 'The servo cable was plugged into the wrong port number, into a motor port by mistake, or is not fully seated in the 3-pin connector; verify the servo is in a servo port (not motor port), confirm the 3-pin connector is oriented correctly (GND to ground rail), and check that the correct servo port number matches the port name used in the OpMode code',
        },
        sensor: {
          options: [
            'The IMU (Inertial Measurement Unit) sensor inside the Control Hub lost its I2C connection mid-match — possibly due to vibration from a collision loosening the Control Hub\'s internal ribbon cable, or the OpMode did not handle a sensor timeout exception and silently returned stale (0.0) data instead of crashing; inspect the Control Hub for physical damage and add error handling to the OpMode\'s IMU read calls',
            'The drive motors are spinning too fast for the IMU to track rotation — above 720°/second the IMU samples drop due to hardware limits; reduce the autonomous drive speed by 30% and the heading readings will stabilize',
            'The OpMode\'s heading calculations are using integer arithmetic, which truncates decimal values to zero; change all heading variables to double to restore accurate rotation tracking after the second turn',
            'The field perimeter is interfering with the IMU\'s magnetic compass calibration — metal field elements distort the local magnetic field near the starting tile; re-calibrate the IMU using the REV Hardware Client immediately before the match for accurate heading readings',
          ],
          correct: 'The IMU (Inertial Measurement Unit) sensor inside the Control Hub lost its I2C connection mid-match — possibly due to vibration from a collision loosening the Control Hub\'s internal ribbon cable, or the OpMode did not handle a sensor timeout exception and silently returned stale (0.0) data instead of crashing; inspect the Control Hub for physical damage and add error handling to the OpMode\'s IMU read calls',
        },
        motor_port: {
          options: [
            'The replacement motor\'s cable was not fully seated in the motor port, was plugged into the wrong port number, or the motor port number in the OpMode code does not match the physical port the cable is connected to; press the motor cable firmly into the port until it clicks, then verify the port number in the hardware configuration map matches the physical connection',
            'The replacement motor is a different model with higher resistance, and the Control Hub\'s motor port output is too low to overcome the starting resistance; increase the motor power value in the OpMode by 20% to compensate for the higher resistance model',
            'The motor cable polarity is reversed — plugging the cable in backward causes the motor to brake instead of spinning; flip the XT30 connector 180° and the left front wheel will respond correctly',
            'The Control Hub motor port is damaged from over-current during the original motor failure; the port hardware is burned and needs to be replaced by soldering a new XT30 connector onto the Control Hub PCB',
          ],
          correct: 'The replacement motor\'s cable was not fully seated in the motor port, was plugged into the wrong port number, or the motor port number in the OpMode code does not match the physical port the cable is connected to; press the motor cable firmly into the port until it clicks, then verify the port number in the hardware configuration map matches the physical connection',
        },
        battery: {
          options: [
            'The battery is too discharged to power the Control Hub reliably — below approximately 10V the Control Hub\'s voltage regulators begin to fail, the 5V servo bus drops, and the Wi-Fi Direct link to the Driver Hub becomes unstable or disconnects entirely; 8.9V is critically low for competition use; always start matches with a fully charged battery reading 12.5–12.9V',
            'The battery\'s Anderson connector has high contact resistance from corrosion, causing the battery to report false low voltage on the telemetry panel; the actual battery voltage is fine, but the telemetry reading is inaccurate due to voltage drop across the corroded connector',
            'The battery\'s built-in Battery Management System (BMS) activated and is throttling output current to 50% to prevent over-discharge damage; once activated, the BMS cannot be reset in the field and the team must use a fresh battery',
            'A drive motor is stuck and drawing stall current, which triggers the battery\'s overload protection and causes the battery to drop voltage under load; free the stuck motor and the battery voltage will recover to normal operating range immediately',
          ],
          correct: 'The battery is too discharged to power the Control Hub reliably — below approximately 10V the Control Hub\'s voltage regulators begin to fail, the 5V servo bus drops, and the Wi-Fi Direct link to the Driver Hub becomes unstable or disconnects entirely; 8.9V is critically low for competition use; always start matches with a fully charged battery reading 12.5–12.9V',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Problem 1 (Robot Disconnected): Wi-Fi Direct pairing lost — re-pair in app settings. ' +
        'Problem 2 (Servo not responding): Wrong port number or cable not seated. ' +
        'Problem 3 (Heading reads 0.0): IMU connection lost mid-match. ' +
        'Problem 4 (One motor dead): Cable not seated or wrong port number in config. ' +
        'Problem 5 (Robot stops after 30s): Battery too discharged — always charge to 12.5V+ before a match.',
      explanation:
        'These five failure modes account for the majority of competition-day issues:\n\n' +
        '1. **Wi-Fi disconnects** are almost always a pairing issue, not a hardware failure. ' +
        'Teams that know how to re-pair in under 2 minutes recover matches; teams that don\'t, forfeit them.\n\n' +
        '2. **Servo not responding** after a swap means wrong port or unseated cable in 80% of cases — ' +
        'always press connectors until they click and double-check the port number.\n\n' +
        '3. **IMU returning 0.0** after a collision means the sensor lost its I2C connection. ' +
        'Good OpModes handle this with a null-check and fallback; brittle OpModes crash silently.\n\n' +
        '4. **One dead motor** after a swap = wrong port number in the hardware config map. ' +
        'The code is commanding port 0, but the cable is in port 1.\n\n' +
        '5. **Battery at 8.9V** is the most preventable failure in FTC. ' +
        'Charge batteries fully before every match day, and rotate them with a charged spare.',
    },

    // ── 5. Read-Only — Mission Challenge Intro ─────────────────────────────────
    {
      id:    'e2-ex-5',
      title: '⭐ Mission Challenge — Control System Readiness',
      kind:  'read-only',
      description:
        'You have completed all four activities. Now apply your knowledge in the Mission Challenge. ' +
        'Robot APEX-7 needs to pass control system inspection before the first qualification match. ' +
        'Your task: verify the complete communication chain, confirm all devices are on the correct ' +
        'ports, and confirm the battery is fully charged. Then prove what you know in the quiz.',
      code:
`// ── CONTROL SYSTEM READINESS INSPECTION ──────────────────────────────────
//    Robot: APEX-7 · Target: Pass Control System Inspection
//    Time to match: 15 minutes

// ── Step 1: Verify the Battery ────────────────────────────────────────────
//   → Read resting voltage: target ≥ 12.5V
//   → Seat the Anderson connector fully until it latches
//   → Turn on the main power switch and confirm Control Hub LED turns white

// ── Step 2: Connect the Driver Hub ───────────────────────────────────────
//   → Open Driver Station app on the Driver Hub
//   → Confirm "ROBOT CONNECTED" appears within 10 seconds
//   → If not connected: Settings → Pair with Robot → select the Control Hub SSID
//   → Confirm both gamepad LEDs are active (hold Mode + A/B to assign)

// ── Step 3: Verify Motor Connections ─────────────────────────────────────
//   → Press each motor cable until it clicks — no movement = correctly seated
//   → Run a quick teleop test: FL, FR, BL, BR wheels respond independently
//   → Confirm encoder values change when wheels are spun by hand (telemetry)

// ── Step 4: Verify Servo Ports ────────────────────────────────────────────
//   → Confirm each servo cable is in a servo port (not a motor port)
//   → Run a servo position test: claw opens and closes on gamepad command
//   → Confirm 3-pin connectors are oriented correctly (GND on outer edge)

// ── Step 5: Verify Sensors ────────────────────────────────────────────────
//   → Check IMU reports heading changes when robot is rotated by hand
//   → Check distance sensor returns a non-zero value when hand is held 30cm away
//   → Check touch sensor reads PRESSED when button is physically pressed

// Control System Readiness Score:
//   5/5 steps complete = 100% — Ready for competition
//   4/5 steps = 80%  — Complete remaining step immediately
//   ≤3/5 steps = Fail — Do not take the field until all steps pass

// Press Continue to begin the Knowledge Check Quiz.`,
      highlightLines: [19],
    },

  ],

  // ── Knowledge Check Quiz — 5 Questions ───────────────────────────────────────
  quiz: [
    {
      question: 'Which FTC device is considered "the robot\'s brain" — running the OpMode code and distributing power to all motors, servos, and sensors?',
      choices: [
        'The REV Control Hub',
        'The REV Driver Hub',
        'The Android Robot Controller phone (legacy)',
        'The REV Expansion Hub',
      ],
      correctIndex: 0,
      explanation:
        'The REV Control Hub is the robot\'s brain. It runs the Java OpMode code directly, ' +
        'distributes 12V battery power to four motor ports, provides 5V regulated power to six servo ports, ' +
        'reads sensor data, and maintains the Wi-Fi Direct connection to the Driver Hub. ' +
        'The Driver Hub is the handheld device held by drivers at the field perimeter. ' +
        'The Expansion Hub adds extra ports but is controlled by the Control Hub, not independent. ' +
        'The legacy Android phone played the Control Hub role before 2021 — modern FTC teams use the Control Hub.',
    },
    {
      question: 'A servo must be plugged into which port on the REV Control Hub?',
      choices: [
        'Servo Port — provides 5V regulated power and PWM position signal via a 3-pin connector',
        'Motor Port — provides 12V power which the servo uses when the higher torque mode is enabled',
        'Digital Port — servos communicate using a digital HIGH/LOW signal, not PWM',
        'Analog Port — servos report their current angular position as a 0–5V analog voltage',
      ],
      correctIndex: 0,
      explanation:
        'Servos must always be connected to servo ports. ' +
        'Servo ports provide regulated 5V power and a PWM signal through a standard 3-pin connector (Ground/Power/Signal). ' +
        'Connecting a servo to a motor port would deliver 12V to a device rated for 5V — ' +
        'this immediately destroys the servo\'s electronics. ' +
        'Servo ports share a common 5V bus, so too many servos running simultaneously can cause a brownout ' +
        '(all servos lose position momentarily) — a common match-day surprise for new teams.',
    },
    {
      question: 'A motor was just replaced and reconnected, but now it does not respond while the other three motors work correctly. What is the most likely cause?',
      choices: [
        'The motor cable is not fully seated in the port, is in the wrong port number, or the port number in the OpMode hardware configuration does not match the physical connection',
        'The replacement motor requires re-flashing with new firmware using the REV Hardware Client before the Control Hub can communicate with it',
        'The OpMode must be re-deployed to the Control Hub after any hardware change — the Control Hub caches the previous motor configuration and ignores new hardware until re-flashed',
        'The motor cable polarity is reversed, causing the motor to receive a braking signal instead of a drive signal; flip the XT30 connector 180° to fix it',
      ],
      correctIndex: 0,
      explanation:
        'When exactly one motor does not respond after a replacement, the most common cause is a wiring mismatch: ' +
        'the cable is not fully seated, the cable is in motor port 1 but the OpMode addresses motor port 0, ' +
        'or the hardware configuration map names the motor incorrectly. ' +
        'Motors do not need firmware updates — they are passive electromechanical devices. ' +
        'OpModes do not need re-deployment for hardware changes — the Control Hub re-reads hardware on startup. ' +
        'XT30 connectors are keyed — they physically cannot be inserted reversed. ' +
        'The fix: press the cable until it clicks, then match the port number to the code.',
    },
    {
      question: 'Which device communicates with the Control Hub during a match to send driver commands and receive robot telemetry?',
      choices: [
        'The REV Driver Hub, which runs the Driver Station app and connects to the Control Hub over Wi-Fi Direct',
        'The programming laptop, which maintains a live USB connection to the Control Hub through a cable routed along the field boundary',
        'The field management system (FMS), which sends match start/stop signals and gamepad input directly to the Control Hub over the competition field network',
        'The REV Expansion Hub, which relays gamepad Bluetooth signals from the drivers\' gamepads to the Control Hub over a 900MHz RF link',
      ],
      correctIndex: 0,
      explanation:
        'During a match, the Driver Hub is the only device that communicates with the Control Hub. ' +
        'It runs the Driver Station app, accepts input from up to two USB gamepads, ' +
        'and maintains a Wi-Fi Direct link to the Control Hub — a direct device-to-device connection ' +
        'that does not require a router. ' +
        'The programming laptop is used only during practice to upload code via USB. ' +
        'The FMS sends match start/stop signals but does not carry gamepad input. ' +
        'The Expansion Hub is mounted on the robot and adds extra ports — it does not handle driver communication.',
    },
    {
      question: 'Why does a low or failing robot battery cause the robot to become uncontrollable during a match, even if the code is correct?',
      choices: [
        'A battery below approximately 10V cannot power the Control Hub\'s voltage regulators reliably — the Wi-Fi Direct radio drops, breaking the connection to the Driver Hub and making the robot stop responding to all gamepad input',
        'A low battery causes the Control Hub\'s OpMode to run in reduced-speed mode, which adds 500ms of input lag and makes the robot feel unresponsive even though it is still technically connected to the Driver Hub',
        'FTC rules require the robot to automatically shut down when battery voltage drops below 11V to prevent fire risk from LiPo cells; the shutdown is triggered by the field management system, not the Control Hub',
        'A low battery causes the motor controllers to reverse polarity on all drive motors simultaneously as a safety measure, making the robot drive backward instead of forward until the battery is recharged above 12V',
      ],
      correctIndex: 0,
      explanation:
        'The battery is the power source for everything — including the Control Hub\'s Wi-Fi radio. ' +
        'When battery voltage drops too low (typically below 10V under load), ' +
        'the Control Hub\'s internal voltage regulators can no longer maintain stable 3.3V for the processor ' +
        'and 5V for the servo bus. The Wi-Fi Direct link to the Driver Hub becomes unstable and drops, ' +
        'which makes the robot enter a safe stop state — all motors stop, the robot does not respond. ' +
        'This happens even with perfect code and a perfect physical connection. ' +
        'The fix: start every match with a fully charged battery (12.5–12.9V resting) and rotate batteries ' +
        'with a charged spare on a match-by-match basis.',
    },
  ],
};
