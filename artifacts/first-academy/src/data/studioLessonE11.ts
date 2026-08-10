import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-065 — "Multimeter & Electrical Testing" (E11) ────────────────────────
// Electrical Academy lesson 11 — using a multimeter for FTC troubleshooting:
// voltage measurement, continuity testing, resistance measurement, reading
// interpretation, and the SYMPTOM→MEASURE→INTERPRET→ISOLATE→REPAIR→TEST workflow.
// 100 XP · Multimeter Technician badge · ~20-25 min · pass threshold 4/5

export const STUDIO_LESSON_E11: StudioLesson = {
  missionId:  'MSN-065',
  title:      'Multimeter & Electrical Testing',
  subtitle:   'Learn to use a multimeter to find faults in your FTC robot\'s electrical system.',
  xp:         100,
  badge:      'e11-multimeter-technician',
  badgeEmoji: '🔌',
  badgeLabel: 'Multimeter Technician',
  passThreshold: 4,

  completionMessage:
    'You can now use a multimeter to test your FTC robot\'s electrical system. ' +
    'Voltage at the battery tells you how much power is available. ' +
    'Voltage at the motor tells you how much actually arrives. ' +
    'A large gap between the two means resistance is hiding in the wiring or connectors. ' +
    'Continuity finds open circuits — broken wires and failed crimps. ' +
    'Resistance measures how bad a connection has become. ' +
    'Always follow the workflow: Symptom → Measure → Interpret → Isolate → Repair → Test again. ' +
    'You are ready for the next Electrical Academy lesson.',

  exercises: [

    // ── 1. Read-Only — What a Multimeter Is ───────────────────────────────────
    {
      id:    'e11-ex-1',
      title: 'What a Multimeter Is',
      kind:  'read-only',
      description:
        'A multimeter is the most useful diagnostic tool in the FTC pit. ' +
        'It can measure voltage, test continuity, and measure resistance — ' +
        'the three tests that find almost every electrical fault on an FTC robot. ' +
        'Read through the overview before using the simulated multimeter in the next exercise.',
      code:
`// ── MULTIMETER BASICS ─────────────────────────────────────────────
//
//   A multimeter has two probes:
//     RED   (+) — positive probe
//     BLACK (−) — negative probe / common
//
//   And three primary modes relevant to FTC:
//
//   [1] VOLTAGE MODE  (V with ~~ or —)
//       Measures electrical potential difference.
//       Use: check battery charge, motor terminal voltage,
//            and voltage drop across connections.
//       How: touch probes across the two points you want to measure.
//            Robot can be powered ON.
//
//   [2] CONTINUITY MODE  (speaker/diode symbol)
//       Tests whether current can flow between two points.
//       A BEEP = connected (low resistance path exists).
//       Silence / OL = open circuit (broken wire or failed crimp).
//       How: touch probes to each end of the cable or connection.
//            Robot MUST be powered OFF.
//
//   [3] RESISTANCE MODE  (Ω)
//       Measures how many Ohms of resistance exist.
//       Good crimp: < 0.1 Ω
//       Suspect connector: 0.5 – 2 Ω
//       Failed connector: > 5 Ω or OL
//       Robot MUST be powered OFF.
//
//
// ── FTC SAFETY RULES WHEN TESTING ────────────────────────────────
//
//   ✅ Voltage tests: robot can be powered on, but be careful
//      not to short the probes across a battery terminal.
//
//   ✅ Continuity / resistance tests: ALWAYS power off first.
//      Live voltage on the probes in Ω mode can damage the meter.
//
//   ✅ Never measure 120 VAC mains voltage with an FTC multimeter —
//      use only on the 12 V DC robot system.
//
//   ✅ If the display shows OL (overload) in voltage mode, the
//      voltage is higher than the selected range — switch ranges.`,
      highlightLines: [6, 7, 15, 16, 24, 25, 34, 35, 36, 37],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'Three modes: voltage (powered on, probes across two points), ' +
        'continuity (powered off, beep = connected), ' +
        'resistance (powered off, Ohms reading). ' +
        'Critical safety rule: always power off before testing continuity or resistance — ' +
        'live voltage in Ω mode can destroy the meter. ' +
        'For FTC, you will use these three modes for 95% of all electrical troubleshooting.',
    },

    // ── 2. Variable-Box ⭐ — Simulated Multimeter ─────────────────────────────
    {
      id:    'e11-ex-2',
      title: '⭐ Simulated Multimeter',
      kind:  'variable-box',
      description:
        'A robot drive motor stopped running. The battery is plugged in and the PDH is on. ' +
        'Use the simulated multimeter below to probe five test points in the circuit ' +
        'and interpret each reading to find the fault.',
      code:
`// ── CIRCUIT UNDER TEST ────────────────────────────────────────────
//
//   [Battery] ──[PDH]──[Cable A]──[Connector X]──[Cable B]──[Motor]
//
//   Robot is showing a drive motor fault.
//   You have a multimeter and both probes.
//   Select a test point below to see the multimeter reading.`,
      variableBox: {
        variables: [
          { id: 'mode',           name: 'mode',           value: '— select a test →' },
          { id: 'reading',        name: 'display',        value: '—'                 },
          { id: 'expected',       name: 'healthyRange',   value: '—'                 },
          { id: 'interpretation', name: 'interpretation', value: '—'                 },
          { id: 'next_action',    name: 'nextAction',     value: '—'                 },
        ],
        actions: [
          {
            label:   'Test 1 — Voltage at battery terminals',
            updates: {
              mode:           { op: 'set', value: 'DC Voltage (V——)  |  Probes: + to red terminal, − to black' },
              reading:        { op: 'set', value: '13.2 V'                                                      },
              expected:       { op: 'set', value: '12.5 – 14.0 V  (healthy charged FTC battery)'              },
              interpretation: { op: 'set', value: '✅  Battery is fully charged — not the source of the fault' },
              next_action:    { op: 'set', value: 'Battery is fine. Check voltage further down the circuit.'   },
            },
            explanation:
              '13.2 V is a healthy fully charged battery reading. ' +
              'If this read below 11 V under no load, the battery would be the suspect. ' +
              'Since it reads 13.2 V, the battery is ruled out. ' +
              'The fault is somewhere between the battery and the motor. ' +
              'Next: probe the motor terminal voltage.',
          },
          {
            label:   'Test 2 — Voltage at motor terminals (motor side)',
            updates: {
              mode:           { op: 'set', value: 'DC Voltage (V——)  |  Probes: across motor power wires'     },
              reading:        { op: 'set', value: '9.1 V'                                                      },
              expected:       { op: 'set', value: '~12 V  (close to battery voltage with motor at rest)'      },
              interpretation: { op: 'set', value: '❌  Only 9.1 V at motor — 4.1 V dropped somewhere in circuit' },
              next_action:    { op: 'set', value: 'Large voltage drop detected. Suspect Connector X or Cable B.' },
            },
            explanation:
              'The battery is 13.2 V but the motor only sees 9.1 V — a 4.1 V drop. ' +
              'By Ohm\'s Law: V_drop = I × R_bad. A 4 V drop at normal motor current means a very high resistance somewhere. ' +
              'This is far too large to be healthy wiring (which should drop < 0.2 V). ' +
              'Something between the PDH and the motor has very high resistance — likely a failed connector or damaged wire.',
          },
          {
            label:   'Test 3 — Continuity across Cable A (PDH to Connector X)',
            updates: {
              mode:           { op: 'set', value: 'Continuity  |  Power OFF  |  Probes: each end of Cable A' },
              reading:        { op: 'set', value: '🔊 BEEP  — 0.03 Ω'                                        },
              expected:       { op: 'set', value: 'Beep with low resistance (< 0.5 Ω)  =  cable is intact'   },
              interpretation: { op: 'set', value: '✅  Cable A is continuous — not broken'                   },
              next_action:    { op: 'set', value: 'Cable A ruled out. Test Connector X resistance next.'     },
            },
            explanation:
              'A beep in continuity mode means current can flow — the wire is not broken. ' +
              '0.03 Ω is a healthy, low resistance for a short power cable. ' +
              'Cable A is not the fault. ' +
              'Remember: power must be OFF for continuity and resistance tests.',
          },
          {
            label:   'Test 4 — Resistance of Connector X crimp',
            updates: {
              mode:           { op: 'set', value: 'Resistance (Ω)  |  Power OFF  |  Probes: across connector X pins' },
              reading:        { op: 'set', value: '3.8 Ω'                                                             },
              expected:       { op: 'set', value: '< 0.1 Ω  (good crimp)  |  > 1 Ω = suspect  |  > 5 Ω = failed'   },
              interpretation: { op: 'set', value: '❌  3.8 Ω — Connector X is severely degraded, causing voltage drop' },
              next_action:    { op: 'set', value: 'FAULT FOUND. Replace or re-crimp Connector X.'                   },
            },
            explanation:
              '3.8 Ω is nearly 40× worse than a good crimp should be. ' +
              'At 2 A of motor current: V_drop = I × R = 2 × 3.8 = 7.6 V — more than half the battery voltage wasted as heat in the connector. ' +
              'This connector is the cause of the motor fault. ' +
              'Replace the crimped terminals, re-make the connector, and re-test.',
          },
          {
            label:   'Test 5 — Continuity across a suspected broken wire in Cable B',
            updates: {
              mode:           { op: 'set', value: 'Continuity  |  Power OFF  |  Probes: each end of Cable B'     },
              reading:        { op: 'set', value: 'OL  — no beep  (open circuit)'                                 },
              expected:       { op: 'set', value: 'Beep = wire intact  |  OL = open / broken'                   },
              interpretation: { op: 'set', value: '❌  Cable B is open — wire is broken internally'              },
              next_action:    { op: 'set', value: 'SECOND FAULT. Replace Cable B. Multiple faults can coexist.' },
            },
            explanation:
              'OL (overload/out-of-limit) in continuity mode means no current path exists — the wire is open. ' +
              'A wire can look fine externally but have an internal break from stress fracture, sharp bend, or overtightened cable tie. ' +
              'This robot has two faults: the bad Connector X AND a broken Cable B. ' +
              'Fix one fault, then re-test — never assume there is only one problem per circuit.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Work through all five test points in order. ' +
        'Notice how each reading either rules out a component or identifies it as the fault. ' +
        'The goal is to isolate the fault by eliminating healthy components one at a time.',
      explanation:
        'The five-test sequence revealed two faults: Connector X (3.8 Ω — bad crimp) and Cable B (OL — broken wire). ' +
        'Strategy: start at the power source, work toward the load, rule out each component with a measurement. ' +
        'A large voltage drop (Test 2) told you where to look. ' +
        'Resistance (Test 4) confirmed the connector. ' +
        'Continuity (Test 5) found a second fault that would have been missed without complete testing.',
    },

    // ── 3. Fill-Blanks — Interpreting Multimeter Readings ─────────────────────
    {
      id:    'e11-ex-3',
      title: 'Interpreting Multimeter Readings',
      kind:  'fill-blanks',
      description:
        'A multimeter reading is only useful if you know what it means. ' +
        'Complete each interpretation below using what you know about voltage, resistance, and continuity.',
      codeTemplate:
`// ── READING INTERPRETATION PRACTICE ──────────────────────────────
//
// Reading A: Voltage across a motor connector = 0.8 V
//   (battery is 12 V, motor should see ~12 V)
//   This 0.8 V drop means: %%BLANK_a%%
//
// Reading B: Resistance of a motor wire = OL (overload)
//   (Ω mode, probes at each end of the wire)
//   OL in resistance mode means: %%BLANK_b%%
//
// Reading C: Continuity test on an encoder cable = BEEP (0.04 Ω)
//   (probes at each end of the signal wire)
//   This reading means: %%BLANK_c%%
//
// Reading D: Battery voltage under heavy drive load = 10.2 V
//   (battery read 13.1 V at rest before the match)
//   This 10.2 V reading means: %%BLANK_d%%
//
// Reading E: Resistance between the two pins of a connector = 0.006 Ω
//   (this connector should have two separate pins)
//   This near-zero resistance between separate pins means: %%BLANK_e%%`,
      blanks: {
        a: {
          options: [
            'A bad connector or corroded contact in that connection is dropping 0.8 V — significant resistance that is robbing power from the motor',
            'The motor is drawing 0.8 A of current, which is within the normal range for a drive motor',
            'The battery is 0.8 V below full charge — recharge before the next match',
            'The motor winding resistance is too high — the motor needs to be replaced',
          ],
          correct: 'A bad connector or corroded contact in that connection is dropping 0.8 V — significant resistance that is robbing power from the motor',
        },
        b: {
          options: [
            'The wire is open (broken) — no current can flow between the two probe points',
            'The resistance is too high to display and the meter is damaged — replace the multimeter',
            'The wire has a short circuit — the two ends are touching each other',
            'The battery voltage is interfering with the resistance reading — power off and retry',
          ],
          correct: 'The wire is open (broken) — no current can flow between the two probe points',
        },
        c: {
          options: [
            'The encoder wire is intact and continuous — current can flow end to end with very low resistance',
            'The encoder is sending a signal — the sensor is working correctly',
            'The encoder has a short circuit — the signal wire is touching the ground wire',
            'The encoder cable is too long — 0.04 Ω resistance exceeds the sensor specification',
          ],
          correct: 'The encoder wire is intact and continuous — current can flow end to end with very low resistance',
        },
        d: {
          options: [
            'Battery voltage is sagging under load — heavy current draw during the match has depleted the battery; swap before the next match',
            'A motor connector has failed — the 2.9 V drop is across a single bad crimp',
            'The REV Control Hub is throttling voltage output to protect the electronics',
            'This is normal — all FTC batteries read 10.2 V under load regardless of charge state',
          ],
          correct: 'Battery voltage is sagging under load — heavy current draw during the match has depleted the battery; swap before the next match',
        },
        e: {
          options: [
            'The two connector pins are shorted together — something is bridging them; this will cause a direct short circuit when powered',
            'The connector has extremely low resistance and is in perfect working condition',
            'The multimeter probes are not making contact — reposition and retry',
            '0.006 Ω is normal for a connector — all connectors measure near-zero between their pins',
          ],
          correct: 'The two connector pins are shorted together — something is bridging them; this will cause a direct short circuit when powered',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'OL always means open — no path for current. ' +
        'A voltage drop across a connector means resistance in that connector. ' +
        'A beep in continuity = connected and intact. ' +
        'Near-zero Ω between pins that should be separate = short circuit.',
      explanation:
        'Five interpretations: ' +
        '(A) 0.8 V drop = bad connector stealing voltage. ' +
        '(B) OL in Ω = broken wire, open circuit. ' +
        '(C) Beep + 0.04 Ω = wire is intact. ' +
        '(D) 10.2 V under load = battery sag, needs swap. ' +
        '(E) Near-zero Ω between separate pins = short circuit — dangerous, find and fix before powering on.',
    },

    // ── 4. Mission-Sequence — Troubleshooting 3 Scenarios ─────────────────────
    {
      id:    'e11-ex-4',
      title: 'Troubleshooting: Choose the Best First Test',
      kind:  'mission-sequence',
      description:
        'Three robots are brought to the pit with electrical problems. ' +
        'For each one, choose the best first measurement to perform — ' +
        'the test that gives you the most useful diagnostic information right away.',
      missionSequence: {
        introMessage:
          '> Pit diagnostic station active...\n' +
          '> Three robots awaiting electrical troubleshooting.\n' +
          '> Select the best first test for each symptom.',
        steps: [
          {
            id:             'fault-motor-dead',
            consoleMessage: '> Robot 1: Left drive motor completely stopped. Robot drives right only. PDH channel LED is green.',
            question:
              'The left drive motor is completely dead. The PDH channel LED is green (no fault trip). ' +
              'What is the best first electrical test to perform?',
            choices: [
              'Measure DC voltage at the motor terminals — if voltage is present but motor is dead, the motor itself has failed; if no voltage, the fault is in the wiring',
              'Open the motor gearbox and inspect the winding — a dead motor always has a burned winding visible on inspection',
              'Swap the motor with the right-side motor — if it works on the right side, the motor is fine and the code is the problem',
              'Test continuity across the PDH fuse — a blown fuse is the most common cause of a dead motor channel',
            ],
            correct:     'Measure DC voltage at the motor terminals — if voltage is present but motor is dead, the motor itself has failed; if no voltage, the fault is in the wiring',
            explanation:
              'Voltage measurement at the motor terminals tells you immediately whether power is reaching the motor. ' +
              'If voltage is present (close to battery voltage): the motor has failed — replace it. ' +
              'If no voltage (0 V or very low): the fault is between the PDH and the motor — inspect connectors and cable. ' +
              'The PDH LED is green, so the fuse has not tripped. ' +
              'Voltage measurement is the fastest single test that splits the problem in two and points you to the right section of the circuit.',
          },
          {
            id:             'fault-sensor-intermittent',
            consoleMessage: '> Robot 2: Encoder on the arm motor reads correctly most of the time but randomly jumps to 0 during a match.',
            question:
              'The arm encoder intermittently reads 0 — it drops out randomly, especially when the robot moves quickly. ' +
              'What is the best first electrical test to perform?',
            choices: [
              'Continuity test with wiggle — test continuity across the encoder cable while gently flexing and bending the cable; an intermittent break shows as a beeping/silent oscillation',
              'Measure encoder output voltage — an intermittent reading means the signal voltage is fluctuating outside specification',
              'Replace the encoder immediately — intermittent faults are always inside the encoder chip, not in the cable',
              'Check the REV Control Hub firmware version — software bugs cause most intermittent encoder readings',
            ],
            correct:     'Continuity test with wiggle — test continuity across the encoder cable while gently flexing and bending the cable; an intermittent break shows as a beeping/silent oscillation',
            explanation:
              'Intermittent dropout under movement is the classic symptom of a stress-fractured wire or failing crimp — one that makes contact at rest but opens under flex. ' +
              'The "wiggle test" (continuity while physically flexing the cable) reveals this: you will hear the continuity beep cut in and out as you find the fault location. ' +
              'Encoder chips almost never fail intermittently — the cable is always the first suspect for an intermittent signal. ' +
              'This test is fast, non-destructive, and tells you exactly where in the cable the break is.',
          },
          {
            id:             'fault-open-circuit',
            consoleMessage: '> Robot 3: Sensor cable appears plugged in at both ends but the sensor shows no data in Driver Station telemetry.',
            question:
              'A sensor cable is firmly plugged in at both ends but the sensor shows no data. ' +
              'The cable was working fine yesterday. What is the best first test?',
            choices: [
              'Continuity test across each wire in the cable individually — a cable can appear intact externally while having an internal break in one conductor',
              'Voltage measurement at the sensor power pin — if 3.3 V or 5 V is present, the cable is fine and the sensor has failed',
              'Resistance of the entire cable from one end to the other — a total resistance above 10 Ω confirms the cable is broken',
              'Visually inspect the connector pins under a magnifying glass — you will always see a bent pin if the connector is the cause',
            ],
            correct:     'Continuity test across each wire in the cable individually — a cable can appear intact externally while having an internal break in one conductor',
            explanation:
              'A cable can look perfect from the outside while one of its internal conductors is broken — from a sharp bend, an overly tight cable tie, or a crimp failure. ' +
              'Testing continuity wire by wire (power, ground, and signal separately) takes about 30 seconds and finds an internal break immediately. ' +
              'Measuring only total cable resistance is less useful because a break shows as OL but you don\'t know which wire. ' +
              'Visual inspection often misses internal breaks and bent pins are easy to overlook. ' +
              'Wire-by-wire continuity gives you the exact conductor that has failed.',
          },
        ],
        successMessage:
          '> ✅ Troubleshooting decisions complete!\n' +
          '> Dead motor → voltage at terminals (is power reaching it?)\n' +
          '> Intermittent dropout → continuity with wiggle (flex the cable)\n' +
          '> No data, cable looks fine → continuity wire by wire\n' +
          '> The fastest first test is always the one that splits the problem in two.',
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'For dead motor: voltage test splits "power arriving" vs "motor failed". ' +
        'For intermittent: wiggle the cable during continuity test. ' +
        'For "looks connected": test each wire separately with continuity.',
      explanation:
        'The best first test always divides the problem into two halves. ' +
        'Dead motor: voltage at terminals tells you which half is faulty. ' +
        'Intermittent: wiggle during continuity pinpoints the exact fault location. ' +
        'Open circuit in intact-looking cable: wire-by-wire continuity identifies the broken conductor. ' +
        'None of these tests takes more than 60 seconds — they save hours of guesswork.',
    },

    // ── 5. Fill-Blanks — SYMPTOM → MEASURE → … workflow ─────────────────────
    {
      id:    'e11-ex-5',
      title: 'The Troubleshooting Workflow',
      kind:  'fill-blanks',
      description:
        'Electrical troubleshooting follows a structured six-step workflow. ' +
        'Apply it to a real FTC scenario: a robot arm that moves slowly and stalls under load. ' +
        'Complete each step of the workflow.',
      codeTemplate:
`// ── TROUBLESHOOTING WORKFLOW ──────────────────────────────────────
//
//   Symptom: Arm motor moves slowly and stalls when lifting game pieces.
//            Same code worked fine last week.
//
// ── STEP 1: SYMPTOM ──────────────────────────────────────────────
//   Arm is slow and stalls under load.
//   This suggests: %%BLANK_symptom%%
//
// ── STEP 2: MEASURE ──────────────────────────────────────────────
//   Best first measurement: %%BLANK_measure%%
//
// ── STEP 3: INTERPRET RESULT ─────────────────────────────────────
//   Multimeter shows: 9.4 V at motor terminals, 13.0 V at battery.
//   A 3.6 V drop means: %%BLANK_interpret%%
//
// ── STEP 4: ISOLATE FAULT ────────────────────────────────────────
//   Next test to find which component has the resistance:
//   %%BLANK_isolate%%
//
// ── STEP 5: REPAIR ───────────────────────────────────────────────
//   Resistance test found 4.2 Ω on the arm motor connector.
//   Correct action: %%BLANK_repair%%
//
// ── STEP 6: TEST AGAIN ───────────────────────────────────────────
//   After repair, the correct verification steps are: %%BLANK_verify%%`,
      blanks: {
        symptom: {
          options: [
            'An electrical problem — reduced voltage at the motor reduces current, torque, and speed; the fault is likely a high-resistance connection somewhere between battery and motor',
            'A mechanical problem — the arm gear reduction is too low and needs to be increased to supply more torque',
            'A software problem — the motor power cap in the code has been accidentally set too low',
            'A battery problem — the battery must be fully depleted since the arm worked last week',
          ],
          correct: 'An electrical problem — reduced voltage at the motor reduces current, torque, and speed; the fault is likely a high-resistance connection somewhere between battery and motor',
        },
        measure: {
          options: [
            'DC voltage at the motor terminals (robot on) — compare to battery voltage to quantify the voltage drop',
            'Resistance of the motor winding — measure Ω across the motor leads with robot off',
            'Current drawn by the motor at stall — clamp a current meter around the motor wire',
            'Continuity of the motor cable — beep test from PDH to motor with robot off',
          ],
          correct: 'DC voltage at the motor terminals (robot on) — compare to battery voltage to quantify the voltage drop',
        },
        interpret: {
          options: [
            'A high-resistance fault exists between the battery and the motor — 3.6 V is being wasted as heat somewhere in the wiring or connectors',
            'The battery is partially depleted — 9.4 V is too low for the chemistry and needs recharging',
            'The motor is overloaded and pulling the bus voltage down for the entire robot',
            'The voltage reading is within tolerance — 9.4 V is acceptable for FTC arm motors under load',
          ],
          correct: 'A high-resistance fault exists between the battery and the motor — 3.6 V is being wasted as heat somewhere in the wiring or connectors',
        },
        isolate: {
          options: [
            'Resistance measurement (Ω mode, robot off) across each connector in the arm motor circuit, one at a time — the faulty one will read significantly higher than 0.1 Ω',
            'Continuity test (beep) across the full cable from PDH to motor — a beep confirms the cable is good',
            'Voltage measurement at the PDH output terminal — if it matches the battery, the PDH is fine',
            'Visual inspection of all connectors in the arm circuit — a bad connector will look obviously discolored',
          ],
          correct: 'Resistance measurement (Ω mode, robot off) across each connector in the arm motor circuit, one at a time — the faulty one will read significantly higher than 0.1 Ω',
        },
        repair: {
          options: [
            'Remove the connector, re-crimp new terminals on both ends of the cable, and install a fresh connector housing',
            'Spray electrical contact cleaner on the connector and re-seat it — cleaning is sufficient for high-resistance connectors',
            'Add a second connector in parallel with the bad one to reduce total resistance',
            'Replace the entire motor since the 4.2 Ω reading indicates an internal motor winding fault',
          ],
          correct: 'Remove the connector, re-crimp new terminals on both ends of the cable, and install a fresh connector housing',
        },
        verify: {
          options: [
            'Measure voltage at the motor terminals again (should be within 0.5 V of battery), then run the arm through its full motion under load and confirm it no longer stalls',
            'Run the robot for one full match — if it works throughout the match, the repair is complete',
            'Measure resistance of the new connector (should be < 0.1 Ω), then visually inspect the crimp, but no further testing is needed',
            'Check the motor encoder readings in telemetry — if position is reported correctly, the electrical repair was successful',
          ],
          correct: 'Measure voltage at the motor terminals again (should be within 0.5 V of battery), then run the arm through its full motion under load and confirm it no longer stalls',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Step 1: slow + stalls = electrical (voltage drop) not mechanical. ' +
        'Step 2: voltage at motor compares what leaves the battery vs what arrives. ' +
        'Step 3: 3.6 V gap = something is consuming that voltage as heat. ' +
        'Step 4: Ω mode on each connector finds the one with high resistance. ' +
        'Step 6: always re-measure after repair to confirm the fix worked.',
      explanation:
        'Symptom → Measure → Interpret → Isolate → Repair → Test Again. ' +
        'Slow arm + stall = voltage drop clue. ' +
        'Voltage test revealed 3.6 V missing. ' +
        'Resistance test found the bad connector (4.2 Ω). ' +
        'Repair = full connector replacement (cleaning is not reliable). ' +
        'Verify = measure voltage again + functional load test. ' +
        'Always close the loop with a measurement — "it feels better" is not confirmation.',
    },

  ],

  quiz: [

    // Q1
    {
      question: 'A multimeter in continuity mode shows "OL" with no beep when probed across both ends of a motor cable. What does this mean?',
      choices: [
        'The cable has an open circuit — there is no complete path for current, meaning the wire is broken or disconnected internally',
        'The cable resistance is too low — OL in continuity mode means the wire is shorted and will draw excessive current',
        'The multimeter battery is dead — OL always means the meter needs a new battery',
        'The reading is normal — OL is the expected continuity result for a healthy motor cable',
      ],
      correct:     'The cable has an open circuit — there is no complete path for current, meaning the wire is broken or disconnected internally',
      explanation:
        'OL (overload/out-of-limit) in continuity mode means infinite resistance — no current path between the probes. ' +
        'This indicates a broken wire, failed crimp, or disconnected connector. ' +
        'A healthy cable produces a beep with low resistance (< 1 Ω for short power cables). ' +
        'Always power off before testing continuity — live voltage in continuity mode can damage the meter.',
    },

    // Q2
    {
      question: 'You measure 12.8 V at the battery and 10.1 V at the drive motor terminals while the robot is running. What should you do next?',
      choices: [
        'Test resistance across each connector between the battery and motor to find which one is causing the 2.7 V drop',
        'Replace the battery — a 2.7 V drop under load means the battery is nearly depleted',
        'Replace the motor — a motor receiving only 10.1 V is operating outside its specifications and is damaged',
        'No action needed — a 2.7 V drop between battery and motor is within the normal FTC tolerance',
      ],
      correct:     'Test resistance across each connector between the battery and motor to find which one is causing the 2.7 V drop',
      explanation:
        '2.7 V drop between battery and motor is far too large — healthy wiring drops less than 0.3 V. ' +
        'The battery is fine at 12.8 V. The fault is in the wiring between them. ' +
        'Next step: power off, then test resistance (Ω mode) across each connector in the circuit one at a time. ' +
        'A healthy crimp reads < 0.1 Ω. A reading above 1–2 Ω identifies the bad connector.',
    },

    // Q3
    {
      question: 'When should you power the robot OFF before using a multimeter?',
      choices: [
        'When measuring continuity or resistance — live voltage in these modes can give false readings and damage the meter',
        'Always — multimeters are only safe to use on unpowered circuits regardless of the measurement mode',
        'Never — multimeters are designed to work on powered circuits in all modes',
        'Only when measuring resistance above 100 Ω — low resistance measurements are safe with power on',
      ],
      correct:     'When measuring continuity or resistance — live voltage in these modes can give false readings and damage the meter',
      explanation:
        'Voltage mode (V): safe with power on — this is what voltage mode is designed for. ' +
        'Continuity and resistance modes: always power off first. ' +
        'In resistance mode, the meter applies its own tiny voltage to measure resistance. ' +
        'External live voltage on the probes disrupts this measurement and can damage the meter\'s internal circuitry. ' +
        'FTC rule: V mode = robot on is OK. Ω and continuity mode = robot off always.',
    },

    // Q4
    {
      question: 'During a continuity test on an encoder cable, the multimeter beeps steadily when the cable is straight but the beep cuts in and out when you gently flex the middle of the cable. What does this indicate?',
      choices: [
        'An intermittent internal break in the wire — the conductor is fractured inside the insulation and only makes contact when the cable is in certain positions',
        'The encoder is failing — intermittent signals in the encoder chip produce this continuity pattern',
        'The multimeter probe tips are not making good contact — intermittent beep always indicates a probe connection problem',
        'This is normal behavior — cable flexibility always causes slight resistance changes that the meter detects',
      ],
      correct:     'An intermittent internal break in the wire — the conductor is fractured inside the insulation and only makes contact when the cable is in certain positions',
      explanation:
        'A break in the wire that responds to physical movement is a stress fracture or failed crimp — the wire is broken internally but the insulation holds it in place. ' +
        'Bending the cable shifts the broken ends, sometimes making contact (beep) and sometimes not (silence). ' +
        'This is called the "wiggle test" and it is the standard method for finding intermittent cable faults. ' +
        'Fix: replace the cable. Taping or gluing the cable in a position where it beeps is not a reliable repair.',
    },

    // Q5
    {
      question: 'After replacing a bad motor connector, what is the correct way to verify the repair was successful?',
      choices: [
        'Measure voltage at the motor terminals again with the robot running — the voltage should now be within 0.3 V of battery voltage, confirming the resistance is gone',
        'The repair is complete once the new connector is crimped — no further testing is required after replacing a component',
        'Run the robot through one full match — if no fault appears during the match, the repair was successful',
        'Check the REV Driver Station for error messages — no error messages after startup confirms the electrical system is healthy',
      ],
      correct:     'Measure voltage at the motor terminals again with the robot running — the voltage should now be within 0.3 V of battery voltage, confirming the resistance is gone',
      explanation:
        'Always close the troubleshooting loop with a measurement — never assume a physical repair worked without confirming it electrically. ' +
        'Re-measure voltage at the motor: if it is now within 0.3 V of battery voltage, the resistance is gone. ' +
        'Then do a functional test: run the mechanism under its real load and confirm the original symptom is gone. ' +
        'Two checks — electrical measurement + functional test — confirm a complete repair. ' +
        '"It seems to work" without measurement is how the same fault reappears during a match.',
    },

  ],
};
