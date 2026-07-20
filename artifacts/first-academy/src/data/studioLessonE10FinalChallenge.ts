import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-043 — "Electrical Academy Final Challenge" (E10) ─────────────────────
// Certification assessment for E1–E9.
// 500 XP · Master Electrical Engineer badge · ~30-40 min
// Pass threshold: 12/15 (80%) on the final exam.

export const STUDIO_LESSON_E10_FINAL_CHALLENGE: StudioLesson = {
  missionId:  'MSN-043',
  title:      'Electrical Academy Final Challenge',
  subtitle:   'Competition Ready — prove you can wire, inspect, troubleshoot, and design a real FTC robot.',
  xp:         500,
  badge:      'master-electrical-engineer',
  badgeEmoji: '🏆',
  badgeLabel: 'Master Electrical Engineer',
  passThreshold: 12,

  completionMessage:
    'You have earned the Electrical Academy Certificate. ' +
    'You can explain how power flows through an FTC robot, identify and connect all major electrical components, ' +
    'practice safe wiring procedures, diagnose common failures, perform a complete pre-match inspection, ' +
    'and design a reliable electrical system from scratch. ' +
    'The best FTC teams combine strong electrical design, careful inspections, and systematic troubleshooting ' +
    'to keep their robots performing consistently throughout an event. You are ready for competition.',

  exercises: [

    // ── 1. Fill-Blanks — Electrical Inspection ────────────────────────────────
    {
      id:    'e10-ex-1',
      title: 'Challenge 1 — Electrical Inspection',
      kind:  'fill-blanks',
      description:
        'Your team\'s robot has arrived at the competition pit with 8 electrical issues flagged during ' +
        'the pre-match walkthrough. Identify the correct diagnosis and fix for each problem. ' +
        'This is your inspection — every item counts.',
      codeTemplate:
`// ── COMPETITION PIT INSPECTION REPORT — ELECTRICAL ───────────────────────
//    Robot: SPARK-7 · Alliance: Blue · Match 1 in 25 minutes

// ── Item 1: Battery Connector               ⚠ FLAG ──────────────────────
//   Observation: XT30 battery connector wiggles when tugged.
//   Does not pull free, but has more play than expected.
//   Diagnosis + Fix: %%BLANK_xt30%%

// ── Item 2: Battery Retention               ⚠ FLAG ──────────────────────
//   Observation: Battery slides 5 mm under lateral shaking.
//   Retention strap is present but not fully cinched.
//   Diagnosis + Fix: %%BLANK_battery%%

// ── Item 3: Motor Cable                     ⚠ FLAG ──────────────────────
//   Observation: Left-rear drive motor XT30 cable is unplugged at the hub.
//   Robot moves on three wheels only.
//   Diagnosis + Fix: %%BLANK_motor%%

// ── Item 4: Servo Port                      ⚠ FLAG ──────────────────────
//   Observation: Claw servo is connected to Control Hub motor port 3.
//   The claw is limp and unresponsive.
//   Diagnosis + Fix: %%BLANK_servo%%

// ── Item 5: Sensor Cable                    ⚠ FLAG ──────────────────────
//   Observation: Distance sensor I2C cable is unseated at the hub port.
//   Robot fails to initialize the OpMode with a "sensor not found" error.
//   Diagnosis + Fix: %%BLANK_sensor%%

// ── Item 6: Wire Insulation                 ⚠ FLAG ──────────────────────
//   Observation: Intake motor cable has a section of worn insulation
//   exposing bare copper near the aluminum robot frame.
//   Diagnosis + Fix: %%BLANK_insulation%%

// ── Item 7: Cable Routing                   ⚠ FLAG ──────────────────────
//   Observation: Encoder cable from the right-front motor runs across
//   the drive wheel at the rear of the robot.
//   Diagnosis + Fix: %%BLANK_routing%%

// ── Item 8: Control Hub Mounting            ⚠ FLAG ──────────────────────
//   Observation: Control Hub is secured with only 2 of its 4 mounting
//   screws. Hub shifts slightly when the robot is pushed sideways.
//   Diagnosis + Fix: %%BLANK_hub%%`,
      blanks: {
        xt30: {
          options: [
            'Loose XT30 — the connector has not engaged its locking geometry; press firmly on both ends until an audible click is felt and heard, then tug firmly to confirm it cannot move; a connector that wiggles under tug can lose contact under match-level vibration and cut all robot power instantly',
            'Normal XT30 tolerance — a connector that does not pull free under a static tug is mechanically secure; variation in connector feel is within normal manufacturing tolerance and does not represent a competition reliability risk',
            'Damaged XT30 locking tab — the entire motor cable must be replaced with a known-good spare; a connector that wiggles has internal damage that pressing home cannot fix; only a replacement cable guarantees a reliable connection through the match',
          ],
          correct:
            'Loose XT30 — the connector has not engaged its locking geometry; press firmly on both ends until an audible click is felt and heard, then tug firmly to confirm it cannot move; a connector that wiggles under tug can lose contact under match-level vibration and cut all robot power instantly',
        },
        battery: {
          options: [
            'Unsecured battery — lateral movement under aggressive driving can pull the XT30 power connector free and cut all robot power mid-match; fully cinch the retention strap, verify the battery cannot shift under hard shaking, and add a secondary retention clip if available',
            'Normal battery movement — all FTC batteries shift slightly under lateral acceleration due to manufacturing tolerances in battery trays; a 5 mm slide is within the acceptable range and does not affect electrical connection reliability',
            'Wrong battery size — the battery is undersized for the tray; replace with a battery that fills the tray completely and cannot slide under any driving condition',
          ],
          correct:
            'Unsecured battery — lateral movement under aggressive driving can pull the XT30 power connector free and cut all robot power mid-match; fully cinch the retention strap, verify the battery cannot shift under hard shaking, and add a secondary retention clip if available',
        },
        motor: {
          options: [
            'Disconnected motor cable — the left-rear drive motor is not receiving power; press the XT30 cable fully home into the correct Control Hub motor port, tug to confirm it is seated, and verify the robot moves on all four wheels before field entry',
            'Failed motor — an unplugged cable is a symptom of motor failure; the motor has burned out and pulled the connector loose under high current draw; replace the motor and cable before the match',
            'Incorrect port assignment — the cable is plugged into the wrong port; move it to the port matching the OpMode hardware map, then verify all four drive motors respond before field entry',
          ],
          correct:
            'Disconnected motor cable — the left-rear drive motor is not receiving power; press the XT30 cable fully home into the correct Control Hub motor port, tug to confirm it is seated, and verify the robot moves on all four wheels before field entry',
        },
        servo: {
          options: [
            'Servo in motor port — Control Hub motor ports deliver 12V while servo ports deliver 5V; a servo wired to a motor port receives 12V which can destroy the servo\'s internal electronics; move the cable immediately to the correct servo port and inspect the servo for heat or damage before powering on',
            'Servo port failure — the servo port has failed and the cable should stay in motor port 3; configure the OpMode to address the servo using a DcMotor declaration to work around the failed servo port',
            'Servo misconfigured — the cable is in the correct port type; the problem is a software configuration error where the servo is declared as a motor in the hardware map; update the OpMode to declare it as a Servo object',
          ],
          correct:
            'Servo in motor port — Control Hub motor ports deliver 12V while servo ports deliver 5V; a servo wired to a motor port receives 12V which can destroy the servo\'s internal electronics; move the cable immediately to the correct servo port and inspect the servo for heat or damage before powering on',
        },
        sensor: {
          options: [
            'Disconnected sensor cable — an unseated I2C connector causes the OpMode to fail at initialization with a "sensor not found" error; press the cable fully home into the correct I2C port on the Control Hub, verify initialization succeeds with no errors, and add a strain-relief zip tie near the port to prevent recurrence',
            'Failed distance sensor — a sensor that causes an initialization error has failed internally; replace the sensor with a spare and re-run initialization to confirm the problem was the sensor and not the cable or port',
            'Wrong port type — the sensor is connected to an analog port instead of an I2C port; I2C sensors require an I2C port; move the cable to the correct port type and verify initialization succeeds',
          ],
          correct:
            'Disconnected sensor cable — an unseated I2C connector causes the OpMode to fail at initialization with a "sensor not found" error; press the cable fully home into the correct I2C port on the Control Hub, verify initialization succeeds with no errors, and add a strain-relief zip tie near the port to prevent recurrence',
        },
        insulation: {
          options: [
            'Exposed conductor short-circuit risk — bare copper near an aluminum frame creates a direct short-circuit path that can damage the Control Hub, blow the battery fuse, or cause a thermal event; replace the cable before the match and inspect all nearby cables for similar insulation damage',
            'Minor cosmetic defect — a small section of worn insulation is a cosmetic issue; as long as the wire carries current normally and the robot operates correctly, the cable can be left in service and repaired at the next pit stop after the match',
            'Cable wear from normal use — FTC cable insulation wears over a full season of use; wrap the exposed section with two layers of electrical tape and re-secure with zip ties; tape protection is sufficient for competition if the exposed section does not contact the frame',
          ],
          correct:
            'Exposed conductor short-circuit risk — bare copper near an aluminum frame creates a direct short-circuit path that can damage the Control Hub, blow the battery fuse, or cause a thermal event; replace the cable before the match and inspect all nearby cables for similar insulation damage',
        },
        routing: {
          options: [
            'Cable routed over moving part — a cable crossing a spinning drive wheel will be cut through within one or two matches; reroute the encoder cable completely away from the wheel so no part of the cable can contact the spinning surface under any operating condition, then re-secure with zip ties',
            'Acceptable routing — a cable resting near a wheel does not contact the wheel surface during normal operation; as long as the cable is secured with zip ties and the insulation is intact, the current routing is competition-acceptable',
            'Encoder cable failure — encoder cables that route near wheels are subject to electromagnetic interference from the motor; reroute the cable away from the wheel to reduce interference and improve encoder read accuracy',
          ],
          correct:
            'Cable routed over moving part — a cable crossing a spinning drive wheel will be cut through within one or two matches; reroute the encoder cable completely away from the wheel so no part of the cable can contact the spinning surface under any operating condition, then re-secure with zip ties',
        },
        hub: {
          options: [
            'Loose Control Hub mounting — a hub secured by only 2 of 4 screws can shift under match-level impacts, disconnecting cables and severing robot communication; install all four mounting screws and verify the hub cannot shift before field entry',
            'Acceptable mounting — two screws provide sufficient mechanical retention for the Control Hub\'s light mass under normal competition driving; the remaining two screw holes can be left empty without affecting reliability',
            'Hub vibration damage — a hub that shifts slightly has been damaged by vibration and must be replaced; the shifting indicates the PCB mount points are cracked and the hub is not structurally sound for competition',
          ],
          correct:
            'Loose Control Hub mounting — a hub secured by only 2 of 4 screws can shift under match-level impacts, disconnecting cables and severing robot communication; install all four mounting screws and verify the hub cannot shift before field entry',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'XT30 wiggle → press until click, tug test. ' +
        'Sliding battery → cinch strap fully. ' +
        'Unplugged motor cable → press home, tug confirm. ' +
        'Servo in motor port → 12V damages 5V servo — move to servo port immediately. ' +
        'Unseated sensor → press home, strain-relief zip tie. ' +
        'Exposed wire near frame → replace cable now. ' +
        'Cable over wheel → reroute away from all moving parts. ' +
        'Hub with 2 screws → install all 4.',
      explanation:
        'All eight inspection findings fall into three categories:\n\n' +
        '**Connection problems**: loose XT30, disconnected motor, unseated sensor. Fix: press home, tug test.\n\n' +
        '**Wiring safety problems**: exposed conductor, cable over wheel. Fix: replace or reroute before competing.\n\n' +
        '**Mounting problems**: unsecured battery, servo in wrong port, loose Control Hub. Fix: secure, move, or install all screws.\n\n' +
        'The servo-in-motor-port finding is the most dangerous — 12V to a 5V servo destroys it in seconds. ' +
        'The cable-over-wheel finding is the most likely to fail mid-match — one match is enough to cut through cable insulation on a spinning wheel.\n\n' +
        '🏆 Inspection Rule: treat every finding as a potential match-ender. Because it is.',
    },

    // ── 2. Fill-Blanks — Troubleshoot the Robot ───────────────────────────────
    {
      id:    'e10-ex-2',
      title: 'Challenge 2 — Troubleshoot the Robot',
      kind:  'fill-blanks',
      description:
        'Five FTC robots are experiencing electrical failures. ' +
        'For each symptom, identify the most likely root cause and the correct corrective action. ' +
        'Think systematically — work from power to communication to actuators.',
      codeTemplate:
`// ── ELECTRICAL FAILURE DIAGNOSIS REPORT ──────────────────────────────────

// ── Robot 1: Will Not Power On ────────────────────────────────────────────
//   Symptom: Robot shows no lights, no fan, no response when power switch
//   is turned on. Battery reads 12.6V on a voltmeter.
//   Most likely cause + fix: %%BLANK_no_power%%

// ── Robot 2: Driver Hub Won't Connect ────────────────────────────────────
//   Symptom: Control Hub powers on (LED shows solid green) but the Driver
//   Hub cannot find the robot's Wi-Fi network after 60 seconds.
//   Most likely cause + fix: %%BLANK_no_connect%%

// ── Robot 3: One Motor Does Not Respond ──────────────────────────────────
//   Symptom: Three drive motors respond to gamepad input. Right-rear motor
//   shows no movement. No error message on Driver Station.
//   Most likely cause + fix: %%BLANK_motor%%

// ── Robot 4: Servo Jitters ────────────────────────────────────────────────
//   Symptom: The arm servo holds position at startup but jitters
//   continuously during TeleOp, even when no command is sent.
//   Most likely cause + fix: %%BLANK_servo%%

// ── Robot 5: Distance Sensor Reports No Readings ──────────────────────────
//   Symptom: Robot initializes successfully. During TeleOp, the distance
//   sensor always returns -1 or a maximum reading regardless of what is
//   placed in front of it.
//   Most likely cause + fix: %%BLANK_sensor%%`,
      blanks: {
        no_power: {
          options: [
            'Main power switch wiring fault or blown fuse — the battery is charged but power is not reaching the Control Hub; check the main power switch for a loose connection, broken wire, or cracked solder joint; also check the battery fuse between the battery and the switch; a blown fuse causes exactly this symptom — full battery voltage, zero robot response',
            'Dead battery despite voltmeter reading — the voltmeter reads resting voltage, not loaded voltage; connect the battery to the robot and check voltage under load; a 12.6V reading under no load can drop below the Control Hub\'s 9V minimum when current is drawn',
            'Control Hub failure — a hub that shows no response despite a charged battery and functional power switch has failed internally and must be replaced before the robot can compete',
          ],
          correct:
            'Main power switch wiring fault or blown fuse — the battery is charged but power is not reaching the Control Hub; check the main power switch for a loose connection, broken wire, or cracked solder joint; also check the battery fuse between the battery and the switch; a blown fuse causes exactly this symptom — full battery voltage, zero robot response',
        },
        no_connect: {
          options: [
            'Driver Hub paired to wrong robot network or stale pairing — a solid green Control Hub LED confirms the hub is on and the OpMode list is accessible; if the Driver Hub cannot see the robot\'s Wi-Fi network, the Driver Hub may be paired to a different robot from a previous session; in the Driver Hub\'s Wi-Fi settings, search for and select the correct robot network name and re-pair',
            'Control Hub Wi-Fi antenna failure — the solid green LED indicates the hub is running but the Wi-Fi module has failed; replace the Control Hub before the match; a hub that cannot be seen by the Driver Hub cannot compete',
            'Battery too low for Wi-Fi operation — the Control Hub Wi-Fi module requires more voltage than the LED indicator; replace the battery even though the LED appears normal; 12V minimum is required for stable wireless communication',
          ],
          correct:
            'Driver Hub paired to wrong robot network or stale pairing — a solid green Control Hub LED confirms the hub is on and the OpMode list is accessible; if the Driver Hub cannot see the robot\'s Wi-Fi network, the Driver Hub may be paired to a different robot from a previous session; in the Driver Hub\'s Wi-Fi settings, search for and select the correct robot network name and re-pair',
        },
        motor: {
          options: [
            'Loose or disconnected motor cable or incorrect port assignment — a motor that shows no response with no error message is either unplugged or wired to a port different from what the OpMode declares; press the XT30 cable home at both ends and tug to confirm; verify the port number matches the hardware map in the OpMode; swap to the correct port if needed and re-initialize',
            'Burned-out motor — a motor that fails silently (no error, no movement) has burned out internally; replace the motor and cable before the match; a motor that was working and suddenly stops responding mid-session has reached the end of its service life',
            'OpMode software bug — a motor showing no response while three others work has been accidentally removed from the drive loop in the last code push; re-add the motor declaration in the hardware map and push the corrected OpMode to the Control Hub',
          ],
          correct:
            'Loose or disconnected motor cable or incorrect port assignment — a motor that shows no response with no error message is either unplugged or wired to a port different from what the OpMode declares; press the XT30 cable home at both ends and tug to confirm; verify the port number matches the hardware map in the OpMode; swap to the correct port if needed and re-initialize',
        },
        servo: {
          options: [
            'Loose 3-pin connector or overloaded servo — continuous jitter with no command signal is caused by either an intermittent 3-pin connector that is losing contact under vibration, or a servo whose mechanism is jammed and exceeds the servo\'s stall torque; press the 3-pin connector fully home and tug gently to confirm seating; check that the mechanism moves freely through its full range without binding',
            'Software command conflict — two threads or OpMode sections are sending conflicting servo positions simultaneously; the jitter is caused by rapid position oscillation; disable one of the duplicate servo commands in the OpMode code',
            'Defective servo — a servo that jitters under no command signal has failed electronically; replace the servo with a known-good spare; connector inspection will not resolve an electronic failure inside the servo',
          ],
          correct:
            'Loose 3-pin connector or overloaded servo — continuous jitter with no command signal is caused by either an intermittent 3-pin connector that is losing contact under vibration, or a servo whose mechanism is jammed and exceeds the servo\'s stall torque; press the 3-pin connector fully home and tug gently to confirm seating; check that the mechanism moves freely through its full range without binding',
        },
        sensor: {
          options: [
            'Sensor cable not fully seated or sensor facing the wrong surface — a distance sensor that initializes without error but consistently returns -1 or maximum value is either not detecting any surface in its detection cone, or the I2C cable has a marginal connection that passes initialization but drops data during operation; verify the sensor is aimed at the correct surface within its detection range; press the I2C cable fully home and add a strain-relief zip tie near the port',
            'Sensor hardware failure — a distance sensor that initializes correctly but returns bad data has failed internally; replace the sensor with a spare and re-run initialization to confirm the new sensor returns valid readings before the match',
            'OpMode software error — the sensor returns -1 when the wrong sensor object type is used in the OpMode; verify that the sensor is declared as the correct sensor class (e.g. DistanceSensor, not ColorSensor) in the hardware map',
          ],
          correct:
            'Sensor cable not fully seated or sensor facing the wrong surface — a distance sensor that initializes without error but consistently returns -1 or maximum value is either not detecting any surface in its detection cone, or the I2C cable has a marginal connection that passes initialization but drops data during operation; verify the sensor is aimed at the correct surface within its detection range; press the I2C cable fully home and add a strain-relief zip tie near the port',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'No power with full battery → switch wiring or blown fuse. ' +
        'Hub on, Driver Hub can\'t find network → wrong Wi-Fi pairing. ' +
        'One motor silent, no error → unplugged cable or wrong port. ' +
        'Servo jitters with no command → loose 3-pin or mechanism binding. ' +
        'Sensor inits OK but returns bad data → aim or cable seating.',
      explanation:
        'Each failure has a systematic diagnosis path:\n\n' +
        '**No power, full battery**: eliminate the battery first (voltmeter confirms charge), then work toward the hub — switch connection, switch continuity, fuse. ' +
        'A blown fuse is the most common single-point failure between a charged battery and a dark robot.\n\n' +
        '**Hub on, no Wi-Fi**: solid green LED means the hub is running. The Driver Hub is the failing side. ' +
        'Stale Wi-Fi pairings from other robots at the venue are the most common cause of this symptom at competition.\n\n' +
        '**One motor, no error**: if the software declared the motor correctly, the cable is the first suspect. ' +
        'A motor port mismatch between the hardware map and the physical cable is the second.\n\n' +
        '**Servo jitter**: jitter with no command is a hardware problem — connector or mechanism, not software. ' +
        'Press home first. If jitter continues with the mechanism disconnected, replace the servo.\n\n' +
        '**Sensor bad data**: initialization success does not guarantee sensor data quality. ' +
        'A marginal I2C connection passes the handshake but drops data bytes during the match.\n\n' +
        '🏆 Troubleshooting Rule: follow the signal from power to communication to actuator. Never skip steps.',
    },

    // ── 3. Fill-Blanks — Design Review ────────────────────────────────────────
    {
      id:    'e10-ex-3',
      title: 'Challenge 3 — Design Review',
      kind:  'fill-blanks',
      description:
        'Your team is rebuilding the electrical system for the championship event. ' +
        'Make five design decisions. Each decision directly affects ' +
        'Reliability, Serviceability, Safety, and Competition Readiness.',
      codeTemplate:
`// ── ELECTRICAL SYSTEM DESIGN REVIEW — Championship Rebuild ───────────────
//    Robot: APEX-1 · Event: State Championship · Time: 3 days to rebuild

// ── Decision 1: Battery Placement ─────────────────────────────────────────
//   Current: Battery mounted high and rear; swap takes 90 seconds.
//   Best improvement: %%BLANK_battery%%

// ── Decision 2: Control Hub Location ─────────────────────────────────────
//   Current: Hub buried inside robot, ports facing interior frame wall.
//   Best improvement: %%BLANK_hub%%

// ── Decision 3: Cable Routing ─────────────────────────────────────────────
//   Current: All cables (power + signal) bundled in one tight run;
//   several cables cross near the drive wheels with no clearance.
//   Best improvement: %%BLANK_routing%%

// ── Decision 4: Sensor Placement ─────────────────────────────────────────
//   Current: Distance sensor mounted adjacent to Control Hub;
//   cable taut when robot navigates tight turns.
//   Best improvement: %%BLANK_sensor%%

// ── Decision 5: Service Access ────────────────────────────────────────────
//   Current: Battery swap requires removing 2 bolts; hub ports face inward.
//   Best improvement: %%BLANK_service%%

// ── Design Score Summary ──────────────────────────────────────────────────
//   Reliability:           [ calculated from decisions above ]
//   Serviceability:        [ calculated from decisions above ]
//   Safety:                [ calculated from decisions above ]
//   Competition Readiness: [ calculated from decisions above ]`,
      blanks: {
        battery: {
          options: [
            'Remount the battery low and centered with a quick-release latch — low center of mass improves driving stability; centered placement balances weight distribution; a quick-release latch reduces swap time from 90 seconds to under 20 seconds, which is the competition standard for back-to-back matches in a 3-minute pit window',
            'Keep the high rear position but add a faster strap — the high rear position is the best location for battery longevity because heat rises away from the battery; the 90-second swap time is only a problem if the battery is frequently depleted, which proper battery rotation management prevents',
            'Mount the battery externally on a side panel — exterior mounting is always faster to access than interior mounting; the side position makes the voltage indicator LED visible to the drive coach during the match and allows the battery to be swapped without reaching over other components',
          ],
          correct:
            'Remount the battery low and centered with a quick-release latch — low center of mass improves driving stability; centered placement balances weight distribution; a quick-release latch reduces swap time from 90 seconds to under 20 seconds, which is the competition standard for back-to-back matches in a 3-minute pit window',
        },
        hub: {
          options: [
            'Remount on an accessible side panel with all ports facing outward and all 4 screws installed — outward-facing ports allow every connector to be inspected and re-seated without disassembly; the LED is visible for pre-match status checks; 4 screws prevent the hub from shifting under match-level impacts',
            'Keep the interior position but rotate the hub so the LED faces outward — LED visibility is the most important accessibility factor for the Control Hub; connector access is less critical because cables rarely need attention during a competition day once they are confirmed at setup',
            'Move the hub to the top of the robot with ports facing upward — top-mounted hubs have the best Wi-Fi signal path to the Driver Hub because there is no metal frame between the antenna and the Driver Station; upward-facing ports allow cables to drop in naturally without requiring horizontal routing',
          ],
          correct:
            'Remount on an accessible side panel with all ports facing outward and all 4 screws installed — outward-facing ports allow every connector to be inspected and re-seated without disassembly; the LED is visible for pre-match status checks; 4 screws prevent the hub from shifting under match-level impacts',
        },
        routing: {
          options: [
            'Separate power cables from signal cables and reroute all cables away from the drive wheels — high-current motor cables generate EMI that corrupts I2C sensor signals when bundled with signal cables; cables near drive wheels will be cut through in one or two matches; both problems must be fixed for the championship robot',
            'Keep the single bundle but add a cable sleeve — a braided cable sleeve protects the bundle from the drive wheels and also reduces EMI coupling between power and signal cables; a sleeved bundle is cleaner, lighter, and easier to route than separate runs',
            'Replace all existing cables with shielded cables — shielded cables block EMI from power cables affecting signal cables without requiring physical separation; shielded cables eliminate both the EMI and wheel-clearance problems in a single upgrade',
          ],
          correct:
            'Separate power cables from signal cables and reroute all cables away from the drive wheels — high-current motor cables generate EMI that corrupts I2C sensor signals when bundled with signal cables; cables near drive wheels will be cut through in one or two matches; both problems must be fixed for the championship robot',
        },
        sensor: {
          options: [
            'Relocate the sensor to its correct functional position and add a service loop with strain-relief zip tie at the port — a distance sensor must be positioned where it can detect the intended target; a taut cable develops internal fatigue at the tension point and eventually fails intermittently; the service loop absorbs the cable movement as the robot turns without pulling the connector',
            'Keep the current position but extend the cable with a connector splice — a spliced cable eliminates the taut section without requiring the sensor to be relocated; cable splices are faster to implement than repositioning the sensor and its mounting hardware',
            'Add a cable anchor point 3 inches from the sensor port to prevent the cable from pulling taut — an anchor near the port limits how far the cable can move and prevents the taut section from reaching the connector; this fix requires no cable replacement and takes under 2 minutes to implement',
          ],
          correct:
            'Relocate the sensor to its correct functional position and add a service loop with strain-relief zip tie at the port — a distance sensor must be positioned where it can detect the intended target; a taut cable develops internal fatigue at the tension point and eventually fails intermittently; the service loop absorbs the cable movement as the robot turns without pulling the connector',
        },
        service: {
          options: [
            'Install a quick-release battery latch and remount the Control Hub with ports facing outward — a bolt-removal battery swap cannot be performed in a 3-minute pit window; outward-facing hub ports allow connector inspection in seconds rather than minutes; both fixes together bring the robot to championship-level serviceability',
            'Replace the 2 bolts with hand-tightened thumb screws — thumb screws allow tool-free battery access and reduce swap time significantly; the Control Hub can remain in its current position because the ports are rarely accessed after the initial setup is confirmed',
            'Add a dedicated service hatch in the robot frame above the battery and hub — a hatch provides direct top-down access to both components without any fastener removal; top-access service is faster than side-access for most pit technicians because no robot tilting is required',
          ],
          correct:
            'Install a quick-release battery latch and remount the Control Hub with ports facing outward — a bolt-removal battery swap cannot be performed in a 3-minute pit window; outward-facing hub ports allow connector inspection in seconds rather than minutes; both fixes together bring the robot to championship-level serviceability',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 600 },
        { kind: 'forward', duration: 700 },
        { kind: 'idle',    duration: 600 },
      ],
      hint:
        'Battery high + slow swap → low, centered, quick-release latch. ' +
        'Hub buried, ports inward → accessible panel, ports out, all 4 screws. ' +
        'Bundled cables near wheels → separate power/signal + reroute away from wheels. ' +
        'Sensor in wrong spot, cable taut → relocate to functional position + service loop. ' +
        'Bolt removal + inward ports → quick-release latch + outward ports.',
      explanation:
        'The five decisions address the most common electrical system weaknesses on FTC robots after a first event:\n\n' +
        '**Battery position + swap speed**: reliability and serviceability both depend on swap speed. ' +
        '90 seconds is too long for back-to-back matches. The low, centered, quick-release mount solves both.\n\n' +
        '**Control Hub accessibility**: inaccessible ports turn a 10-second fix into a 5-minute teardown. ' +
        '4 screws prevent hub movement under impact.\n\n' +
        '**Cable routing — two problems**: EMI interference from power-signal bundling causes random sensor failures. ' +
        'Cables near wheels fail mechanically. Both must be corrected for championship reliability.\n\n' +
        '**Sensor placement**: functional position is the primary requirement. A service loop is the follow-on fix. ' +
        'A taut cable that causes intermittent failures is harder to diagnose than any other electrical problem.\n\n' +
        '**Service access**: the championship robot must be serviceable in 3 minutes by any team member, not just the person who built it.\n\n' +
        '🏆 Championship Standard: all five scores at maximum means the robot is ready to compete in elimination rounds.',
    },

    // ── 4. Read-Only — Match Readiness ────────────────────────────────────────
    {
      id:    'e10-ex-4',
      title: 'Challenge 4 — Match Readiness',
      kind:  'read-only',
      description:
        'The robot is queued for its elimination match in 8 minutes. ' +
        'Complete the final electrical readiness check. ' +
        'Every step must pass before the robot enters the field.',
      code:
`// ── ELIMINATION MATCH — ELECTRICAL READINESS CHECK ───────────────────────
//    Robot: SPARK-7 · Queued: Elimination Match 3 · Time remaining: 8 min

// ── Battery Check ─────────────────────────────────────────────────────────
//   Battery voltage: 12.8V  ✅  (threshold: ≥ 12.5V)
//   Battery strap: cinched, no lateral movement  ✅
//   XT30 connector: clicked home on both ends, tug confirmed  ✅
//   Result: Battery — PASS

// ── Wiring Inspection ─────────────────────────────────────────────────────
//   Cable routing: all cables zip-tied, no cables near wheels or gears  ✅
//   Motor cables: all four XT30s clicked home, tug confirmed  ✅
//   Servo cables: all 3-pin connectors seated, service loops intact  ✅
//   Sensor cables: I2C cables seated, strain-relief zip ties in place  ✅
//   Insulation: no exposed conductors found  ✅
//
//   Problem found: right-arm servo 3-pin slightly unseated — jitter observed
//   Fix applied:   pressed home → jitter resolved  🔧
//   Result: Wiring Inspection — PASS (1 problem found and corrected)

// ── Control Hub ───────────────────────────────────────────────────────────
//   All 4 mounting screws confirmed  ✅
//   LED: solid blue — Driver Hub connected  ✅
//   Driver Hub: connected to SPARK-7 network  ✅
//   OpMode list: loads without errors  ✅
//   Result: Control Hub — PASS

// ── Motor Test ────────────────────────────────────────────────────────────
//   All 4 drive motors: respond to gamepad input, no unusual sounds  ✅
//   Result: Motor test — PASS

// ── Servo Test ────────────────────────────────────────────────────────────
//   Arm servo: full range, holds position  ✅
//   Claw servo: full range, holds position  ✅
//   Result: Servo test — PASS

// ── Sensor Verification ───────────────────────────────────────────────────
//   Distance sensor: returning 28 cm (plausible for pit table)  ✅
//   Color sensor: returning valid color data  ✅
//   IMU: heading = 0°, not frozen  ✅
//   Result: Sensor verification — PASS

// ── Driver Test ───────────────────────────────────────────────────────────
//   Forward / reverse / turning: smooth, responsive  ✅
//   Arm and claw: full range under driver control  ✅
//   Autonomous init: all sensors detected, no errors  ✅
//   Result: Driver test — PASS

// ── Elimination Match Readiness Report ───────────────────────────────────
//   Problems Found:          1  (loose servo connector)
//   Problems Corrected:      1
//   Problems Remaining:      0
//
//   Electrical Readiness:    ████████████  100%
//   Problems Found:          1 (caught and corrected)
//   Competition Ready:       YES — SPARK-7 cleared for elimination field entry

// Press Continue to begin the Final Certification Exam.`,
      highlightLines: [17],
    },

    // ── 5. Read-Only — Final Certification Exam Intro ─────────────────────────
    {
      id:    'e10-ex-5',
      title: '⭐ Final Certification Exam',
      kind:  'read-only',
      description:
        'You have completed all four challenges. The final certification exam covers ' +
        'everything from E1 to E9: electrical safety, power flow, the Control Hub, ' +
        'motors, servos, sensors, wiring, battery management, troubleshooting, ' +
        'inspections, and electrical system design. ' +
        '15 questions. You need 12/15 (80%) to earn the Electrical Academy Certificate. ' +
        'You may retake the exam if you score below 80%. Good luck, Engineer.',
      code:
`// ── ELECTRICAL ACADEMY FINAL EXAM ────────────────────────────────────────
//    Covering: E1–E9 — The Complete Electrical Track

// Topics:
//   E1 · Electrical Safety       — Power flow, safe procedures, battery handling
//   E2 · Control System          — Control Hub, Driver Hub, OpMode, hardware map
//   E3 · Motors & Servos         — DC motors, servos, ports, connections
//   E4 · Sensors                 — Distance, color, IMU, touch, encoders
//   E5 · Wiring                  — Cable management, zip ties, strain relief
//   E6 · Battery Management      — Voltage, charging, power distribution
//   E7 · Troubleshooting         — Systematic diagnosis, pit crew process
//   E8 · Inspection              — Pre-match checklist, pass/fail criteria
//   E9 · System Design           — Component placement, trade-offs, reliability

// Exam format:
//   15 multiple-choice questions
//   Passing score: 12 / 15  (80%)
//   Unlimited retakes — highest score saved
//   Time limit: none

// Certificate awarded on passing: 🏆 Electrical Academy Certificate
// Badge awarded on passing:       ⚡ Master Electrical Engineer

// Press Continue when ready.`,
      highlightLines: [18],
    },

  ],

  // ── Final Certification Exam — 15 Questions ──────────────────────────────────
  quiz: [
    // ── E1: Electrical Safety ────────────────────────────────────────────────
    {
      question:
        'What is the correct order for powering down an FTC robot safely at the end of a match or practice session?',
      choices: [
        'Turn off the robot using the main power switch first, then disconnect the battery — this sequence ensures the Control Hub and all actuators stop receiving power before the high-current XT30 connector is handled, reducing the risk of sparking or accidental motor activation during disconnection',
        'Disconnect the battery first, then turn off the power switch — removing the battery before switching off ensures no current flows through the power switch during shutdown, which extends the switch\'s service life',
        'Turn off the Driver Hub first, then the power switch, then disconnect the battery — cutting communication before power ensures the Control Hub can complete a clean shutdown sequence before losing power',
        'The order does not matter as long as both the switch and battery are off before any maintenance is performed on the robot',
      ],
      correctIndex: 0,
      explanation:
        'The safe power-down sequence for an FTC robot is: power switch off first, then disconnect the battery. ' +
        'Turning off the switch first stops all command signals to motors and servos, preventing unexpected movement. ' +
        'Disconnecting the battery while the switch is on can cause a brief spark at the XT30 connector as current is interrupted. ' +
        'The switch-first sequence is the same discipline used in industrial electrical work: interrupt the circuit at the control device, then at the power source.',
    },
    // ── E1: Electrical Safety ────────────────────────────────────────────────
    {
      question:
        'An FTC battery feels warm to the touch after a match. What is the correct action?',
      choices: [
        'Set it aside to cool before charging — a warm battery that is placed immediately on a charger accumulates additional heat from the charging process; the combination can stress the cells and shorten battery life; wait for the battery to return to room temperature, then charge',
        'Charge it immediately — the charging process cools the battery by reversing the chemical reaction that produced heat during discharge; immediate charging after use actually extends battery life by preventing cell sulfation in a discharged state',
        'Discard the battery — any heat production indicates internal damage; a battery that warms during normal use has exceeded its rated cycle count and is no longer safe for FTC competition',
        'Submerge the battery in cold water for 5 minutes to accelerate cooling — rapid cooling is safe for NiMH and LiPo battery chemistries and does not affect cell performance or capacity',
      ],
      correctIndex: 0,
      explanation:
        'A warm battery after a match is normal — current flowing through internal resistance generates heat. ' +
        'The correct response is to let it cool before charging. ' +
        'Charging a warm battery adds more heat from the charging current. ' +
        'Repeated charge-while-hot cycles degrade cell capacity faster than normal use alone. ' +
        'Wait until the battery is at room temperature, then charge. ' +
        'Never submerge batteries in water — this causes short circuits and chemical reactions that can be dangerous.',
    },
    // ── E2: Control System ───────────────────────────────────────────────────
    {
      question:
        'What does the REV Control Hub\'s LED color indicate during normal operation after connecting to the Driver Hub?',
      choices: [
        'Solid blue — the Control Hub is powered on and has successfully established a Wi-Fi connection with the Driver Hub; this is the normal operating state that indicates the robot is ready to load an OpMode',
        'Solid green — the Control Hub has completed its startup sequence and is ready to receive commands from the Driver Hub; green indicates a fully operational state',
        'Flashing yellow — the Control Hub is searching for the Driver Hub; this is the expected color during the connection phase and should change to solid once connected',
        'Solid red — the Control Hub is in active match mode; red indicates the robot is running an OpMode and consuming motor power',
      ],
      correctIndex: 0,
      explanation:
        'The REV Control Hub LED provides status at a glance during pre-match inspection. ' +
        'Solid blue means the hub is powered on and connected to the Driver Hub — this is the target state before every match. ' +
        'Other colors or flashing patterns indicate startup, no connection, or error states. ' +
        'Knowing what solid blue looks like lets you confirm the robot is ready in one second during the pre-match checklist. ' +
        'If the LED is not solid blue when the robot is powered on and the Driver Hub is connected, investigate before proceeding.',
    },
    // ── E2: Control System ───────────────────────────────────────────────────
    {
      question:
        'What is the hardware map in an FTC OpMode and why does it matter for electrical connections?',
      choices: [
        'The hardware map is the list of named devices (motors, servos, sensors) declared in the OpMode that must match the physical port assignments on the Control Hub — if a motor is declared as "leftDrive" and configured to port 0, but the cable is plugged into port 1, the motor will not respond even though the cable is properly seated',
        'The hardware map is an automatic scan that detects all connected devices and assigns them default names — it does not need to match any physical port because the Control Hub detects which port each device is on automatically',
        'The hardware map is a software file stored on the Driver Hub that maps gamepad buttons to robot actions — it must be updated whenever the team changes their driver control scheme between matches',
        'The hardware map is the wiring diagram for the robot stored in the FTC Robot Controller app — it shows where each cable is physically connected but does not affect OpMode behavior',
      ],
      correctIndex: 0,
      explanation:
        'The hardware map is the critical link between software and hardware. ' +
        'It declares each device with a name and a port number. The OpMode uses the name; the Control Hub uses the port number. ' +
        'If the name is correct but the port is wrong (or the cable is in the wrong port), the device will not respond. ' +
        'This is the most common cause of a motor or sensor that works in isolation but not in the OpMode. ' +
        'Always verify: port in hardware map = port with cable connected.',
    },
    // ── E3: Motors & Servos ──────────────────────────────────────────────────
    {
      question:
        'What is the key electrical difference between a DC motor port and a servo port on the REV Control Hub?',
      choices: [
        'Motor ports deliver 12V at up to several amps for high-power DC motors; servo ports deliver a regulated 5V at limited current for position-controlled servos — connecting a servo to a motor port provides 12V to a 5V device and will destroy the servo\'s internal electronics',
        'Motor ports use a 2-pin JST connector for DC power; servo ports use a 3-pin connector that carries power, ground, and a PWM signal — the connector type prevents accidental cross-connection because a 2-pin connector cannot physically fit a 3-pin port',
        'Motor ports and servo ports deliver the same voltage but motor ports provide higher current capacity — a servo connected to a motor port will receive the same 5V but can draw more current, which overcharges the servo\'s internal capacitor and reduces its lifespan',
        'There is no electrical difference between motor ports and servo ports on the REV Control Hub — the difference is only in software configuration; any device can be connected to any port as long as the OpMode declares it with the correct device class',
      ],
      correctIndex: 0,
      explanation:
        'This is one of the most dangerous wiring mistakes in FTC. ' +
        'Motor ports and servo ports use physically compatible 3-pin connectors, so a servo can be plugged into a motor port without force. ' +
        'But motor ports deliver 12V — a servo rated for 5V receives 2.4× its design voltage. ' +
        'The result is immediate damage to the servo\'s internal motor driver and control electronics. ' +
        'Always check the port type label before connecting any device to the Control Hub.',
    },
    // ── E4: Sensors ──────────────────────────────────────────────────────────
    {
      question:
        'An FTC robot\'s distance sensor initializes correctly but returns the same maximum reading regardless of what is placed in front of it. What is the most likely cause?',
      choices: [
        'The sensor is not aimed at the target surface — a distance sensor that initializes without error but always reads maximum is not detecting anything in its detection cone; verify the sensor faces the correct surface and is within its rated detection range, then re-test',
        'The sensor has failed internally — a sensor that passes initialization but returns bad data has an electronic fault; initialization success does not guarantee sensor accuracy; replace the sensor with a spare and re-run the test',
        'The OpMode is reading the wrong sensor variable — the code is reading a different sensor object that is not pointed at any surface; debug the OpMode to ensure the correct sensor reference is used in the distance reading method',
        'The I2C bus is overloaded — too many I2C devices on the same port cause sensor data corruption; reduce the number of I2C devices on the port by moving some to the Expansion Hub',
      ],
      correctIndex: 0,
      explanation:
        'A distance sensor that returns maximum readings consistently is most likely not detecting any surface. ' +
        'This happens when the sensor is mounted facing away from the target, aimed at a surface outside its detection range, ' +
        'or blocked by a robot structure that prevents the sensor from reaching the target. ' +
        'Initialization success only confirms the sensor is present on the I2C bus — it does not confirm the sensor can see a surface. ' +
        'The first check is always physical: is the sensor aimed correctly and within detection range?',
    },
    // ── E5: Wiring ───────────────────────────────────────────────────────────
    {
      question:
        'Why should zip ties be placed every 4–6 inches along cable runs on an FTC robot rather than every 12 inches or more?',
      choices: [
        'More frequent zip ties reduce the length of unsecured cable between attachment points, preventing the cable from shifting into rotating or moving parts during match-level vibration and acceleration; a cable secured every 4–6 inches has no span long enough to swing into a wheel or gear under any driving condition',
        'The 4–6 inch standard is a cosmetic convention — more frequent zip ties make the robot look professional and organized; functionally, any spacing that prevents the cable from completely detaching from the frame is adequate for competition',
        'FTC inspection rules require a zip tie every 4–6 inches on all exposed cables — a robot that does not meet this standard will fail the mandatory electronics inspection and cannot compete until all cables are re-secured to specification',
        'More frequent zip ties reduce cable impedance by improving the cable\'s ground path through the zip ties\' conductive coating — lower impedance reduces EMI from motor cables affecting adjacent sensor cables',
      ],
      correctIndex: 0,
      explanation:
        'The 4–6 inch zip tie spacing standard exists to prevent unsecured cable spans from swinging into mechanical hazards. ' +
        'A cable secured every 12 inches has a 6-inch free span on each side of the tie that can whip under vibration. ' +
        'A 6-inch free span can reach a drive wheel, a gear, or a belt and be cut through in seconds. ' +
        'At 4–6 inch spacing, the maximum free span is 2–3 inches — not enough to reach any mechanical hazard on a well-designed robot. ' +
        'Consistent spacing also makes the cable run inspectable at a glance.',
    },
    // ── E6: Battery Management ───────────────────────────────────────────────
    {
      question:
        'At what battery voltage should an FTC team swap to a fresh battery before a match, and why?',
      choices: [
        'Below 12.3V — motor torque and speed degrade noticeably below this threshold; autonomous routines that were tuned at full voltage will perform differently at reduced voltage; swapping at 12.3V or above ensures the robot delivers consistent performance from the first second of the match',
        'Below 11.0V — the REV Control Hub\'s minimum operating voltage is 9V, so a battery above 11.0V still has significant capacity remaining; swapping earlier wastes usable battery capacity that could be used for additional practice runs',
        'Below 12.8V — competition batteries should always be swapped when they drop below 12.8V to ensure the robot performs at its absolute best; the 0.5V difference between 12.3V and 12.8V represents approximately 20% of the battery\'s usable capacity',
        'The voltage does not matter as long as the Driver Station does not show a low battery warning — the FTC Driver Station\'s built-in battery monitor displays a warning at the correct threshold for swapping; teams should rely on this alert rather than manually checking voltage',
      ],
      correctIndex: 0,
      explanation:
        'The 12.3V threshold is the practical competition standard. ' +
        'FTC batteries (NiMH, typically 12V nominal) produce noticeably less motor torque and top speed below 12.3V ' +
        'because motor speed is proportional to voltage. ' +
        'Autonomous routines tuned at 12.8V may undershoot targets at 12.1V. ' +
        'The Control Hub will keep running below 12.3V — the limit is not hardware survival, it is performance consistency. ' +
        'Elite teams track voltage before every match and swap proactively rather than waiting for a symptom.',
    },
    // ── E7: Troubleshooting ──────────────────────────────────────────────────
    {
      question:
        'What is the correct first step in a systematic FTC electrical troubleshooting sequence?',
      choices: [
        'Verify power — confirm the battery is charged and connected, the power switch is on, and the Control Hub LED is showing normal status before investigating any specific component; every electrical problem in the system ultimately depends on power delivery, so confirming the power source eliminates the most fundamental failure mode first',
        'Replace the most recently changed component — the most recent change is the most likely cause of a new problem; reverting the last modification resolves most competition-day electrical issues without requiring a full system diagnosis',
        'Check the software — most apparent electrical failures are actually software configuration errors in the OpMode hardware map; reviewing the hardware map before opening the robot saves time because physical inspection is slower than code review',
        'Test each actuator individually — systematically testing motors, then servos, then sensors in isolation identifies the failing component faster than any other approach because each isolation test either confirms or eliminates a specific device',
      ],
      correctIndex: 0,
      explanation:
        'Systematic troubleshooting always begins at the power source. ' +
        'A robot that won\'t move, won\'t communicate, or has sensor failures may be experiencing a power delivery problem at the battery, connector, or fuse level. ' +
        'If power is confirmed first, subsequent tests are meaningful. ' +
        'If power is assumed and the team investigates motors first, they may spend 10 minutes testing motors that work perfectly but have no power to demonstrate it. ' +
        'The sequence: power → communication → actuators → sensors → software. Follow this order every time.',
    },
    // ── E7: Troubleshooting ──────────────────────────────────────────────────
    {
      question:
        'A robot that worked perfectly in the last match now has a motor that does not respond. No code changes were made between matches. What is the most likely cause?',
      choices: [
        'A connector that was borderline-seated vibrated loose during the match — cables that pass a static tug test at setup can lose contact under repeated match-level vibration; the XT30 or 3-pin connector may have partially unseated; press the motor cable home at both ends, tug to confirm, and re-test before the next match',
        'The motor has burned out from overuse — motors that work in one match and fail in the next have exceeded their service life; replace the motor before the next match regardless of whether a loose connection is found',
        'A software change was pushed automatically by the FTC Robot Controller app between matches — the FTC app sometimes auto-updates OpMode code between matches; review the recent OpMode history and revert any automatic changes',
        'The Control Hub motor port has failed — port failures are the most common hardware failure in REV Control Hubs under competition use; move the motor cable to a different port and update the hardware map before the next match',
      ],
      correctIndex: 0,
      explanation:
        'Between matches, the most common cause of a newly non-functional motor is a connector that vibrated loose. ' +
        'The robot was handled, driven, and bumped between the last match and the current inspection. ' +
        'A connector that was borderline-seated — seated enough to pass a static tug test — can lose contact from this handling. ' +
        'The fix is always the same: press home at both ends, tug test, re-confirm. ' +
        'Motor burn-out does not typically happen suddenly between matches without a prior sign (overheating, unusual sound). ' +
        'Port failures are possible but rare — check the cable first.',
    },
    // ── E8: Inspection ───────────────────────────────────────────────────────
    {
      question:
        'A robot passed a full electrical inspection at the end of yesterday\'s practice session. No repairs or changes were made overnight. Should the team run another full inspection before today\'s first match?',
      choices: [
        'Yes — an inspection certifies the robot\'s state at the moment it is performed; overnight, cables shift from transport and handling, connectors loosen from vibration, and battery voltage drops from self-discharge; a previous inspection result does not apply to the current state of the robot',
        'No — a passing inspection with no subsequent changes means the robot is in the same state as when it passed; running a second identical inspection wastes time that could be used for driver practice or strategy review',
        'Only a partial inspection is needed — check the battery voltage and XT30 connector, then skip the rest; the wiring, sensors, and motors were confirmed the day before and do not need re-inspection after a static overnight period',
        'Only inspect if a problem is observed — the inspection should be triggered by a symptom, not performed on a schedule; symptom-triggered inspection is more efficient and catches real problems instead of looking for problems that do not exist',
      ],
      correctIndex: 0,
      explanation:
        'A passing inspection certifies the state of the robot at the time of inspection — not 12 or 18 hours later. ' +
        'Between sessions: the robot was transported (connectors shift), other team members may have adjusted mechanisms (cables moved), ' +
        'the battery self-discharged overnight (voltage dropped), and the robot sat in an environment with temperature changes (connectors relax). ' +
        'The most reliable FTC teams run the full checklist before every competition day regardless of the prior result. ' +
        '"We passed yesterday" is not a substitute for confirming the robot is ready today.',
    },
    // ── E8: Inspection ───────────────────────────────────────────────────────
    {
      question:
        'During pre-match inspection, you discover a cable routed through the path of the robot\'s intake roller. There are 4 minutes until the match. What is the correct action?',
      choices: [
        'Fix it now — reroute the cable away from the roller and re-secure with a zip tie before field entry; a cable in the path of a rotating intake will be cut through within the first minute of the match, causing the connected device to fail; 4 minutes is enough time to reroute and confirm the fix',
        'Leave it and compete — 4 minutes is not enough time to safely reroute a cable; the roller may not contact the cable during this particular match; proceed to the field and repair the routing in the pit after the match',
        'Wrap the cable crossing with electrical tape to protect it through the match, then reroute it in the pit afterward — tape provides sufficient protection against a rolling intake for a single 2.5-minute match',
        'Turn off the intake for this match to prevent cable damage — disabling the intake in software ensures the roller does not spin and the cable is not cut; partial functionality is better than a mid-match cable failure',
      ],
      correctIndex: 0,
      explanation:
        'A cable in the path of a rotating part is a guaranteed failure during the match — not a risk, a certainty. ' +
        'An intake roller running at competition speed can cut through cable insulation in under a minute. ' +
        '4 minutes is enough time to reroute one cable. Pull it clear of the roller\'s working zone, ' +
        'add a zip tie to hold it in place, and confirm the roller spins without contact. ' +
        'Competing with a known cable-over-roller problem and hoping for the best is not an acceptable decision. ' +
        'Fix it before the match — always.',
    },
    // ── E9: Electrical System Design ─────────────────────────────────────────
    {
      question:
        'Why should power cables (motor) and signal cables (sensor/servo) be routed separately on an FTC robot?',
      choices: [
        'High-current motor cables generate electromagnetic interference (EMI) that can corrupt I2C sensor data — intermittent sensor read errors that appear random during high-speed driving are often caused by motor cable EMI coupling into adjacent sensor cables; routing power and signal cables separately eliminates this interference source',
        'Power cables carry 12V and signal cables carry 3.3V or 5V — if the cables contact each other, the higher voltage travels along the signal cable and damages the sensor\'s electronics; physical separation prevents voltage transfer between cable types',
        'FTC inspection rules require separate routing of power and signal cables as a safety regulation — robots that bundle power and signal cables together fail the mandatory electronics inspection and cannot compete',
        'Bundling power and signal cables causes them to heat up together, which softens the insulation and causes the cables to bond — separated cables can be individually replaced without cutting adjacent cables loose',
      ],
      correctIndex: 0,
      explanation:
        'Motor cables carrying high current generate magnetic fields that induce noise voltages on adjacent conductors. ' +
        'I2C sensor communication uses small voltage differences to represent data bits — these signals are easily corrupted by nearby EMI. ' +
        'The symptom is intermittent sensor read errors that appear random because they correlate with motor current, ' +
        'which changes with driving speed and acceleration. ' +
        'Teams that experience "random" sensor failures that cannot be reproduced on the pit table should audit their cable routing for power-signal proximity. ' +
        '1–2 inches of physical separation between power and signal cables eliminates most EMI coupling.',
    },
    // ── E9: Electrical System Design ─────────────────────────────────────────
    {
      question:
        'An FTC team mounts their Control Hub inside the robot with all connector ports facing the interior frame wall. What is the practical problem with this placement?',
      choices: [
        'Every connector inspection or re-seating requires reaching past other components with no line of sight — a 10-second connector fix becomes a 5-minute partial disassembly; in a 3-minute pit window, an inaccessible hub port can cause the team to miss their next match',
        'The interior placement blocks the Control Hub\'s internal Wi-Fi antenna with the surrounding metal frame — the Faraday cage effect reduces signal range and causes frequent Driver Hub disconnections during matches when the robot is more than 10 feet from the Driver Station',
        'Inward-facing ports cause the connector cables to bend at a 180-degree angle as they exit the hub and enter the robot interior — sustained 180-degree bends exceed the minimum bend radius for FTC cables and cause conductor fatigue within the first competition day',
        'The interior placement makes the Control Hub inaccessible for firmware updates between matches — firmware updates are required before every competition day and can only be installed when the USB port is physically accessible without tools',
      ],
      correctIndex: 0,
      explanation:
        'The primary problem with an interior-mounted, inward-facing Control Hub is service speed. ' +
        'Competition pit windows are typically 3 minutes. A connector that needs to be re-seated takes 10 seconds when it is accessible — ' +
        'and 5 minutes when it requires removing panels, reaching past components, and working blind. ' +
        'The hub\'s LED also becomes invisible, preventing the one-glance status check during pre-match inspection. ' +
        'Correct placement: accessible side panel, ports outward, LED visible, all four mounting screws. ' +
        'This is a design decision that directly determines how quickly problems can be found and fixed at competition.',
    },
    // ── E1-E9: Comprehensive ─────────────────────────────────────────────────
    {
      question:
        'Which statement best describes electrical excellence in FTC robotics?',
      choices: [
        'Electrical excellence is building a robot whose electrical system is reliable through an entire competition day — combining safe wiring practices, correct component connections, systematic inspection, fast troubleshooting, and smart system design so the robot performs consistently from match 1 through the elimination rounds',
        'Electrical excellence is using the highest-quality components available — premium connectors, shielded cables, and industrial-grade sensors ensure reliability regardless of how the wiring is routed or how the components are mounted',
        'Electrical excellence is minimizing the number of electrical components on the robot — fewer components means fewer failure points; a robot with the minimum number of motors, servos, and sensors will always outperform a robot with more complex electrical systems',
        'Electrical excellence is achieving a perfect score in the official FTC electronics inspection — once the robot passes inspection, the electrical system is certified as reliable for the remainder of the tournament without further checks',
      ],
      correctIndex: 0,
      explanation:
        'FTC competition rewards electrical consistency across a full day of matches. ' +
        'A robot whose connector fails in match 3 loses all the points from that match and risks missing match 4 during the repair. ' +
        'Electrical excellence requires all five capabilities working together:\n\n' +
        '**Safe wiring**: no exposed conductors, no cables near moving parts.\n' +
        '**Correct connections**: right port type, correct hardware map, tug-tested connectors.\n' +
        '**Systematic inspection**: full checklist before every match day, not just when something looks wrong.\n' +
        '**Fast troubleshooting**: power → communication → actuators; first step is always power.\n' +
        '**Smart design**: accessible components, separated cable paths, service loops, quick-release battery.\n\n' +
        'A robot that has all five is built to compete — not just to pass inspection.',
    },
  ],
};
