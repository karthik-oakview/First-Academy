import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-032 — "Robot Design Strategy" ───────────────────────────────────────
// Lesson M9 in the Mechanical series.
// Teaches FTC robot design trade-offs: drivetrain, lift, end effector selection,
// balancing competing priorities, and evaluating robot designs.
// 100 XP · Robot Designer badge · ~20-25 min

export const STUDIO_LESSON_M9: StudioLesson = {
  missionId:  'MSN-032',
  title:      'Robot Design Strategy – Think Like an FTC Engineer',
  subtitle:   'Great FTC robots are built around smart trade-offs, not perfect solutions.',
  xp:         100,
  badge:      'robot-designer',
  badgeEmoji: '🏗️',
  badgeLabel: 'Robot Designer',
  passThreshold: 4,

  completionMessage:
    'You now think like an FTC design engineer. You can analyze game objectives, ' +
    'select mechanisms that match the game strategy, balance competing design priorities, ' +
    'and evaluate robot designs for strengths and weaknesses. ' +
    'There is no single perfect FTC robot — only smart trade-offs made with clear goals in mind. ' +
    'You are ready for the Mechanical Academy Final Challenge.',

  exercises: [

    // ── 1. Read-Only — Understand the Game ───────────────────────────────────
    {
      id:    'm9-ex-1',
      title: 'Understand the Game',
      kind:  'read-only',
      description:
        'Every FTC robot design starts with the game. Read through the game brief below ' +
        'and identify what capabilities your robot must have to compete successfully. ' +
        'Each game objective maps directly to a mechanism you will need to build.',
      code:
`// ── FTC GAME BRIEF — APEX CHALLENGE ──────────────────────────────
//    Season objective: Outscore the opposing alliance in 2:30 matches.

// ── FIELD LAYOUT ─────────────────────────────────────────────────
//   Two alliances · Four robots · One shared field
//   Field: 12 ft × 12 ft with two scoring zones and one park zone

// ── GAME PIECES ──────────────────────────────────────────────────
//   CONES  — Tall conical pieces scattered across the field floor
//             → Robot must collect from the floor

//   BLOCKS — Cube-shaped pieces stacked on junction posts
//             → Robot must score at LOW junction  (6 in off ground)
//             → Robot must score at HIGH junction (24 in off ground)

// ── SCORING ──────────────────────────────────────────────────────
//   Low  junction:  2 points per cone or block
//   High junction:  5 points per cone or block
//   Park (endgame): 10 points for fully inside park zone
//   Autonomous:     Bonus 20 points for completing auto sequence

// ── ROBOT CAPABILITIES REQUIRED ──────────────────────────────────
//
//   [1] COLLECTION    Robot must pick up cones and blocks from the floor
//                     → Needs an end effector that handles both shapes
//
//   [2] LOW SCORING   Robot must place pieces on a 6-inch junction post
//                     → Lift or arm must reach at least 8 inches
//
//   [3] HIGH SCORING  Robot must place pieces on a 24-inch junction post
//                     → Lift or arm must reach at least 26 inches
//
//   [4] NAVIGATION    Robot must maneuver through a crowded field
//                     → Drivetrain must handle tight turns and obstacles
//
//   [5] PARKING       Robot must stop inside the park zone at match end
//                     → Drivetrain and driver strategy must account for this

// ── TRADE-OFF INSIGHT ─────────────────────────────────────────────
//   A robot optimized for HIGH scoring will be taller and heavier.
//   A lighter, faster robot parks more reliably but scores fewer high points.
//   Your design must balance these competing priorities for your team's strategy.`,
      highlightLines: [22, 23, 26, 27, 30, 31],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'Every mechanism on your robot exists because the game requires it. The game brief ' +
        'translates directly into a requirements list: you need a collector, a lift that reaches ' +
        '26 inches, a drivetrain that navigates a crowded field, and a driver strategy that ' +
        'includes parking.\n\n' +
        'Notice the trade-off already embedded in the game: high junction scoring (5 pts each) ' +
        'rewards a tall, capable robot — but a tall robot is heavier, harder to balance, and ' +
        'slower to maneuver to the park zone. Your design strategy is a series of choices about ' +
        'which objectives to prioritize and which to accept doing less well.\n\n' +
        '🏁 Coach Tip: Before choosing any mechanism, write down the game objectives in order ' +
        'of points per match. Design around the highest-value objectives first.',
    },

    // ── 2. Fill-Blanks — Design Decisions ────────────────────────────────────
    {
      id:    'm9-ex-2',
      title: 'Design Decisions',
      kind:  'fill-blanks',
      description:
        'Every FTC robot requires four key design decisions. For each one, select the option ' +
        'that best fits the Apex Challenge game objectives you just analyzed. Each choice ' +
        'immediately updates the robot\'s performance profile.',
      codeTemplate:
`// ── ROBOT DESIGN CONFIGURATION ────────────────────────────────────

// ── Decision 1: Drivetrain ────────────────────────────────────────
//   The drivetrain moves your robot around the field.
//   Apex Challenge has tight corridors and requires precise positioning.
//   Best choice: %%BLANK_drive%%

// ── Decision 2: Lift Mechanism ────────────────────────────────────
//   The lift must place pieces on a 24-inch junction post.
//   The robot also needs consistent, repeatable positioning.
//   Best choice: %%BLANK_lift%%

// ── Decision 3: End Effector ──────────────────────────────────────
//   The robot must collect both cones (tall, conical) and blocks (cubic).
//   Collection speed matters — faster intake means more scoring cycles.
//   Best choice: %%BLANK_effector%%

// ── Decision 4: Design Priority ───────────────────────────────────
//   Your team is new to FTC and this is your first competition season.
//   Reliability matters more than maximum performance right now.
//   Best choice: %%BLANK_priority%%`,
      blanks: {
        drive: {
          options: [
            'Mecanum wheels — allow the robot to strafe sideways and rotate independently, enabling precise positioning in tight corridors without requiring a 3-point turn',
            'Tank drive — powerful and simple, but requires the robot to turn by spinning opposite wheels, making precise corner positioning difficult in tight spaces',
            'Swerve drive — provides maximum maneuverability but requires complex mechanical and software design, beyond typical FTC team resources',
            'Single-motor drive — simplest possible drivetrain but cannot navigate the Apex field effectively with only one driven wheel',
          ],
          correct: 'Mecanum wheels — allow the robot to strafe sideways and rotate independently, enabling precise positioning in tight corridors without requiring a 3-point turn',
        },
        lift: {
          options: [
            'Linear slides — extend vertically in a straight line to a repeatable height, allowing consistent placement on both the 6-inch and 24-inch junction posts with minimal tuning',
            'Pivot arm — simpler to build but reaches the 24-inch post at an angle, making consistent tip-to-post placement harder to program and execute under match pressure',
            'Cascade lift — maximum height extension in minimal collapsed space, but mechanically complex and requires careful cable/string management between stages',
            'Fixed-height ramp — no moving lift needed, but cannot reach the 24-inch high junction and sacrifices the highest-value scoring opportunity',
          ],
          correct: 'Linear slides — extend vertically in a straight line to a repeatable height, allowing consistent placement on both the 6-inch and 24-inch junction posts with minimal tuning',
        },
        effector: {
          options: [
            'Roller intake — actively spins to pull in both cones and blocks regardless of exact approach angle, allowing faster collection cycles than a claw that requires precise alignment',
            'Two-finger claw — reliable grip on a single piece type but requires precise alignment with game pieces and a separate open/close command sequence for each collection',
            'Passive funnel — guides pieces in without a motor but cannot eject on demand, limiting scoring flexibility when the robot needs to place a specific piece type',
            'Electromagnet — fast attach/release on metal pieces but the Apex Challenge uses plastic game pieces that are non-magnetic',
          ],
          correct: 'Roller intake — actively spins to pull in both cones and blocks regardless of exact approach angle, allowing faster collection cycles than a claw that requires precise alignment',
        },
        priority: {
          options: [
            'Simplicity — fewer moving parts means fewer failure modes; a simple robot that completes every match earns more total points across a day of competition than a complex robot that breaks twice',
            'Speed — a faster robot scores more cycles per match, which is most important once reliability and consistent autonomous are already solved',
            'Stability — keeping the robot from tipping is important but is a design constraint to satisfy, not a primary optimization target on its own',
            'Maximum height — reaching the tallest possible scoring position earns the most points per piece but adds weight, complexity, and failure risk for a first-season team',
          ],
          correct: 'Simplicity — fewer moving parts means fewer failure modes; a simple robot that completes every match earns more total points across a day of competition than a complex robot that breaks twice',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Match each decision to the game objective it serves. Mecanum = precision positioning. ' +
        'Linear slides = repeatable height. Roller intake = multi-shape collection. ' +
        'Simplicity = first-season reliability.',
      explanation:
        'Your configuration — Mecanum drivetrain, linear slides, roller intake, simplicity priority — ' +
        'is a strong FTC starting point. Mecanum enables strafing for junction approach. Linear slides ' +
        'reach both heights repeatably. Roller intake handles both game piece shapes. And simplicity ' +
        'keeps your robot running across all ten qualification matches.\n\n' +
        'This does not mean every team should make the same choices. A team with strong programming ' +
        'skills might choose a pivot arm for autonomous predictability. A team with experienced ' +
        'builders might choose a cascade lift for maximum extension. The "correct" choice is always ' +
        'relative to the team\'s skills, game strategy, and season goals.\n\n' +
        '🏁 Coach Tip: Write down the trade-off for every design decision. "We chose X because Y ' +
        'matters more than Z for our team right now." That sentence is your design rationale.',
    },

    // ── 3. Fill-Blanks — Balance the Trade-offs ───────────────────────────────
    {
      id:    'm9-ex-3',
      title: 'Balance the Trade-offs',
      kind:  'fill-blanks',
      description:
        'Robot design involves four competing priorities: Speed, Weight, Stability, and Reliability. ' +
        'Pushing one higher usually forces another lower. ' +
        'For each scenario below, identify the correct trade-off consequence.',
      codeTemplate:
`// ── Robot Design Balancer ─────────────────────────────────────────
//    Priorities: Speed | Weight | Stability | Reliability
//    Scale: Low ←──────────────────────────────→ High

// ── Scenario 1: Your team adds a second linear slide stage ────────
//    Change: +Height capability, +Weight, +Mechanism complexity
//    The priority most likely to decrease is: %%BLANK_addslide%%

// ── Scenario 2: Your team switches from mecanum to tank drive ─────
//    Change: -Mechanical complexity, -Power draw, +Simplicity
//    The priority most likely to increase is: %%BLANK_tank%%

// ── Scenario 3: Your team reduces total robot weight by 20% ───────
//    Change: -Battery weight, -Frame material, +Speed potential
//    The trade-off risk most likely to increase is: %%BLANK_lighter%%

// ── Scenario 4: Your team adds a counterbalance weight to the arm ─
//    Change: +Frame weight, +Design complexity, +Arm reach stability
//    The priority this change directly improves is: %%BLANK_counterbalance%%

// ── Scenario 5: Your team removes the autonomous sequence entirely ─
//    Change: -Software complexity, -Sensor count, +Match-start reliability
//    The category of points your team permanently gives up is: %%BLANK_noauto%%`,
      blanks: {
        addslide: {
          options: [
            'Reliability — each additional slide stage adds joints, cables, and failure points; a two-stage cascade that works in the shop may bind under match vibration at the third extension stage',
            'Speed — the extra slide stage slows the robot\'s driving speed because of added weight',
            'Stability — adding height lowers the center of gravity, making the robot more stable on the field',
            'Weight — the extra stage reduces robot weight because the slide material is lightweight aluminum',
          ],
          correct: 'Reliability — each additional slide stage adds joints, cables, and failure points; a two-stage cascade that works in the shop may bind under match vibration at the third extension stage',
        },
        tank: {
          options: [
            'Reliability — tank drive has fewer motors and no diagonal rollers to wear out; simpler drivetrains have fewer failure modes across a full competition day',
            'Speed — tank drive is always faster than mecanum because it uses all motor torque for forward motion',
            'Stability — tank drive lowers the center of gravity compared to mecanum because the wheels sit lower to the ground',
            'Scoring rate — tank drive allows the robot to score more game pieces per match because turns are faster',
          ],
          correct: 'Reliability — tank drive has fewer motors and no diagonal rollers to wear out; simpler drivetrains have fewer failure modes across a full competition day',
        },
        lighter: {
          options: [
            'Structural stability — removing weight from the frame or battery can reduce rigidity and shift the center of gravity, making the robot more prone to tipping when the lift is extended',
            'Speed — a lighter robot is always more stable because it has a lower center of mass',
            'Reliability — lighter robots always break down less because there is less mass vibrating the frame',
            'Scoring — a lighter robot scores fewer points because scoring requires heavier mechanisms',
          ],
          correct: 'Structural stability — removing weight from the frame or battery can reduce rigidity and shift the center of gravity, making the robot more prone to tipping when the lift is extended',
        },
        counterbalance: {
          options: [
            'Stability — the counterbalance shifts the combined center of gravity back toward the robot\'s base when the arm is extended, reducing tipping risk at full reach',
            'Speed — counterbalance weights reduce motor torque requirements, allowing the arm to move faster',
            'Reliability — adding more hardware always increases reliability by providing redundant support to the arm pivot',
            'Scoring — the counterbalance increases the number of points scored per match by stabilizing the placed game pieces',
          ],
          correct: 'Stability — the counterbalance shifts the combined center of gravity back toward the robot\'s base when the arm is extended, reducing tipping risk at full reach',
        },
        noauto: {
          options: [
            'Autonomous bonus points — FTC awards 20 bonus points for completing the autonomous sequence; skipping autonomous permanently removes those points from every match score',
            'TeleOp points — removing autonomous reduces the driver\'s ability to score during the 2-minute driver-controlled period',
            'Reliability points — FTC does not award reliability points; only scoring and parking points are available',
            'Park zone points — the park zone bonus is scored at the end of autonomous, which is removed by skipping the autonomous sequence entirely',
          ],
          correct: 'Autonomous bonus points — FTC awards 20 bonus points for completing the autonomous sequence; skipping autonomous permanently removes those points from every match score',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Think about what each change adds or removes from the system. ' +
        'More stages = more failure points. Simpler drivetrain = fewer parts to fail. ' +
        'Less weight = less rigidity. Counterbalance = moves center of gravity. ' +
        'No auto = no autonomous bonus.',
      explanation:
        'Design trade-offs are not problems to solve — they are decisions to make consciously. ' +
        'A second slide stage gives you high-junction scoring at the cost of reliability. ' +
        'That trade-off may be worth it if your team can maintain the robot well. ' +
        'Switching to tank drive gains reliability at the cost of strafing precision — ' +
        'worth it if your drivers are stronger than your builders.\n\n' +
        'The most dangerous trade-off is the one you make without realizing it. ' +
        'When you lighten a robot to improve speed and the frame starts flexing, ' +
        'you have traded structural stability without intending to. ' +
        'Naming your trade-offs explicitly prevents accidental consequences.\n\n' +
        '🏁 Coach Tip: Keep a simple design decision log: "We changed X. ' +
        'We expect Y to improve. We accept Z as the trade-off." Review it at every build session.',
    },

    // ── 4. Fill-Blanks — Design Review ───────────────────────────────────────
    {
      id:    'm9-ex-4',
      title: 'Design Review',
      kind:  'fill-blanks',
      description:
        'Four FTC teams present their robot designs for Apex Challenge. ' +
        'For each robot, identify its most significant design weakness and the ' +
        'best single improvement to address it.',
      codeTemplate:
`// ── Robot A: Tank + Cascade Lift + Claw ──────────────────────────
//   Drivetrain: Tank (6-wheel drop center)
//   Lift:       3-stage cascade, max height 30 in
//   Effector:   2-finger servo claw
//   Strategy:   High-junction specialist, targets 5-pt pieces every cycle
//   Weakness + Improvement: %%BLANK_robotA%%

// ── Robot B: Mecanum + No Lift + Roller Intake ────────────────────
//   Drivetrain: Mecanum (4-wheel)
//   Lift:       Fixed 4-inch ramp (no vertical extension)
//   Effector:   Roller intake, high collection rate
//   Strategy:   Low-junction specialist, scores every 8 seconds
//   Weakness + Improvement: %%BLANK_robotB%%

// ── Robot C: Mecanum + Pivot Arm + Claw ──────────────────────────
//   Drivetrain: Mecanum (4-wheel)
//   Lift:       Single pivot arm, 28-in reach
//   Effector:   3-finger pneumatic claw
//   Strategy:   High-junction scoring with autonomous route
//   Weakness + Improvement: %%BLANK_robotC%%

// ── Robot D: Tank + Linear Slides + Roller Intake ────────────────
//   Drivetrain: Tank (4-wheel)
//   Lift:       2-stage linear slides, 26-in max
//   Effector:   Roller intake
//   Strategy:   Balanced — scores both junctions, parks every match
//   Weakness + Improvement: %%BLANK_robotD%%`,
      blanks: {
        robotA: {
          options: [
            'Weakness: 3-stage cascade adds high maintenance overhead — cable tension and stage alignment require inspection before every match; Improvement: reduce to a 2-stage cascade that still reaches 26 in while cutting one cable run and one failure point',
            'Weakness: tank drive cannot navigate the field corridors precisely; Improvement: switch to mecanum for the strafing capability needed near junction posts',
            'Weakness: the claw cannot collect blocks and cones with equal reliability; Improvement: replace the claw with a roller intake for multi-shape collection',
            'Weakness: the strategy targets only high-junction pieces, which scores fewer total points than a balanced approach; Improvement: add a low-junction fallback strategy',
          ],
          correct: 'Weakness: 3-stage cascade adds high maintenance overhead — cable tension and stage alignment require inspection before every match; Improvement: reduce to a 2-stage cascade that still reaches 26 in while cutting one cable run and one failure point',
        },
        robotB: {
          options: [
            'Weakness: no lift means zero access to the 5-point high junction — every cycle earns 2 points maximum, requiring 2.5× more cycles to match a high-junction robot; Improvement: add a simple pivot arm or single-stage slide to reach the 24-inch post',
            'Weakness: mecanum wheels wear out faster than tank wheels; Improvement: switch to tank drive for better wheel longevity',
            'Weakness: roller intake is slower than a claw for collecting cones; Improvement: replace with a two-finger claw for faster cycle times',
            'Weakness: the robot\'s strategy depends on a 8-second cycle time which is too slow; Improvement: reduce cycle time by removing the low-junction deposit step',
          ],
          correct: 'Weakness: no lift means zero access to the 5-point high junction — every cycle earns 2 points maximum, requiring 2.5× more cycles to match a high-junction robot; Improvement: add a simple pivot arm or single-stage slide to reach the 24-inch post',
        },
        robotC: {
          options: [
            'Weakness: the pivot arm places game pieces at a diagonal arc rather than vertically, making precise repeatable placement on the junction post harder to program for autonomous; Improvement: replace the pivot arm with single-stage linear slides for straight vertical extension to the 24-inch post',
            'Weakness: pneumatic claws require an air compressor which is not allowed in FTC; Improvement: replace with a servo-actuated claw using legal FTC hardware',
            'Weakness: mecanum drivetrain uses too much battery power for the autonomous route; Improvement: switch to tank drive for lower power draw during autonomous',
            'Weakness: the robot does not have a park strategy built into the design; Improvement: add a park zone marker to the autonomous sequence',
          ],
          correct: 'Weakness: the pivot arm places game pieces at a diagonal arc rather than vertically, making precise repeatable placement on the junction post harder to program for autonomous; Improvement: replace the pivot arm with single-stage linear slides for straight vertical extension to the 24-inch post',
        },
        robotD: {
          options: [
            'Weakness: tank drive limits precise positioning near junction posts — strafing to align with a post requires a multi-step turn sequence that slows cycle time; Improvement: upgrade to mecanum wheels to enable direct sideways approach to junction posts without a turn',
            'Weakness: 2-stage linear slides cannot reach the 26-inch high junction; Improvement: add a third stage to reach the required height',
            'Weakness: roller intake collects game pieces too slowly for a balanced strategy; Improvement: replace with a faster pneumatic suction system',
            'Weakness: the balanced strategy scores fewer high-junction pieces per match than a specialist robot; Improvement: abandon the park strategy and focus exclusively on high-junction scoring',
          ],
          correct: 'Weakness: tank drive limits precise positioning near junction posts — strafing to align with a post requires a multi-step turn sequence that slows cycle time; Improvement: upgrade to mecanum wheels to enable direct sideways approach to junction posts without a turn',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Match the weakness to the mechanism: cascade = maintenance cost. No lift = no high junction. ' +
        'Pivot arm = diagonal arc, not vertical. Tank + tight spaces = positioning penalty.',
      explanation:
        'Every robot design has strengths and weaknesses — the goal is not to eliminate weaknesses ' +
        'but to make sure your weaknesses do not cost you matches.\n\n' +
        'Robot A\'s 3-stage cascade is powerful but maintenance-heavy — acceptable for an experienced ' +
        'team with strong pit crew skills. Robot B\'s lack of a lift is the single highest-cost design ' +
        'decision: it permanently gives up the highest-value scoring opportunity in the game. ' +
        'Robot C\'s pivot arm is a good choice only if the team\'s programmers can tune the autonomous ' +
        'arc precisely. Robot D\'s balanced strategy is strong — the tank drive is the one mechanism ' +
        'that introduces the most friction against the strategy it is trying to execute.\n\n' +
        '🏁 Coach Tip: In a design review, always start with "what game objective does this mechanism ' +
        'serve?" If you cannot answer that in one sentence, the mechanism may not belong on the robot.',
    },

    // ── 5. Drag-Blocks — Build Your Robot ────────────────────────────────────
    {
      id:    'm9-ex-5',
      title: 'Build Your Robot',
      kind:  'drag-blocks',
      description:
        'A strong FTC design process follows a specific sequence of steps. ' +
        'Arrange the eight design process stages in the correct order — ' +
        'from reading the game manual to verifying the finished robot on the field.',
      blocks: [
        { id: 'read-game',    label: 'Read Game',    code: 'Read the game manual — identify all scoring opportunities, field dimensions, and robot rules' },
        { id: 'score-map',    label: 'Score Map',    code: 'Score the game — rank every point opportunity by value and difficulty to execute' },
        { id: 'requirements', label: 'Requirements', code: 'Define robot requirements — list every capability the robot must have to pursue the top-value objectives' },
        { id: 'mechanism',    label: 'Mechanisms',   code: 'Select mechanisms — choose drivetrain, lift, and end effector that best meet the requirements' },
        { id: 'trade-off',    label: 'Trade-offs',   code: 'Document trade-offs — write down what each design choice gains and what it sacrifices' },
        { id: 'prototype',    label: 'Prototype',    code: 'Prototype and test — build the simplest version of each mechanism and measure actual performance' },
        { id: 'iterate',      label: 'Iterate',      code: 'Iterate — adjust based on test results before committing to the final build' },
        { id: 'field-test',   label: 'Field Test',   code: 'Full field test — run the complete scoring and park sequence at match speed to verify the design' },
      ],
      solution: [
        'read-game',
        'score-map',
        'requirements',
        'mechanism',
        'trade-off',
        'prototype',
        'iterate',
        'field-test',
      ],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Game understanding first → scoring analysis → requirements → mechanism selection → ' +
        'document trade-offs → prototype → iterate → verify with full field test.',
      explanation:
        'The design process sequence matters because each step depends on the previous one. ' +
        'You cannot select mechanisms before you know your requirements. ' +
        'You cannot document trade-offs before you have selected mechanisms. ' +
        'You cannot iterate before you have prototyped.\n\n' +
        'Many FTC teams skip directly from "read the game" to "start building." ' +
        'This leads to expensive mid-season redesigns when the robot does not match the game. ' +
        'Teams that spend the first two weeks reading, scoring the game, and writing requirements ' +
        'consistently build better robots with fewer redesigns.\n\n' +
        'The field test is always last because it validates the entire system — not just individual ' +
        'mechanisms. A robot where every part works individually can still fail the field test ' +
        'because of integration issues.\n\n' +
        '🏁 Coach Tip: If your team skips the scoring analysis step, you may spend six weeks ' +
        'building a mechanism that scores a low-value objective instead of the highest-value one.',
    },

  ],

  quiz: [
    {
      question: 'Why do FTC robot designers analyze the game scoring opportunities before selecting mechanisms?',
      choices: [
        'Tournament rules require teams to submit a scoring analysis before robot inspection',
        'The highest-value objectives determine which mechanisms are worth the added complexity and weight — mechanisms that serve low-value objectives waste design budget',
        'Scoring analysis determines which drive team members are assigned to control specific subsystems',
        'FTC judges award bonus points to teams that demonstrate they understood the game before designing',
      ],
      correctIndex: 1,
      explanation:
        'Mechanism selection is a resource allocation decision. Every mechanism adds weight, ' +
        'complexity, and maintenance overhead. A mechanism that serves a 5-point-per-piece ' +
        'high-junction opportunity is worth far more than one that serves a 1-point autonomous ' +
        'bonus. Without scoring analysis, teams often build for the obvious mechanism (the one ' +
        'they saw at a reveal video) rather than the highest-value one for their skill level.',
    },
    {
      question: 'A robot uses tank drive. The game requires scoring at junction posts placed in tight corridors. What is the most significant design consequence?',
      choices: [
        'Tank drive motors draw too much current near metal junction posts, causing brownouts',
        'Tank drive cannot approach a junction post from the side — the robot must turn to face it directly, increasing cycle time and reducing scoring rate in tight spaces',
        'Tank drive wheels are too wide to fit through the corridor dimensions specified in FTC rules',
        'Tank drive reduces autonomous reliability because the robot cannot use encoders for positioning',
      ],
      correctIndex: 1,
      explanation:
        'Tank drive turns by spinning opposite wheels. To approach a junction post from the side, ' +
        'the robot must stop, spin in place to face the post, then drive forward. In a tight ' +
        'corridor, this turn takes 2–4 seconds. A mecanum robot can strafe directly to the post ' +
        'without turning. Over ten cycles per match, that difference is 20–40 seconds — enough ' +
        'to cost 2–4 additional scoring opportunities.',
    },
    {
      question: 'An FTC team is choosing between a pivot arm and linear slides for their lift. The game requires precise, repeatable placement at a fixed 24-inch height. Which is the stronger choice and why?',
      choices: [
        'Pivot arm — the diagonal arc is easier to program than a straight vertical motion in FTC SDK',
        'Linear slides — they extend vertically to a consistent height every cycle, making encoder-based positioning straightforward and reliable for both low and high junctions',
        'Pivot arm — it is lighter than linear slides, which improves robot speed and maneuverability',
        'Both are equally valid — the choice depends only on team preference and prior building experience',
      ],
      correctIndex: 1,
      explanation:
        'Linear slides extend in a straight vertical line. Once you tune the encoder target once, ' +
        'the robot reaches the same height every cycle. A pivot arm moves in an arc — the end ' +
        'effector height and horizontal position both change as the arm rotates. This makes ' +
        'consistent junction placement harder to program and verify. For a fixed-height junction ' +
        'target, vertical extension always outperforms arc-based extension for precision.',
    },
    {
      question: 'Your team\'s robot is fast and scores high-junction pieces reliably, but it tips when the lift extends fully. What is the most direct fix?',
      choices: [
        'Reduce the lift extension height to prevent the center of gravity from rising above the wheel base',
        'Switch from mecanum to tank drive — tank drive provides more traction and prevents tipping',
        'Add a counterbalance weight at the rear of the robot to shift the combined center of gravity back toward the base when the lift is extended',
        'Reduce robot speed — slower movement prevents dynamic tipping forces from destabilizing the robot',
      ],
      correctIndex: 2,
      explanation:
        'Tipping occurs when the combined center of gravity moves outside the wheel base footprint. ' +
        'Reducing extension height sacrifices the scoring capability you built the lift for. ' +
        'Switching drivetrains does not change the center of gravity position. Reducing speed helps ' +
        'with dynamic tipping but not static tipping when the robot is stationary. ' +
        'A counterbalance weight at the opposite end of the robot directly offsets the extended lift ' +
        'mass, keeping the center of gravity inside the wheel base at all extension heights.',
    },
    {
      question: 'Which statement best describes the FTC engineering design philosophy?',
      choices: [
        'The best FTC robot maximizes every performance metric — speed, reliability, height, and weight — simultaneously',
        'FTC robot design is about making conscious trade-offs that align with your team\'s game strategy, skills, and season goals — there is no single correct design',
        'The winning FTC design is always the one that uses the most mechanisms because complex robots score more points',
        'FTC engineering requires choosing the mechanisms that performed best at the previous season\'s championship event',
      ],
      correctIndex: 1,
      explanation:
        'No FTC robot can maximize all performance attributes simultaneously. Adding height increases ' +
        'weight. Adding speed reduces stability. Adding mechanisms reduces reliability. The design ' +
        'process is not about finding a perfect solution — it is about making trade-offs that serve ' +
        'your specific strategy. A rookie team\'s ideal design is different from a veteran team\'s, ' +
        'even for the exact same game, because the teams have different skills, resources, and goals.',
    },
  ],
};
