import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-040 — "Electrical Troubleshooting – Think Like a Pit Technician" (E7) ─
// Electrical Academy lesson 7 — systematic troubleshooting of common FTC
// electrical failures: power, wiring, motors, servos, sensors, Driver Hub.
// 100 XP · Electrical Troubleshooter badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_E7: StudioLesson = {
  missionId:  'MSN-040',
  title:      'Electrical Troubleshooting – Think Like a Pit Technician',
  subtitle:   'Learn to diagnose common FTC electrical failures systematically — check the simplest causes first, identify symptoms, and return the robot to the field fast.',
  xp:         100,
  badge:      'e7-electrical-troubleshooter',
  badgeEmoji: '🔍',
  badgeLabel: 'Electrical Troubleshooter',
  passThreshold: 4,

  completionMessage:
    'Well done, Technician. You now think like an experienced FTC pit crew member. ' +
    'You know how to work through a robot problem systematically — observe, check power, inspect connections, ' +
    'verify ports, test components — instead of randomly swapping parts. ' +
    'That systematic approach is what separates teams that return to the field quickly from teams that miss matches. ' +
    'Bring this mindset to every competition.',

  exercises: [

    // ── 1. Fill-Blanks — Diagnose the Problem ────────────────────────────────
    {
      id:    'e7-ex-1',
      title: 'Activity 1 — Diagnose the Problem',
      kind:  'fill-blanks',
      description:
        'Five FTC robots arrive at the pit with electrical problems. ' +
        'For each situation, identify the most likely cause based on the symptoms described. ' +
        'Choosing the right cause first saves time — the wrong guess wastes the 3 minutes you have before the next match.',
      codeTemplate:
`// ── PIT DIAGNOSTIC REPORT — Pre-Match Electrical Triage ──────────────────
//    Five robots, five problems. Identify the most likely cause for each.

// ── Robot 1: Will Not Power On ────────────────────────────────────────────
//   The power switch is flipped ON. Nothing happens — no LED lights,
//   no Driver Station connection, no motor movement.
//   The battery was charged last night and reads 12.7V on the voltmeter.
//   Most likely cause: %%BLANK_no_power%%

// ── Robot 2: One Motor Does Not Move ─────────────────────────────────────
//   During TeleOp, the right front drive motor does not respond to the
//   gamepad. The other three drive motors work normally.
//   The Driver Station shows no error messages.
//   Most likely cause: %%BLANK_dead_motor%%

// ── Robot 3: Servo Jitters Continuously ──────────────────────────────────
//   The claw servo vibrates back and forth by 2-3 degrees constantly,
//   even when the gamepad stick is centered and no input is sent.
//   The behavior started after the last match.
//   Most likely cause: %%BLANK_servo_jitter%%

// ── Robot 4: Distance Sensor Not Detected ────────────────────────────────
//   The OpMode fails to initialize with error: "distance sensor not found".
//   The sensor was working in practice. The I2C cable appears to be plugged
//   into a port on the Control Hub.
//   Most likely cause: %%BLANK_sensor_missing%%

// ── Robot 5: Driver Hub Cannot Connect ───────────────────────────────────
//   The Driver Hub shows "Robot Disconnected" and cannot find the robot's
//   Wi-Fi network. The Control Hub power LED is on. Both devices were
//   working earlier in the day.
//   Most likely cause: %%BLANK_no_connect%%`,
      blanks: {
        no_power: {
          options: [
            'The XT30 battery connector is not fully seated — the power switch is on and the battery is charged, but the electrical path from battery to Control Hub is broken; press the XT30 connector home firmly on both ends until it clicks, then tug to confirm; this is the most common cause of a fully-charged robot that appears completely dead',
            'The Control Hub firmware has crashed and requires a factory reset — a firmware crash prevents the hub from booting even with a good battery; connect the hub to a laptop via USB-C and use the REV Hardware Client to reinstall the firmware before the match',
            'The battery is internally shorted — a 12.7V voltmeter reading is misleading because the meter draws so little current that a shorted cell appears healthy; the short only appears under load; replace the battery immediately and discard the old one',
            'The power switch is faulty — the switch\'s internal contacts have oxidized and no longer make reliable contact when toggled; bypass the switch by connecting the battery directly to the Control Hub input with a short XT30 jumper cable for the remainder of the competition',
          ],
          correct: 'The XT30 battery connector is not fully seated — the power switch is on and the battery is charged, but the electrical path from battery to Control Hub is broken; press the XT30 connector home firmly on both ends until it clicks, then tug to confirm; this is the most common cause of a fully-charged robot that appears completely dead',
        },
        dead_motor: {
          options: [
            'The motor cable is loose or unplugged at the Control Hub motor port — one motor not responding while all others work points to a connection problem at the motor port or motor connector; check both ends of the motor cable, press the XT30 connector home firmly, and confirm the port number in the OpMode matches the physical port used',
            'The motor has burned out internally — a single motor failure after normal driving indicates the motor\'s armature windings have shorted; replace the motor with a spare and use a current limiter in the OpMode to prevent the same failure on the replacement',
            'The OpMode has a software bug that randomly disables one motor port — the Control Hub\'s motor driver occasionally locks up a single port due to a known firmware bug; power cycle the robot to clear the locked port, then update the firmware at the next maintenance window',
            'The gamepad is sending zero input to that motor channel — the left joystick\'s Y-axis is stuck at center due to stick drift; recalibrate the gamepad using the Driver Hub settings before the next match',
          ],
          correct: 'The motor cable is loose or unplugged at the Control Hub motor port — one motor not responding while all others work points to a connection problem at the motor port or motor connector; check both ends of the motor cable, press the XT30 connector home firmly, and confirm the port number in the OpMode matches the physical port used',
        },
        servo_jitter: {
          options: [
            'The servo 3-pin connector is loose — a partially seated servo connector creates intermittent contact on the signal wire; the Control Hub sends a valid position signal but the servo receives corrupted or fluctuating data, causing the motor inside to hunt for the target position continuously; press the connector home firmly until seated and tug to verify',
            'The servo is overloaded — the claw mechanism is applying more torque than the servo\'s rated limit; the servo\'s internal protection circuit activates repeatedly to prevent burnout, producing the jitter effect; reduce the mechanism\'s load or replace with a higher-torque servo',
            'The OpMode position command is too precise — commanding the servo to a fractional position like 0.4732 causes the servo\'s internal PID controller to oscillate around the target; round all servo position values to two decimal places to eliminate jitter',
            'The Control Hub servo port is failing — the port\'s PWM generator is producing an unstable duty cycle; move the servo cable to a different servo port and update the port number in the OpMode to confirm whether the port or the servo is the problem',
          ],
          correct: 'The servo 3-pin connector is loose — a partially seated servo connector creates intermittent contact on the signal wire; the Control Hub sends a valid position signal but the servo receives corrupted or fluctuating data, causing the motor inside to hunt for the target position continuously; press the connector home firmly until seated and tug to verify',
        },
        sensor_missing: {
          options: [
            'The sensor cable is plugged into the wrong port type — an I2C sensor plugged into a digital port or analog port will not be detected; verify the cable is in an I2C port on the Control Hub; also check that the cable is fully seated and not just resting against the port opening',
            'The sensor has a firmware incompatibility with the current Control Hub firmware version — REV updates occasionally break compatibility with older sensor firmware; download the REV Hardware Client and update the sensor firmware via USB before the match',
            'The I2C address has been changed by a previous team — some sensors allow address configuration; if another team used the same sensor and changed its address, your OpMode will not find it at the default address; reset the sensor to factory defaults using the REV Hardware Client',
            'The sensor is permanently damaged from a previous match impact — physical contact from a game element has disrupted the sensor\'s internal PCB; replace the sensor with a spare and verify it is detected before reattaching it to the robot',
          ],
          correct: 'The sensor cable is plugged into the wrong port type — an I2C sensor plugged into a digital port or analog port will not be detected; verify the cable is in an I2C port on the Control Hub; also check that the cable is fully seated and not just resting against the port opening',
        },
        no_connect: {
          options: [
            'The Control Hub\'s Wi-Fi network name or password has been accidentally changed, or the Driver Hub has connected to a different robot\'s network — in a crowded competition environment with many robots active, the Driver Hub can lose its pairing; go to the Driver Hub network settings, forget the current network, and reconnect to the correct robot network using the pairing name and password on the Control Hub label',
            'The Control Hub\'s Wi-Fi antenna has been physically damaged — radio antennas inside the hub are fragile; a match impact has broken the antenna connection; replace the Control Hub to restore wireless communication',
            'The Driver Hub battery is dead — the Driver Hub shuts off its Wi-Fi radio at 5% battery to conserve power for the screen; charge the Driver Hub for 10 minutes using a USB-C cable and the connection will restore automatically',
            'The competition venue\'s Wi-Fi is jamming the robot\'s frequency — competition venues with many active robots switch to the 5 GHz band to avoid interference; configure the Control Hub to broadcast on 5 GHz instead of 2.4 GHz using the REV Hardware Client',
          ],
          correct: 'The Control Hub\'s Wi-Fi network name or password has been accidentally changed, or the Driver Hub has connected to a different robot\'s network — in a crowded competition environment with many robots active, the Driver Hub can lose its pairing; go to the Driver Hub network settings, forget the current network, and reconnect to the correct robot network using the pairing name and password on the Control Hub label',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'No power + good battery → XT30 connector not clicked in. ' +
        'One motor dead, others fine → that motor\'s cable or port (not the motor itself). ' +
        'Servo jitters continuously → signal wire not making solid contact (loose 3-pin). ' +
        'Sensor "not found" → wrong port type or cable not fully seated. ' +
        'Driver Hub disconnected → wrong Wi-Fi network selected in crowded venue.',
      explanation:
        'The pattern across all five: **check the simplest physical cause first.**\n\n' +
        '**No power**: The XT30 connector is the most common culprit when the battery is good. ' +
        'A connector that looks inserted may only be resting in the housing. The click is mandatory.\n\n' +
        '**One motor dead**: Isolated motor failure almost never means the motor burned out — ' +
        'it almost always means the cable. Swap the cable before swapping the motor.\n\n' +
        '**Servo jitter**: Continuous hunting behavior with no code change = signal not reaching the servo cleanly. ' +
        'A loose 3-pin connector is the fastest thing to fix and the most likely cause.\n\n' +
        '**Sensor not found**: The I2C port type matters. Plugging an I2C cable into a digital port produces exactly this error. ' +
        'Check the port before assuming the sensor is dead.\n\n' +
        '**Driver Hub disconnected**: In competitions, there are 30+ robots all broadcasting Wi-Fi. ' +
        'Driver Hubs sometimes associate to the wrong network. Re-pair before assuming hardware failure.\n\n' +
        '🔍 Pit Rule: the most expensive fix (replacing hardware) is almost never the first step.',
    },

    // ── 2. Fill-Blanks — Troubleshooting Order ───────────────────────────────
    {
      id:    'e7-ex-2',
      title: 'Activity 2 — Troubleshooting Order',
      kind:  'fill-blanks',
      description:
        'Systematic troubleshooting means working through steps in the correct sequence — ' +
        'always checking the simplest and most common causes before moving to more complex ones. ' +
        'For each position in the six-step troubleshooting sequence, choose the correct step.',
      codeTemplate:
`// ── SYSTEMATIC TROUBLESHOOTING SEQUENCE ──────────────────────────────────
//    Apply this process to every electrical problem in the pit.
//    Skipping steps wastes time; following the order saves matches.

// ── Step 1 ────────────────────────────────────────────────────────────────
//   Before touching anything, gather information.
//   %%BLANK_step1%%

// ── Step 2 ────────────────────────────────────────────────────────────────
//   The most common root cause of most FTC electrical problems.
//   %%BLANK_step2%%

// ── Step 3 ────────────────────────────────────────────────────────────────
//   The second most common cause: cables and connectors.
//   %%BLANK_step3%%

// ── Step 4 ────────────────────────────────────────────────────────────────
//   Verify the software configuration matches the physical hardware.
//   %%BLANK_step4%%

// ── Step 5 ────────────────────────────────────────────────────────────────
//   Confirm the affected component works in isolation.
//   %%BLANK_step5%%

// ── Step 6 ────────────────────────────────────────────────────────────────
//   Only after all other checks pass without finding the cause.
//   %%BLANK_step6%%`,
      blanks: {
        step1: {
          options: [
            'Observe and describe the problem precisely — note exactly which system is affected, when the failure occurs, whether it is consistent or intermittent, and what changed since the robot last worked; a precise description guides every step that follows and prevents fixing the wrong thing',
            'Replace the most recently installed component — the last change made to the robot is statistically the most likely cause of a new failure; reversing the most recent modification is the fastest path to restoring the robot to its last known working state',
            'Power cycle the robot — turning the robot off and on resolves most transient electrical failures; if the problem does not reappear after a power cycle, it was a one-time glitch and no further troubleshooting is needed',
          ],
          correct: 'Observe and describe the problem precisely — note exactly which system is affected, when the failure occurs, whether it is consistent or intermittent, and what changed since the robot last worked; a precise description guides every step that follows and prevents fixing the wrong thing',
        },
        step2: {
          options: [
            'Check battery voltage and connections — a low or improperly connected battery causes symptoms across every robot system simultaneously; checking the battery first eliminates the most common root cause in under 30 seconds before spending time on anything else',
            'Inspect all servo connectors — servo connectors are the most fragile connection type on the robot and fail first under vibration; checking every servo connection before the battery avoids missing the most statistically common failure type in FTC competition',
            'Run a Driver Hub diagnostic — the Driver Hub\'s built-in hardware test identifies the failed component automatically; running the test before any physical inspection ensures objective data rather than subjective guessing drives the repair decision',
          ],
          correct: 'Check battery voltage and connections — a low or improperly connected battery causes symptoms across every robot system simultaneously; checking the battery first eliminates the most common root cause in under 30 seconds before spending time on anything else',
        },
        step3: {
          options: [
            'Inspect all electrical connections — tug every motor and battery XT30 connector to confirm it is fully seated; press every servo 3-pin connector and every sensor I2C/digital connector home; loose connectors are the second most common cause of match failures and take seconds to check',
            'Replace all cables in the affected subsystem — cables degrade over a competition season and should be treated as consumables; replacing all cables in the affected area simultaneously eliminates cable problems without requiring cable-by-cable diagnosis',
            'Verify the OpMode code compiles without errors — a compilation error in the TeleOp prevents motor commands from reaching hardware even if all connectors are good; always confirm the code builds before inspecting physical hardware',
          ],
          correct: 'Inspect all electrical connections — tug every motor and battery XT30 connector to confirm it is fully seated; press every servo 3-pin connector and every sensor I2C/digital connector home; loose connectors are the second most common cause of match failures and take seconds to check',
        },
        step4: {
          options: [
            'Verify Control Hub port assignments match the OpMode configuration — a motor plugged into port 2 but configured as port 3 in the code will appear dead even with a perfect cable and a healthy motor; compare the physical port each device is plugged into against the hardware map in the code',
            'Update the Control Hub firmware — outdated firmware is the third most common source of unexplained failures; always update to the latest REV firmware version before diagnosing hardware faults, because firmware bugs can mimic hardware problems exactly',
            'Test the robot on a different Wi-Fi channel — interference on the current channel can corrupt motor command packets, causing motors to stop responding; switching the Control Hub to a less congested channel resolves most persistent motor dropout issues',
          ],
          correct: 'Verify Control Hub port assignments match the OpMode configuration — a motor plugged into port 2 but configured as port 3 in the code will appear dead even with a perfect cable and a healthy motor; compare the physical port each device is plugged into against the hardware map in the code',
        },
        step5: {
          options: [
            'Test each affected component individually — move a motor to a known-good port and run it; swap in a spare servo and check for jitter; plug the sensor into a confirmed working I2C port; isolating components one at a time identifies whether the problem is the component, the port, or the cable',
            'Test the entire robot system simultaneously — the issue may be an interaction between multiple components rather than a single failure; running all systems together at once reveals emergent failures that isolated component tests miss',
            'Have a second team member operate the robot while you observe — human error in operation is the fifth most common cause of apparent electrical failures; confirming the operator is using the correct gamepad mapping eliminates this possibility before touching any hardware',
          ],
          correct: 'Test each affected component individually — move a motor to a known-good port and run it; swap in a spare servo and check for jitter; plug the sensor into a confirmed working I2C port; isolating components one at a time identifies whether the problem is the component, the port, or the cable',
        },
        step6: {
          options: [
            'Replace the suspected faulty component — only after confirming battery, connections, port assignments, and isolated component tests still point to the component itself; replacing hardware before completing the earlier steps wastes spare parts and time, because the new component will often fail for the same reason as the old one if the root cause is not a faulty component',
            'Replace all components in the affected subsystem simultaneously — once troubleshooting has narrowed the problem to a subsystem, replacing all components together is faster than identifying the single faulty part; this approach ensures the robot is match-ready without waiting for further diagnosis',
            'Contact the event\'s Technical Advisor — the TA has seen every FTC electrical problem and can identify the faulty component from a description alone; reaching out to the TA immediately upon robot failure is the fastest path to a correct diagnosis without risking additional damage through uninformed repairs',
          ],
          correct: 'Replace the suspected faulty component — only after confirming battery, connections, port assignments, and isolated component tests still point to the component itself; replacing hardware before completing the earlier steps wastes spare parts and time, because the new component will often fail for the same reason as the old one if the root cause is not a faulty component',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Step 1: Observe precisely — what, when, consistent or intermittent. ' +
        'Step 2: Battery first — fastest check, most common root cause. ' +
        'Step 3: All connections — tug every XT30, press every servo/sensor connector. ' +
        'Step 4: Port assignments — physical port vs code configuration. ' +
        'Step 5: Isolate components — one at a time on a known-good port. ' +
        'Step 6: Replace hardware — ONLY after all five prior steps are clear.',
      explanation:
        'Why this order matters:\n\n' +
        '**Observe first**: a precise description prevents fixing the wrong thing. ' +
        '"The robot doesn\'t work" is useless. "The right-front motor doesn\'t respond during TeleOp but works in autonomous" is actionable.\n\n' +
        '**Battery second**: battery problems affect everything. A loose XT30 or low voltage looks identical to many specific component failures. ' +
        'Checking the battery takes 30 seconds and eliminates the most common cause.\n\n' +
        '**Connections third**: loose connectors cause the majority of remaining failures. ' +
        'A firm tug on every connector takes two minutes and finds most other problems.\n\n' +
        '**Port assignments fourth**: "wrong port in the code" looks exactly like a dead motor or missing sensor. ' +
        'It costs nothing to check and is fixed instantly.\n\n' +
        '**Isolate fifth**: moving a component to a known-good port definitively answers "is it the component or the port?" ' +
        'without consuming a spare part.\n\n' +
        '**Replace last**: hardware replacement is expensive, time-consuming, and pointless if the root cause is a loose connector. ' +
        'Teams that replace parts first often reuse the same bad wiring with the new part.\n\n' +
        '🔍 FTC Tip: print this sequence and tape it inside your pit cart. ' +
        'Under match pressure, every team skips steps. A visible checklist prevents that.',
    },

    // ── 3. Variable-Match — Match Symptoms to Causes ─────────────────────────
    {
      id:    'e7-ex-3',
      title: 'Activity 3 — Match Symptoms to Causes',
      kind:  'variable-match',
      description:
        'Match each observed robot symptom to its most likely electrical cause. ' +
        'Recognizing the pattern between symptom and cause is the core skill of a pit technician — ' +
        'it lets you skip unnecessary steps and go straight to the right fix.',
      variableMatch: {
        pairs: [
          { varId: 'vm-shutdown',    varName: '🔴 Robot randomly shuts down during matches',           valueId: 'val-loose-battery'   },
          { varId: 'vm-deadmotor',   varName: '⚙️ Motor does not respond, all others work',           valueId: 'val-cable-port'      },
          { varId: 'vm-jitter',      varName: '🦾 Servo vibrates continuously with no command input', valueId: 'val-loose-signal'    },
          { varId: 'vm-nosensor',    varName: '🔬 Sensor reports "not found" at OpMode init',         valueId: 'val-wrong-port'      },
          { varId: 'vm-disconnect',  varName: '📡 Driver Hub shows "Robot Disconnected"',             valueId: 'val-wifi-pairing'    },
        ],
        values: [
          { id: 'val-loose-battery', display: 'Loose battery connection — the XT30 connector is not fully seated; vibration during driving breaks contact intermittently, cutting all robot power instantly; fix: press both XT30 ends home until they click, then tug to confirm' },
          { id: 'val-cable-port',    display: 'Loose motor cable or wrong port — the motor\'s XT30 cable has pulled out of the Control Hub motor port, or the physical port does not match the port number configured in the hardware map; fix: reseat the cable and verify port assignment in code' },
          { id: 'val-loose-signal',  display: 'Loose servo signal connection — the 3-pin servo connector is partially unseated, creating intermittent contact on the PWM signal wire; the servo receives a corrupted or fluctuating signal and continuously hunts for the commanded position; fix: press the 3-pin connector home firmly' },
          { id: 'val-wrong-port',    display: 'Wrong port type or disconnected sensor cable — an I2C sensor plugged into a digital or analog port will not be detected; the cable may also be resting against the port rather than fully inserted; fix: verify the cable is in an I2C port and fully seated' },
          { id: 'val-wifi-pairing',  display: 'Wi-Fi pairing issue — in a crowded competition hall, the Driver Hub has connected to a neighboring team\'s robot network, or the Control Hub\'s network name was changed; fix: open Driver Hub network settings, forget the current network, and reconnect to the correct robot pairing' },
        ],
      },
      hint:
        'Random full shutdown → battery connection (all power lost instantly). ' +
        'One motor dead → cable or port for that specific motor only. ' +
        'Servo jitter with no input → signal wire intermittent (3-pin loose). ' +
        '"Not found" at init → cable in wrong port type (needs I2C). ' +
        'Driver Hub disconnected → wrong Wi-Fi network selected.',
      explanation:
        'Five classic symptom-cause patterns every pit technician memorizes:\n\n' +
        '**Random shutdown = battery connection**: when the entire robot cuts out instantly, ' +
        'the power bus has been interrupted. Loose XT30 is the most likely cause — it holds under static but fails under impact.\n\n' +
        '**One dead motor = cable or port**: if one motor is silent while others are fine, ' +
        'the problem is isolated to that motor\'s cable or its port assignment in code. ' +
        'The motor itself is the last thing to suspect.\n\n' +
        '**Servo jitter = signal continuity**: jitter with no input means the servo is receiving a corrupted signal. ' +
        'A 3-pin connector that is not fully home creates exactly this symptom. ' +
        'Not a software bug — a physical connection issue.\n\n' +
        '**Sensor not found = port type**: the Control Hub has different port types for different sensors. ' +
        'An I2C sensor produces "not found" when placed in any other port type. ' +
        'Verify port type before suspecting the sensor itself.\n\n' +
        '**Driver Hub disconnected = Wi-Fi pairing**: at competitions, dozens of Control Hubs are broadcasting simultaneously. ' +
        'Driver Hubs occasionally associate to the wrong one. Re-pair before suspecting antenna damage.',
    },

    // ── 4. Fill-Blanks — Pit Crew Triage Decisions ───────────────────────────
    {
      id:    'e7-ex-4',
      title: 'Activity 4 — Pit Crew Triage Decisions',
      kind:  'fill-blanks',
      description:
        'You are the electrical technician with 3 minutes before the next match. ' +
        'Five issues have been reported. For each one, choose the correct immediate action — ' +
        'the fix that addresses the root cause fastest without wasting precious pit time.',
      codeTemplate:
`// ── PIT CREW TRIAGE — 3 Minutes to Match Start ───────────────────────────
//    For each issue: choose the correct immediate action.

// ── Issue 1: Loose Battery Connector ─────────────────────────────────────
//   The XT30 connector wiggles when you tug the battery cable.
//   Immediate action: %%BLANK_loose_bat%%

// ── Issue 2: Motor Cable Unplugged ────────────────────────────────────────
//   The right-rear motor XT30 cable is hanging loose — it pulled out
//   of the Control Hub motor port during the last match.
//   Immediate action: %%BLANK_unplug_motor%%

// ── Issue 3: Servo in Wrong Port ─────────────────────────────────────────
//   The arm servo is plugged into motor port 0 instead of servo port 0.
//   The arm is limp and unresponsive.
//   Immediate action: %%BLANK_wrong_servo%%

// ── Issue 4: Sensor Cable Disconnected ────────────────────────────────────
//   The distance sensor I2C cable has pulled out of the Control Hub
//   I2C port. The OpMode fails to initialize with a sensor error.
//   Immediate action: %%BLANK_sensor_disc%%

// ── Issue 5: Low Battery ──────────────────────────────────────────────────
//   The voltmeter reads 11.6V. The robot has run three consecutive
//   matches without a battery swap.
//   Immediate action: %%BLANK_low_bat%%`,
      blanks: {
        loose_bat: {
          options: [
            'Press the XT30 connector home on both ends until it clicks, then tug firmly to confirm it cannot be pulled out — this takes 10 seconds and eliminates the most dangerous pre-match electrical risk; do not proceed to any other check until this connector is confirmed secure',
            'Replace the entire battery cable with a fresh one from the spare parts kit — a connector that wiggles once will fail again; replacing the cable is the only permanent fix and the 90 seconds needed is well within the 3-minute window',
            'Wrap the connector joint with electrical tape to hold it in position — the tape provides mechanical retention that the connector housing no longer provides; this is the fastest fix available when a replacement cable is not at hand',
          ],
          correct: 'Press the XT30 connector home on both ends until it clicks, then tug firmly to confirm it cannot be pulled out — this takes 10 seconds and eliminates the most dangerous pre-match electrical risk; do not proceed to any other check until this connector is confirmed secure',
        },
        unplug_motor: {
          options: [
            'Plug the motor XT30 cable back into the correct Control Hub motor port — match the port number to the hardware map in the OpMode; press firmly until seated and tug to confirm; this is a 15-second fix that restores full drivetrain function',
            'Move the motor cable to a spare motor port and update the hardware map port number in the OpMode to match — using a known-good spare port avoids the risk of the same port ejecting the cable again under match vibration',
            'Add a zip tie around the cable and the Control Hub housing to mechanically prevent the cable from pulling out — the zip tie provides the retention force the connector housing alone cannot provide after repeated insertions',
          ],
          correct: 'Plug the motor XT30 cable back into the correct Control Hub motor port — match the port number to the hardware map in the OpMode; press firmly until seated and tug to confirm; this is a 15-second fix that restores full drivetrain function',
        },
        wrong_servo: {
          options: [
            'Move the servo cable from the motor port to the correct servo port — a servo connected to a motor port receives 12V instead of the 5V it requires; if the robot has been powered on with this miswiring, inspect the servo for damage before reconnecting it; a servo port delivers the correct 5V regulated power',
            'Leave the servo in the motor port and change the OpMode to use a DcMotor object for the arm instead of a Servo object — the motor port delivers 12V which can drive the servo mechanically; the change takes 2 minutes to code and push to the hub',
            'Power off the robot immediately and replace the servo — connecting a servo to a 12V motor port destroys the servo\'s internal electronics instantly; even if the robot was only powered for a few seconds in this configuration the servo is beyond repair and must be discarded',
          ],
          correct: 'Move the servo cable from the motor port to the correct servo port — a servo connected to a motor port receives 12V instead of the 5V it requires; if the robot has been powered on with this miswiring, inspect the servo for damage before reconnecting it; a servo port delivers the correct 5V regulated power',
        },
        sensor_disc: {
          options: [
            'Plug the I2C cable back into the Control Hub I2C port — press the JST connector home until it is flush with the port housing; verify it is in an I2C port (not a digital or analog port); this restores the sensor and allows the OpMode to initialize; the fix takes under 10 seconds',
            'Replace the sensor with a spare — a sensor cable that pulls out once has a damaged JST connector that will fail again; replacing the sensor and cable together is the only reliable fix within the 3-minute window',
            'Update the OpMode to not use the distance sensor for this match — removing the sensor initialization call prevents the init failure; the robot can compete without distance-sensor feedback for one match while a spare is prepared in the pit',
          ],
          correct: 'Plug the I2C cable back into the Control Hub I2C port — press the JST connector home until it is flush with the port housing; verify it is in an I2C port (not a digital or analog port); this restores the sensor and allows the OpMode to initialize; the fix takes under 10 seconds',
        },
        low_bat: {
          options: [
            'Swap the battery immediately for a fully charged one from the rotation — 11.6V after three consecutive matches is too low for reliable match-start performance; motor speed and torque will be noticeably reduced from the opening seconds; the swap takes 20-30 seconds and guarantees full power for the match',
            'Continue with the current battery — 11.6V is within the Control Hub\'s operating range of 9-15V; while performance may be slightly reduced, the robot is safe to compete and the battery swap time could be better spent on other pre-match checks',
            'Boost the battery by connecting it briefly to the charger for 90 seconds — a 90-second top-up charge restores 0.3-0.5V of capacity, which is enough to bring the battery back to competition-ready voltage within the 3-minute window',
          ],
          correct: 'Swap the battery immediately for a fully charged one from the rotation — 11.6V after three consecutive matches is too low for reliable match-start performance; motor speed and torque will be noticeably reduced from the opening seconds; the swap takes 20-30 seconds and guarantees full power for the match',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 600 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 600 },
      ],
      hint:
        'Loose XT30 → press home, tug to confirm (10 sec). ' +
        'Unplugged motor cable → plug back into correct port (15 sec). ' +
        'Servo in motor port → move to servo port, inspect for damage (12V ≠ 5V). ' +
        'Sensor cable out → plug back into an I2C port, press flush (10 sec). ' +
        'Battery at 11.6V → swap for a charged battery now (20–30 sec).',
      explanation:
        'Each fix is straightforward once you know the cause — the challenge is making the right call under time pressure:\n\n' +
        '**Loose XT30**: press home and tug. 10 seconds. The most important fix on this list. ' +
        'A loose battery connector can cut all robot power at any moment during the match.\n\n' +
        '**Unplugged motor**: plug back in and confirm the port matches the code. ' +
        '15 seconds. One of the most common causes of a "suddenly dead" motor between matches.\n\n' +
        '**Servo in motor port**: move to servo port. A motor port delivers 12V; the servo is rated for 5V. ' +
        'If the robot was powered with this miswiring, the servo may be damaged — test before the match.\n\n' +
        '**Sensor cable out**: press back into the I2C port. 10 seconds. ' +
        'Confirm port type — digital and I2C ports look identical on the Control Hub.\n\n' +
        '**Low battery at 11.6V**: swap. No shortcut. A depleted battery means a slow robot from the first second of autonomous. ' +
        'Experienced teams maintain a rotation of 2-3 batteries and always have one ready.\n\n' +
        '🔍 Pit Tip: tape a battery charging schedule to your pit cart. ' +
        'Teams that track battery rotation never start a match with a low battery.',
    },

    // ── 5. Read-Only — Mission Challenge ─────────────────────────────────────
    {
      id:    'e7-ex-5',
      title: '⭐ Mission Challenge — Electrical Pit Crew Simulation',
      kind:  'read-only',
      description:
        'You have completed all four activities. Now apply everything in the Mission Challenge. ' +
        'You are the electrical pit technician. The next qualification match begins in 3 minutes. ' +
        'Work through the six reported issues on robot APEX-7, identify each problem, and confirm the correct repair.',
      code:
`// ── ELECTRICAL PIT CREW SIMULATION ───────────────────────────────────────
//    Technician: YOU · Robot: APEX-7 · Time to match: 3 minutes

// ── Issue 1: Loose Battery Connector ─────────────────────────────────────
//   Problem:  XT30 battery connector wiggles when tugged
//   Why it matters: intermittent contact cuts all robot power mid-match
//   Repair:   Press XT30 home on BOTH ends until it clicks → tug to verify
//   Result:   ✅ Battery connection confirmed secure

// ── Issue 2: Motor Cable Unplugged ────────────────────────────────────────
//   Problem:  Right-rear motor XT30 pulled out of Control Hub motor port 3
//   Why it matters: motor receives no power → robot cannot drive correctly
//   Repair:   Plug cable back into port 3 → press firm → tug to confirm
//   Result:   ✅ Motor port 3 cable confirmed seated

// ── Issue 3: Servo in Wrong Port ─────────────────────────────────────────
//   Problem:  Arm servo plugged into motor port 0 (12V) instead of servo port 0 (5V)
//   Why it matters: 12V destroys servo electronics rated for 5V
//   Repair:   Move cable to servo port 0 → inspect servo for heat damage → test
//   Result:   ✅ Servo moved to correct port — servo responds normally

// ── Issue 4: Sensor Cable Disconnected ────────────────────────────────────
//   Problem:  Distance sensor I2C cable pulled out of Control Hub I2C port
//   Why it matters: OpMode cannot initialize → robot starts without sensors
//   Repair:   Press JST I2C cable flush into an I2C port → verify port type
//   Result:   ✅ Sensor detected on init — "distance sensor: OK"

// ── Issue 5: Low Battery ──────────────────────────────────────────────────
//   Problem:  Battery reads 11.6V after three consecutive matches
//   Why it matters: low voltage = slow motors, weak mechanisms from first second
//   Repair:   Swap for a fully charged battery from the rotation
//   Result:   ✅ New battery inserted — 12.8V confirmed on Driver Station

// ── Issue 6: Driver Hub Not Connected ─────────────────────────────────────
//   Problem:  Driver Hub shows "Robot Disconnected" — joined wrong Wi-Fi network
//   Why it matters: no connection = cannot run any OpMode = instant zero score
//   Repair:   Forget incorrect network → reconnect to APEX-7's network using label
//   Result:   ✅ Driver Hub connected — robot visible on Driver Station

// ── Troubleshooting Score ─────────────────────────────────────────────────
//   Issues Found:    6 / 6
//   Issues Repaired: 6 / 6
//   Match Readiness: 100% — APEX-7 cleared for the qualification match

// Press Continue to begin the Knowledge Check Quiz.`,
      highlightLines: [19],
    },

  ],

  // ── Knowledge Check Quiz — 5 Questions ───────────────────────────────────────
  quiz: [
    {
      question: 'A robot powers on normally but one drive motor does not move during TeleOp. What should you check first?',
      choices: [
        'The motor\'s XT30 cable connection at both the motor and the Control Hub motor port — a single motor not responding while all others work almost always indicates a loose or missing cable, not a burned-out motor',
        'The motor itself — a single motor failure during normal operation is almost always a burned-out armature winding; replace the motor immediately and check the replacement with a benchtop power supply before installing it on the robot',
        'The OpMode code — a software bug that targets a single motor port is the most common cause of isolated motor failure; review the TeleOp power assignment for that motor and redeploy before touching any hardware',
        'The Control Hub motor port — motor ports fail individually due to internal transistor damage from current spikes; swap the cable to a spare port and update the hardware map to confirm whether the port has failed',
      ],
      correctIndex: 0,
      explanation:
        'When one motor is silent and all others work, the failure is isolated. ' +
        'Isolated failures almost always point to a connection — not a component. ' +
        'The XT30 cable is the simplest and most common cause: it may have pulled out of the motor port, ' +
        'or the connector is not fully seated. ' +
        'Checking the cable takes 15 seconds. Replacing a motor takes 10 minutes. ' +
        'Always check connections before components.',
    },
    {
      question: 'A robot shuts down completely during a match and cannot be restarted until the battery is reconnected. What is the most likely cause?',
      choices: [
        'A loose XT30 battery connector — match vibration and impacts cause a partially seated XT30 to lose contact intermittently, cutting power to the entire robot instantly; the connector must be pressed home and tugged to confirm before every match',
        'A blown internal fuse in the Control Hub — the hub\'s 20A fuse blows when total current draw exceeds its limit; the fuse cannot be reset in the field; the hub must be returned to REV Robotics for repair or replaced with a spare',
        'A corrupted OpMode — a software exception that is not caught by a try-catch block causes the OpMode to terminate, shutting down all motor and servo outputs; adding exception handling to the TeleOp loop prevents future full-robot shutdowns',
        'Overheating in the battery — NiMH batteries include a thermal cutoff that disconnects the battery when the cell temperature exceeds 45°C; the cutoff resets when the battery cools; allow 5 minutes of cooling before attempting to restart',
      ],
      correctIndex: 0,
      explanation:
        'Total robot shutdown — everything off at once — means the power bus was interrupted. ' +
        'An OpMode crash only stops code execution; the hub stays on. ' +
        'A fuse is a one-way device and requires a replacement, not a reconnect. ' +
        'Battery thermal cutoff is rare under normal FTC conditions. ' +
        'A loose XT30 that loses contact under a bump is the most common cause of instant total shutdown. ' +
        'Press both ends home until they click, then tug firmly before every match.',
    },
    {
      question: 'A servo jitters back and forth constantly even though no gamepad input is being sent. What is the most likely cause?',
      choices: [
        'The servo\'s 3-pin connector is not fully seated — intermittent contact on the signal wire causes the servo to receive corrupted or fluctuating PWM data and continuously hunt for the target position; pressing the connector home resolves the jitter',
        'The OpMode is commanding an oscillating position value — a coding error in the TeleOp loop increments the servo position variable by a small amount each iteration, causing the position to drift and the driver to over-correct repeatedly; fix the loop logic to only update position when a button is pressed',
        'The servo motor\'s internal gearbox is worn — gear backlash in an aging servo causes the output shaft to oscillate around the commanded angle because the gears cannot hold their mesh under load; replace the servo with a fresh unit',
        'The Control Hub\'s servo port PWM generator has failed — a defective PWM output produces a signal with random duty cycle variation, causing the servo to hunt; move the cable to a different servo port and update the code to confirm the port is the source',
      ],
      correctIndex: 0,
      explanation:
        'Continuous jitter with no input and no code change = the servo is receiving bad signal data. ' +
        'The most likely physical cause is a loose 3-pin connector creating intermittent contact on the signal wire. ' +
        'When the signal is clean, the servo holds position. When contact breaks momentarily, the servo receives ' +
        'noise or a default position value and moves, then corrects, then moves again — producing the jitter. ' +
        'Pressing the 3-pin connector home firmly is the first and most effective fix.',
    },
    {
      question: 'Why is it important to follow a systematic troubleshooting sequence rather than immediately replacing suspected faulty parts?',
      choices: [
        'Because most FTC electrical failures are caused by loose connections, not faulty components — replacing hardware when a loose connector is the real cause wastes spare parts and time, and the new part will fail for the same reason if the connection is not fixed',
        'Because FTC rules prohibit hardware replacement in the pit between matches — all repairs must be made by tightening existing connections or adjusting cable routing; any hardware swap requires official approval from the head referee and a 5-minute penalty delay',
        'Because replacement parts are often worse than the original components — FTC spare parts are manufactured to lower quality standards than the original equipment, so replacing a functional part with a spare introduces a higher risk of failure than leaving the original in place',
        'Because systematic troubleshooting is required by the FTC judging rubric — teams that demonstrate a documented troubleshooting process in their engineering notebook receive additional reliability points that affect their ranking at the tournament',
      ],
      correctIndex: 0,
      explanation:
        'Most FTC electrical failures — motor not moving, servo not responding, sensor not found — ' +
        'are caused by loose connectors, not failed components. ' +
        'A loose XT30 looks identical to a dead motor. A loose 3-pin looks identical to a failed servo. ' +
        'A cable in the wrong port looks identical to a broken sensor. ' +
        'If you replace hardware before checking connections, you waste a spare part, ' +
        'lose time you needed for the match, and may end up with the same problem on the new component ' +
        'because the loose connector is still loose. ' +
        'Checking connections first takes 2 minutes and solves most problems for free.',
    },
    {
      question: 'During a competition, the Driver Hub shows "Robot Disconnected." The Control Hub power LED is on. What is the most likely cause and fix?',
      choices: [
        'The Driver Hub has associated with a different robot\'s Wi-Fi network — in a crowded competition hall with many active Control Hubs, Driver Hubs sometimes connect to the wrong robot; open Driver Hub network settings, forget the current network, and reconnect to your robot\'s specific network name',
        'The Control Hub has run out of RAM — running a complex autonomous OpMode consumes all available memory and the hub cannot maintain the Wi-Fi connection simultaneously; restart the hub to clear the memory and limit autonomous code complexity in future matches',
        'The competition venue\'s Wi-Fi routers are blocking robot-to-robot communication — venues often enable client isolation for security; contact the venue\'s IT administrator to whitelist the robot\'s MAC address for peer-to-peer communication',
        'The Driver Hub battery has dropped below the Wi-Fi operating threshold — the Driver Hub disables its radio below 10% battery; connect a USB-C charger to the Driver Hub while competing to restore the connection without interrupting the match',
      ],
      correctIndex: 0,
      explanation:
        'At a competition with 30+ teams, there may be 30+ Control Hubs broadcasting Wi-Fi simultaneously. ' +
        'Driver Hubs can accidentally associate to a neighboring robot\'s network, ' +
        'especially after a match when both devices have been power-cycled. ' +
        'The Control Hub power LED being on confirms the hub itself is functioning — ' +
        'the problem is at the communication layer, not the hardware. ' +
        'The fix: open the Driver Hub\'s Wi-Fi settings, forget the current network connection, ' +
        'and re-select your robot\'s network by name. ' +
        'To prevent this, label your robot\'s network name clearly on the Control Hub ' +
        'so you can identify it quickly in the network list.',
    },
  ],
};
