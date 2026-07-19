import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-041 — "Electrical Reliability & Inspection" (E8) ──────────────────
// Electrical Academy lesson 8 — pre-match inspection, hidden problem detection,
// checklist ordering, and match-day reliability decisions.
// 100 XP · Electrical Inspector badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_E8: StudioLesson = {
  missionId:  'MSN-041',
  title:      'Electrical Reliability & Inspection',
  subtitle:
    'Learn how experienced FTC teams inspect their robot\'s electrical system before every match — ' +
    'and how small issues found in the pit prevent big failures on the field.',
  xp:            100,
  badge:         'e8-electrical-inspector',
  badgeEmoji:    '🔎',
  badgeLabel:    'Electrical Inspector',
  passThreshold: 4,

  completionMessage:
    'Outstanding work, Inspector. You now know how to perform a complete FTC pre-match electrical inspection. ' +
    'You can identify pass and fail conditions, spot hidden wiring problems, follow the correct inspection checklist, ' +
    'and make the right reliability decisions under match pressure. ' +
    'The best FTC teams inspect their robot before every single match — not just when something looks wrong. ' +
    'Consistency and reliability win competitions.',

  exercises: [

    // ── 1. Fill-Blanks — Pass or Fail Inspection ─────────────────────────
    {
      id:    'e8-ex-1',
      title: 'Activity 1 — Pass or Fail Inspection',
      kind:  'fill-blanks',
      description:
        'Five robots arrive for pre-match electrical inspection. ' +
        'For each setup, decide whether the robot passes or needs repair — ' +
        'and identify the exact reason for your verdict.',
      codeTemplate:
`// ── PRE-MATCH ELECTRICAL INSPECTION — Field Inspector Report ─────────────
//    Five robots. Five setups. Pass or flag for repair?

// ── Robot 1: Battery Connector ────────────────────────────────────────────
//   The XT30 battery connector wiggles slightly when pulled — it is seated
//   but not clicked fully home. The battery reads 12.8V.
//   Verdict: %%BLANK_loose_bat%%

// ── Robot 2: Cable Management ─────────────────────────────────────────────
//   All motor and sensor cables are secured with zip ties every 4-6 inches,
//   routed away from moving parts, with consistent slack at connectors.
//   No exposed conductors. All connectors fully seated.
//   Verdict: %%BLANK_good_cables%%

// ── Robot 3: Exposed Wire ─────────────────────────────────────────────────
//   The drive motor cable has a section of insulation worn through, exposing
//   bare copper wire. The exposed section runs near the metal chassis frame.
//   Verdict: %%BLANK_exposed_wire%%

// ── Robot 4: Servo Connection ─────────────────────────────────────────────
//   The claw servo 3-pin connector is plugged into Control Hub motor port 2
//   instead of servo port 2. The arm appears limp and unresponsive.
//   Verdict: %%BLANK_wrong_port%%

// ── Robot 5: Control Hub Mounting ─────────────────────────────────────────
//   The Control Hub is attached to the robot frame with only one of its four
//   mounting screws — the other three positions are empty. The hub shifts
//   noticeably when the robot changes direction quickly.
//   Verdict: %%BLANK_loose_hub%%`,
      blanks: {
        loose_bat: {
          options: [
            '❌ Needs Repair — the XT30 connector must be pressed home until it clicks and then tugged to confirm it cannot pull free; a connector that wiggles can break contact during match impacts, cutting all power to the robot instantly; this is a critical inspection failure that must be corrected before the robot enters the field',
            '✔ Pass Inspection — a battery reading 12.8V is fully charged and the connector is close enough to seated for safe operation; the wiggle indicates normal XT30 connector tolerances and does not affect electrical contact under field conditions',
            '✔ Pass Inspection — the battery voltage is healthy and the robot has already passed software initialization; connector seating is verified automatically by the Driver Station\'s connection check, which would flag any contact problems before the match begins',
          ],
          correct:
            '❌ Needs Repair — the XT30 connector must be pressed home until it clicks and then tugged to confirm it cannot pull free; a connector that wiggles can break contact during match impacts, cutting all power to the robot instantly; this is a critical inspection failure that must be corrected before the robot enters the field',
        },
        good_cables: {
          options: [
            '✔ Pass Inspection — properly zip-tied cables secured every 4-6 inches, routed away from moving parts, with appropriate connector slack and no exposed conductors, represent correct cable management; this robot meets all electrical wiring standards and is cleared to compete',
            '❌ Needs Repair — cables must be inspected for internal conductor damage even when the outer insulation appears intact; zip ties can create pressure points that crack conductors inside the insulation; all cables should be replaced with known-good spares before the match',
            '❌ Needs Repair — connector slack indicates excess cable that has not been trimmed to the correct length; loose cable sections can catch on game elements during the match; excess cable must be removed and connectors re-crimped before the robot is cleared',
          ],
          correct:
            '✔ Pass Inspection — properly zip-tied cables secured every 4-6 inches, routed away from moving parts, with appropriate connector slack and no exposed conductors, represent correct cable management; this robot meets all electrical wiring standards and is cleared to compete',
        },
        exposed_wire: {
          options: [
            '❌ Needs Repair — exposed bare copper touching a metal chassis frame creates a short circuit that can damage the Control Hub, blow the battery fuse, or cause a fire; the cable must be replaced or the exposed section wrapped with electrical tape and rerouted before the robot is allowed to compete',
            '✔ Pass Inspection — a small section of exposed conductor is a cosmetic issue rather than an electrical hazard; as long as the wire continues to carry current normally and the robot operates correctly, no repair is required before the match',
            '✔ Pass Inspection — the drive motor cable carries low enough current that brief contact with the chassis frame will not cause a short; the robot can compete safely and the cable should be repaired during the next pit stop after the match',
          ],
          correct:
            '❌ Needs Repair — exposed bare copper touching a metal chassis frame creates a short circuit that can damage the Control Hub, blow the battery fuse, or cause a fire; the cable must be replaced or the exposed section wrapped with electrical tape and rerouted before the robot is allowed to compete',
        },
        wrong_port: {
          options: [
            '❌ Needs Repair — a servo connected to a motor port receives 12V instead of the 5V servo ports deliver; this miswiring can destroy the servo\'s internal electronics; the cable must be moved to the correct servo port and the servo inspected for heat or damage before the robot is cleared',
            '✔ Pass Inspection — the Control Hub motor ports and servo ports use the same 3-pin connector type; the port labeling is a software configuration choice, and the hardware itself delivers the same voltage regardless of label; the OpMode can be updated to declare the servo using a DcMotor mapping',
            '✔ Pass Inspection — servo ports and motor ports are interchangeable in the REV Control Hub; teams commonly use motor ports for servos when servo ports are full; the arm being limp is a software configuration issue rather than a wiring problem',
          ],
          correct:
            '❌ Needs Repair — a servo connected to a motor port receives 12V instead of the 5V servo ports deliver; this miswiring can destroy the servo\'s internal electronics; the cable must be moved to the correct servo port and the servo inspected for heat or damage before the robot is cleared',
        },
        loose_hub: {
          options: [
            '❌ Needs Repair — a Control Hub secured by only one of four mounting screws is not mechanically reliable; repeated acceleration and impact during a match can dislodge the hub, disconnecting cables and cutting all robot communication; all mounting screws must be installed before the robot is cleared',
            '✔ Pass Inspection — one mounting screw provides sufficient retention for competition use; the Control Hub is a lightweight component and does not require all four screws to remain stationary during normal robot movement',
            '✔ Pass Inspection — the Control Hub\'s rubber mounting feet provide vibration isolation that compensates for missing screws; as long as the hub does not completely detach from the robot during testing, it meets the minimum mechanical standard for competition',
          ],
          correct:
            '❌ Needs Repair — a Control Hub secured by only one of four mounting screws is not mechanically reliable; repeated acceleration and impact during a match can dislodge the hub, disconnecting cables and cutting all robot communication; all mounting screws must be installed before the robot is cleared',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Loose XT30 (no click) → always Needs Repair. ' +
        'Proper cable management with no exposed conductors → Pass. ' +
        'Exposed bare copper near a metal frame → always Needs Repair (short-circuit risk). ' +
        'Servo in a motor port (12V ≠ 5V) → always Needs Repair. ' +
        'Control Hub loose (one screw only) → Needs Repair.',
      explanation:
        'Inspection is about consistent standards, not guessing:\n\n' +
        '**Loose XT30**: a connector that wiggles has not clicked home. ' +
        'Match impacts can break contact on a partially seated XT30 and kill all robot power. ' +
        'The click is the standard — not "close enough."\n\n' +
        '**Good cable management**: zip-tied, routed away from moving parts, no exposed conductors, ' +
        'proper slack. All four conditions met = Pass. This is the target standard.\n\n' +
        '**Exposed wire**: bare copper near a metal frame = guaranteed short-circuit path. ' +
        'This is an immediate disqualification in real FTC inspection and must be fixed before competing.\n\n' +
        '**Servo in motor port**: motor ports deliver 12V; servo ports deliver 5V. ' +
        'The ports use the same 3-pin connector, making this a dangerous and easy mistake. ' +
        '12V destroys servo electronics rated for 5V.\n\n' +
        '**Loose Control Hub**: one screw cannot withstand match-level impacts. ' +
        'A dislodged hub severs all connections and ends the match instantly.\n\n' +
        '🔎 Inspector Rule: if it could fail during a match, it fails inspection now.',
    },

    // ── 2. Variable-Match — Find the Electrical Problems ─────────────────
    {
      id:    'e8-ex-2',
      title: 'Activity 2 — Find the Electrical Problems',
      kind:  'variable-match',
      description:
        'A robot has arrived in the pit with five hidden electrical issues. ' +
        'Match each problem found during inspection to the correct explanation of why it matters ' +
        'and what must be done to fix it.',
      variableMatch: {
        pairs: [
          { varId: 'vm-xt30',       varName: '🔌 Loose XT30 battery connector',         valueId: 'val-xt30'      },
          { varId: 'vm-battery',    varName: '🔋 Unsecured battery (no strap or latch)', valueId: 'val-battery'   },
          { varId: 'vm-cable-rub',  varName: '⚙️ Cable routed across a drive wheel',    valueId: 'val-cable-rub' },
          { varId: 'vm-sensor',     varName: '🔬 Sensor cable unplugged',                valueId: 'val-sensor'    },
          { varId: 'vm-insulation', varName: '⚠️ Damaged wire insulation',               valueId: 'val-insulation'},
        ],
        values: [
          {
            id: 'val-xt30',
            display:
              'Intermittent power loss — an unseated XT30 can lose contact under vibration or impact, instantly cutting all power; press the connector home on both ends until it clicks audibly, then tug firmly to confirm; this is the single most critical pre-match electrical check',
          },
          {
            id: 'val-battery',
            display:
              'Battery ejection risk — an unsecured battery slides during aggressive driving or field collisions; if the XT30 pulls free, the robot loses power mid-match; secure the battery with the battery strap or a mechanical latch and verify it cannot move before every match',
          },
          {
            id: 'val-cable-rub',
            display:
              'Cable wear and short-circuit risk — a cable resting on a spinning wheel will be cut through in one or two matches; once the insulation is breached, bare copper can contact the metal chassis and create a short; reroute the cable away from all rotating and moving parts and re-secure with zip ties',
          },
          {
            id: 'val-sensor',
            display:
              'OpMode initialization failure — an unplugged sensor cable causes the OpMode to throw a "sensor not found" error at init and prevents the robot from starting; press the cable connector home into the correct port type (I2C, digital, or analog) and verify it is fully seated before power-on',
          },
          {
            id: 'val-insulation',
            display:
              'Short-circuit and fire risk — damaged insulation exposes bare conductors that can contact the metal robot frame; the resulting short circuit can damage the Control Hub, blow the main fuse, or in extreme cases cause a thermal event; replace the cable before competing and inspect surrounding cables for similar damage',
          },
        ],
      },
      hint:
        'Loose XT30 → power loss (connector clicks, then tug to verify). ' +
        'Unsecured battery → ejection under impact (strap or latch required). ' +
        'Cable across wheel → cut through in one match (reroute away from moving parts). ' +
        'Unplugged sensor → init failure (correct port type, press home). ' +
        'Damaged insulation → short-circuit risk (replace the cable).',
      explanation:
        'Each hidden problem has a predictable consequence — that\'s what makes inspection training effective:\n\n' +
        '**Loose XT30**: the most dangerous pre-match condition. A connector that looks inserted may only be resting. ' +
        'The audible click and tug test are mandatory.\n\n' +
        '**Unsecured battery**: a battery that can slide is a battery that can disconnect. ' +
        'Competition-legal robots must have the battery mechanically retained at all times.\n\n' +
        '**Cable across a wheel**: rotating parts destroy cables in seconds. ' +
        'A drive wheel running at full speed can cut through cable insulation in under a minute. ' +
        'Route cables far from all moving parts.\n\n' +
        '**Unplugged sensor**: the OpMode cannot initialize without every declared sensor present. ' +
        'A one-second cable check prevents a full match failure at init.\n\n' +
        '**Damaged insulation**: exposed conductors on a metal robot frame are a direct short-circuit path. ' +
        'Replace — do not tape and compete.\n\n' +
        '🔎 Pit Standard: treat every hidden problem as if it will fail at the worst possible moment — because it will.',
    },

    // ── 3. Fill-Blanks — Pre-Match Inspection Checklist ──────────────────
    {
      id:    'e8-ex-3',
      title: 'Activity 3 — Pre-Match Inspection Checklist',
      kind:  'fill-blanks',
      description:
        'Arrange the pre-match electrical inspection into the correct order. ' +
        'Experienced teams follow this sequence before every match — skipping steps is how problems get missed.',
      codeTemplate:
`// ── PRE-MATCH ELECTRICAL INSPECTION CHECKLIST ─────────────────────────────
//    Complete every step before the robot enters the field.

// ── Step 1 ────────────────────────────────────────────────────────────────
//   First check before connecting anything.
//   %%BLANK_step1%%

// ── Step 2 ────────────────────────────────────────────────────────────────
//   Once the battery is confirmed good.
//   %%BLANK_step2%%

// ── Step 3 ────────────────────────────────────────────────────────────────
//   Physical inspection of all cable routing.
//   %%BLANK_step3%%

// ── Step 4 ────────────────────────────────────────────────────────────────
//   Verify the robot's computing hardware is operational.
//   %%BLANK_step4%%

// ── Step 5 ────────────────────────────────────────────────────────────────
//   Verify drivetrain actuation.
//   %%BLANK_step5%%

// ── Step 6 ────────────────────────────────────────────────────────────────
//   Verify all mechanism actuators.
//   %%BLANK_step6%%

// ── Step 7 ────────────────────────────────────────────────────────────────
//   Verify all sensing hardware.
//   %%BLANK_step7%%

// ── Step 8 ────────────────────────────────────────────────────────────────
//   Final full-system confirmation before field entry.
//   %%BLANK_step8%%`,
      blanks: {
        step1: {
          options: [
            'Check battery charge — verify the battery reads at least 12.5V on the Driver Station or voltmeter before connecting it to the robot; a low battery causes reduced motor performance from the first second of autonomous and should be swapped for a charged unit immediately',
            'Run a short driver test — power on the robot and drive it across the pit to confirm all systems are operational before performing static checks; dynamic testing reveals problems that static inspection cannot detect',
            'Inspect all wiring — begin the inspection by walking through every cable run on the robot and verifying routing, zip ties, and connector seating before connecting the battery, because a wiring problem discovered after power-on may require a full power cycle to safely address',
          ],
          correct:
            'Check battery charge — verify the battery reads at least 12.5V on the Driver Station or voltmeter before connecting it to the robot; a low battery causes reduced motor performance from the first second of autonomous and should be swapped for a charged unit immediately',
        },
        step2: {
          options: [
            'Verify battery connector — press the XT30 battery connector home on both the battery and Control Hub sides until it clicks audibly, then tug firmly to confirm it cannot pull free; this is the single most important mechanical check on the robot before every match',
            'Test motors — power on the robot and verify each drive motor responds to gamepad input before performing any static connector checks; motor response confirms the Control Hub is functioning and the battery is delivering adequate voltage',
            'Check Control Hub status — power on the robot and verify the Control Hub LED shows a solid blue color confirming it has connected to the Driver Hub before checking the battery connector, since the connection status confirms the battery and hub are both operating correctly',
          ],
          correct:
            'Verify battery connector — press the XT30 battery connector home on both the battery and Control Hub sides until it clicks audibly, then tug firmly to confirm it cannot pull free; this is the single most important mechanical check on the robot before every match',
        },
        step3: {
          options: [
            'Inspect all wiring — walk every cable run on the robot; verify zip ties are present every 4-6 inches; confirm all cables are routed away from wheels, gears, and other moving parts; check for any damaged insulation or exposed conductors; press every motor and sensor connector home and tug to confirm seating',
            'Test servos — power on the robot and command each servo through its full range of motion; servo response confirms both the mechanical linkage and the electrical connection are intact; physical wiring inspection is less reliable than a functional test',
            'Verify sensors — initialize the OpMode and confirm every sensor is detected without errors before performing physical wiring checks; a clean initialization confirms all cables are seated correctly without requiring manual connector inspection',
          ],
          correct:
            'Inspect all wiring — walk every cable run on the robot; verify zip ties are present every 4-6 inches; confirm all cables are routed away from wheels, gears, and other moving parts; check for any damaged insulation or exposed conductors; press every motor and sensor connector home and tug to confirm seating',
        },
        step4: {
          options: [
            'Check Control Hub status — power on the robot and verify the Control Hub LED indicates a successful Driver Hub connection; confirm the Driver Hub is connected to the correct robot Wi-Fi network; verify the OpMode list loads without errors on the Driver Station',
            'Run a short driver test — drive the robot in a small circle at the pit station to confirm all drive motors, servos, and sensors respond correctly to gamepad input before checking any static hardware status',
            'Verify sensors — initialize the selected OpMode and confirm every sensor listed in the hardware map is detected; a clean sensor initialization confirms the Control Hub is operational and all I2C connections are intact',
          ],
          correct:
            'Check Control Hub status — power on the robot and verify the Control Hub LED indicates a successful Driver Hub connection; confirm the Driver Hub is connected to the correct robot Wi-Fi network; verify the OpMode list loads without errors on the Driver Station',
        },
        step5: {
          options: [
            'Test motors — select the TeleOp OpMode and verify each drive motor responds to gamepad input; test forward, reverse, and turning; listen for unusual sounds from any motor that might indicate a mechanical or electrical fault',
            'Test servos — command each mechanism servo through its full range of motion and verify it holds position; servo testing before motor testing catches power delivery problems that affect mechanisms before they affect the drivetrain',
            'Verify sensors — run the OpMode initialization and confirm every sensor reports valid data; sensor verification before motor testing ensures the autonomous program will initialize correctly when the match begins',
          ],
          correct:
            'Test motors — select the TeleOp OpMode and verify each drive motor responds to gamepad input; test forward, reverse, and turning; listen for unusual sounds from any motor that might indicate a mechanical or electrical fault',
        },
        step6: {
          options: [
            'Test servos — command each mechanism servo through its full designed range of motion and verify it reaches the target position and holds it; check that no servo jitters, stalls, or feels unusually stiff, which could indicate a loose connector or overloaded mechanism',
            'Verify sensors — initialize the autonomous OpMode and confirm all sensors return valid readings; sensor verification before servo testing ensures the autonomous routine that depends on sensor feedback will initialize without errors',
            'Run a short driver test — perform a complete driver test covering all mechanisms before testing servos individually; full-system testing identifies interaction problems between motors, servos, and sensors that individual component tests cannot detect',
          ],
          correct:
            'Test servos — command each mechanism servo through its full designed range of motion and verify it reaches the target position and holds it; check that no servo jitters, stalls, or feels unusually stiff, which could indicate a loose connector or overloaded mechanism',
        },
        step7: {
          options: [
            'Verify sensors — initialize the selected OpMode and confirm every sensor reports valid data: distance sensor returns a plausible reading, color sensor detects the test surface, IMU reports heading and is not stuck at zero; sensor verification before the driver test catches initialization failures while there is still time to fix them',
            'Run a short driver test — perform the driver test before sensor verification because real-world robot movement is the only reliable way to confirm sensor readings are accurate; static sensor tests in the pit do not reflect field conditions',
            'Check Control Hub status — verify the LED status and Driver Hub connection after testing motors and servos because high motor current draw can affect the Control Hub\'s Wi-Fi signal strength; a connection check here confirms the hub is still stable after load testing',
          ],
          correct:
            'Verify sensors — initialize the selected OpMode and confirm every sensor reports valid data: distance sensor returns a plausible reading, color sensor detects the test surface, IMU reports heading and is not stuck at zero; sensor verification before the driver test catches initialization failures while there is still time to fix them',
        },
        step8: {
          options: [
            'Run a short driver test — with all static checks complete and all individual components verified, run the robot through a brief driving sequence covering forward, reverse, turning, and all mechanisms; this final dynamic test confirms that all electrical systems work together under load before the robot enters the field',
            'Inspect all wiring — perform a final wiring walkthrough after all functional tests to catch any cables that may have been disturbed during motor and servo testing; this second visual inspection catches problems that a single pre-test inspection might have missed',
            'Check battery charge — take a final voltage reading after all functional tests to confirm the battery has not dropped below the competition threshold; if the voltage has fallen below 12.3V from testing, swap for a fresh battery before field entry',
          ],
          correct:
            'Run a short driver test — with all static checks complete and all individual components verified, run the robot through a brief driving sequence covering forward, reverse, turning, and all mechanisms; this final dynamic test confirms that all electrical systems work together under load before the robot enters the field',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 600 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 600 },
      ],
      hint:
        'Step 1: Battery charge (before anything else). ' +
        'Step 2: Battery connector (click + tug). ' +
        'Step 3: Inspect all wiring (routing, zip ties, connectors). ' +
        'Step 4: Control Hub status (LED + Driver Hub connected). ' +
        'Step 5: Test motors (drive response). ' +
        'Step 6: Test servos (range of motion, no jitter). ' +
        'Step 7: Verify sensors (init, valid readings). ' +
        'Step 8: Short driver test (full-system confirmation).',
      explanation:
        'Why this order?\n\n' +
        '**Battery charge first**: a low battery makes every other test meaningless — motors will be slow and results misleading.\n\n' +
        '**Battery connector second**: a loose XT30 can cut power at any point during the tests that follow.\n\n' +
        '**Wiring inspection third**: physical checks are done before power-on tests because damaged insulation or miswired connectors are safer to correct before the system is live.\n\n' +
        '**Control Hub fourth**: confirms the computing and communication layer is functional before commanding any actuators.\n\n' +
        '**Motors fifth, servos sixth**: test actuators in order of impact — drive motors are mission-critical; mechanisms come next.\n\n' +
        '**Sensors seventh**: sensor init failures can be caught and corrected while there is still time before field entry.\n\n' +
        '**Driver test last**: the full-system dynamic test confirms everything works together under realistic load.\n\n' +
        '🔎 Competition Fact: teams that run this checklist before every match consistently experience fewer mid-match electrical failures than teams that only inspect when something looks wrong.',
    },

    // ── 4. Fill-Blanks — Reliability Decisions ───────────────────────────
    {
      id:    'e8-ex-4',
      title: 'Activity 4 — Reliability Decisions',
      kind:  'fill-blanks',
      description:
        'Four match-day situations require an immediate reliability decision. ' +
        'For each scenario, choose the action that gives your team the best chance of competing successfully.',
      codeTemplate:
`// ── MATCH-DAY RELIABILITY DECISIONS ──────────────────────────────────────
//    Four situations. Four calls to make.

// ── Situation 1: Partially Charged Battery ────────────────────────────────
//   The voltmeter reads 12.1V. Your team's last match is in 8 minutes.
//   Your only spare battery is on the charger and currently reads 12.6V.
//   Decision: %%BLANK_low_voltage%%

// ── Situation 2: Loose Motor Cable Feeling ────────────────────────────────
//   During the pre-match check, the right-front motor XT30 cable feels
//   slightly loose when tugged — it does not pull free but has more
//   play than the other motor cables.
//   Decision: %%BLANK_loose_motor%%

// ── Situation 3: Sensor That Occasionally Disconnects ─────────────────────
//   The distance sensor has worked in 11 of the last 12 matches.
//   In one match it disconnected mid-autonomous. You cannot reproduce
//   the problem on the pit table.
//   Decision: %%BLANK_intermittent%%

// ── Situation 4: Robot Passed Yesterday — No Inspection Today ─────────────
//   Your robot passed a full electrical inspection at last night's practice.
//   No repairs were made. It is 30 minutes before today's first match.
//   Decision: %%BLANK_no_check%%`,
      blanks: {
        low_voltage: {
          options: [
            'Swap immediately to the spare battery at 12.6V — 12.1V after use is too low for reliable match performance; motor speed and torque degrade noticeably below 12.3V from the start of autonomous; 12.6V is competition-ready and the 8 minutes available is enough time to swap, verify the connector, and stage the robot for field entry',
            'Compete with the 12.1V battery — it is within the Control Hub\'s operating range of 9-15V and the match duration is only 2.5 minutes; the performance difference between 12.1V and 12.6V is negligible over a single match, and removing the spare battery from the charger now will prevent it from reaching full charge for subsequent matches',
            'Connect the 12.1V battery to the charger alongside the spare and wait — charging both batteries in parallel for 8 minutes will bring both above 12.5V; running the match with two partially charged batteries back-to-back is safer than running with one depleted battery',
          ],
          correct:
            'Swap immediately to the spare battery at 12.6V — 12.1V after use is too low for reliable match performance; motor speed and torque degrade noticeably below 12.3V from the start of autonomous; 12.6V is competition-ready and the 8 minutes available is enough time to swap, verify the connector, and stage the robot for field entry',
        },
        loose_motor: {
          options: [
            'Press the XT30 connector home firmly on both ends, tug to confirm it cannot pull free, and add a zip tie or cable clip around the cable near the port for mechanical retention — a connector with more play than its neighbors has not fully engaged the locking feature; it will work in the pit but may pull free under match-level vibration and impacts',
            'Leave the cable as-is — a motor cable that does not pull free under a static tug test is mechanically secure; the variation in connector feel between cables is a normal manufacturing tolerance in XT30 connectors and does not indicate a reliability risk under competition conditions',
            'Replace the entire motor cable with a spare — a connector that feels different from the others has internal damage to the locking tab that a simple press will not fix; replacing the cable with a known-good spare is the only reliable solution and takes less than 2 minutes',
          ],
          correct:
            'Press the XT30 connector home firmly on both ends, tug to confirm it cannot pull free, and add a zip tie or cable clip around the cable near the port for mechanical retention — a connector with more play than its neighbors has not fully engaged the locking feature; it will work in the pit but may pull free under match-level vibration and impacts',
        },
        intermittent: {
          options: [
            'Inspect the sensor cable and connector before the next match — an intermittent failure that cannot be reproduced on the pit table is almost always caused by a cable or connector that loses contact under specific vibration or robot movement; press the I2C cable fully home, add a zip tie near the connector for strain relief, and route the cable away from any flex points; intermittent problems always get worse under competition conditions',
            'Compete without making any changes — an 11-of-12 match reliability rate is acceptable for competition; the one failure may have been caused by an unusual field event rather than an electrical problem; making changes to a system that is mostly working introduces the risk of causing a new problem with the repair',
            'Disable the distance sensor in the OpMode for the remainder of the tournament — a sensor that fails intermittently will eventually fail permanently; removing the sensor from the autonomous routine now prevents a mid-match init failure and allows the team to compete consistently without sensor-dependent scoring',
          ],
          correct:
            'Inspect the sensor cable and connector before the next match — an intermittent failure that cannot be reproduced on the pit table is almost always caused by a cable or connector that loses contact under specific vibration or robot movement; press the I2C cable fully home, add a zip tie near the connector for strain relief, and route the cable away from any flex points; intermittent problems always get worse under competition conditions',
        },
        no_check: {
          options: [
            'Run the full pre-match inspection checklist now — an electrical inspection from the previous day does not account for what happened overnight; cables can shift, connectors can loosen, and battery voltage drops even without any intentional changes; every new competition day begins with a fresh full inspection regardless of the prior day\'s results',
            'Skip the inspection — the robot passed a full inspection last night and no repairs were made; running another inspection 30 minutes before the first match introduces the risk of disturbing cables or connectors that are currently in good condition; trust the previous inspection result',
            'Run only a quick battery and connector check — a full inspection is unnecessary since the robot has not been modified since yesterday\'s passing inspection; check only the battery voltage and the XT30 connector, then stage the robot for field entry to maximize the time available for driver warm-up',
          ],
          correct:
            'Run the full pre-match inspection checklist now — an electrical inspection from the previous day does not account for what happened overnight; cables can shift, connectors can loosen, and battery voltage drops even without any intentional changes; every new competition day begins with a fresh full inspection regardless of the prior day\'s results',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 500 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 500 },
      ],
      hint:
        'Low voltage (12.1V) → swap to the charged spare; do not compete on a depleted battery. ' +
        'Loose-feeling motor cable → press home and add mechanical retention now. ' +
        'Intermittent sensor → always investigate before the next match; intermittent becomes permanent under pressure. ' +
        'No inspection today → always run the full checklist; last night\'s pass does not cover today.',
      explanation:
        'Reliability decisions under time pressure:\n\n' +
        '**Low voltage**: 12.1V is below the 12.3V threshold where motor torque becomes noticeably reduced. ' +
        'Swapping takes 30 seconds and ensures full performance from the first second of autonomous.\n\n' +
        '**Loose connector feel**: a connector that feels different from its neighbors has not fully engaged its locking geometry. ' +
        'It passes a static tug test because static force is not the same as match-level vibration. ' +
        'Press home + zip tie = 30-second fix.\n\n' +
        '**Intermittent sensor**: intermittent electrical faults under vibration are the hardest to diagnose because they disappear on the pit table. ' +
        'They are almost always connector-related. An 11-of-12 success rate means the next match may be the failure. ' +
        'Improve the connection before competing.\n\n' +
        '**No inspection today**: even without any intentional changes, robots experience cable movement, connector seating changes, and battery voltage decay between sessions. ' +
        'Experienced teams run the full inspection every competition day — no exceptions.\n\n' +
        '🔎 Competition Mindset: reliability is built by treating every inspection as if the last match is playing right now.',
    },

    // ── 5. Read-Only — Mission Challenge ─────────────────────────────────
    {
      id:    'e8-ex-5',
      title: '⭐ Mission Challenge — Electrical Inspection',
      kind:  'read-only',
      description:
        'You have completed all four activities. Now apply everything in the Mission Challenge. ' +
        'The robot is entering inspection in five minutes. ' +
        'Work through the complete electrical inspection and confirm the robot is competition-ready.',
      code:
`// ── ELECTRICAL INSPECTION — Competition Readiness Report ─────────────────
//    Inspector: YOU · Robot: SPARK-12 · Time to field entry: 5 minutes

// ── Step 1: Battery Check ─────────────────────────────────────────────────
//   Battery voltage: 12.7V  ✅
//   Battery strap: secured  ✅
//   Battery connector: pressed home, tug confirmed — no movement  ✅
//   Result: Battery system — PASS

// ── Step 2: Wiring Inspection ─────────────────────────────────────────────
//   Cable routing: all cables zip-tied every 4-6 inches  ✅
//   Moving part clearance: no cables near wheels, gears, or belts  ✅
//   Insulation: no exposed conductors found  ✅
//   Problem found: left-front motor XT30 not fully seated → pressed home  🔧
//   All connectors: seated and tug-confirmed  ✅
//   Result: Wiring inspection — PASS (1 problem found and corrected)

// ── Step 3: Control Hub Status ────────────────────────────────────────────
//   Control Hub mounting: all 4 screws confirmed  ✅
//   Control Hub LED: solid blue — Driver Hub connected  ✅
//   Driver Hub: connected to SPARK-12 network  ✅
//   OpMode list: loads without errors  ✅
//   Result: Control Hub — PASS

// ── Step 4: Motor Test ────────────────────────────────────────────────────
//   Front-left motor: responds, no unusual sound  ✅
//   Front-right motor: responds, no unusual sound  ✅
//   Rear-left motor: responds, no unusual sound  ✅
//   Rear-right motor: responds, no unusual sound  ✅
//   Result: Motor test — PASS

// ── Step 5: Servo Test ────────────────────────────────────────────────────
//   Claw servo: full range, holds position, no jitter  ✅
//   Arm servo: full range, holds position, no jitter  ✅
//   Problem found: wrist servo 3-pin not fully seated — jitter observed
//                  → pressed home → jitter resolved  🔧
//   Result: Servo test — PASS (1 problem found and corrected)

// ── Step 6: Sensor Verification ───────────────────────────────────────────
//   Distance sensor: detected, reading 24 cm (plausible)  ✅
//   Color sensor: detected, returning valid color data  ✅
//   IMU: detected, heading = 0°, not frozen  ✅
//   Result: Sensor verification — PASS

// ── Step 7: Driver Test ───────────────────────────────────────────────────
//   Forward / reverse: smooth, full speed  ✅
//   Turning: responsive, no motor lag  ✅
//   Claw and arm: full range confirmed under driver control  ✅
//   Autonomous init: all sensors detected, no init errors  ✅
//   Result: Driver test — PASS

// ── Electrical Inspection Score ───────────────────────────────────────────
//   Problems Found:        2  (loose motor XT30 + loose servo 3-pin)
//   Problems Missed:       0
//   Problems Corrected:    2
//   Competition Readiness: 100% — SPARK-12 cleared for field entry

// Press Continue to begin the Knowledge Check Quiz.`,
      highlightLines: [19],
    },

  ],

  // ── Knowledge Check Quiz — 5 Questions ────────────────────────────────────
  quiz: [
    {
      question:
        'During a pre-match inspection, you tug the XT30 battery connector and it wiggles slightly but does not pull free. What is the correct action?',
      choices: [
        'Press the XT30 connector home on both ends until it clicks audibly, then tug again to confirm it cannot move — a connector that wiggles has not engaged its locking geometry and can lose contact under match-level vibration; the click is the standard, not "does not pull free under static force"',
        'Leave the connector as-is — a connector that resists a static tug test is mechanically secure; the wiggle is within normal XT30 manufacturing tolerance and does not represent a reliability risk during competition',
        'Replace the battery cable with a spare — a connector that wiggles has internal damage to its locking tab that pressing home cannot fix; only replacing the cable with a known-good spare ensures the connection will hold throughout the match',
        'Add electrical tape around the connector joint — tape provides mechanical retention that supplements the connector\'s locking feature; wrapped properly, the tape prevents the wiggle without requiring the cable to be replaced before the match',
      ],
      correctIndex: 0,
      explanation:
        'The XT30 connector has an internal locking geometry that produces an audible click when fully engaged. ' +
        'A connector that wiggles has not reached the locked position. ' +
        '"Does not pull free under static force" is not the same as "will not pull free under match-level vibration and impacts." ' +
        'Press home until the click is felt and heard, then tug firmly. ' +
        'If it still wiggles after pressing — replace the cable. ' +
        'The click test is the standard.',
    },
    {
      question:
        'An FTC robot\'s drive cable is routed across the back of a rear wheel and is secured with a zip tie 2 inches from the wheel. What is the risk and the correct fix?',
      choices: [
        'The spinning wheel will cut through the cable insulation within one or two matches, exposing bare conductors that can short against the metal chassis; reroute the cable completely away from the wheel and re-secure with zip ties at least 2 inches clear of any rotating or moving part',
        'The zip tie provides adequate mechanical separation — a cable held 2 inches from the wheel cannot contact the wheel surface during normal operation; the current routing is acceptable and no change is needed before the match',
        'The risk is cable slack getting caught on a game element — the fix is to shorten the cable so it has zero slack and cannot shift toward the wheel; cutting the cable to the correct length is the primary reliability improvement needed',
        'The routing is acceptable as long as the cable insulation is undamaged before the match — cable routing near wheels is common in FTC robots because the control hub is often mounted near the drivetrain; a visual inspection before each match is sufficient to monitor for wear',
      ],
      correctIndex: 0,
      explanation:
        'A spinning wheel is one of the most destructive forces for cables on an FTC robot. ' +
        'A cable resting on or near a wheel does not stay safely separated under robot movement — ' +
        'it gets pulled in and cut. A zip tie 2 inches from the wheel does not protect against the cable shifting during aggressive driving. ' +
        'The correct standard: route cables completely away from all rotating and moving parts, ' +
        'with enough clearance that no realistic robot movement can bring the cable into contact with the wheel. ' +
        'One match is enough to cut through cable insulation.',
    },
    {
      question:
        'Why should a team run a full electrical inspection at the start of every competition day, even when no repairs were made since the previous day\'s passing inspection?',
      choices: [
        'Because cables can shift, connectors can loosen, and battery voltage decreases between competition sessions — even without intentional changes, the robot\'s electrical state changes between sessions; a previous passing inspection only certifies the state at the time of inspection, not 12 or 18 hours later',
        'Because FTC rules require a new inspection at the start of every competition day — any robot that was not re-inspected that day is disqualified from competition regardless of the previous day\'s passing result',
        'Because battery voltage is the only thing that changes overnight and the inspection is only needed to verify battery charge — a partial inspection covering only voltage and connector seating is sufficient if no repairs were made since the previous inspection',
        'Because inspection results expire after 6 hours and must be renewed — the FTC Head Referee tracks inspection timestamps and flags any robot whose inspection has not been renewed within the competition day\'s 6-hour validity window',
      ],
      correctIndex: 0,
      explanation:
        'Electrical inspections expire because the robot\'s state changes even without intentional modifications. ' +
        'Between competition sessions: cables shift from transport or handling; ' +
        'connectors that were borderline-seated can loosen from vibration; ' +
        'battery voltage drops from self-discharge; ' +
        'components may have been accidentally bumped. ' +
        'The inspection certifies the state at the moment it is performed — not 18 hours later. ' +
        'Elite FTC teams run the full checklist before every competition day regardless of the prior inspection result.',
    },
    {
      question:
        'A sensor that worked in 11 of the last 12 matches disconnected during one autonomous period. You cannot reproduce the failure on the pit table. What should you do before the next match?',
      choices: [
        'Inspect the sensor cable connector — press the I2C cable fully home into the correct port, add a zip tie near the connector for strain relief, and route the cable away from flex points; an intermittent failure that cannot be reproduced statically is almost always a connector that loses contact under specific vibration or robot movement during the match',
        'Compete without changes — a 91.7% reliability rate is acceptable for competition use; the one failure may have been caused by an unusual field event; making changes to a working system introduces new failure risk greater than the original intermittent problem',
        'Remove the sensor from the OpMode configuration — a sensor that has disconnected once will disconnect again; removing the sensor dependency prevents an init failure and allows the team to compete consistently; sensor-based autonomous scoring is lower priority than a reliable start',
        'Replace the sensor with a spare — a sensor that disconnects intermittently has internal damage that connector inspection cannot fix; replacing the sensor module is the only way to guarantee reliability in subsequent matches',
      ],
      correctIndex: 0,
      explanation:
        'Intermittent failures that cannot be reproduced in the pit are the hardest to diagnose — and the most dangerous. ' +
        'They almost always disappear on the pit table because the robot is stationary and not subject to match-level vibration, acceleration, and impact. ' +
        'Under competition conditions, the same connector that passes a static tug test can lose contact when the robot makes a sharp turn. ' +
        'The fix: press fully home, add strain relief zip tie, check the routing. ' +
        'An intermittent problem that is not addressed always gets worse — it will not fix itself.',
    },
    {
      question:
        'What is the correct order for the pre-match electrical inspection checklist?',
      choices: [
        'Battery charge → battery connector → wiring inspection → Control Hub status → motors → servos → sensors → driver test',
        'Driver test → sensors → servos → motors → Control Hub status → wiring inspection → battery connector → battery charge',
        'Wiring inspection → battery charge → battery connector → motors → servos → sensors → Control Hub status → driver test',
        'Control Hub status → battery charge → battery connector → sensors → motors → servos → wiring inspection → driver test',
      ],
      correctIndex: 0,
      explanation:
        'The inspection order is designed so that each step builds on the previous one:\n' +
        '1. Battery charge — confirm adequate voltage before anything else.\n' +
        '2. Battery connector — confirm power delivery is reliable.\n' +
        '3. Wiring — physical inspection while the system is at rest.\n' +
        '4. Control Hub — confirm computing and communication.\n' +
        '5-6. Motors then servos — actuator tests in order of match criticality.\n' +
        '7. Sensors — confirm sensing before the dynamic test.\n' +
        '8. Driver test — full-system dynamic confirmation.\n\n' +
        'Starting with a driver test before static checks risks discovering a problem mid-test with no time to trace it. ' +
        'Following the correct order means every component is individually verified before the system is tested together.',
    },
  ],
};
