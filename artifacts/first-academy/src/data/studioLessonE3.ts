import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-036 — "Motors & Servos – Bringing Robots to Life" (E3) ──────────────
// Electrical Academy lesson 3 — DC motors vs servos: when to use each,
// how they connect to the Control Hub, and how to troubleshoot common failures.
// 100 XP · Motion Control Specialist badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_E3: StudioLesson = {
  missionId:  'MSN-036',
  title:      'Motors & Servos – Bringing Robots to Life',
  subtitle:   'Learn when to use a DC motor vs. a servo, how each connects to the Control Hub, and how to fix common motion failures.',
  xp:         100,
  badge:      'motion-control-specialist',
  badgeEmoji: '⚙️',
  badgeLabel: 'Motion Control Specialist',
  passThreshold: 4,

  completionMessage:
    'Great work, Engineer. You can now explain the difference between DC motors and servos, ' +
    'select the right device for any FTC mechanism, wire each one to the correct Control Hub port, ' +
    'and diagnose the most common motion system failures. ' +
    'Every mechanism on your robot runs because you understand this.',

  exercises: [

    // ── 1. Fill-Blanks — Meet the Devices ────────────────────────────────────
    {
      id:    'e3-ex-1',
      title: 'Activity 1 — Meet the Devices',
      kind:  'fill-blanks',
      description:
        'FTC robots use two main types of electrically-powered actuators: DC motors and servos. ' +
        'They are not interchangeable — each has a specific role, connection, and set of limitations. ' +
        'For each device, identify its purpose, typical uses, and key limitation.',
      codeTemplate:
`// ── FTC ACTUATOR REFERENCE ────────────────────────────────────────────────
//    Robot: APEX-7 · Motion System Documentation

// ── DEVICE 1: DC Motor (e.g. GoBilda 5203, REV HD Hex) ───────────────────
//
//   Primary purpose:
//   %%BLANK_motor_purpose%%
//
//   Typical FTC uses: drive wheels, lifts, intakes, flywheels
//   Control Hub port: Motor Port (12V, XT30 connector)
//   Encoder support: YES — most FTC motors include a built-in encoder that
//                    counts shaft rotations, enabling precise position control
//                    in software (e.g. DcMotor.setTargetPosition())
//
//   Key limitation:
//   %%BLANK_motor_limit%%

// ── DEVICE 2: Servo (e.g. REV Smart Robot Servo, Axon Max+) ──────────────
//
//   Primary purpose:
//   %%BLANK_servo_purpose%%
//
//   Typical FTC uses: claws, wrists, flippers, camera mounts, drop mechanisms
//   Control Hub port: Servo Port (5V regulated, 3-pin PWM connector)
//   Position range:   0.0 (one extreme) → 1.0 (other extreme)
//                     default is approximately 0° to 270° of physical travel
//
//   Key limitation:
//   %%BLANK_servo_limit%%`,
      blanks: {
        motor_purpose: {
          options: [
            'Provides continuous rotation at variable speed — the motor spins as long as power is applied, and the OpMode controls speed (0.0 to 1.0) and direction; motors have no built-in position stop and will spin indefinitely unless the code or a physical limit stops them',
            'Moves to a specific angular position between 0° and 270° and holds that position — the motor automatically resists being pushed out of position and consumes minimal power while stationary',
            'Provides a fixed on/off digital output — when powered the motor runs at full speed in one direction only; speed control requires an external motor controller board not included with the Control Hub',
            'Stores rotational energy in a flywheel and releases it in precise bursts — the motor charges for 3 seconds then delivers a single high-speed rotation pulse to launch game elements',
          ],
          correct: 'Provides continuous rotation at variable speed — the motor spins as long as power is applied, and the OpMode controls speed (0.0 to 1.0) and direction; motors have no built-in position stop and will spin indefinitely unless the code or a physical limit stops them',
        },
        motor_limit: {
          options: [
            'No built-in position holding — a motor does not know where it is without an encoder, and even with an encoder the software must implement all position control logic; a powered motor that reaches a physical hard stop will stall and draw dangerously high current until the power is removed or a current limit trips',
            'Maximum rotation speed is 60 RPM regardless of gear ratio — all FTC-legal DC motors are electronically governed to prevent field hazards, so teams cannot increase top speed by choosing a higher-RPM motor model',
            'Can only rotate in one direction — reversing a motor requires physically swapping the two motor cable wires at the port, which means direction cannot be changed in software during a match',
            'Draws power only when moving — a DC motor connected to the Control Hub motor port uses zero current when stationary, so any position drift is caused by mechanical slack in the drivetrain, not the motor itself',
          ],
          correct: 'No built-in position holding — a motor does not know where it is without an encoder, and even with an encoder the software must implement all position control logic; a powered motor that reaches a physical hard stop will stall and draw dangerously high current until the power is removed or a current limit trips',
        },
        servo_purpose: {
          options: [
            'Moves to a precise angular position (set by a 0.0–1.0 value in code) and actively holds that position — the servo\'s internal feedback circuit continuously corrects any external force trying to push it away from the target, making it ideal for mechanisms that need to stay in a fixed position under load',
            'Provides continuous rotation at variable speed similar to a DC motor, but at lower torque and with a built-in absolute position encoder that reports exact shaft angle to the Control Hub at 1000 times per second',
            'Generates a linear (push/pull) force rather than rotational motion — the servo converts PWM signals into extension and retraction of an internal rack-and-pinion, providing 50mm of travel at up to 20N of force',
            'Acts as a motorized switch — when commanded to position 0.0 the circuit is open, and when commanded to 1.0 the circuit closes, allowing the OpMode to control which motors receive power without adding a separate relay board',
          ],
          correct: 'Moves to a precise angular position (set by a 0.0–1.0 value in code) and actively holds that position — the servo\'s internal feedback circuit continuously corrects any external force trying to push it away from the target, making it ideal for mechanisms that need to stay in a fixed position under load',
        },
        servo_limit: {
          options: [
            'Limited rotation range (typically 0°–270°) and limited torque — a servo cannot spin continuously like a motor (unless it is a continuous-rotation servo), and if the mechanism applies more torque than the servo\'s rated limit the servo will strip its internal gears; the 5V servo bus is also shared across all servo ports so too many servos running at once can cause a brownout',
            'Must be re-calibrated before every match — the servo\'s internal potentiometer drifts with temperature and must be zeroed using the REV Hardware Client or the servo will move to the wrong position when commanded to 0.5',
            'Cannot be controlled in real-time during a match — servo positions must be pre-programmed as a sequence of timed steps before the match and uploaded to the servo\'s internal memory via the REV Hardware Client',
            'Operates on 12V only — the Control Hub servo port must be set to 12V output mode in firmware before a servo will respond to PWM commands; the default 5V mode is used only for LED strips and low-power accessories',
          ],
          correct: 'Limited rotation range (typically 0°–270°) and limited torque — a servo cannot spin continuously like a motor (unless it is a continuous-rotation servo), and if the mechanism applies more torque than the servo\'s rated limit the servo will strip its internal gears; the 5V servo bus is also shared across all servo ports so too many servos running at once can cause a brownout',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Motor = continuous rotation, variable speed, no built-in position stop, 12V motor port. ' +
        'Servo = precise angular position, holds under load, limited range (~270°), 5V servo port. ' +
        'Motor limitation: stalls if blocked. Servo limitation: stripped gears if overloaded.',
      explanation:
        'The single most important distinction: **motors spin continuously, servos move to a position**.\n\n' +
        'Choose a motor when the mechanism needs to keep moving — wheels, intakes, lifts with long travel. ' +
        'Choose a servo when the mechanism needs to snap to a fixed angle and stay there — claws, wrists, triggers.\n\n' +
        '**Encoder note**: Most FTC motors (GoBilda 5203, REV HD Hex, REV Core Hex) include a built-in ' +
        'encoder that reports shaft rotation back to the Control Hub. With `setTargetPosition()` in code, ' +
        'a motor with an encoder can behave almost like a servo — moving to a specific position and stopping. ' +
        'This is how linear slides and arms achieve accurate travel distances without a physical stop.\n\n' +
        '🔌 Safety Tip: Never stall a motor at full power against a hard stop for more than 2 seconds. ' +
        'Stall current is 5–20× the running current and will overheat the motor and motor port.',
    },

    // ── 2. Fill-Blanks — Choose the Correct Device ───────────────────────────
    {
      id:    'e3-ex-2',
      title: 'Activity 2 — Choose the Correct Device',
      kind:  'fill-blanks',
      description:
        'Five FTC mechanism scenarios. For each one, decide whether a DC motor or a servo is the correct choice — ' +
        'and understand the engineering reason why. Making the wrong choice leads to mechanisms that strip gears, ' +
        'stall, or cannot achieve the required range of motion.',
      codeTemplate:
`// ── MECHANISM SELECTION GUIDE ─────────────────────────────────────────────
//    For each mechanism, choose: Motor or Servo

// ── Scenario 1: Drive System ──────────────────────────────────────────────
//   The robot needs four independently powered drive wheels that spin
//   continuously during the driver-controlled period. Each wheel must be
//   able to run at variable speeds in both forward and reverse directions.
//   Correct device: %%BLANK_drive%%

// ── Scenario 2: Intake Rollers ────────────────────────────────────────────
//   A set of spinning rollers pulls game elements into the robot.
//   The rollers must spin continuously and reverse to eject pieces.
//   The team wants variable speed control from the gamepad trigger.
//   Correct device: %%BLANK_intake%%

// ── Scenario 3: Game Piece Claw ───────────────────────────────────────────
//   The end effector opens to grab a game piece and closes to hold it.
//   Travel distance: 45° of rotation. The claw must hold position
//   against the weight of the game piece without constant power.
//   Correct device: %%BLANK_claw%%

// ── Scenario 4: Camera Aim Mount ─────────────────────────────────────────
//   A camera is mounted on a bracket that tilts between two fixed angles:
//   "aimed at the field" and "aimed at the backdrop." The bracket must
//   hold its position while the robot is driving and vibrating.
//   Correct device: %%BLANK_camera%%

// ── Scenario 5: Linear Slide Lift ────────────────────────────────────────
//   A cascading linear slide lifts scoring elements to the high basket.
//   Travel: approximately 800mm of extension. Speed and direction must
//   be controlled by the driver and the slide must stop at target heights.
//   Correct device: %%BLANK_slide%%`,
      blanks: {
        drive: {
          options: [
            'Motor — drive wheels require continuous rotation at variable speed in both directions, which is exactly what a DC motor provides; a servo cannot spin continuously and has a maximum range of ~270°, so it cannot power a drive wheel that needs to rotate more than one revolution',
            'Servo — drive wheels need precise position control so the robot can turn to exact headings; by commanding all four servos to the same position simultaneously, the drive system achieves consistent straight-line driving without encoder drift',
          ],
          correct: 'Motor — drive wheels require continuous rotation at variable speed in both directions, which is exactly what a DC motor provides; a servo cannot spin continuously and has a maximum range of ~270°, so it cannot power a drive wheel that needs to rotate more than one revolution',
        },
        intake: {
          options: [
            'Motor — intake rollers must spin continuously and reverse direction on demand, matching the continuous-rotation capability of a DC motor; the gamepad trigger maps naturally to motor power (0.0–1.0) giving variable speed control; a servo cannot spin continuously without modification',
            'Servo — intake rollers need precise speed control that a DC motor cannot provide; by commanding the servo to position 0.0 the rollers spin at full speed, and position 0.5 stops them, giving fine-grained control from the gamepad trigger',
          ],
          correct: 'Motor — intake rollers must spin continuously and reverse direction on demand, matching the continuous-rotation capability of a DC motor; the gamepad trigger maps naturally to motor power (0.0–1.0) giving variable speed control; a servo cannot spin continuously without modification',
        },
        claw: {
          options: [
            'Servo — the claw only needs 45° of travel and must hold its position against game piece weight without drawing power; a servo\'s internal feedback circuit holds the position actively, and 45° is well within the ~270° servo range; a motor would require encoder-based position control and would back-drive under load if power is removed',
            'Motor — claws require the ability to grip with variable clamping force, which is controlled by adjusting motor power; a servo\'s fixed-position behavior means it cannot compensate for game pieces of different sizes that require different grip forces to hold securely',
          ],
          correct: 'Servo — the claw only needs 45° of travel and must hold its position against game piece weight without drawing power; a servo\'s internal feedback circuit holds the position actively, and 45° is well within the ~270° servo range; a motor would require encoder-based position control and would back-drive under load if power is removed',
        },
        camera: {
          options: [
            'Servo — the camera mount only needs to move between two fixed angles and must hold position while the robot vibrates during driving; a servo snaps to a commanded position and holds it actively against vibration and gravity, making it ideal; a motor would need encoder feedback and active hold mode to prevent the camera from drifting during matches',
            'Motor — camera mounts must respond quickly to driver input with variable speed, and the faster response time of a DC motor prevents the processing lag that servos introduce when switching between the two camera angles',
          ],
          correct: 'Servo — the camera mount only needs to move between two fixed angles and must hold position while the robot vibrates during driving; a servo snaps to a commanded position and holds it actively against vibration and gravity, making it ideal; a motor would need encoder feedback and active hold mode to prevent the camera from drifting during matches',
        },
        slide: {
          options: [
            'Motor — an 800mm linear slide travel far exceeds a servo\'s ~270° rotation range; a DC motor with an encoder and setTargetPosition() can drive the slide to precise heights, stop there, and hold position in software using RUN_TO_POSITION mode; this is the standard FTC approach for all long-travel lifts',
            'Servo — linear slides require the precise position holding that only a servo can provide; by gearing the servo output to a rack-and-pinion, the servo\'s 270° range is enough to move the slide 800mm when the correct gear ratio is chosen',
          ],
          correct: 'Motor — an 800mm linear slide travel far exceeds a servo\'s ~270° rotation range; a DC motor with an encoder and setTargetPosition() can drive the slide to precise heights, stop there, and hold position in software using RUN_TO_POSITION mode; this is the standard FTC approach for all long-travel lifts',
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
        'Motor = continuous rotation needed OR travel > 270° OR variable speed from a trigger. ' +
        'Servo = fixed angular position OR must hold under load WITHOUT power draw OR travel < 270°. ' +
        'Drive wheels → Motor. Intake → Motor. Claw → Servo. Camera → Servo. Long lift → Motor.',
      explanation:
        'The pattern is clear once you know the rule:\n\n' +
        '**Use a motor** when the mechanism must keep rotating beyond one revolution, or when you need ' +
        'variable speed that a driver controls continuously with a trigger. ' +
        'Drives (4 motors), intakes (1–2 motors), and long linear slides (1 motor) all follow this pattern.\n\n' +
        '**Use a servo** when the mechanism travels less than 270° and must hold its position. ' +
        'Claws, wrists, and camera mounts need to snap to fixed angles and stay there — ' +
        'exactly what a servo\'s internal feedback circuit does automatically.\n\n' +
        '**The linear slide is the most important case**: 800mm looks like it needs a servo because ' +
        '"precise height" sounds like position control. But 800mm of travel requires many motor rotations. ' +
        'A motor with `RUN_TO_POSITION` mode gives you both continuous travel AND precise stopping.',
    },

    // ── 3. Variable-Match — Match the Connections ─────────────────────────────
    {
      id:    'e3-ex-3',
      title: 'Activity 3 — Match the Connections',
      kind:  'variable-match',
      description:
        'Match each device or cable on the left to the correct Control Hub port on the right. ' +
        'Plugging a device into the wrong port type is one of the most common and preventable ' +
        'mistakes in FTC — it can damage hardware or leave a mechanism completely unresponsive.',
      variableMatch: {
        pairs: [
          { varId: 'vm-dc-motor',    varName: '⚙️ DC Drive Motor',            valueId: 'val-motor-port'   },
          { varId: 'vm-servo',       varName: '🦾 Standard Positional Servo',  valueId: 'val-servo-port'   },
          { varId: 'vm-cr-servo',    varName: '🔄 Continuous Rotation Servo',  valueId: 'val-servo-port-b' },
          { varId: 'vm-encoder',     varName: '📡 Motor Encoder Cable',        valueId: 'val-encoder-port' },
          { varId: 'vm-ext-hub',     varName: '🔌 REV Expansion Hub',          valueId: 'val-usb-port'     },
        ],
        values: [
          { id: 'val-motor-port',   display: 'Motor Port — 12V, XT30 connector; also receives encoder pulses from built-in motor encoder' },
          { id: 'val-servo-port',   display: 'Servo Port — 5V regulated, 3-pin (GND/PWR/SIG); PWM value 0.0–1.0 sets angular position' },
          { id: 'val-servo-port-b', display: 'Servo Port — same 5V 3-pin port; PWM value 0.0 = full reverse, 0.5 = stop, 1.0 = full forward' },
          { id: 'val-encoder-port', display: 'Encoder Port — 4-pin JST connector on the motor body; carries position pulses to the Control Hub encoder input (separate from the motor power cable)' },
          { id: 'val-usb-port',     display: 'USB Port — connects the Expansion Hub over USB-A; adds 4 motor ports and 6 servo ports to the robot' },
        ],
      },
      hint:
        'DC motor → Motor Port (12V XT30). Standard servo → Servo Port (5V 3-pin, position 0.0–1.0). ' +
        'Continuous rotation servo → ALSO Servo Port — same hardware port, different software behavior (0.5 = stop). ' +
        'Encoder cable → Encoder Port on the motor body (4-pin JST, NOT the motor power port). ' +
        'Expansion Hub → USB Port.',
      explanation:
        'The key surprise: **both standard and continuous-rotation servos use the same Servo Port**. ' +
        'The difference is in the software:\n' +
        '• Standard servo: `servo.setPosition(0.0)` → one extreme, `servo.setPosition(1.0)` → other extreme\n' +
        '• Continuous rotation servo: `servo.setPosition(0.5)` → stopped, `0.0` → full reverse, `1.0` → full forward\n\n' +
        'The **encoder cable** is a separate physical cable from the motor power cable. ' +
        'The power cable (XT30) carries 12V and plugs into the Motor Port. ' +
        'The encoder cable (4-pin JST) plugs into a separate Encoder Port on the Control Hub. ' +
        'Both cables must be connected for encoder-based position control to work — ' +
        'the motor will still spin with only the power cable, but `getCurrentPosition()` will always return 0.\n\n' +
        'The **REV Expansion Hub** connects via USB to add extra ports when four motor ports aren\'t enough. ' +
        'It is powered by its own battery cable, not through the USB connection.',
    },

    // ── 4. Fill-Blanks — Troubleshooting ─────────────────────────────────────
    {
      id:    'e3-ex-4',
      title: 'Activity 4 — Troubleshooting',
      kind:  'fill-blanks',
      description:
        'Five motion system problems occur during pit setup or a match. ' +
        'For each one, identify the most likely cause and best solution. ' +
        'Fast, accurate diagnosis is the skill that keeps your robot on the field.',
      codeTemplate:
`// ── MOTION SYSTEM DIAGNOSTICS ─────────────────────────────────────────────
//    Robot: APEX-7 · Field Crew Troubleshooting Log

// ── Problem 1: Motor Won't Spin ───────────────────────────────────────────
//   A drive motor that worked in practice does not respond to gamepad input.
//   The other three drive motors work normally. The Control Hub shows no errors.
//   Most likely cause and fix: %%BLANK_motor_dead%%

// ── Problem 2: Servo Jitters ──────────────────────────────────────────────
//   The claw servo vibrates rapidly back and forth around its target position
//   even when no command has been sent. The effect gets worse when other
//   servos on the robot activate at the same time.
//   Most likely cause and fix: %%BLANK_servo_jitter%%

// ── Problem 3: Wrong Port Used ────────────────────────────────────────────
//   A servo was plugged into an open motor port instead of a servo port.
//   The servo does not move and the OpMode shows no error.
//   Most likely cause and fix: %%BLANK_wrong_port%%

// ── Problem 4: Motor Spins Backwards ─────────────────────────────────────
//   After replacing a drive motor, the left-side wheel spins in the wrong
//   direction. The team reversed the motor cable but it made no difference
//   because XT30 connectors are keyed and cannot be reversed.
//   Most likely cause and fix: %%BLANK_backwards%%

// ── Problem 5: Servo Does Not Move After Swap ─────────────────────────────
//   A servo was replaced with a new identical model. The new servo does not
//   move when commanded, but the old servo moved correctly in this same port.
//   The cable connector appears fully seated.
//   Most likely cause and fix: %%BLANK_servo_dead%%`,
      blanks: {
        motor_dead: {
          options: [
            'The motor cable is not fully seated in the motor port, the cable is in the wrong port number, or the port number in the OpMode hardware configuration does not match the physical connection — press the XT30 connector firmly until it clicks, then confirm the port number in the code (e.g. "front_left_motor" configured to port 0) matches where the cable is actually plugged in',
            'The Control Hub motor port burned out from over-current during the previous practice session — replace the Control Hub and re-flash the firmware before the next match to restore all four motor ports to working condition',
            'The motor\'s internal brushes are worn and must be replaced — FTC motors have a service life of approximately 50 hours of full-power operation and must be returned to the manufacturer for brush replacement to restore normal function',
            'The OpMode is running in autonomous mode instead of teleop mode — in autonomous mode the gamepad input is disabled by firmware; switch the OpMode type from @Autonomous to @TeleOp and re-deploy to restore gamepad control',
          ],
          correct: 'The motor cable is not fully seated in the motor port, the cable is in the wrong port number, or the port number in the OpMode hardware configuration does not match the physical connection — press the XT30 connector firmly until it clicks, then confirm the port number in the code (e.g. "front_left_motor" configured to port 0) matches where the cable is actually plugged in',
        },
        servo_jitter: {
          options: [
            'The servo bus is browning out — when multiple servos activate simultaneously they draw more current than the Control Hub\'s 5V servo bus can sustain; the voltage briefly drops, the servo\'s internal controller loses its target position and snaps back, then the voltage recovers and it moves again; fix by adding a REV Servo Power Module to provide dedicated current to high-torque servos, or stagger servo commands in code to reduce simultaneous current draw',
            'The servo\'s PWM signal wire is picking up electromagnetic interference from nearby motor cables — the interference modulates the PWM duty cycle causing random position changes; fix by routing servo signal cables at least 10cm away from all motor power cables and twisting the servo cable along its length',
            'The servo\'s setPosition() call is inside the robot\'s main loop without a position deadband check — every loop iteration sends a slightly different floating-point value due to sensor noise, causing the servo to continuously chase a moving target; add a deadband of ±0.01 around the target position to prevent unnecessary servo updates',
            'The servo port\'s 5V regulator inside the Control Hub is failing — when the regulator output fluctuates between 4.8V and 5.2V the servo\'s internal comparator triggers repeated corrections; replace the Control Hub to restore stable servo bus voltage',
          ],
          correct: 'The servo bus is browning out — when multiple servos activate simultaneously they draw more current than the Control Hub\'s 5V servo bus can sustain; the voltage briefly drops, the servo\'s internal controller loses its target position and snaps back, then the voltage recovers and it moves again; fix by adding a REV Servo Power Module to provide dedicated current to high-torque servos, or stagger servo commands in code to reduce simultaneous current draw',
        },
        wrong_port: {
          options: [
            'The servo is connected to a 12V motor port — a motor port delivers 12V while a servo is rated for 5V; in some cases the servo\'s internal electronics may be damaged immediately, but if no power was applied the servo may still be functional; unplug it immediately and move it to a 5V servo port before powering on the robot — never connect a servo to a motor port',
            'The motor port recognized the servo automatically and switched to 5V output mode — this is safe but the servo will respond sluggishly because motor port PWM frequency (20kHz) is different from servo port PWM frequency (50Hz); move the servo to a servo port for normal response speed',
            'The servo requires a firmware update before it can operate on motor ports — older REV Smart Robot Servo firmware versions only support servo port voltage levels; update the servo firmware using the REV Hardware Client to enable motor port compatibility mode',
            'The motor port sent a 12V enable signal that permanently locked the servo\'s gearbox in the closed position — the servo body must be opened and the gear train manually reset before the servo can be moved to a correct servo port and resume normal function',
          ],
          correct: 'The servo is connected to a 12V motor port — a motor port delivers 12V while a servo is rated for 5V; in some cases the servo\'s internal electronics may be damaged immediately, but if no power was applied the servo may still be functional; unplug it immediately and move it to a 5V servo port before powering on the robot — never connect a servo to a motor port',
        },
        backwards: {
          options: [
            'The motor direction in code is wrong — since the XT30 connector cannot be reversed physically, set the motor direction in the OpMode using motor.setDirection(DcMotor.Direction.REVERSE) or multiply the power by -1; this is the standard FTC approach for motors that need to spin opposite their default direction due to how they are mounted on the drivetrain',
            'The motor is a different internal winding variant than the original — when two motors of the same model number from different production batches are paired on the same drivetrain, one batch spins clockwise and the other counterclockwise by default; return the motor to the supplier for exchange with a matching winding variant',
            'The encoder cable is plugged into the encoder port in reverse polarity — reversed encoder polarity causes the Control Hub to send an inverted drive signal to the motor, making it spin backwards; flip the 4-pin JST encoder connector 180° to restore correct direction',
            'The motor port on the Control Hub is in reverse-phase mode due to a firmware bug introduced in SDK version 8.1 — downgrade to SDK version 8.0 using the REV Hardware Client to restore normal motor direction behavior',
          ],
          correct: 'The motor direction in code is wrong — since the XT30 connector cannot be reversed physically, set the motor direction in the OpMode using motor.setDirection(DcMotor.Direction.REVERSE) or multiply the power by -1; this is the standard FTC approach for motors that need to spin opposite their default direction due to how they are mounted on the drivetrain',
        },
        servo_dead: {
          options: [
            'The new servo\'s physical range does not match the code — some servo models have a different PWM range or center point than the original, and if the OpMode commands a position outside the new servo\'s valid range the servo will not move; verify the servo model\'s documentation, adjust the position value, or use the REV Hardware Client to calibrate the new servo\'s min/max travel before the match',
            'The servo port was damaged by the previous servo\'s failure and cannot power the replacement — swap to an unused servo port and update the port number in the OpMode hardware configuration to restore function',
            'The new servo requires a 24-hour break-in period at 50% position before it responds to full position commands — this is a standard quality control step for all precision servo gearboxes to seat the internal gears properly',
            'The 3-pin servo connector is keyed backward on the new servo — if the manufacturer changed the connector orientation between production runs, the GND and SIG wires are swapped, causing the Control Hub to detect no servo and send no signal',
          ],
          correct: 'The new servo\'s physical range does not match the code — some servo models have a different PWM range or center point than the original, and if the OpMode commands a position outside the new servo\'s valid range the servo will not move; verify the servo model\'s documentation, adjust the position value, or use the REV Hardware Client to calibrate the new servo\'s min/max travel before the match',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Motor dead → wrong port number or cable not seated. ' +
        'Servo jitters → servo bus brownout from too many servos at once. ' +
        'Wrong port → 12V motor port destroys 5V servo — unplug before power-on. ' +
        'Motor backwards → fix in code with REVERSE direction, not by rewiring. ' +
        'New servo dead → PWM range mismatch, calibrate with REV Hardware Client.',
      explanation:
        'These five problems follow a pattern:\n\n' +
        '1. **Dead motor** = almost always a wiring or config mismatch, not a broken motor. Check the cable and port number first.\n\n' +
        '2. **Servo jitter** = brownout from shared 5V bus. The symptom (jitter when other servos activate) is the clue. Fix: REV Servo Power Module.\n\n' +
        '3. **Wrong port** = the most hardware-damaging mistake. A 12V motor port can destroy a 5V servo instantly. Always double-check before powering on.\n\n' +
        '4. **Motor backwards** = fix in software, not hardware. `motor.setDirection(REVERSE)` takes 30 seconds. Rewiring is impossible with XT30 and unnecessary.\n\n' +
        '5. **New servo dead** = servo model variation. Different servo models (even same brand) have different PWM calibration ranges. Calibrate with REV Hardware Client when swapping models.\n\n' +
        '🔌 Coach Tip: Write the motor port number in permanent marker on the motor cable near the connector. During a 12-minute pit window, you will not remember which cable goes to port 0 vs port 1.',
    },

    // ── 5. Read-Only — Mission Challenge Intro ─────────────────────────────────
    {
      id:    'e3-ex-5',
      title: '⭐ Mission Challenge — Motion System Readiness',
      kind:  'read-only',
      description:
        'You have completed all four activities. Now apply your knowledge in the Mission Challenge. ' +
        'Robot APEX-7 needs to pass motion system inspection before the first qualification match. ' +
        'Your task: verify all motors and servos are on the correct ports, cables are secure, ' +
        'and all motion directions are correct. Then prove what you know in the quiz.',
      code:
`// ── MOTION SYSTEM READINESS INSPECTION ───────────────────────────────────
//    Robot: APEX-7 · Target: Pass Motion System Inspection
//    Time to match: 18 minutes

// ── Step 1: Connect Motors Correctly ─────────────────────────────────────
//   → Press each XT30 motor cable until it clicks into the motor port
//   → Verify port numbers match the hardware configuration map in code:
//       Port 0: front_left_motor
//       Port 1: front_right_motor
//       Port 2: back_left_motor
//       Port 3: back_right_motor
//   → Connect encoder cables (4-pin JST) to encoder ports if position control is used

// ── Step 2: Connect Servos Correctly ─────────────────────────────────────
//   → Verify each servo cable is in a SERVO port (not a motor port)
//   → Confirm 3-pin connector orientation: GND on outer edge (usually black wire)
//   → Verify port numbers match hardware configuration:
//       Servo Port 0: claw_servo
//       Servo Port 1: wrist_servo

// ── Step 3: Verify Cable Security ────────────────────────────────────────
//   → Tug each motor cable — no movement = correctly seated
//   → Tug each servo cable — confirm 3-pin connector does not pull loose
//   → Zip-tie any cables that could contact moving parts

// ── Step 4: Test Motor Direction ──────────────────────────────────────────
//   → Run teleop test: push left stick forward → all wheels forward
//   → If any wheel spins wrong: motor.setDirection(REVERSE) in code, redeploy
//   → Confirm intake motor spins inward on right trigger, outward on left trigger

// ── Step 5: Test Servo Movement ──────────────────────────────────────────
//   → Press claw open button: servo moves smoothly to open position (0.0)
//   → Press claw close button: servo moves to closed position (0.8) and holds
//   → Manually resist the claw — it should hold position against light force

// Motion System Readiness Score:
//   5/5 steps complete = 100% — Ready for competition
//   4/5 steps = 80%  — Complete remaining step before taking the field
//   ≤3/5 steps = Fail — Do not take the field

// Press Continue to begin the Knowledge Check Quiz.`,
      highlightLines: [19],
    },

  ],

  // ── Knowledge Check Quiz — 5 Questions ───────────────────────────────────────
  quiz: [
    {
      question: 'Which FTC actuator provides continuous rotation at variable speed and is used for drive wheels, intakes, and linear slide lifts?',
      choices: [
        'DC Motor — spins continuously in both directions at any speed from 0 to full power, with no built-in angular limit',
        'Standard Servo — spins continuously at variable speed and stops precisely when commanded, making it ideal for drive wheels that need accurate positioning',
        'Continuous Rotation Servo — provides stronger torque and higher RPM than a DC motor, making it the preferred choice for competitive FTC drivetrain designs',
        'Stepper Motor — holds position precisely between steps and provides continuous rotation with built-in position feedback, eliminating the need for separate encoders',
      ],
      correctIndex: 0,
      explanation:
        'DC motors provide continuous rotation — they spin indefinitely in either direction at any power level from 0.0 to 1.0. ' +
        'This makes them the correct choice for drive wheels (need continuous rotation at variable speed), ' +
        'intake rollers (spin continuously to collect game pieces), and linear slide lifts (need many rotations of travel). ' +
        'Standard servos do NOT spin continuously — they move to a fixed angle (0° to ~270°) and stop. ' +
        'Continuous rotation servos can spin continuously but have lower torque and less speed control than DC motors. ' +
        'FTC does not use stepper motors — they require specialized controllers not supported by the Control Hub.',
    },
    {
      question: 'Which FTC actuator moves to a specific angular position and holds it — making it ideal for claws, wrists, and camera mounts?',
      choices: [
        'Servo — commanded with a position value from 0.0 to 1.0, the servo moves to the target angle and actively holds it using an internal feedback circuit',
        'DC Motor — using encoder feedback and RUN_TO_POSITION mode, a motor holds position more accurately than a servo and is preferred for all precision positioning tasks',
        'Continuous Rotation Servo — like a DC motor but with a built-in position sensor that automatically stops at the commanded angle without any software PID controller',
        'REV Touch Sensor — when pressed by a mechanism, the touch sensor activates a relay that locks the motor shaft in place, holding the mechanism at a fixed position',
      ],
      correctIndex: 0,
      explanation:
        'Servos are designed for precise angular positioning. A 0.0 command moves the servo to one physical extreme, ' +
        '1.0 moves it to the other, and any value in between positions it proportionally. ' +
        'Crucially, the servo\'s internal feedback circuit holds the position actively — ' +
        'if you try to push the servo arm away from its target, the servo resists. ' +
        'This makes servos ideal for mechanisms that need to snap to a fixed position and stay there without continuous software control. ' +
        'DC motors in RUN_TO_POSITION mode can also hold position, but require more code and consume more power while holding.',
    },
    {
      question: 'Which Control Hub port must a servo be connected to, and what voltage does it provide?',
      choices: [
        'Servo Port — provides 5V regulated power through a 3-pin PWM connector (Ground / Power / Signal)',
        'Motor Port — provides 12V power through an XT30 connector; the servo\'s internal voltage regulator steps it down to 5V internally',
        'Digital Port — provides 3.3V logic-level power sufficient for low-torque servos; high-torque servos require the analog port which provides 5V',
        'I2C Port — provides 5V power and the I2C clock/data signals that modern digital servos use for bidirectional position feedback',
      ],
      correctIndex: 0,
      explanation:
        'Servos must connect to the Servo Port, which provides exactly 5V regulated power via a 3-pin connector. ' +
        'The three pins carry Ground (GND), Power (5V), and Signal (PWM). ' +
        'The PWM duty cycle from the Signal pin tells the servo which position to move to. ' +
        'NEVER connect a servo to a Motor Port — the Motor Port provides 12V, ' +
        'which is more than double a servo\'s rated voltage and will immediately destroy the servo\'s electronics. ' +
        'The 5V servo bus is shared across all six servo ports, so overloading it with too many simultaneous ' +
        'high-torque servos causes a brownout that makes all servos lose position momentarily.',
    },
    {
      question: 'A drive motor was replaced and now spins in the wrong direction. The XT30 connector cannot be reversed. What is the correct fix?',
      choices: [
        'Set the motor\'s direction in the OpMode code using motor.setDirection(DcMotor.Direction.REVERSE), or multiply the motor power value by -1',
        'Swap the two encoder cable wires at the Control Hub encoder port — reversed encoder polarity inverts the motor direction signal sent by the Control Hub',
        'Use the REV Hardware Client to set the motor port to reverse mode in firmware — this inverts the PWM signal at the hardware level without requiring any code changes',
        'Flip the motor physically 180° on the robot chassis so the shaft points the opposite direction — this reverses the mechanical output direction without changing the electrical connection',
      ],
      correctIndex: 0,
      explanation:
        'Motor direction is always corrected in software, not hardware. ' +
        'The XT30 connector is keyed — it physically cannot be inserted backward. ' +
        'The correct fix is `motor.setDirection(DcMotor.Direction.REVERSE)` in the hardware map or OpMode initialization. ' +
        'Alternatively, multiply the power value by -1 when setting motor power. ' +
        'This is standard FTC practice — on a four-wheel mecanum drivetrain, the left-side motors are typically ' +
        'set to REVERSE because they are mounted facing opposite the right-side motors. ' +
        'Flipping the motor physically would work mechanically but causes cable routing problems ' +
        'and would need to be re-done every time the motor is replaced.',
    },
    {
      question: 'A newly swapped servo does not respond to any commands, even though the cable is seated and the port is correct. What should be checked first?',
      choices: [
        'The new servo may have a different PWM calibration range than the old one — some servo models require calibration via the REV Hardware Client to set the correct min/max pulse width before they respond to position commands',
        'The servo port\'s 5V regulator was damaged when the old servo failed — swap to a different servo port and update the port number in the OpMode to restore normal function',
        'The OpMode must be re-deployed to the Control Hub after any hardware swap — swapping a servo invalidates the hardware configuration cache and the Control Hub ignores the new servo until the OpMode is redeployed',
        'The new servo\'s internal gear train needs a 24-hour break-in period at 50% position before it can respond to position commands outside the 0.4–0.6 range',
      ],
      correctIndex: 0,
      explanation:
        'When a new servo of a different model does not respond after a swap, the first thing to check is PWM calibration. ' +
        'Different servo manufacturers (and sometimes different product lines from the same manufacturer) use ' +
        'different pulse widths for their minimum and maximum positions. ' +
        'If the Control Hub is sending a pulse width outside the new servo\'s valid range, ' +
        'the servo\'s internal controller ignores the command and the servo does not move — ' +
        'with no error message, because the Control Hub is sending valid PWM, it just doesn\'t match this servo. ' +
        'Fix: use the REV Hardware Client to manually jog the servo and set its travel range, ' +
        'or update the position values in the OpMode to match the new servo\'s documented range.',
    },
  ],
};
