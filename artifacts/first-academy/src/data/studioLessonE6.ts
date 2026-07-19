import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-039 — "Power Distribution & Battery Management" (E6) ────────────────
// Electrical Academy lesson 6 — how power flows through an FTC robot,
// why battery health matters, and how voltage affects robot performance.
// 100 XP · Power Systems Specialist badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_E6: StudioLesson = {
  missionId:  'MSN-039',
  title:      'Power Distribution & Battery Management',
  subtitle:   'Trace power through your robot, evaluate battery health, understand how voltage affects performance, and run a pre-match power system check.',
  xp:         100,
  badge:      'e6-power-systems-specialist',
  badgeEmoji: '⚡',
  badgeLabel: 'Power Systems Specialist',
  passThreshold: 4,

  completionMessage:
    'Excellent work, Engineer. You now understand how electrical power travels from the battery to every motor, ' +
    'servo, and sensor on your robot. You can evaluate battery health before a match, recognize when low voltage ' +
    'is hurting robot performance, and run a complete power system inspection in under five minutes. ' +
    'Battery management is one of the simplest reliability improvements any FTC team can make — ' +
    'and now you know exactly how to do it right.',

  exercises: [

    // ── 1. Fill-Blanks — Follow the Power ────────────────────────────────────
    {
      id:    'e6-ex-1',
      title: 'Activity 1 — Follow the Power',
      kind:  'fill-blanks',
      description:
        'Electricity travels through five stages before it reaches the motors and sensors that move your robot. ' +
        'For each stage in the power flow, identify the correct description of that component\'s role. ' +
        'Understanding this chain helps you locate problems quickly when something stops working.',
      codeTemplate:
`// ── POWER FLOW DIAGRAM — FTC Robot ───────────────────────────────────────
//    Trace electricity from source to output

// ── Stage 1: The Battery ──────────────────────────────────────────────────
//   The 12V NiMH battery is the robot's only power source.
//   What is the battery's role in the power system?
//   %%BLANK_battery_role%%

// ── Stage 2: The Power Switch ─────────────────────────────────────────────
//   The power switch sits between the battery and the Control Hub.
//   What is the power switch's role?
//   %%BLANK_switch_role%%

// ── Stage 3: The Control Hub ──────────────────────────────────────────────
//   The Control Hub receives 12V directly from the battery.
//   What does the Control Hub do with that power?
//   %%BLANK_hub_role%%

// ── Stage 4: Motor Ports vs Servo Ports ──────────────────────────────────
//   The Control Hub has separate motor ports and servo ports.
//   What is the key difference between the power at each port type?
//   %%BLANK_port_difference%%

// ── Stage 5: Sensors Need Power Too ──────────────────────────────────────
//   Distance sensors, color sensors, and touch sensors connect to the
//   Control Hub via I2C or digital ports.
//   Why do sensors need power even though they don't move the robot?
//   %%BLANK_sensor_power%%`,
      blanks: {
        battery_role: {
          options: [
            'The battery stores chemical energy and converts it to electrical energy — it provides the only source of power for the entire robot; all motors, servos, sensors, and the Control Hub itself draw their energy from this single 12V source',
            'The battery regulates voltage across the robot — it actively monitors the power draw of all connected devices and adjusts its output voltage to maintain exactly 12V regardless of how many motors are running simultaneously',
            'The battery stores energy and releases it only when the Control Hub sends a request signal — the hub polls the battery every 20 milliseconds to determine how much power to release to each motor and servo port',
          ],
          correct: 'The battery stores chemical energy and converts it to electrical energy — it provides the only source of power for the entire robot; all motors, servos, sensors, and the Control Hub itself draw their energy from this single 12V source',
        },
        switch_role: {
          options: [
            'The power switch is the main on/off control that connects or disconnects the battery from the entire robot — turning it off immediately cuts power to all motors, servos, and sensors; FTC rules require this switch to be accessible so a referee or driver can cut robot power at any time',
            'The power switch is a safety fuse that automatically opens if the total robot current draw exceeds 40 amps — it resets automatically after the overload clears and restores power without requiring a manual switch toggle',
            'The power switch converts the battery\'s 12V to the 5V level that the Control Hub requires — the switch contains a built-in voltage regulator that reduces battery voltage before it reaches the hub\'s input terminals',
          ],
          correct: 'The power switch is the main on/off control that connects or disconnects the battery from the entire robot — turning it off immediately cuts power to all motors, servos, and sensors; FTC rules require this switch to be accessible so a referee or driver can cut robot power at any time',
        },
        hub_role: {
          options: [
            'The Control Hub is the robot\'s brain and power distributor — it receives 12V from the battery, runs the OpMode software, and distributes regulated power to motor ports (12V), servo ports (5V), and sensor ports (3.3V or 5V); every powered device on the robot connects through the hub',
            'The Control Hub stores backup power for the robot — it contains a capacitor bank that provides 30 seconds of emergency power if the main battery connector is accidentally disconnected during a match',
            'The Control Hub amplifies the battery voltage for high-demand devices — it boosts the 12V input to 24V for drive motors during autonomous to allow faster acceleration, then steps back down to 12V for TeleOp to prevent motor burnout',
          ],
          correct: 'The Control Hub is the robot\'s brain and power distributor — it receives 12V from the battery, runs the OpMode software, and distributes regulated power to motor ports (12V), servo ports (5V), and sensor ports (3.3V or 5V); every powered device on the robot connects through the hub',
        },
        port_difference: {
          options: [
            'Motor ports deliver 12V at up to 20A per port for high-torque DC motors, while servo ports deliver regulated 5V at low current for precision servo motors — connecting a servo to a motor port would destroy the servo with 12V, and a motor connected to a servo port would not receive enough voltage to turn',
            'Motor ports and servo ports deliver the same 12V but at different maximum currents — motor ports allow 20A and servo ports allow 5A; the current limit is enforced by a software-controlled current limiter in the Control Hub\'s firmware',
            'Motor ports use a PWM control signal at 5kHz while servo ports use a PWM signal at 50Hz — the frequency difference is what makes motor ports suitable for continuous rotation and servo ports suitable for position control',
          ],
          correct: 'Motor ports deliver 12V at up to 20A per port for high-torque DC motors, while servo ports deliver regulated 5V at low current for precision servo motors — connecting a servo to a motor port would destroy the servo with 12V, and a motor connected to a servo port would not receive enough voltage to turn',
        },
        sensor_power: {
          options: [
            'Sensors contain active electronic circuits — a distance sensor uses an infrared emitter and receiver circuit, a color sensor uses LED emitters and a light detector, and a touch sensor uses a pull-up resistor circuit; all of these require a steady power supply to operate, even though none of them produce mechanical movement',
            'Sensors need power only during the calibration phase at the start of each OpMode — once calibrated they operate passively from the robot\'s ambient electromagnetic field without drawing current from the Control Hub',
            'Sensors need power only when they are actively reporting data — the Control Hub polls each sensor on demand and briefly powers it for each reading, so sensors consume zero power when no data is being requested by the OpMode code',
          ],
          correct: 'Sensors contain active electronic circuits — a distance sensor uses an infrared emitter and receiver circuit, a color sensor uses LED emitters and a light detector, and a touch sensor uses a pull-up resistor circuit; all of these require a steady power supply to operate, even though none of them produce mechanical movement',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Battery → only power source, stores chemical energy. ' +
        'Power Switch → on/off gate; refs can cut power anytime. ' +
        'Control Hub → brain + distributor: 12V motor, 5V servo, 3.3/5V sensor ports. ' +
        'Motor ports: 12V high current. Servo ports: 5V low current — NOT interchangeable. ' +
        'Sensors: active circuits (emitters, detectors, resistor networks) need continuous power.',
      explanation:
        'The five power stages every FTC robot engineer must know:\n\n' +
        '1. **Battery → Energy Source**: one 12V NiMH battery powers the entire robot. ' +
        'Everything else depends on this single source — which is why battery health is so important.\n\n' +
        '2. **Power Switch → Safety Gate**: required by FTC rules. Provides immediate full-robot power cutoff. ' +
        'The switch must be accessible so a referee can kill power if the robot misbehaves on the field.\n\n' +
        '3. **Control Hub → Brain + Distributor**: receives 12V, runs your Java code, and converts power ' +
        'to the correct voltage for each port type. One hub manages the entire robot.\n\n' +
        '4. **Motor vs Servo Ports**: 12V for motors, 5V for servos. Mismatch = hardware damage. ' +
        'Always verify which port type you are plugging into before powering on.\n\n' +
        '5. **Sensors Need Power**: every sensor is an active electronic circuit. ' +
        'No power → no data → blind autonomous and broken TeleOp feedback.\n\n' +
        '⚡ FTC Tip: when a sensor stops reporting, check the power connection first — ' +
        'a loose I2C or digital connector is far more common than a dead sensor.',
    },

    // ── 2. Fill-Blanks — Battery Health ──────────────────────────────────────
    {
      id:    'e6-ex-2',
      title: 'Activity 2 — Battery Health',
      kind:  'fill-blanks',
      description:
        'Your pre-match inspection reveals five different battery conditions. ' +
        'For each condition, decide whether the robot is Ready to compete, ' +
        'Needs Attention before the match, or is Unsafe to use. ' +
        'Getting this wrong can cost you a match — or damage your robot.',
      codeTemplate:
`// ── BATTERY STATUS REPORT — Pre-Match Inspection ─────────────────────────
//    Evaluate each condition: Ready / Needs Attention / Unsafe

// ── Condition 1: Fully Charged ────────────────────────────────────────────
//   The voltmeter reads 12.8V. The battery just came off the charger.
//   The cable and connector look undamaged.
//   Status: %%BLANK_full_charge%%

// ── Condition 2: Half-Charged ─────────────────────────────────────────────
//   The voltmeter reads 12.2V. The battery was used in one full match
//   without being recharged afterward.
//   Status: %%BLANK_half_charge%%

// ── Condition 3: Loose Battery Connector ─────────────────────────────────
//   The XT30 connector wiggles slightly when the robot is shaken.
//   The voltmeter reads 12.8V — battery voltage looks fine.
//   Status: %%BLANK_loose_connector%%

// ── Condition 4: Damaged Battery Cable ───────────────────────────────────
//   The battery cable insulation is cracked and the copper wire is
//   visible through a 1cm gap in the jacket near the connector.
//   Status: %%BLANK_damaged_cable%%

// ── Condition 5: Battery Warm After a Match ───────────────────────────────
//   The battery case feels noticeably warm — not hot — after being
//   used in a 2.5-minute match. The voltage reads 12.3V.
//   Status: %%BLANK_warm_battery%%`,
      blanks: {
        full_charge: {
          options: [
            'Ready — a fully charged battery at 12.8V with undamaged cables is in optimal condition; this battery should be used first and any half-charged batteries saved as backups',
            'Needs Attention — 12.8V is above the safe operating voltage; the battery should be partially discharged to 12.4V before the match to prevent voltage spikes from damaging the Control Hub',
            'Unsafe — a fully charged battery delivers too much current on startup, which can trip the Control Hub\'s overcurrent protection during autonomous and cause the robot to stop unexpectedly',
          ],
          correct: 'Ready — a fully charged battery at 12.8V with undamaged cables is in optimal condition; this battery should be used first and any half-charged batteries saved as backups',
        },
        half_charge: {
          options: [
            'Needs Attention — 12.2V is below the ideal match-start voltage; the robot may perform noticeably slower or weaker toward the end of the match as voltage continues to drop; this battery should be recharged before competition use if time allows',
            'Ready — 12.2V is within the normal operating range for FTC motors and servos; the Control Hub accepts any voltage between 9V and 15V and there is no performance difference until the battery drops below 11.5V',
            'Unsafe — any battery below 12.5V is considered discharged and must be replaced immediately; using a battery below 12.5V voids the FTC warranty on the Control Hub and disqualifies the team from the current match',
          ],
          correct: 'Needs Attention — 12.2V is below the ideal match-start voltage; the robot may perform noticeably slower or weaker toward the end of the match as voltage continues to drop; this battery should be recharged before competition use if time allows',
        },
        loose_connector: {
          options: [
            'Needs Attention — a loose XT30 connector is a pre-failure condition; the robot may work fine at rest but the connector will intermittently lose contact under vibration and impacts, causing sudden motor and sensor dropout mid-match; press the connector firmly until it clicks and confirm it does not wiggle before using the robot',
            'Ready — the XT30 connector design tolerates slight play after thousands of insertions; as long as the voltmeter reads correctly the connector is making full electrical contact and the wiggle is cosmetic, not functional',
            'Unsafe — a loose connector generates arcing that produces sparks inside the connector housing; continued use will immediately ignite the plastic housing and cause a fire on the field; the battery must be replaced and the connector discarded',
          ],
          correct: 'Needs Attention — a loose XT30 connector is a pre-failure condition; the robot may work fine at rest but the connector will intermittently lose contact under vibration and impacts, causing sudden motor and sensor dropout mid-match; press the connector firmly until it clicks and confirm it does not wiggle before using the robot',
        },
        damaged_cable: {
          options: [
            'Unsafe — exposed copper wire on a 12V high-current cable is an immediate electrical hazard; the bare conductor can contact the robot frame and short-circuit the battery, producing extreme heat, possible fire, and immediate match disqualification; this battery must not be used until the cable is replaced',
            'Needs Attention — a 1cm insulation gap is within the acceptable damage tolerance for competition cables; wrap the exposed section with electrical tape before the match and schedule full cable replacement at the next maintenance session',
            'Ready — the copper wire inside is undamaged; insulation damage only affects the cable\'s moisture resistance, which is not a concern in the dry indoor environment of FTC competitions',
          ],
          correct: 'Unsafe — exposed copper wire on a 12V high-current cable is an immediate electrical hazard; the bare conductor can contact the robot frame and short-circuit the battery, producing extreme heat, possible fire, and immediate match disqualification; this battery must not be used until the cable is replaced',
        },
        warm_battery: {
          options: [
            'Ready — slight warmth after a 2.5-minute match is normal; NiMH batteries warm up during discharge as part of normal chemistry; as long as the battery is warm (not hot or uncomfortable to hold), it is safe to recharge and use in the next match',
            'Unsafe — any temperature rise in a NiMH battery indicates a runaway chemical reaction; a warm battery must be placed in a fireproof bag, kept away from the robot, and not recharged until it returns to room temperature and has been inspected by a qualified electrician',
            'Needs Attention — a warm battery is discharging faster than normal due to high internal resistance; this battery has reached end-of-life and must be replaced before the next match to avoid performance degradation',
          ],
          correct: 'Ready — slight warmth after a 2.5-minute match is normal; NiMH batteries warm up during discharge as part of normal chemistry; as long as the battery is warm (not hot or uncomfortable to hold), it is safe to recharge and use in the next match',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        '12.8V, no damage → Ready. ' +
        '12.2V (used) → Needs Attention (recharge if time allows). ' +
        'Loose XT30 → Needs Attention (press until it clicks). ' +
        'Exposed copper → Unsafe immediately (short circuit hazard). ' +
        'Warm (not hot) after a match → Ready, normal NiMH chemistry.',
      explanation:
        'Battery health in five conditions:\n\n' +
        '**Fully charged (12.8V)**: optimal. Use it. NiMH batteries start at 12.6-12.9V fully charged.\n\n' +
        '**Half-charged (12.2V)**: usable but not ideal. Lower voltage = weaker motor performance. ' +
        'Recharge before competition if time permits. Experienced teams rotate 2-3 batteries to always have a fresh one ready.\n\n' +
        '**Loose connector**: never use with a loose XT30. High current + intermittent contact = arcing = connector damage over time. ' +
        'The fix takes 10 seconds: press it home until it clicks.\n\n' +
        '**Exposed wire**: immediate disqualification risk. A bare conductor on a 12V line can short to the robot frame, ' +
        'generating enough heat to melt plastic and potentially start a fire. No exceptions — replace the cable.\n\n' +
        '**Warm after a match**: completely normal for NiMH chemistry. The battery is converting chemical energy to heat as it discharges. ' +
        '"Warm" is fine. "Too hot to hold" requires investigation.\n\n' +
        '⚡ FTC Best Practice: label each battery with its last charge date. ' +
        'Rotate batteries between matches. Never use a battery in two consecutive matches without recharging.',
    },

    // ── 3. Fill-Blanks — Voltage in Action ───────────────────────────────────
    {
      id:    'e6-ex-3',
      title: 'Activity 3 — Voltage in Action',
      kind:  'fill-blanks',
      description:
        'Three performance issues are reported from the competition field. ' +
        'For each scenario, determine whether a battery or power system problem is the likely cause. ' +
        'Being able to identify power-related symptoms quickly saves valuable pit time.',
      codeTemplate:
`// ── FIELD PERFORMANCE REPORT — Match Analysis ────────────────────────────
//    For each issue, decide: battery/power problem, or unrelated cause?

// ── Scenario 1: Robot Slower Than Usual ──────────────────────────────────
//   During TeleOp, the drive team notices the robot accelerates more slowly
//   and top speed is noticeably lower than in practice. The robot completed
//   autonomous successfully. The battery was last fully charged two matches ago
//   without recharging between matches.
//   Likely cause: %%BLANK_slow_robot%%

// ── Scenario 2: Robot Shuts Down Mid-Match ────────────────────────────────
//   During autonomous, all robot movement stops suddenly. The Control Hub
//   indicator lights go out. The robot does not recover. After the match,
//   the battery XT30 connector is found partially unseated.
//   Likely cause: %%BLANK_shutdown%%

// ── Scenario 3: Lift Drops Game Piece While Raising ──────────────────────
//   The lift motor loses power for about 0.5 seconds while lifting a heavy
//   game element, causing the claw to drop the piece. This only happens
//   during the lift — the robot drives normally before and after.
//   The battery voltage reads 11.8V at rest.
//   Likely cause: %%BLANK_lift_dropout%%`,
      blanks: {
        slow_robot: {
          options: [
            'Battery low voltage is the likely cause — after two full matches without recharging, the NiMH battery voltage has dropped significantly; lower voltage means motors receive less electrical energy and produce less torque and speed; a fresh battery would likely restore normal performance',
            'Software bug is the likely cause — a fresh charge would not explain why autonomous worked correctly but TeleOp is slow; the TeleOp code likely has a motor power scaling error that caps maximum speed; check the power multiplier values in the drive code',
            'Mechanical friction is the likely cause — motors deliver full electrical power but the additional friction slows the robot; check the drivetrain bearings and wheel axle collars for tightness before suspecting a battery problem',
          ],
          correct: 'Battery low voltage is the likely cause — after two full matches without recharging, the NiMH battery voltage has dropped significantly; lower voltage means motors receive less electrical energy and produce less torque and speed; a fresh battery would likely restore normal performance',
        },
        shutdown: {
          options: [
            'Loose battery connector is the likely cause — a partially unseated XT30 connector makes contact at rest but loses connection under match vibration and impacts; when contact breaks, the Control Hub loses power instantly and all robot functions stop; pressing the connector home and confirming it clicks would have prevented this failure',
            'Control Hub software crash is the likely cause — the XT30 connector position after the match is coincidental; hub firmware crashes during complex autonomous routines when I2C sensor polling exceeds the hub\'s processing budget; updating the Control Hub firmware to the latest version resolves the issue',
            'Battery depletion is the likely cause — when a NiMH battery drops below 9V the Control Hub shuts down to protect its electronics; a single full match is enough to deplete a battery to this level in high-current drive applications',
          ],
          correct: 'Loose battery connector is the likely cause — a partially unseated XT30 connector makes contact at rest but loses connection under match vibration and impacts; when contact breaks, the Control Hub loses power instantly and all robot functions stop; pressing the connector home and confirming it clicks would have prevented this failure',
        },
        lift_dropout: {
          options: [
            'Low battery voltage under load is the likely cause — at 11.8V rest voltage the battery is partially depleted; when the high-torque lift motor draws peak current, the voltage sags further and may momentarily drop below the threshold that keeps the motor running at full power; a fully charged battery and tighter XT30 connections would both help',
            'Motor encoder failure is the likely cause — the lift motor\'s encoder is miscounting position, causing the OpMode to briefly stop the motor when it believes the target position has been reached; the issue only appears during heavy-load lifting because encoder noise increases with motor current',
            'Servo cable tension is the likely cause — the claw servo cable goes taut during the lift motion because the cable was cut to minimum length; the servo loses signal mid-lift and releases to its default position, dropping the game piece; adding 3-4cm of slack at the cable joint would fix the problem',
          ],
          correct: 'Low battery voltage under load is the likely cause — at 11.8V rest voltage the battery is partially depleted; when the high-torque lift motor draws peak current, the voltage sags further and may momentarily drop below the threshold that keeps the motor running at full power; a fully charged battery and tighter XT30 connections would both help',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 600 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 600 },
      ],
      hint:
        'Slow robot after multiple matches → low battery voltage (less energy → less motor speed). ' +
        'Full shutdown → loose XT30 is the first suspect when connector is found unseated. ' +
        'Dropout only under heavy load + 11.8V rest → voltage sag: battery has too little charge left for peak demand.',
      explanation:
        'Three common power symptoms explained:\n\n' +
        '**Gradual slowdown**: NiMH batteries lose voltage as they discharge. ' +
        'At 12.8V a motor gets full speed. At 11.8V it may only reach 85% speed. ' +
        'Teams that rotate fresh batteries between every match have noticeably more consistent robot performance.\n\n' +
        '**Sudden full shutdown**: if every system cuts out instantly, the power bus has been interrupted. ' +
        'A partially seated XT30 is the leading cause. The connector looks fine at rest, ' +
        'but match vibration and impacts break the contact. ' +
        'Always tug every XT30 connector before queuing for a match.\n\n' +
        '**Dropout under load**: high-current devices (lift motors, shooter flywheels) ' +
        'pull heavy current spikes. A depleted battery\'s internal resistance causes voltage to sag ' +
        'significantly during these spikes. The rest voltage (11.8V) looks okay but the loaded voltage ' +
        'drops much lower. Fresher battery + tight connectors = fewer dropout events.\n\n' +
        '⚡ FTC Tip: bring a digital voltmeter or use the Driver Station\'s battery voltage display. ' +
        'Anything below 12.0V at rest before a match is a sign to swap batteries if you have time.',
    },

    // ── 4. Fill-Blanks — Power Planning ──────────────────────────────────────
    {
      id:    'e6-ex-4',
      title: 'Activity 4 — Power Planning',
      kind:  'fill-blanks',
      description:
        'Every component on your robot either consumes electrical power or does not. ' +
        'Understanding which components draw power helps you plan a reliable electrical system ' +
        'and diagnose problems when a component stops working. ' +
        'For each robot component, decide whether it requires electrical power from the Control Hub.',
      codeTemplate:
`// ── POWER BUDGET ANALYSIS — Robot Build Plan ─────────────────────────────
//    For each component: does it require electrical power?

// ── Component 1: DC Drive Motor ───────────────────────────────────────────
//   Spins the drive wheels to move the robot across the field.
//   Requires electrical power? %%BLANK_motor%%

// ── Component 2: Servo Motor ──────────────────────────────────────────────
//   Positions the claw mechanism to grab and release game elements.
//   Requires electrical power? %%BLANK_servo%%

// ── Component 3: REV Control Hub ─────────────────────────────────────────
//   Runs the robot's Java code and manages all port connections.
//   Requires electrical power? %%BLANK_control_hub%%

// ── Component 4: REV Distance Sensor ─────────────────────────────────────
//   Measures distance using infrared light; reports values to the OpMode.
//   Requires electrical power? %%BLANK_distance_sensor%%

// ── Component 5: Aluminum Structural Bracket ──────────────────────────────
//   A machined metal frame member that holds two subsystems together.
//   Requires electrical power? %%BLANK_bracket%%

// ── Component 6: Mecanum Wheel ────────────────────────────────────────────
//   A wheel with angled rollers that allows the robot to strafe sideways.
//   Requires electrical power? %%BLANK_wheel%%`,
      blanks: {
        motor: {
          options: [
            'Yes — the DC motor converts electrical energy (12V from the motor port) into rotational mechanical energy; no electrical power means no rotation; the motor draws varying current depending on the load it is moving',
            'No — the DC motor is a mechanical device that generates its own electrical energy through electromagnetic induction when it spins; it does not draw power from the Control Hub during normal operation',
          ],
          correct: 'Yes — the DC motor converts electrical energy (12V from the motor port) into rotational mechanical energy; no electrical power means no rotation; the motor draws varying current depending on the load it is moving',
        },
        servo: {
          options: [
            'Yes — the servo contains an internal DC motor, gearbox, and position sensor that all require 5V regulated power from the servo port; when the Control Hub servo port loses power the servo cannot hold its position and goes limp',
            'No — the servo holds its position mechanically using a worm gear that self-locks; the 3-pin cable only carries the PWM signal that tells the servo which position to move to; power is not required to maintain a held position',
          ],
          correct: 'Yes — the servo contains an internal DC motor, gearbox, and position sensor that all require 5V regulated power from the servo port; when the Control Hub servo port loses power the servo cannot hold its position and goes limp',
        },
        control_hub: {
          options: [
            'Yes — the Control Hub is an active computing device with a processor, memory, Wi-Fi radio, and built-in IMU; it requires 12V from the battery to power its own electronics, run the OpMode code, and provide regulated voltage to all connected ports',
            'No — the Control Hub draws its operating power from the Android phone connected via USB; the XT30 battery input only powers the motor and servo ports and does not supply power to the hub\'s internal electronics',
          ],
          correct: 'Yes — the Control Hub is an active computing device with a processor, memory, Wi-Fi radio, and built-in IMU; it requires 12V from the battery to power its own electronics, run the OpMode code, and provide regulated voltage to all connected ports',
        },
        distance_sensor: {
          options: [
            'Yes — the distance sensor contains an infrared LED emitter and detector circuit that requires a 3.3V or 5V power supply from the sensor port; it actively emits infrared light and measures the reflected signal to calculate distance',
            'No — the distance sensor is a passive detector that measures reflected ambient light from the field environment; it converts light to voltage using the photoelectric effect without requiring any external power supply',
          ],
          correct: 'Yes — the distance sensor contains an infrared LED emitter and detector circuit that requires a 3.3V or 5V power supply from the sensor port; it actively emits infrared light and measures the reflected signal to calculate distance',
        },
        bracket: {
          options: [
            'No — an aluminum structural bracket is a purely mechanical component with no electronic circuits; it holds other components in position using mechanical fasteners and does not connect to any electrical port',
            'Yes — aluminum is a conductor; structural brackets must be grounded through a dedicated ground port on the Control Hub to prevent voltage buildup on the robot frame from causing interference in nearby sensor cables',
          ],
          correct: 'No — an aluminum structural bracket is a purely mechanical component with no electronic circuits; it holds other components in position using mechanical fasteners and does not connect to any electrical port',
        },
        wheel: {
          options: [
            'No — a mecanum wheel is a purely mechanical output device; it is driven by the motor connected to its axle, but the wheel itself contains no electronic circuits and does not connect to any electrical port',
            'Yes — mecanum wheels contain embedded hall-effect sensors in the angled rollers that measure strafing velocity; these sensors require a dedicated 5V power supply from the Control Hub\'s I2C port to report accurate velocity data',
          ],
          correct: 'No — a mecanum wheel is a purely mechanical output device; it is driven by the motor connected to its axle, but the wheel itself contains no electronic circuits and does not connect to any electrical port',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Active electronics (motor, servo, hub, sensor) → need power. ' +
        'Passive mechanical parts (bracket, wheel) → no power. ' +
        'If it has a cable connecting it to the Control Hub, it almost certainly needs power. ' +
        'If it only connects to other parts with bolts, it does not.',
      explanation:
        'Power consumers vs mechanical components:\n\n' +
        '**Components that need power**: Motor (12V), Servo (5V), Control Hub (12V), Distance Sensor (3.3V or 5V). ' +
        'All of these contain active electronic circuits. All connect to the Control Hub via a cable. ' +
        'All will stop functioning if their power connection is lost.\n\n' +
        '**Components that do not need power**: Aluminum bracket, Mecanum wheel. ' +
        'These are passive mechanical elements. They transmit force but contain no electronics. ' +
        'They will continue to do their mechanical job even if all robot power is cut.\n\n' +
        '**The quick rule**: if it has a cable running to the Control Hub, it needs power. ' +
        'If it only attaches to other parts with bolts or screws, it does not.\n\n' +
        '⚡ FTC Tip: when building a new mechanism, count how many motor and servo ports it requires ' +
        'before you start building. The Control Hub has 4 motor ports and 6 servo ports — ' +
        'a complex robot can run out of ports, and knowing your port budget early prevents a painful redesign.',
    },

    // ── 5. Read-Only — Mission Challenge Intro ────────────────────────────────
    {
      id:    'e6-ex-5',
      title: '⭐ Mission Challenge — Power System Readiness Check',
      kind:  'read-only',
      description:
        'You have completed all four activities. Now apply your knowledge in the Mission Challenge. ' +
        'Before every match, the power system must pass a five-step inspection to earn a full Power System Readiness Score. ' +
        'Work through each step carefully — a missed step here is a match failure waiting to happen on the field.',
      code:
`// ── PRE-MATCH POWER SYSTEM READINESS CHECK ───────────────────────────────
//    Robot: APEX-7 · Target: Power System Cleared for Match
//    Time available: 5 minutes

// ── Step 1: Verify Battery Charge ─────────────────────────────────────────
//   → Read the battery voltage with a voltmeter or Driver Station display
//   → Confirm reading is 12.5V or higher for match-start
//   → If below 12.5V: swap for a fully charged battery
//   → Label the used battery with the match number for recharging priority
//   → Result: battery voltage confirmed ≥ 12.5V

// ── Step 2: Check Battery Connection ──────────────────────────────────────
//   → Firmly press the XT30 battery connector into the Control Hub input
//   → Tug the connector — it must not move or wiggle
//   → Press and tug the battery-end XT30 connector at the battery terminal
//   → Confirm both ends click and hold firm
//   → Result: battery XT30 connections fully seated on both ends

// ── Step 3: Inspect Power Cables ──────────────────────────────────────────
//   → Visually scan the battery cable from battery to Control Hub
//   → Confirm cable insulation is undamaged along its entire length
//   → Confirm strain relief zip ties are within 2cm of both XT30 connectors
//   → Confirm cable is routed away from all moving parts
//   → Result: battery cable passes visual inspection

// ── Step 4: Confirm Control Hub Powers Correctly ──────────────────────────
//   → Power on the robot using the main power switch
//   → Confirm the Control Hub status LED lights up (green = normal)
//   → Confirm the Driver Station shows the robot connected and battery voltage
//   → Confirm no warning lights or error messages on the Driver Station
//   → Result: Control Hub powers on cleanly with no errors

// ── Step 5: Verify Motors Receive Power ───────────────────────────────────
//   → Run a quick TeleOp test: push each drive motor to 20% power briefly
//   → Confirm all four drive motors respond and move the robot
//   → Briefly actuate each mechanism motor (lift, arm) through a small range
//   → Confirm no motor is silent or unresponsive
//   → Result: all motors confirmed receiving power and responding

// Power System Readiness Score:
//   5/5 steps complete = 100% — Robot is cleared for the match
//   4/5 steps = 80%    — Complete remaining step before queuing
//   ≤3/5 steps = Fail  — Do not queue; address all failures in the pit

// Press Continue to begin the Knowledge Check Quiz.`,
      highlightLines: [19],
    },

  ],

  // ── Knowledge Check Quiz — 5 Questions ───────────────────────────────────────
  quiz: [
    {
      question: 'Why should batteries be fully charged (≥12.5V) before a match?',
      choices: [
        'A fully charged battery delivers more voltage to motors and servos, producing full speed and torque throughout the match — a depleted battery causes progressive performance decline as voltage drops during play',
        'FTC rules require all batteries to read exactly 12.8V before a match; a voltmeter reading is recorded by the head referee and teams with lower readings receive a 10-point deduction from their match score',
        'A fully charged battery is lighter than a depleted one because the chemical reaction during charging converts heavy reactants to lighter products, reducing robot weight for faster acceleration',
        'A fully charged battery prevents the Control Hub from rebooting during TeleOp — the hub\'s firmware requires a minimum 12.5V input to maintain the Wi-Fi connection to the Driver Station without interruption',
      ],
      correctIndex: 0,
      explanation:
        'Voltage directly determines how much power motors and servos receive. ' +
        'At full charge (12.8V) a motor gets maximum torque and speed. ' +
        'At 11.5V it may only produce 85-90% of its rated performance. ' +
        'Over a 2.5-minute match the battery continues to discharge, so starting at full charge ' +
        'ensures the robot performs at its best from autonomous through the final seconds of TeleOp. ' +
        'Teams that rotate fresh batteries for every match consistently outperform teams that use the same battery for multiple matches.',
    },
    {
      question: 'What happens when a battery XT30 connector becomes loose during a match?',
      choices: [
        'The robot can experience sudden power loss — a loose XT30 connection that carries 20+ amps creates an intermittent contact that fails under vibration and impacts, cutting power to the entire robot without warning',
        'The Control Hub automatically detects a loose connection and reduces motor power to 50% as a protection mode, slowing the robot but preventing a full shutdown until the connector can be reseated at the next match break',
        'Only the motor ports lose power — the Control Hub\'s internal capacitors maintain processor and sensor power for up to 30 seconds, giving the robot time to complete its current task before shutting down gracefully',
        'The battery begins charging in reverse — a loose high-current connector causes current to flow back into the battery, increasing its charge level momentarily and producing a brief surge in motor speed before the connection is lost',
      ],
      correctIndex: 0,
      explanation:
        'An XT30 connector that is not fully seated carries 20+ amps through a contact that may be only partially engaged. ' +
        'At rest this often works fine — the contact force is enough when nothing is moving. ' +
        'But under match vibration, collisions, and directional changes, the contact bounces and breaks. ' +
        'When it breaks for even a fraction of a second, the Control Hub loses power and shuts down instantly. ' +
        'The robot stops responding. There is no graceful warning. ' +
        'Prevention: press every XT30 firmly until it clicks, then tug to confirm, before every match.',
    },
    {
      question: 'Which component receives power from the battery and then distributes it to all motors, servos, and sensors?',
      choices: [
        'The REV Control Hub — it receives 12V directly from the battery and provides regulated 12V to motor ports, 5V to servo ports, and 3.3V or 5V to sensor ports; it also runs the robot\'s Java OpMode code',
        'The Power Switch — in addition to turning the robot on and off, it contains an internal voltage regulator that converts the battery\'s 12V to the correct voltage for each device type before the power reaches the Control Hub',
        'The main battery XT30 cable — power flows from the battery through the XT30 cable directly to all motor and servo connectors in parallel; the Control Hub only processes signal data and does not handle power distribution',
        'The Driver Station phone — the Android phone that runs the Driver Station app provides power to the Control Hub via the USB-C tether cable; the battery directly powers only the drive motors while the phone powers all logic circuits',
      ],
      correctIndex: 0,
      explanation:
        'The Control Hub is the central power distribution point for the entire robot. ' +
        'Power flows: Battery → Power Switch → Control Hub → each port type. ' +
        'The hub actively regulates the voltage for each port: ' +
        '12V for motors (full battery voltage), 5V for servos (regulated down from 12V), ' +
        'and 3.3V or 5V for sensors depending on the sensor type. ' +
        'This is why a loose battery connection to the Control Hub shuts down everything — ' +
        'motors, servos, and sensors all receive their power through the hub.',
    },
    {
      question: 'Why do experienced FTC teams monitor battery voltage during competition, not just before matches?',
      choices: [
        'Battery voltage drops during a match as power is consumed — teams that watch the Driver Station battery readout can recognize when voltage sag is causing a performance problem and plan their battery rotation strategy to always start each match fresh',
        'FTC referees require teams to log battery voltage after every match and submit the readings to tournament officials — teams that show consistent voltage data across all their matches receive a reliability bonus in the judging rubric',
        'Monitoring voltage during a match allows the driver to manually boost motor power through the Driver Station interface when voltage drops below 12V, compensating for the lower voltage by increasing the power percentage commanded to each motor',
        'Battery voltage only changes between matches, not during play — monitoring it during a match provides no useful information because the NiMH chemistry maintains a flat discharge curve that stays constant until the battery is completely empty',
      ],
      correctIndex: 0,
      explanation:
        'NiMH batteries do not maintain constant voltage as they discharge. ' +
        'Voltage starts high (12.8V), gradually decreases during the match, ' +
        'and can drop noticeably by the end of a hard-driving 2.5-minute match. ' +
        'Watching the voltage during Driver Controlled Period lets the drive team recognize ' +
        'if performance issues are power-related versus software or mechanical. ' +
        'Teams that track this data learn how many matches they get from each battery ' +
        'before recharging, which lets them build a reliable rotation schedule ' +
        'so they always enter a match with enough voltage for full-power performance.',
    },
    {
      question: 'Which of these robot components require electrical power from the Control Hub?',
      choices: [
        'DC motors, servo motors, the Control Hub itself, and sensors — all contain active electronic circuits that need a power supply to function',
        'DC motors and servo motors only — sensors use ambient infrared and light energy from the field environment to power their detection circuits without connecting to the Control Hub',
        'Sensors and the Control Hub only — motors and servos are passive mechanical devices that do not consume electrical power; they only receive motion commands through their signal cables',
        'All robot components including wheels, brackets, and structural members — all aluminum parts connected to the robot frame require a ground path through the Control Hub to prevent electrostatic charge buildup',
      ],
      correctIndex: 0,
      explanation:
        'Components that require electrical power are those with active electronic circuits: ' +
        'DC motors (convert 12V electrical energy to rotational mechanical energy), ' +
        'servo motors (contain their own internal motor, gearbox, and position circuit running on 5V), ' +
        'the Control Hub (a full computing platform that needs power to run your Java code and manage all ports), ' +
        'and sensors (active emitter/detector circuits that measure and report data). ' +
        'Components that do NOT require power are purely mechanical: ' +
        'structural brackets, wheels, gears, and other frame members. ' +
        'These transmit force mechanically but contain no electronic circuits.',
    },
  ],
};
