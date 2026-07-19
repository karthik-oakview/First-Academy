import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-034 — "Electrical Safety & Robot Power" (E1) ─────────────────────────
// Electrical Academy lesson 1 — how electricity flows through an FTC robot,
// electrical safety practices, and component identification.
// 100 XP · Power Safety Specialist badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_E1: StudioLesson = {
  missionId:  'MSN-034',
  title:      'Electrical Safety & Robot Power',
  subtitle:   'Learn how electricity powers your FTC robot — and how to handle it safely.',
  xp:         100,
  badge:      'power-safety-specialist',
  badgeEmoji: '⚡',
  badgeLabel: 'Power Safety Specialist',
  passThreshold: 4,

  completionMessage:
    'Excellent work, Engineer. You understand how electrical power flows through an FTC robot, ' +
    'can identify the main electrical components, and know how to handle batteries and wiring safely. ' +
    'Electrical reliability is the foundation of a competition-ready robot.',

  exercises: [

    // ── 1. Fill-Blanks — Follow the Power ─────────────────────────────────────
    {
      id:    'e1-ex-1',
      title: 'Activity 1 — Follow the Power',
      kind:  'fill-blanks',
      description:
        'Every FTC robot runs on electrical power that flows from the battery through a specific ' +
        'path before reaching the motors, servos, and sensors. For each component in the power path, ' +
        'identify what it does, why it matters, and what happens when it fails.',
      codeTemplate:
`// ── FTC ROBOT POWER PATH ──────────────────────────────────────────
//    From energy source → to powered device

// ── Stop 1: Battery ───────────────────────────────────────────────
//   The 12V LiPo battery is the sole energy source for the entire robot.
//   Role: %%BLANK_battery%%

// ── Stop 2: Main Power Connector (Anderson/XT30) ──────────────────
//   The large connector that joins the battery cable to the robot harness.
//   Role: %%BLANK_connector%%

// ── Stop 3: Control Hub ───────────────────────────────────────────
//   The REV Control Hub receives battery power and distributes it.
//   Role: %%BLANK_hub%%

// ── Stop 4: Motor Ports ───────────────────────────────────────────
//   Numbered ports on the Control Hub that send power to drive motors.
//   Role: %%BLANK_motor_port%%

// ── Stop 5: Servo Ports ───────────────────────────────────────────
//   Lower-voltage ports on the Control Hub for servo and sensor devices.
//   Role: %%BLANK_servo_port%%`,
      blanks: {
        battery: {
          options: [
            'Stores and delivers 12V DC power to the entire robot; if the battery is low, damaged, or disconnected, the robot has no power and cannot move or run code — always check the battery charge before a match and inspect it for swelling or damage',
            'Converts AC power from the wall into DC power suitable for robot motors and servos; must be recharged between every match',
            'Provides backup power when the main power switch is OFF; keeps the Control Hub running during robot transport between matches',
            'Regulates voltage to exactly 5V for the Control Hub and 12V for the motors; prevents voltage spikes from damaging electronic components',
          ],
          correct: 'Stores and delivers 12V DC power to the entire robot; if the battery is low, damaged, or disconnected, the robot has no power and cannot move or run code — always check the battery charge before a match and inspect it for swelling or damage',
        },
        connector: {
          options: [
            'The main break point between battery and robot harness — it must be fully seated and latched so it cannot pull out under robot acceleration; a loose or arcing connector causes intermittent power loss mid-match and can score a critical match failure',
            'Converts 12V battery power to the lower voltages (5V and 3.3V) needed by sensors and the Control Hub processor; a failed connector means the robot runs at full 12V and damages electronics',
            'Acts as a fuse — if robot current draw exceeds the safe limit, the connector opens and disconnects power; must be reset between matches by unplugging and re-plugging',
            'Filters electromagnetic interference from the battery wires to prevent noise from corrupting the Control Hub sensor readings; a corroded connector causes sensor drift',
          ],
          correct: 'The main break point between battery and robot harness — it must be fully seated and latched so it cannot pull out under robot acceleration; a loose or arcing connector causes intermittent power loss mid-match and can score a critical match failure',
        },
        hub: {
          options: [
            'Runs the robot\'s Java OpMode, distributes 12V power to motor ports, provides 5V regulated power to servo ports, communicates with the Driver Station over Wi-Fi, and reads connected sensors; if the Control Hub loses power or crashes, the entire robot stops immediately',
            'Translates the battery\'s 12V DC into the PWM signals that servo motors understand; must be programmed with the correct servo position range before each match',
            'Acts as the main fuse and circuit breaker for the robot; automatically disconnects motor power if any single motor draws more than 20A to protect wiring from overheating',
            'Stores the robot\'s autonomous program and replays it during the autonomous period; the program must be uploaded via USB before each competition day',
          ],
          correct: 'Runs the robot\'s Java OpMode, distributes 12V power to motor ports, provides 5V regulated power to servo ports, communicates with the Driver Station over Wi-Fi, and reads connected sensors; if the Control Hub loses power or crashes, the entire robot stops immediately',
        },
        motor_port: {
          options: [
            'Delivers regulated 12V power and PWM direction/speed signals to each drive motor; also receives encoder signals back from the motor so the Control Hub can track wheel position — a loose motor port cable causes erratic motor behavior or a dead motor',
            'Provides 5V power to encoder sensors only; motor power itself comes from a separate high-current bus; mixing up ports causes motors to run at half power',
            'Sets the maximum RPM of each connected motor by programming a software cap through the REV Hardware Client before the season begins',
            'Connects to the robot\'s four-motor driver board, which converts the Control Hub\'s low-current signals into the high-current drive signals the motors need',
          ],
          correct: 'Delivers regulated 12V power and PWM direction/speed signals to each drive motor; also receives encoder signals back from the motor so the Control Hub can track wheel position — a loose motor port cable causes erratic motor behavior or a dead motor',
        },
        servo_port: {
          options: [
            'Provides 5V regulated power and PWM position signals to servo actuators and 3.3V/5V to sensors; because servo ports share a common 5V bus, drawing too much current (many servos at once) can brown out the servo bus and cause all servos to twitch or lose position',
            'Delivers 12V directly to servo motors; servos are rated for higher voltage than motors because they need more torque for precision positioning tasks',
            'Connects to the robot\'s expansion slot for adding a second battery when the robot needs extra power for high-current servos on the scoring mechanism',
            'Provides analog voltage output that sensors use to report distance and color readings; servos are connected here because they also output an analog position signal',
          ],
          correct: 'Provides 5V regulated power and PWM position signals to servo actuators and 3.3V/5V to sensors; because servo ports share a common 5V bus, drawing too much current (many servos at once) can brown out the servo bus and cause all servos to twitch or lose position',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Battery: energy source. Connector: main break point — must be fully seated. ' +
        'Control Hub: brain + power distributor. Motor port: 12V + PWM + encoder. ' +
        'Servo port: 5V regulated — shared bus means overloading causes brownout.',
      explanation:
        'FTC robots have a simple series power path: battery → connector → Control Hub → ports → devices. ' +
        'Every component in this chain is a single point of failure. A battery connection that loses contact ' +
        'for 50ms during a match resets the Control Hub and stops the robot mid-scoring. ' +
        'Understanding this path is the first step to preventing in-match electrical failures.\n\n' +
        '🔌 Safety Tip: Before every match, trace the power path by hand. ' +
        'Press every connector. Confirm the main connector is fully seated and latched.',
    },

    // ── 2. Fill-Blanks — Electrical Safety ────────────────────────────────────
    {
      id:    'e1-ex-2',
      title: 'Activity 2 — Electrical Safety',
      kind:  'fill-blanks',
      description:
        'Five situations arise in the pit or on the practice field. ' +
        'For each one, decide whether it is Safe or Unsafe — and understand why. ' +
        'One wrong call at a competition can mean a failed inspection or a damaged robot.',
      codeTemplate:
`// ── ELECTRICAL SAFETY ASSESSMENT ─────────────────────────────────

// ── Situation 1 ───────────────────────────────────────────────────
//   Your robot fell off the ramp during practice. The LiPo battery
//   took a hard impact on the concrete floor.
//   Action: Pick it up and immediately continue using it.
//   Assessment: %%BLANK_drop%%

// ── Situation 2 ───────────────────────────────────────────────────
//   Before turning the robot on, your drive coach presses firmly on
//   every cable connector to verify each one is fully seated.
//   Assessment: %%BLANK_connectors%%

// ── Situation 3 ───────────────────────────────────────────────────
//   During pit inspection you notice the red power wire has a small
//   nick in the insulation exposing bare copper. The match starts
//   in 45 minutes. You decide it can wait until after the match.
//   Assessment: %%BLANK_nick%%

// ── Situation 4 ───────────────────────────────────────────────────
//   Before re-routing cables near the drivetrain, your lead
//   technician turns the main power switch OFF and disconnects
//   the battery from the harness.
//   Assessment: %%BLANK_power_off%%

// ── Situation 5 ───────────────────────────────────────────────────
//   Between matches, the robot is left powered on and unattended
//   in the pit while the team watches the current match on field.
//   Assessment: %%BLANK_unattended%%`,
      blanks: {
        drop: {
          options: [
            'Unsafe — a hard impact can damage LiPo cells internally without visible external signs; a damaged LiPo can swell, overheat, or in rare cases vent gas; inspect the battery for physical deformation and measure resting voltage before reusing it, and retire it if anything is abnormal',
            'Safe — LiPo batteries are designed to survive competition drops and can be used immediately after impact as long as no cracking or leaking is visible',
            'Safe — FTC batteries have built-in impact protection circuits that automatically disable the battery if cell damage is detected during an impact',
            'Unsafe — all batteries must be returned to the robot crate immediately after any contact with the floor, regardless of whether damage occurred',
          ],
          correct: 'Unsafe — a hard impact can damage LiPo cells internally without visible external signs; a damaged LiPo can swell, overheat, or in rare cases vent gas; inspect the battery for physical deformation and measure resting voltage before reusing it, and retire it if anything is abnormal',
        },
        connectors: {
          options: [
            'Safe — pressing each connector to confirm full seating is a standard pre-match check that prevents in-match power loss from vibration-loosened connections; this is correct practice and should be on every team\'s pre-match checklist',
            'Unsafe — pressing connectors while the robot is powered off can dislodge connectors that were previously seated correctly; only check connectors with the robot powered on',
            'Unsafe — connector verification is the drive coach\'s job and should only be done by a certified FTC referee during the official robot inspection, not in the pit',
            'Safe, but only if the robot is powered on so the team can confirm each component responds after the connector is pressed',
          ],
          correct: 'Safe — pressing each connector to confirm full seating is a standard pre-match check that prevents in-match power loss from vibration-loosened connections; this is correct practice and should be on every team\'s pre-match checklist',
        },
        nick: {
          options: [
            'Unsafe — exposed bare copper in a power wire can contact the metal chassis or other components, creating a short circuit that drains the battery, trips protection circuits, and can cause wiring damage or a fire; replace or properly tape the damaged section before the match, not after',
            'Safe — small nicks in insulation are cosmetic only; as long as the copper strand is not completely severed, the wire is electrically functional and does not need immediate repair',
            'Safe — FTC competition wiring operates at low voltage (12V) which is not hazardous; minor insulation damage does not present a safety risk under normal competition conditions',
            'Unsafe — any wire damage must be reported to the head referee, who will make the robot ineligible to compete until the wire is replaced by a certified technician',
          ],
          correct: 'Unsafe — exposed bare copper in a power wire can contact the metal chassis or other components, creating a short circuit that drains the battery, trips protection circuits, and can cause wiring damage or a fire; replace or properly tape the damaged section before the match, not after',
        },
        power_off: {
          options: [
            'Safe — working on any electrical system with power removed is the correct and required procedure; turning off the main switch and disconnecting the battery eliminates all risk of accidental motor activation or short circuit while cables are being moved',
            'Unsafe — the Control Hub must remain powered on so the technician can see live system status while re-routing cables; working with power off means wiring errors won\'t be detected until the robot is powered back on',
            'Safe, but unnecessary — the FTC robot\'s current-limiting firmware prevents any accidental motor activation, so working with the robot powered on is equally safe',
            'Unsafe — disconnecting the battery while cables are being re-routed can corrupt the Control Hub\'s saved configuration and require a full re-flash before the robot can be used',
          ],
          correct: 'Safe — working on any electrical system with power removed is the correct and required procedure; turning off the main switch and disconnecting the battery eliminates all risk of accidental motor activation or short circuit while cables are being moved',
        },
        unattended: {
          options: [
            'Unsafe — a powered robot left unattended in a pit can activate unexpectedly if a gamepad button is pressed accidentally, potentially causing the robot to drive into people or equipment; always power off the robot when it is unattended',
            'Safe — the robot cannot move without an active OpMode running on the Control Hub; a powered robot in the pit is safe because no one is holding a gamepad',
            'Safe — the robot\'s battery protection circuit automatically switches the robot to standby mode after 2 minutes of inactivity, preventing any accidental movement',
            'Safe as long as the main drive motors are physically blocked; with wheels blocked, an accidentally activated robot cannot move even if a button is pressed',
          ],
          correct: 'Unsafe — a powered robot left unattended in a pit can activate unexpectedly if a gamepad button is pressed accidentally, potentially causing the robot to drive into people or equipment; always power off the robot when it is unattended',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Battery impact → inspect before using. Pre-match connector press → Safe. ' +
        'Nicked insulation → fix now, not later. Power off before wiring work → Safe. ' +
        'Robot unattended while powered → Unsafe.',
      explanation:
        'Three of the five situations are Unsafe: battery impact (internal damage risk), ' +
        'damaged insulation (short circuit risk), and unattended powered robot (accidental activation risk). ' +
        'Two are Safe: pressing connectors before the match and turning off power before wiring work. ' +
        'FTC competitions move fast — 12 minutes between matches. The pressure to skip safety checks ' +
        'is real. Teams that build safety habits into their routine eliminate an entire category of ' +
        'match failures.\n\n' +
        '🔌 Safety Tip: One student owns electrical safety at every competition. ' +
        'That person\'s job is to stop the team from skipping steps under time pressure.',
    },

    // ── 3. Variable-Match — Identify the Components ────────────────────────────
    {
      id:    'e1-ex-3',
      title: 'Activity 3 — Identify the Components',
      kind:  'variable-match',
      description:
        'Match each FTC electrical component on the left to its correct function on the right. ' +
        'These are the seven components you will encounter on every FTC robot.',
      variableMatch: {
        pairs: [
          { varId: 'vm-battery',  varName: '🔋 Battery',        valueId: 'val-battery'  },
          { varId: 'vm-hub',      varName: '🧠 Control Hub',    valueId: 'val-hub'      },
          { varId: 'vm-motor',    varName: '⚙️ Drive Motor',    valueId: 'val-motor'    },
          { varId: 'vm-servo',    varName: '🦾 Servo',          valueId: 'val-servo'    },
          { varId: 'vm-enc',      varName: '📡 Encoder Cable',  valueId: 'val-enc'      },
          { varId: 'vm-motcable', varName: '🔌 Motor Cable',    valueId: 'val-motcable' },
          { varId: 'vm-pwr',      varName: '⚡ Power Cable',    valueId: 'val-pwr'      },
        ],
        values: [
          { id: 'val-battery',  display: 'Primary energy source — 12V DC, stores energy for the entire robot' },
          { id: 'val-hub',      display: 'Brain + distributor — runs OpMode code, routes power to all ports' },
          { id: 'val-motor',    display: 'Electromechanical converter — turns electrical energy into rotation' },
          { id: 'val-servo',    display: 'Precision actuator — moves to exact angular positions on command (0–1.0)' },
          { id: 'val-enc',      display: 'Position reporter — carries shaft rotation count back to the Control Hub' },
          { id: 'val-motcable', display: 'High-current carrier — delivers 12V and PWM signals from port to motor' },
          { id: 'val-pwr',      display: 'Trunk line — connects the battery Anderson/XT30 to the Control Hub' },
        ],
      },
      hint:
        'Battery = source. Control Hub = brain and distributor. Motor = rotation from electricity. ' +
        'Servo = angular position. Encoder = shaft position reporter (not power, data only). ' +
        'Motor cable = power to motor. Power cable = battery to hub trunk line.',
      explanation:
        'The key distinction to remember: the encoder cable carries data (shaft position counts) ' +
        'not power — it plugs into the encoder port on the motor and the encoder port on the hub. ' +
        'The motor cable carries power (12V) and PWM signals and plugs into the motor port on the hub. ' +
        'Swapping these damages nothing but the motor will not report position, ' +
        'so autonomous positioning will fail silently.\n\n' +
        'Servo cables carry both 5V power and PWM signal in a single 3-wire connector ' +
        '(Ground, Power, Signal). They must always plug into servo ports — not motor ports — ' +
        'because servo ports provide regulated 5V.',
    },

    // ── 4. Drag-Blocks — Build the Power Path ─────────────────────────────────
    {
      id:    'e1-ex-4',
      title: 'Activity 4 — Build the Power Path',
      kind:  'drag-blocks',
      description:
        'Arrange the electrical components in the correct order to build a complete FTC power path ' +
        'from energy source to powered device. Remove any blocks that do not belong in this path.',
      blocks: [
        { id: 'pp-battery',   label: 'Battery',       code: '🔋 12V LiPo Battery — primary energy source' },
        { id: 'pp-connector', label: 'Connector',     code: '🔌 Anderson/XT30 Main Power Connector' },
        { id: 'pp-hub',       label: 'Control Hub',   code: '🧠 REV Control Hub — receives and distributes power' },
        { id: 'pp-port',      label: 'Motor Port',    code: '⚡ Motor Port — delivers 12V + PWM to motor' },
        { id: 'pp-motor',     label: 'Motor',         code: '⚙️ Drive Motor — converts electricity to rotation' },
        // distractors
        { id: 'pp-bad1',      label: 'Wrong',         code: '📱 Android Phone — mounted on Driver Hub, not in power path' },
        { id: 'pp-bad2',      label: 'Wrong',         code: '🎮 Xbox Gamepad — sends input to Driver Station, not power path' },
      ],
      solution: ['pp-battery', 'pp-connector', 'pp-hub', 'pp-port', 'pp-motor'],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 800 },
      ],
      hint:
        'Start at the energy source (battery) → join it to the robot harness (connector) → ' +
        'reach the brain (Control Hub) → flow to the port (motor port) → arrive at the device (motor). ' +
        'The phone and gamepad are input/communication devices — they are not in the power path.',
      explanation:
        'Battery → Connector → Control Hub → Motor Port → Motor.\n\n' +
        'This five-step series path is the foundation of every FTC robot electrical system. ' +
        'Power never skips a step. If any element in the chain fails or disconnects, ' +
        'power cannot reach the motor.\n\n' +
        'The Android phone and Xbox gamepad are distractors — both are part of the ' +
        'communication system (Driver Station → Wi-Fi → Control Hub), not the power path. ' +
        'They do not carry electrical power to any actuator.\n\n' +
        '🔌 Coach Tip: Draw your team\'s full power path on a whiteboard at the start of the season. ' +
        'Every team member should be able to trace power from the battery to every motor by hand.',
    },

    // ── 5. Read-Only — Mission Challenge Intro ─────────────────────────────────
    {
      id:    'e1-ex-5',
      title: '⭐ Mission Challenge — Robot Inspection',
      kind:  'read-only',
      description:
        'You have completed all four activities. Now apply your knowledge in the Mission Challenge. ' +
        'Robot APEX-7 needs to pass electrical inspection before the first qualification match. ' +
        'Your task: verify the power path, identify any unsafe conditions, and confirm all ' +
        'connections are secure. Then prove what you know in the five-question quiz.',
      code:
`// ── ELECTRICAL INSPECTION MISSION ─────────────────────────────────
//    Robot: APEX-7 · Target: Pass Electrical Inspection
//    Time to match: 20 minutes

// Mission tasks:
//   1. Connect the battery correctly
//      → Seat the Anderson connector fully until it latches
//      → Verify polarity: red(+) to red(+), black(−) to black(−)

//   2. Verify cables are secure
//      → Press every motor port cable — no movement means correct
//      → Press every servo port cable — check 3-wire seating
//      → Confirm encoder cables are in encoder ports (not motor ports)

//   3. Identify damaged wiring
//      → Inspect all wires for nicks, fraying, or exposed copper
//      → Flag any wire that contacts a moving part or the frame
//      → Tag any connector with burn marks or corrosion

//   4. Ensure power reaches all required devices
//      → Turn on main switch, check all four motor LEDs on Control Hub
//      → Verify servo bus LED on Control Hub is active
//      → Run a quick driver test: all four wheels, arm, and claw

// Electrical Readiness Score:
//   4/4 tasks complete = 100% — Ready for competition
//   3/4 tasks = 75% — At risk, complete remaining task
//   ≤2/4 tasks = Fail — Robot cannot take the field

// Press Continue to begin the Knowledge Check Quiz.`,
      highlightLines: [19],
    },

  ],

  // ── Knowledge Check Quiz — 5 Questions ───────────────────────────────────────
  quiz: [
    {
      question: 'What is the primary power source for an FTC robot?',
      choices: [
        'A 12V LiPo (Lithium Polymer) battery, which delivers direct current to the Control Hub and all connected motors, servos, and sensors',
        'Four AA alkaline batteries mounted in a holder on the chassis, providing low-current power to all robot systems',
        'A USB power bank connected to the Android phone, which distributes power to the Control Hub via the OTG cable',
        'An AC-to-DC adapter that plugs into the field perimeter wall during the match, providing continuous regulated power',
      ],
      correctIndex: 0,
      explanation:
        'FTC robots are powered by a single 12V LiPo (Lithium Polymer) battery. ' +
        'LiPo batteries provide the high current (up to 20A+ peak) that drive motors demand during acceleration. ' +
        'AA batteries cannot deliver sufficient current, USB power banks are not rated for robot use, ' +
        'and FTC robots are fully untethered — no wall power is available during matches.',
    },
    {
      question: 'Why must damaged wire insulation be repaired or replaced before a robot can compete?',
      choices: [
        'Bare copper wire can contact the metal robot frame or other wires, creating a short circuit that drains the battery rapidly, damages electronics, and can cause heat or fire in the wiring harness',
        'Damaged insulation causes signal noise that confuses the Control Hub\'s OpMode, making the robot move erratically even with correct code',
        'Inspectors will fail any robot with damaged insulation as a cosmetic issue, regardless of whether the wire is electrically functional',
        'Damaged insulation increases wire resistance, causing voltage drops that make motors run at reduced speed without indicating any error',
      ],
      correctIndex: 0,
      explanation:
        'A short circuit occurs when bare wire contacts a conductor it should not — typically the metal robot frame. ' +
        'This creates a very low-resistance path that draws enormous current, rapidly heating the wire, ' +
        'potentially tripping protection circuits, and in worst cases causing a fire in the wiring harness. ' +
        'In a competition, a short mid-match stops the robot entirely and may damage the Control Hub. ' +
        'Damaged insulation must be repaired with electrical tape or replaced before competing.',
    },
    {
      question: 'Which FTC component runs the robot\'s Java OpMode code, receives power from the battery, and distributes it to motors, servos, and sensors?',
      choices: [
        'The REV Control Hub',
        'The REV Expansion Hub',
        'The Android Driver Hub',
        'The REV Servo Controller',
      ],
      correctIndex: 0,
      explanation:
        'The REV Control Hub is the central computer and power distributor of an FTC robot. ' +
        'It runs the Java OpMode directly (no separate phone required in newer FTC configurations), ' +
        'receives 12V from the battery, and provides motor ports (12V), servo ports (5V regulated), ' +
        'and I2C/digital/analog sensor ports. ' +
        'The Expansion Hub adds extra ports but is controlled by the Control Hub. ' +
        'The Driver Hub is the handheld device used by the drive coach at the field perimeter.',
    },
    {
      question: 'What is the correct first step before working on an FTC robot\'s electrical system (re-routing cables, replacing a motor, adjusting connectors)?',
      choices: [
        'Turn the main power switch OFF and disconnect the battery from the harness, ensuring no current can flow through any part of the electrical system',
        'Put on rubber-insulated gloves to protect against shock from the 12V robot battery before touching any electrical component',
        'Connect a multimeter to the battery terminals to verify the voltage is below 10V, which indicates it is safe to work on the system',
        'Notify the head referee that electrical work is in progress so the field can be cleared of spectators before work begins',
      ],
      correctIndex: 0,
      explanation:
        '12V LiPo batteries are low-voltage and not an electrocution risk — rubber gloves are not needed. ' +
        'But the high current (20+ amps available) means a short circuit from a dropped tool or misrouted wire ' +
        'can instantly damage components, generate heat, or spark. ' +
        'Removing the power source eliminates all risk. The correct procedure is always: ' +
        'switch off → disconnect battery → work safely. Reconnect only after work is complete and inspected.',
    },
    {
      question: 'Why must the main battery connector (Anderson/XT30) be fully seated and mechanically latched before a robot runs?',
      choices: [
        'A loose or partially-seated connector can arc (spark) under the high current drawn during motor acceleration, cause intermittent power loss mid-match that resets the Control Hub, or disconnect entirely and stop the robot',
        'A loose connector reduces the battery voltage delivered to the Control Hub, causing the robot to run at reduced speed but otherwise function normally throughout the match',
        'FTC inspection rules require a latched connector as a cosmetic standard; the electrical performance is identical whether the connector is fully latched or partially seated',
        'A loose connector allows electromagnetic interference from the battery wires to disrupt the Control Hub\'s Wi-Fi signal to the Driver Station, causing control lag',
      ],
      correctIndex: 0,
      explanation:
        'High-current connections that are not fully seated have higher contact resistance at the metal-to-metal interface. ' +
        'When the robot accelerates and draws 10-20+ amps, this resistance generates heat and causes voltage to drop momentarily. ' +
        'In severe cases, the connection can arc (produce a small spark), which erodes the connector contacts over time. ' +
        'More dangerously, vibration from driving can cause a partially-seated connector to disconnect mid-match, ' +
        'instantly cutting power to the Control Hub, resetting the robot, and ending scoring for the remainder of that match.',
    },
  ],
};
