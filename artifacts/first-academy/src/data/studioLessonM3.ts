import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-026 — "Drivetrains – How FTC Robots Move" ───────────────────────────
// Lesson M3 in the Mechanical series.
// Teaches the four common FTC drivetrain types: Tank, Mecanum, Omni, Traction.
// Covers advantages/disadvantages, wheel types, game strategy, and diagnosis.
// 100 XP · Drive Specialist badge · ~25-30 min

export const STUDIO_LESSON_M3: StudioLesson = {
  missionId:  'MSN-026',
  title:      'Drivetrains – How FTC Robots Move',
  subtitle:   'Tank, Mecanum, Omni, and Traction drives.',
  xp:         100,
  badge:      'drive-specialist',
  badgeEmoji: '🛞',
  badgeLabel: 'Drive Specialist',
  passThreshold: 4,

  completionMessage:
    "You can now identify all four common FTC drivetrain types, explain how each one " +
    "moves, and choose the right drivetrain for different game strategies. You " +
    "understand the trade-offs between simplicity, traction, and maneuverability — " +
    "and you can diagnose the most common drivetrain problems. Ready for M4.",

  exercises: [

    // ── 1. Read-Only — Meet the Drivetrains ──────────────────────────────────
    {
      id:    'm3-ex-1',
      title: 'Meet the Four Drivetrains',
      kind:  'read-only',
      description:
        'FTC teams choose from four main drivetrain designs. Each has a different ' +
        'wheel type, movement capability, and set of trade-offs. Read through all ' +
        'four — you will compare and apply them in the activities below.',
      code:
`// ── 1. TANK DRIVE ────────────────────────────────────────────────
//   Wheels: Standard traction wheels (4 or 6 wheel)
//   Movement: Forward / backward / turn by powering sides at
//             different speeds (differential steering)
//   Advantages: Simple to build & code. High pushing power.
//               Reliable — few failure points.
//   Disadvantages: Cannot strafe. Wide turning radius.
//   FTC uses: Defensive/pushing robots, heavy-load lifts,
//             beginner teams, robots that do not need side movement.

// ── 2. MECANUM DRIVE ─────────────────────────────────────────────
//   Wheels: Mecanum wheels — angled rollers at 45° around the rim
//   Movement: Forward / backward / turn / STRAFE in any direction
//             by controlling each wheel's speed independently
//   Advantages: Holonomic (full 2-D translation). Precise alignment.
//               Fast cycle times in any direction.
//   Disadvantages: Less pushing power than tank. Rollers wear.
//                  Slips on uneven or debris-covered floors.
//   FTC uses: Fast-cycle scoring, precise endgame parking,
//             tight-space navigation, most competitive FTC teams.

// ── 3. OMNI DRIVE ────────────────────────────────────────────────
//   Wheels: Omni wheels — perpendicular rollers around the rim
//   Movement: Full holonomic motion, typically with 3 or 4 wheels
//             arranged at angles (X-drive, H-drive, etc.)
//   Advantages: Very smooth holonomic motion. Lightweight.
//               Good for tight spaces.
//   Disadvantages: Low pushing power. More complex geometry.
//                  Limited torque; not ideal for heavy robots.
//   FTC uses: Lightweight scoring robots, exhibition robots,
//             teams that need full holonomic motion on a budget.

// ── 4. TRACTION WHEEL DRIVE ──────────────────────────────────────
//   Wheels: High-grip rubber or foam traction wheels
//   Movement: Forward / backward / turn (like Tank Drive)
//             No strafing — wheels grip the floor strongly.
//   Advantages: Maximum traction. Resistant to being pushed.
//               Rarely slips. Great on debris or rough fields.
//   Disadvantages: Cannot strafe. Similar to Tank — simpler,
//                  but fewer configuration options.
//   FTC uses: Defensive bots, robots that must hold position,
//             fields with slippery or uneven surfaces.`,
      highlightLines: [2, 11, 20, 29],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'The four drivetrain families cover a spectrum from simple-and-powerful (Tank/Traction) ' +
        'to agile-and-complex (Mecanum/Omni). No drivetrain is universally best — the choice ' +
        'depends on the game, the team\'s build experience, and the robot\'s weight. ' +
        'In recent FTC seasons, Mecanum Drive is the most common at high levels of competition ' +
        'because modern games reward precise positioning and fast cycling.',
    },

    // ── 2. Fill-Blanks — Drive Capabilities ──────────────────────────────────
    {
      id:    'm3-ex-2',
      title: 'Drive Capabilities',
      kind:  'fill-blanks',
      description:
        'Each drivetrain has different movement capabilities. ' +
        'Complete the capability profile for each type.',
      codeTemplate:
`// ── Strafing (moving sideways without turning) ───────────────────
//   Tank Drive:    %%BLANK_tank_strafe%%
//   Mecanum Drive: can strafe in any direction
//   Omni Drive:    can strafe in any direction
//   Traction Drive:%%BLANK_traction_strafe%%

// ── Best pushing power ────────────────────────────────────────────
//   The drivetrain with the highest defensive pushing force is
//   %%BLANK_push%%, because its wheels grip the floor directly
//   without angled rollers that can slip sideways.

// ── Most maneuverable in tight spaces ────────────────────────────
//   The drivetrain best suited for precise side-to-side positioning
//   in tight spaces is %%BLANK_strafe%%.`,
      blanks: {
        tank_strafe: {
          options: ['cannot strafe', 'can strafe 45°', 'can strafe slowly', 'can strafe with extra motors'],
          correct: 'cannot strafe',
        },
        traction_strafe: {
          options: ['cannot strafe', 'can strafe at low speed', 'can strafe 45°', 'can strafe with rollers'],
          correct: 'cannot strafe',
        },
        push: {
          options: ['Tank Drive or Traction Wheel Drive', 'Mecanum Drive', 'Omni Drive', 'H-Drive'],
          correct: 'Tank Drive or Traction Wheel Drive',
        },
        strafe: {
          options: ['Mecanum Drive', 'Tank Drive', 'Traction Wheel Drive', 'Single-wheel Drive'],
          correct: 'Mecanum Drive',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Strafing requires wheels that can generate force perpendicular to their ' +
        'rolling direction. Only wheels with angled or perpendicular rollers can do this.',
      explanation:
        'Tank and Traction drivetrains use plain wheels — they can only roll forward/backward. ' +
        'To turn, they spin opposite sides at different speeds (differential steering). ' +
        'Mecanum wheels have rollers angled at 45°; by controlling each wheel\'s speed and ' +
        'direction independently, the lateral roller forces combine to produce strafing. ' +
        'This is why Mecanum is called a "holonomic" drivetrain — it can move in any direction.',
    },

    // ── 3. Fill-Blanks — Choose the Best Drivetrain ───────────────────────────
    {
      id:    'm3-ex-3',
      title: 'Choose the Best Drivetrain',
      kind:  'fill-blanks',
      description:
        'Different FTC game strategies call for different drivetrains. ' +
        'Read each scenario and choose the best-suited drivetrain type.',
      codeTemplate:
`// ── Scenario A: Fast Cycling ──────────────────────────────────────
//   Your robot needs to collect game pieces from multiple field
//   locations quickly and deposit them without losing time to
//   realignment. Best drivetrain: %%BLANK_cycle%%

// ── Scenario B: Defensive Play ────────────────────────────────────
//   Your strategy is to block opponents and resist being pushed
//   out of a scoring zone. You need maximum traction and pushing
//   power. Best drivetrain: %%BLANK_defense%%

// ── Scenario C: Precise Endgame Alignment ────────────────────────
//   In the last 30 seconds your robot must park within a 6-inch
//   target zone. Side-to-side micro-corrections are essential.
//   Best drivetrain: %%BLANK_precise%%

// ── Scenario D: Slippery Field Surface ───────────────────────────
//   The field has polished tiles covered in game-element debris.
//   Mecanum rollers slip on debris. You need maximum grip.
//   Best drivetrain: %%BLANK_grip%%`,
      blanks: {
        cycle: {
          options: [
            'Mecanum Drive — holonomic motion eliminates realignment time',
            'Tank Drive — simple and fast',
            'Traction Drive — high grip prevents slipping',
            'Omni Drive — smooth but low torque',
          ],
          correct: 'Mecanum Drive — holonomic motion eliminates realignment time',
        },
        defense: {
          options: [
            'Tank Drive or Traction Wheel Drive — maximum grip and pushing force',
            'Mecanum Drive — can strafe away from defenders',
            'Omni Drive — lightweight and agile',
            'Any drivetrain — pushing power is the same for all',
          ],
          correct: 'Tank Drive or Traction Wheel Drive — maximum grip and pushing force',
        },
        precise: {
          options: [
            'Mecanum Drive — can make precise sideways micro-corrections',
            'Tank Drive — simple and reliable for parking',
            'Traction Wheel Drive — grip holds position',
            'Omni Drive — low torque is sufficient for parking',
          ],
          correct: 'Mecanum Drive — can make precise sideways micro-corrections',
        },
        grip: {
          options: [
            'Traction Wheel Drive — solid rubber wheels grip even on debris',
            'Mecanum Drive — rollers generate extra grip on debris',
            'Omni Drive — perpendicular rollers clear debris automatically',
            'Tank Drive with Mecanum wheels',
          ],
          correct: 'Traction Wheel Drive — solid rubber wheels grip even on debris',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 1000 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Match the scenario\'s primary challenge (speed, force, precision, or grip) ' +
        'to the drivetrain that excels at that property.',
      explanation:
        'Fast cycling → Mecanum (no realignment delays). Defensive pushing → Tank/Traction ' +
        '(wheels grip directly, no rollers to slip sideways). Precise alignment → Mecanum ' +
        '(strafing micro-corrections). Slippery debris → Traction (solid rubber grips through ' +
        'debris; Mecanum rollers ride on top of pieces and lose contact with the floor). ' +
        'Understanding these trade-offs is how experienced FTC teams choose their drivetrain.',
    },

    // ── 4. Fill-Blanks — Wheel Explorer ──────────────────────────────────────
    {
      id:    'm3-ex-4',
      title: 'Wheel Explorer',
      kind:  'fill-blanks',
      description:
        'Understanding why different wheels behave differently comes down to ' +
        'their roller geometry. Complete each explanation.',
      codeTemplate:
`// ── Mecanum Wheel — Roller Geometry ──────────────────────────────
//   The small rollers around the rim of a Mecanum wheel are
//   mounted at %%BLANK_angle%% to the wheel axle.
//   When the wheel spins, these rollers contact the floor and
//   generate a force vector at that same angle — not straight
//   forward. By combining four wheels with different spin speeds
//   and directions, the angled forces add up to produce pure
//   sideways (strafe) motion.

// ── Omni Wheel — Roller Geometry ─────────────────────────────────
//   Omni wheel rollers are mounted at %%BLANK_omni_angle%%
//   to the wheel axle. They allow the wheel to roll freely
//   in the perpendicular direction, enabling smooth holonomic
//   motion when arranged in X-drive or H-drive configurations.

// ── Traction Wheel — Floor Contact ───────────────────────────────
//   A traction wheel has no rollers — its solid rubber surface
//   contacts the floor directly. This means it can only roll in
//   %%BLANK_traction_dir%% and generates the highest possible
//   grip force in that direction.`,
      blanks: {
        angle: {
          options: ['45°', '90°', '30°', '60°'],
          correct: '45°',
        },
        omni_angle: {
          options: ['90°', '45°', '30°', '60°'],
          correct: '90°',
        },
        traction_dir: {
          options: [
            'one direction (forward/backward)',
            'any direction',
            'two directions',
            '45° angles only',
          ],
          correct: 'one direction (forward/backward)',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Mecanum rollers are 45° — halfway between forward and sideways. ' +
        'Omni rollers are 90° — completely perpendicular to the spin direction.',
      explanation:
        'The roller angle is the key: Mecanum rollers at 45° produce force vectors that ' +
        'can be combined mathematically to create strafing. Omni rollers at 90° allow ' +
        'free sliding perpendicular to the spin axis, which is why X-drive robots can ' +
        'glide sideways. Traction wheels have no rollers — all energy goes into grip, ' +
        'making them the strongest but least agile option.',
    },

    // ── 5. Drag-Blocks — Build the Drivetrain ────────────────────────────────
    {
      id:    'm3-ex-5',
      title: 'Build the Drivetrain',
      kind:  'drag-blocks',
      description:
        'Your team is building a Mecanum drivetrain for a fast-cycle robot. ' +
        'Arrange these seven assembly steps in the correct order.',
      blocks: [
        { id: 'mount-rails',    label: 'Frame',    code: 'Mount the chassis rails and cross members' },
        { id: 'install-motors', label: 'Motors',   code: 'Install four drive motors — one at each corner' },
        { id: 'attach-hubs',    label: 'Hubs',     code: 'Press bearings into wheel hubs and attach to motor shafts' },
        { id: 'mount-wheels',   label: 'Wheels',   code: 'Mount Mecanum wheels in the correct orientation (X-pattern)' },
        { id: 'wire-motors',    label: 'Wiring',   code: 'Connect motor cables to the Control Hub — label each port' },
        { id: 'test-spin',      label: 'Test',     code: 'Test each motor individually — confirm correct spin direction' },
        { id: 'drive-test',     label: 'Verify',   code: 'Drive the robot in all directions and verify strafe works' },
      ],
      solution: ['mount-rails', 'install-motors', 'attach-hubs', 'mount-wheels', 'wire-motors', 'test-spin', 'drive-test'],
      robotBehavior: [
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Structure before components. Components before wiring. Wiring before testing. ' +
        'Individual motor tests must pass before you test the full drivetrain.',
      explanation:
        'Mecanum wheel orientation is critical: mounted incorrectly, the robot will strafe ' +
        'diagonally instead of straight. The correct pattern from above looks like an "X" — ' +
        'each wheel\'s rollers point toward the robot\'s centre. Testing each motor individually ' +
        'before a full drive test saves time — a single reversed motor prevents strafing and ' +
        'is much easier to catch in isolation than in a full movement test.',
    },

    // ── 6. Fill-Blanks — Diagnose the Robot ──────────────────────────────────
    {
      id:    'm3-ex-6',
      title: 'Diagnose the Robot',
      kind:  'fill-blanks',
      description:
        'Your robot is showing drivetrain problems during a practice session. ' +
        'Identify the most likely mechanical cause of each symptom.',
      codeTemplate:
`// ── Symptom 1: Robot pulls left when driving straight ────────────
//   Both drivers notice the robot drifts consistently to the left.
//   Most likely cause: %%BLANK_pull%%

// ── Symptom 2: Mecanum robot cannot strafe — moves diagonally ────
//   When the driver commands a right strafe, the robot moves
//   forward-right at 45° instead of purely sideways.
//   Most likely cause: %%BLANK_strafe%%

// ── Symptom 3: One wheel spins freely — no resistance ────────────
//   During inspection, one wheel spins easily by hand with
//   almost no resistance even when the motor is powered.
//   Most likely cause: %%BLANK_spin%%`,
      blanks: {
        pull: {
          options: [
            'left motors are weaker or a left wheel has less traction than the right side',
            'the Control Hub is mounted off-centre',
            'the battery is positioned too far to the right',
            'the right side motors are spinning too fast',
          ],
          correct: 'left motors are weaker or a left wheel has less traction than the right side',
        },
        strafe: {
          options: [
            'one or more Mecanum wheels are mounted in the wrong orientation',
            'the robot is too heavy for the motors',
            'the Control Hub firmware needs updating',
            'the traction wheels are installed instead of Mecanum wheels',
          ],
          correct: 'one or more Mecanum wheels are mounted in the wrong orientation',
        },
        spin: {
          options: [
            'the shaft collar is loose or missing — the wheel is not coupled to the motor shaft',
            'the bearing is too tight and is locking the wheel',
            'the motor is running at too low a voltage',
            'the wheel is the wrong size for the drivetrain',
          ],
          correct: 'the shaft collar is loose or missing — the wheel is not coupled to the motor shaft',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'For each symptom, ask: what mechanical component, if wrong, would produce ' +
        'exactly this behaviour — and nothing else?',
      explanation:
        'Left-pull means left/right power is unequal — check motor health and wheel grip. ' +
        'Diagonal strafe is the classic Mecanum orientation mistake: one misaligned wheel ' +
        'produces a force component in the wrong direction. A freely-spinning wheel under ' +
        'power means the wheel is not mechanically coupled to the motor — the shaft collar\'s ' +
        'set screw is hand-tight (backed out) or the collar is missing. All three are ' +
        'common real-world FTC failures.',
    },

    // ── 7a. Knowledge Check: Holonomic ───────────────────────────────────────
    {
      id:    'm3-ex-7a',
      title: 'Knowledge Check: Holonomic Motion',
      kind:  'fill-blanks',
      description: 'What makes a drivetrain "holonomic"?',
      codeTemplate:
`A drivetrain is called holonomic when it can move in any
direction on the floor — forward, backward, and sideways —
without needing to %%BLANK_holo%% first.

Mecanum and Omni drivetrains are holonomic.
Tank and Traction drivetrains are non-holonomic.`,
      blanks: {
        holo: {
          options: ['rotate or turn', 'accelerate', 'brake', 'switch gears'],
          correct: 'rotate or turn',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Think about what a tank robot must do before it can move sideways.',
      explanation:
        'A non-holonomic robot (Tank, Traction) must turn its whole body to face a new ' +
        'direction before it can drive that way. A holonomic robot translates directly — ' +
        'it moves sideways without rotating. This saves time in fast-paced FTC games ' +
        'where every fraction of a second matters.',
    },

    // ── 7b. Knowledge Check: Mecanum Orientation ─────────────────────────────
    {
      id:    'm3-ex-7b',
      title: 'Knowledge Check: Mecanum Wheel Orientation',
      kind:  'fill-blanks',
      description: 'Why does Mecanum wheel orientation matter so much?',
      codeTemplate:
`On a correctly assembled Mecanum drivetrain, the four wheel
rollers form an %%BLANK_orient%% pattern when viewed from
above. If even one wheel is rotated 90°, the force vectors
no longer cancel correctly — the robot cannot strafe straight.`,
      blanks: {
        orient: {
          options: ['"X" (rollers pointing toward the centre)', '"+" (rollers pointing outward)', '"O" (rollers parallel)', '"V" (rollers pointing forward)'],
          correct: '"X" (rollers pointing toward the centre)',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Look at the roller direction of each wheel from a top-down view — they should all point inward to the same central point.',
      explanation:
        'The "X" pattern means: front-left and rear-right wheels have rollers running ' +
        'from front-right to rear-left (\\), and front-right and rear-left wheels have ' +
        'rollers running from front-left to rear-right (/). This symmetry is what allows ' +
        'the individual wheel forces to add up to a pure sideways vector during strafing.',
    },

    // ── 7c. Knowledge Check: Traction Trade-off ──────────────────────────────
    {
      id:    'm3-ex-7c',
      title: 'Knowledge Check: The Traction Trade-off',
      kind:  'fill-blanks',
      description: 'What is the key trade-off when choosing Mecanum over Tank Drive?',
      codeTemplate:
`Mecanum Drive offers greater %%BLANK_tradeoff%% than Tank Drive,
but this comes at the cost of lower pushing power and the risk
of roller slip on rough or debris-covered field surfaces.

Teams must weigh this trade-off based on the game's demands:
does the season reward agility more than defensive strength?`,
      blanks: {
        tradeoff: {
          options: ['maneuverability and positional agility', 'top speed', 'traction and grip', 'mechanical simplicity'],
          correct: 'maneuverability and positional agility',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'What is the one thing Mecanum can do that Tank Drive cannot?',
      explanation:
        'Mecanum\'s advantage is holonomic motion — it adds positional agility that Tank ' +
        'Drive cannot replicate. But every advantage has a cost: the angled rollers that ' +
        'enable strafing reduce the grip force that can be directed forward. A Tank robot ' +
        'with the same motors will out-push a Mecanum robot in a head-on pushing match. ' +
        'Top FTC teams choose Mecanum when the season game rewards fast, precise cycling ' +
        'over defensive strength.',
    },

  ],

  // ── Final Quiz ──────────────────────────────────────────────────────────────

  quiz: [
    {
      question: 'Which FTC drivetrain can strafe (move sideways without turning)?',
      choices: [
        'Tank Drive only',
        'Traction Wheel Drive only',
        'Mecanum Drive and Omni Drive',
        'All four drivetrains can strafe',
      ],
      correctIndex: 2,
      explanation:
        'Mecanum and Omni drivetrains are holonomic — their wheel roller geometry generates ' +
        'lateral force components that sum to produce sideways translation. Tank Drive and ' +
        'Traction Wheel Drive use plain wheels that can only roll forward or backward; to ' +
        'move sideways they must turn their whole body first.',
    },
    {
      question: 'Why do Mecanum wheels allow a robot to strafe?',
      choices: [
        'The wheels are wider than normal, providing more contact area',
        'The rollers are angled at 45° and generate lateral force vectors that combine to produce sideways motion',
        'The motors run in reverse to push the robot sideways',
        'The wheels are lighter, so the robot can pivot without friction',
      ],
      correctIndex: 1,
      explanation:
        'Mecanum rollers are angled at 45° to the axle. When a wheel spins, each roller ' +
        'contacts the floor and produces a force at 45°. By independently controlling the ' +
        'speed and direction of all four wheels, teams can make these force vectors add up ' +
        'to produce pure forward, backward, sideways, or diagonal motion — without rotating.',
    },
    {
      question: 'An FTC team wants maximum pushing power to play defence. Which drivetrain should they choose?',
      choices: [
        'Mecanum Drive — the rollers provide extra grip',
        'Omni Drive — the lightweight design allows faster acceleration',
        'Tank Drive or Traction Wheel Drive — solid wheels grip the floor directly with no rollers to slip',
        'Any drivetrain — pushing power depends only on motor strength',
      ],
      correctIndex: 2,
      explanation:
        'Solid traction wheels (Tank or Traction Drive) direct all motor force into ' +
        'forward grip because the wheels cannot slip sideways. Mecanum and Omni wheels ' +
        'have rollers that can slip laterally under high side forces — they lose traction ' +
        'in a pushing match against a robot with solid wheels.',
    },
    {
      question: 'A Mecanum robot commands a right strafe but moves diagonally instead. What is the most likely cause?',
      choices: [
        'The motors are producing too much torque',
        'One or more Mecanum wheels are installed in the wrong orientation',
        'The battery voltage is too low for strafing',
        'The Control Hub firmware is outdated',
      ],
      correctIndex: 1,
      explanation:
        'Correct Mecanum strafing requires all four wheels in the "X" roller pattern. ' +
        'If any wheel is rotated 90° (so its rollers face the wrong way), the combined ' +
        'force vector is no longer purely sideways — the robot moves diagonally. This is ' +
        'one of the most common Mecanum assembly mistakes in FTC.',
    },
    {
      question:
        'Which drivetrain is generally recommended for beginner FTC teams who want a reliable, easy-to-code robot?',
      choices: [
        'Omni Drive — lightweight and holonomic',
        'Mecanum Drive — most competitive teams use it',
        'Tank Drive — simple differential steering, straightforward code, high reliability',
        'Traction Wheel Drive with four motors — maximum power output',
      ],
      correctIndex: 2,
      explanation:
        'Tank Drive uses differential steering — you power the left and right sides at ' +
        'different speeds to turn. There are no angled rollers to orient correctly, no ' +
        'complex strafing code, and fewer mechanical failure points. Beginner teams can ' +
        'have a Tank Drive robot driving confidently in an hour. Mecanum offers more capability ' +
        'but requires correct wheel orientation and more complex motor-mixing code.',
    },
  ],
};
