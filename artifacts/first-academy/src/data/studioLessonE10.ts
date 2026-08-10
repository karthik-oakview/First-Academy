import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-064 — "Electrical Fundamentals" (E10) ───────────────────────────────
// Electrical Academy lesson 10 — voltage, current, resistance, Ohm's Law,
// electrical power, series vs. parallel, high-resistance connections, and
// motor current under load. FTC-grounded throughout.
// 100 XP · Circuit Analyst badge · ~20-25 min · pass threshold 4/5

export const STUDIO_LESSON_E10: StudioLesson = {
  missionId:  'MSN-064',
  title:      'Electrical Fundamentals',
  subtitle:   'Understand voltage, current, resistance, and Ohm\'s Law through the lens of your FTC robot.',
  xp:         100,
  badge:      'e10-circuit-analyst',
  badgeEmoji: '⚡',
  badgeLabel: 'Circuit Analyst',
  passThreshold: 4,

  completionMessage:
    'You now understand the core electrical concepts behind your FTC robot. ' +
    'Voltage (V) is the push, current (I) is the flow, and resistance (R) is the opposition — ' +
    'and Ohm\'s Law ties them together: V = I × R. ' +
    'Power (P = V × I) tells you how much energy a device uses each second. ' +
    'A loose or corroded connection adds resistance, drops voltage at the motor, ' +
    'and can cause current spikes that trip the REV Power Distribution Hub. ' +
    'Motors draw more current under heavy load because they need more power to keep spinning. ' +
    'You are ready for the Electrical Academy Final Challenge.',

  exercises: [

    // ── 1. Read-Only — Voltage, Current, Resistance ───────────────────────────
    {
      id:    'e10-ex-1',
      title: 'Voltage, Current & Resistance',
      kind:  'read-only',
      description:
        'Every electrical circuit in your FTC robot involves three interacting quantities: ' +
        'voltage, current, and resistance. ' +
        'Understanding what each one means — and how they relate — is the foundation of all electrical troubleshooting.',
      code:
`// ── THE THREE ELECTRICAL QUANTITIES ──────────────────────────────
//
//   VOLTAGE  (V, unit: Volts)
//   ─────────────────────────
//   Electrical potential difference — the "push" that drives
//   current around a circuit.
//
//   FTC context:
//     Fully charged FTC battery: ~13.8 V
//     Battery under heavy load:  ~12.0 V
//     A dropped voltage at the motor = less speed and torque.
//
//
//   CURRENT  (I, unit: Amperes / Amps)
//   ───────────────────────────────────
//   Flow of electric charge through a conductor.
//   Think of it as how many electrons pass a point per second.
//
//   FTC context:
//     Motor at no load:        ~0.5 A
//     Motor under heavy load:  3 – 8 A
//     REV Power Distribution Hub fuse per channel: 20 A
//
//
//   RESISTANCE  (R, unit: Ohms / Ω)
//   ────────────────────────────────
//   Opposition to current flow in a conductor.
//   Higher resistance = harder for current to flow.
//
//   FTC context:
//     Good crimp connector:      ~0.001 Ω  (negligible)
//     Loose / corroded connector: 0.5–2 Ω  (significant!)
//     Motor winding resistance:   1 – 5 Ω
//
//
// ── THE WATER ANALOGY ────────────────────────────────────────────
//
//   Voltage  ≈ water pressure  (higher pressure = more flow)
//   Current  ≈ flow rate       (litres per second through pipe)
//   Resistance ≈ pipe diameter (narrow pipe restricts flow)
//
//   A kinked hose = a high-resistance connection.
//   Less water reaches the nozzle. Same idea with your wiring.`,
      highlightLines: [4, 14, 23, 32],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'Voltage is the push, current is the flow, resistance is the friction. ' +
        'In FTC: your 12 V battery provides voltage; motors draw current; ' +
        'every wire, connector, and switch adds a small resistance. ' +
        'A good circuit keeps resistance low so voltage reaches the motor with minimal loss. ' +
        'A loose connector adds resistance, drops voltage at the motor, and can cause overheating — ' +
        'all from one bad crimp.',
    },

    // ── 2. Variable-Box ⭐ — Ohm's Law Circuit Simulator ─────────────────────
    {
      id:    'e10-ex-2',
      title: '⭐ Ohm\'s Law Circuit Simulator',
      kind:  'variable-box',
      description:
        'Ohm\'s Law states: V = I × R (or equivalently I = V ÷ R). ' +
        'Step through four circuit scenarios — changing battery voltage and circuit resistance — ' +
        'and see exactly how current and power respond each time.',
      code:
`// ── OHM'S LAW ─────────────────────────────────────────────────────
//
//   V = I × R
//   I = V ÷ R      (current = voltage divided by resistance)
//   P = V × I      (power in Watts)
//
//   FTC circuit:
//     [Battery] ──── [Wiring + connectors] ──── [Motor]
//       (V)                  (R)                  (load)
//
//   Step through the scenarios below to see how changes
//   in voltage or resistance affect current and power.`,
      variableBox: {
        variables: [
          { id: 'voltage',    name: 'voltage',     value: '—' },
          { id: 'resistance', name: 'resistance',  value: '—' },
          { id: 'current',    name: 'current',     value: '—' },
          { id: 'power',      name: 'power',       value: '—' },
          { id: 'status',     name: 'circuitStatus', value: '—' },
        ],
        actions: [
          {
            label:   'Scenario 1 — Normal operation (12 V, 6 Ω)',
            updates: {
              voltage:    { op: 'set', value: '12 V  (fully charged FTC battery)'       },
              resistance: { op: 'set', value: '6 Ω   (motor winding at moderate load)'  },
              current:    { op: 'set', value: '2 A   (I = 12 ÷ 6)'                      },
              power:      { op: 'set', value: '24 W  (P = 12 × 2)'                      },
              status:     { op: 'set', value: '✅  Normal — motor runs smoothly'        },
            },
            explanation:
              'At 12 V with 6 Ω of motor resistance, Ohm\'s Law gives I = 12 ÷ 6 = 2 A. ' +
              'Power consumed = V × I = 12 × 2 = 24 W. ' +
              'This is a healthy operating point for a lightly loaded FTC motor. ' +
              'The motor runs efficiently and the wiring stays cool.',
          },
          {
            label:   'Scenario 2 — Resistance halved (12 V, 3 Ω — motor under load)',
            updates: {
              voltage:    { op: 'set', value: '12 V  (same battery)'                          },
              resistance: { op: 'set', value: '3 Ω   (motor resistance drops under heavy load)' },
              current:    { op: 'set', value: '4 A   (I = 12 ÷ 3)  — 2× more current'        },
              power:      { op: 'set', value: '48 W  (P = 12 × 4)  — 2× more power'          },
              status:     { op: 'set', value: '⚠️  Motor working hard — drawing more current'  },
            },
            explanation:
              'When a motor is under heavy mechanical load, its effective resistance decreases ' +
              '(because the back-EMF that normally limits current is reduced when the motor slows down). ' +
              'Result: I = 12 ÷ 3 = 4 A — double the previous current. ' +
              'Power doubles to 48 W. The motor and wiring heat up. ' +
              'If the load is heavy enough for long enough, the REV PDH channel fuse trips.',
          },
          {
            label:   'Scenario 3 — Battery voltage drops (9 V, 6 Ω)',
            updates: {
              voltage:    { op: 'set', value: '9 V   (battery depleted or under heavy total load)' },
              resistance: { op: 'set', value: '6 Ω   (same motor winding)'                        },
              current:    { op: 'set', value: '1.5 A (I = 9 ÷ 6)  — less current'                },
              power:      { op: 'set', value: '13.5 W (P = 9 × 1.5) — 44% less power'            },
              status:     { op: 'set', value: '⚠️  Motor running weak — low battery or voltage sag' },
            },
            explanation:
              'A depleted or heavily loaded battery delivers lower voltage. ' +
              'At 9 V instead of 12 V, the motor receives I = 9 ÷ 6 = 1.5 A and only 13.5 W of power — ' +
              'compared to 24 W in Scenario 1. ' +
              'The motor runs noticeably slower and weaker. ' +
              'This is why FTC teams keep batteries charged and swap them between matches.',
          },
          {
            label:   'Scenario 4 — Loose connection (12 V, 0.5 Ω added resistance)',
            updates: {
              voltage:    { op: 'set', value: '12 V  (battery fine)'                                },
              resistance: { op: 'set', value: '0.5 Ω  loose connector + 6 Ω motor = 6.5 Ω total'  },
              current:    { op: 'set', value: '1.85 A (I = 12 ÷ 6.5)  — slightly less to motor'   },
              power:      { op: 'set', value: '1.7 W wasted as heat in the connector alone!'       },
              status:     { op: 'set', value: '❌  Voltage drop at connector — motor gets less voltage' },
            },
            explanation:
              'A loose or corroded connector adds 0.5 Ω to the circuit. ' +
              'Current through it: I = 12 ÷ 6.5 ≈ 1.85 A. ' +
              'Voltage dropped across the bad connector: V = I × R = 1.85 × 0.5 = 0.92 V lost as heat. ' +
              'The motor receives only 11.08 V instead of 12 V — less speed and torque than expected. ' +
              'Under vibration, the resistance can spike much higher, causing the motor to cut out entirely. ' +
              'This is why all connectors must be crimped firmly and inspected before every competition.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'I = V ÷ R. If voltage goes up, current goes up. If resistance goes up, current goes down. ' +
        'Power = V × I — it tells you how much energy is being used (or wasted) each second.',
      explanation:
        'Ohm\'s Law in action across four scenarios: ' +
        'Normal (2 A, 24 W) → Heavy load (4 A, 48 W) → Low battery (1.5 A, 13.5 W) → Loose connector (voltage lost as heat). ' +
        'The key insight: every bad connection wastes voltage that should be reaching your motor, ' +
        'and every heavy load draws more current that can trip your power distribution fuse.',
    },

    // ── 3. Fill-Blanks — Electrical Power ────────────────────────────────────
    {
      id:    'e10-ex-3',
      title: 'Electrical Power (P = V × I)',
      kind:  'fill-blanks',
      description:
        'Electrical power tells you how fast energy is being used or delivered. ' +
        'Complete the FTC power calculations below using P = V × I.',
      codeTemplate:
`// ── ELECTRICAL POWER IN FTC ───────────────────────────────────────
//
//   Power (Watts) = Voltage (V) × Current (A)
//   P = V × I
//
// Scenario A — Drive motor at peak load:
//   V = 12 V,  I = 5 A
//   P = 12 × 5 = %%BLANK_power_a%% W
//
// Scenario B — Servo at rated current:
//   V = 5 V,   I = 1 A
//   P = 5 × 1  = %%BLANK_power_b%% W
//
// Scenario C — Total robot draw (4 motors + electronics):
//   V = 12 V,  I = 14 A   (estimated)
//   P = 12 × 14 = %%BLANK_power_c%% W
//
// Scenario D — Wasted power in a bad connector:
//   Voltage drop across connector = 1 V
//   Current through connector     = 3 A
//   Wasted power = %%BLANK_power_d%% W  (heat in the connector)
//
// Why wasted power matters:
//   That heat weakens the connector over time → %%BLANK_risk%%`,
      blanks: {
        power_a: {
          options: ['60', '17', '2.4', '5'],
          correct:  '60',
        },
        power_b: {
          options: ['5', '10', '1', '6'],
          correct:  '5',
        },
        power_c: {
          options: ['168', '26', '84', '14'],
          correct:  '168',
        },
        power_d: {
          options: ['3', '1', '12', '9'],
          correct:  '3',
        },
        risk: {
          options: [
            'higher resistance → more heat → eventual connector failure or intermittent disconnection',
            'lower resistance → less current → motor runs faster than expected',
            'voltage increases → more power → motor performs better over time',
            'no long-term risk — connectors tolerate unlimited heat without degradation',
          ],
          correct: 'higher resistance → more heat → eventual connector failure or intermittent disconnection',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'P = V × I. Multiply voltage by current to get watts. ' +
        'For the wasted power question, use the voltage drop across the connector (not the battery voltage).',
      explanation:
        'Scenario A: 12 × 5 = 60 W. Scenario B: 5 × 1 = 5 W. Scenario C: 12 × 14 = 168 W. ' +
        'Scenario D: 1 V × 3 A = 3 W wasted as heat in the connector. ' +
        'Even 3 W of sustained heat degrades a crimped connector — the insulation softens, ' +
        'the crimp loosens further, resistance climbs higher, and the cycle accelerates until the connection fails. ' +
        'This is why electrical inspection focuses on connector quality, not just whether the robot drives.',
    },

    // ── 4. Mission-Sequence — FTC Scenario Diagnostics ────────────────────────
    {
      id:    'e10-ex-4',
      title: 'FTC Electrical Scenario Diagnostics',
      kind:  'mission-sequence',
      description:
        'A pit technician reports four observations from the competition field. ' +
        'For each one, identify the most likely electrical cause using what you know about ' +
        'voltage, current, resistance, and Ohm\'s Law.',
      missionSequence: {
        introMessage:
          '> Electrical diagnostic mode active...\n' +
          '> Four field observations flagged.\n' +
          '> Identify the most likely electrical cause for each.',
        steps: [
          {
            id:             'diag-motor-load',
            consoleMessage: '> Observation 1: arm motor trips the PDH channel fuse when lifting the heaviest game piece...',
            question:
              'The arm motor trips its REV Power Distribution Hub fuse when lifting the heaviest game piece, but works fine with lighter pieces. What is the most likely cause?',
            choices: [
              'Motor draws excessive current under heavy load — high torque demand reduces back-EMF, lowering effective resistance and spiking current above the fuse limit',
              'The fuse is the wrong amperage rating and should be replaced with a higher-rated fuse immediately',
              'The motor encoder is misconfigured and sending incorrect position data to the controller',
              'The battery voltage is too high, forcing extra current through the fuse',
            ],
            correct:     'Motor draws excessive current under heavy load — high torque demand reduces back-EMF, lowering effective resistance and spiking current above the fuse limit',
            explanation:
              'Under heavy mechanical load, a motor slows down. As it slows, back-EMF (the voltage the spinning motor generates that opposes current) decreases. ' +
              'Lower back-EMF means lower effective resistance in the circuit, so by Ohm\'s Law (I = V ÷ R), current spikes. ' +
              'If the current exceeds the PDH channel fuse rating, the fuse trips to protect the wiring. ' +
              'Fix: add a gear reduction to reduce the torque demand on the motor, or use a motor with higher stall torque.',
          },
          {
            id:             'diag-loose-conn',
            consoleMessage: '> Observation 2: drive motor cuts out intermittently on rough terrain but works fine on smooth floor...',
            question:
              'A drive motor works reliably on smooth floor but intermittently cuts out when the robot drives over rough field tiles. What is the most likely cause?',
            choices: [
              'Loose or poorly crimped connector — vibration briefly opens the connection, interrupting current flow to the motor',
              'The motor encoder loses signal on rough terrain due to sensor noise from wheel vibration',
              'The motor controller overheats from the extra effort of driving on rough tiles',
              'The battery is partially discharged — rough terrain drains it faster than smooth driving',
            ],
            correct:     'Loose or poorly crimped connector — vibration briefly opens the connection, interrupting current flow to the motor',
            explanation:
              'Intermittent behavior that appears specifically under vibration is the classic symptom of a loose mechanical connection. ' +
              'A poorly crimped connector can make good contact on a flat surface but briefly open as vibration shifts the wire within the crimp. ' +
              'Even a momentary open circuit cuts power to the motor. ' +
              'Fix: re-crimp or replace the connector. Inspect by tugging each wire firmly — it should not pull out of a good crimp.',
          },
          {
            id:             'diag-low-power',
            consoleMessage: '> Observation 3: all motors run slower than expected in the second half of every match...',
            question:
              'Every match, the robot drives and operates normally for the first 90 seconds, then all motors become noticeably slower for the remaining 60 seconds. What is the most likely cause?',
            choices: [
              'Battery voltage sagging — high sustained current draw during the match depletes the battery, lowering voltage available to all motors',
              'The robot controller is thermally throttling because the CPU is too hot',
              'A programming loop is running slower after 90 seconds due to memory fragmentation',
              'The REV Control Hub automatically reduces motor power after 90 seconds to conserve battery life',
            ],
            correct:     'Battery voltage sagging — high sustained current draw during the match depletes the battery, lowering voltage available to all motors',
            explanation:
              'As a battery is discharged under load, its terminal voltage drops. ' +
              'Lower voltage means less current through all motors (I = V ÷ R), which means less torque and speed. ' +
              'This affects all motors simultaneously — which is why the entire robot slows down rather than one mechanism. ' +
              'Fix: start every match with a fully charged battery. Track battery voltage in telemetry to know when charge is low.',
          },
          {
            id:             'diag-normal',
            consoleMessage: '> Observation 4: motor draws 2 A at no load and 5 A when lifting a game piece...',
            question:
              'A motor draws 2 A when spinning freely with no attached load, and 5 A when lifting a game piece. Is this a problem?',
            choices: [
              'No — this is normal operation. Motors draw more current under load because they need more power to do mechanical work',
              'Yes — any increase in current above the no-load value indicates a fault in the motor winding',
              'Yes — 5 A means the motor is overloaded and will fail within minutes',
              'No — but only because the REV PDH is limiting current automatically to protect the motor',
            ],
            correct:     'No — this is normal operation. Motors draw more current under load because they need more power to do mechanical work',
            explanation:
              'This is expected and healthy. Power = V × I, so more mechanical work requires more electrical power. ' +
              'At no load: P = 12 × 2 = 24 W (mostly overcoming friction and inertia). ' +
              'Under load: P = 12 × 5 = 60 W (doing real mechanical work on the game piece). ' +
              'A motor that draws more current under load is working correctly. ' +
              'A motor that draws the same current with and without a load may have a wiring fault or stalled rotor.',
          },
        ],
        successMessage:
          '> ✅ Diagnostic complete!\n' +
          '> Heavy load → current spike → can trip fuse\n' +
          '> Vibration dropout → loose/bad connector\n' +
          '> All motors slow late in match → battery voltage sag\n' +
          '> Current increases under load → normal operation\n' +
          '> Track voltage and current in telemetry — they tell you what\'s happening electrically.',
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Match each symptom to its Ohm\'s Law explanation: ' +
        'load → less back-EMF → more current. ' +
        'Vibration dropout → intermittent mechanical contact. ' +
        'All motors slow → lower V affects all I = V/R.',
      explanation:
        'The four archetypes: ' +
        '(1) Fuse trips under load → motor current spike from reduced back-EMF — fix with better gearing. ' +
        '(2) Intermittent under vibration → loose connector — fix by re-crimping and pull-testing. ' +
        '(3) All motors slow late in match → battery sag — fix by charging before every match. ' +
        '(4) Current increases under load → normal, healthy motor behavior.',
    },

    // ── 5. Variable-Match — Series vs Parallel ────────────────────────────────
    {
      id:    'e10-ex-5',
      title: 'Series vs Parallel Connections',
      kind:  'variable-match',
      description:
        'FTC components are connected in series or parallel, and the choice affects ' +
        'how voltage and current are shared. ' +
        'Match each scenario or outcome to the correct connection type.',
      code:
`// ── SERIES vs PARALLEL ────────────────────────────────────────────
//
//   SERIES:
//     Components connected end-to-end — same current through each.
//     Voltage is divided across each component.
//     If one component fails → whole circuit breaks.
//
//   PARALLEL:
//     Components connected side-by-side — same voltage across each.
//     Current splits between branches.
//     If one component fails → others continue working.
//
//   FTC rule of thumb:
//     Motors wired to PDH: each on its own parallel channel.
//     Resistance adds up in series → wiring + connector + motor.`,
      variableMatch: {
        pairs: [
          {
            varId:   'scenario-motors',
            varName: 'Each drive motor receives full 12 V from the PDH independently',
            valueId: 'parallel-voltage',
          },
          {
            varId:   'scenario-resistance',
            varName: 'Wire resistance + connector resistance + motor resistance all add together in the same current path',
            valueId: 'series-resistance',
          },
          {
            varId:   'scenario-one-fails',
            varName: 'One motor burns out — the other three drive motors keep working normally',
            valueId: 'parallel-fault',
          },
          {
            varId:   'scenario-voltage-split',
            varName: 'A loose connector drops 1 V — the motor receives only 11 V instead of 12 V',
            valueId: 'series-voltage',
          },
        ],
        values: [
          { id: 'parallel-voltage',  display: '⬛ PARALLEL — same voltage across each branch, independent paths' },
          { id: 'series-resistance', display: '🔗 SERIES — resistances add together along one current path'      },
          { id: 'parallel-fault',    display: '⬛ PARALLEL — failure in one branch does not affect others'       },
          { id: 'series-voltage',    display: '🔗 SERIES — voltage is divided (dropped) across each element'     },
        ],
      },
      robotBehavior: [
        { kind: 'strafe-left',  duration: 300 },
        { kind: 'idle',         duration: 200 },
        { kind: 'strafe-right', duration: 300 },
        { kind: 'idle',         duration: 200 },
      ],
      hint:
        'Parallel: each branch gets full voltage, independent. ' +
        'Series: same current path, resistances add, voltage divides across elements.',
      explanation:
        'Motors on the PDH are connected in parallel — each receives the full battery voltage independently. ' +
        'Within a single motor\'s circuit path (wire → connector → motor), resistances are in series — they add together. ' +
        'This is why a loose connector (series resistance) drops voltage at the motor even though the battery is fine. ' +
        'And why one blown motor fuse does not affect the other three drive motors — they are on separate parallel channels.',
    },

  ],

  quiz: [

    // Q1
    {
      question: 'A motor is connected to a 12 V battery through a circuit with 4 Ω of total resistance. Using Ohm\'s Law, how much current flows through the motor?',
      choices: [
        '3 A  (I = V ÷ R = 12 ÷ 4)',
        '48 A (I = V × R = 12 × 4)',
        '8 A  (I = V + R = 12 + 4 — 4)',
        '0.33 A (I = R ÷ V = 4 ÷ 12)',
      ],
      correct:     '3 A  (I = V ÷ R = 12 ÷ 4)',
      explanation:
        'Ohm\'s Law: I = V ÷ R = 12 ÷ 4 = 3 A. ' +
        'Current equals voltage divided by resistance — not multiplied, not added. ' +
        'If resistance doubles to 8 Ω, current halves to 1.5 A. ' +
        'If voltage drops to 9 V (depleted battery), current drops to 2.25 A.',
    },

    // Q2
    {
      question: 'Why does an FTC motor draw more current when lifting a heavy game piece compared to spinning freely with no load?',
      choices: [
        'The motor slows under load, reducing back-EMF, which lowers effective circuit resistance and allows more current to flow',
        'The motor controller automatically increases voltage when it detects a heavy load, which raises current',
        'Heavy objects have more electrical conductivity, which reduces circuit resistance',
        'The motor encoder sends a signal requesting extra current when load is detected',
      ],
      correct:     'The motor slows under load, reducing back-EMF, which lowers effective circuit resistance and allows more current to flow',
      explanation:
        'A spinning motor generates back-EMF — a voltage opposing the supply voltage. ' +
        'Back-EMF limits how much current flows. When the motor is loaded and slows down, back-EMF decreases, ' +
        'so more current flows from the battery (I = V ÷ R with lower effective R). ' +
        'This is why stall current (motor completely stopped) is the highest possible current for a given motor.',
    },

    // Q3
    {
      question: 'A loose connector adds 1 Ω of extra resistance to a motor circuit. The battery is 12 V and the motor winding is 5 Ω. What voltage does the motor actually receive?',
      choices: [
        '10 V  — the connector drops 2 V (I = 12÷6 = 2 A; V_connector = 2×1 = 2 V; motor gets 12−2 = 10 V)',
        '12 V  — the battery voltage always reaches the motor regardless of connector resistance',
        '11 V  — loose connectors always drop exactly 1 V regardless of current',
        '6 V   — voltage splits equally between the connector and the motor',
      ],
      correct:     '10 V  — the connector drops 2 V (I = 12÷6 = 2 A; V_connector = 2×1 = 2 V; motor gets 12−2 = 10 V)',
      explanation:
        'Total resistance = 1 Ω (connector) + 5 Ω (motor) = 6 Ω. ' +
        'Current = 12 ÷ 6 = 2 A. ' +
        'Voltage dropped across connector = I × R = 2 × 1 = 2 V. ' +
        'Voltage at motor = 12 − 2 = 10 V. ' +
        'The motor runs with 10/12 = 83% of its rated voltage — noticeably slower and weaker. ' +
        'Under heavier load and higher current, the voltage drop gets worse.',
    },

    // Q4
    {
      question: 'In an FTC robot, the four drive motors are connected in parallel on the REV Power Distribution Hub. What is the key advantage of this configuration?',
      choices: [
        'Each motor receives the full battery voltage independently — if one motor\'s fuse trips, the other three keep running',
        'Parallel connections share current equally between motors, preventing any one motor from drawing too much',
        'Series connections would be safer — parallel wiring causes all motors to fail simultaneously if one shorts',
        'Parallel connections increase the total voltage available to each motor beyond the battery rating',
      ],
      correct:     'Each motor receives the full battery voltage independently — if one motor\'s fuse trips, the other three keep running',
      explanation:
        'In a parallel circuit, each branch receives the full supply voltage independently. ' +
        'A fuse trip or wire break in one branch does not affect the others. ' +
        'This is why the PDH connects each motor to its own channel — it isolates faults. ' +
        'In series, a break anywhere in the chain would stop all motors simultaneously.',
    },

    // Q5
    {
      question: 'A robot\'s motors all run slower than usual in the second half of every match. Electrical measurements confirm the battery voltage has dropped from 13.5 V to 10.8 V. What is the most likely cause and the correct fix?',
      choices: [
        'Battery voltage sag from sustained high current draw — fix by starting every match with a fully charged battery and swapping batteries between matches',
        'All four motor windings have overheated and increased in resistance simultaneously — fix by letting the robot cool down for 10 minutes between matches',
        'The REV Control Hub is throttling all motor outputs after 90 seconds to protect itself — fix by updating the Control Hub firmware',
        'Loose connectors on all four motors are dropping voltage — fix by re-crimping all motor connectors before the next match',
      ],
      correct:     'Battery voltage sag from sustained high current draw — fix by starting every match with a fully charged battery and swapping batteries between matches',
      explanation:
        'Battery voltage sag occurs when sustained high current draw (motors, servos, electronics) partially depletes the battery. ' +
        'Lower voltage → less current in every motor → slower, weaker performance. ' +
        'Since all motors slow simultaneously, the cause is upstream of all of them — the battery. ' +
        'Fix: charge batteries fully before competition, track voltage in Driver Station telemetry, ' +
        'and swap to a fresh battery if voltage drops below ~12 V during a match.',
    },

  ],
};
