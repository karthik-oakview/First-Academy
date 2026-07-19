import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-029 — "Arms & Lifts – Moving Game Elements" ─────────────────────────
// Lesson M6 in the Mechanical series.
// Teaches pivot arms, linear slide lifts, four-bar linkages, and cascade lifts;
// mechanism selection, stability / CoG concepts, and common failure diagnosis.
// 100 XP · Mechanism Builder badge · ~25-30 min

export const STUDIO_LESSON_M6: StudioLesson = {
  missionId:  'MSN-029',
  title:      'Arms & Lifts',
  subtitle:   'Moving game elements to the right place at the right height.',
  xp:         100,
  badge:      'mechanism-builder',
  badgeEmoji: '🦾',
  badgeLabel: 'Mechanism Builder',
  passThreshold: 4,

  completionMessage:
    "You now understand the four main FTC lifting mechanisms — pivot arms, linear slides, " +
    "four-bar linkages, and cascade lifts — and when to choose each one. You can reason " +
    "about stability and center of gravity, diagnose common lifting failures, and configure " +
    "a complete scoring sequence. Ready for M7.",

  exercises: [

    // ── 1. Read-Only — Explore Common FTC Mechanisms ─────────────────────────
    {
      id:    'm6-ex-1',
      title: 'Explore Common FTC Mechanisms',
      kind:  'read-only',
      description:
        'FTC robots use four main mechanisms to move game elements. Each has a different ' +
        'motion profile, range, and trade-off. Read through all four — you will choose ' +
        'between them in the next activity.',
      code:
`// ── 1. PIVOT ARM ─────────────────────────────────────────────────
//   Motion: rotates in an arc around a fixed pivot point.
//   Range:  sweeps through any angle; reach depends on arm length.
//
//   Advantages:  simple — one motor, one shaft, minimal parts.
//                Quick to build and easy to maintain.
//   Limitations: reach is an arc, not a straight line — the end
//                effector (claw) changes height AND horizontal
//                position together. Long arms amplify load torque
//                on the motor significantly.
//   Typical FTC uses: scoring into low/mid goals, picking from
//                     floor, short-range deposit tasks.

// ── 2. LINEAR SLIDE LIFT ─────────────────────────────────────────
//   Motion: extends in a straight line along a fixed axis
//           (vertical, horizontal, or angled).
//   Range:  limited by slide length; stacks of slides add range.
//
//   Advantages:  end effector stays at the same horizontal
//                position as it rises — predictable geometry.
//                Compact when retracted.
//   Limitations: slides can bind if not aligned or supported.
//                Driving force must resist gravity along the axis.
//   Typical FTC uses: vertical high-goal lifts, horizontal arm
//                     extensions, multi-stage elevators.

// ── 3. FOUR-BAR LINKAGE ──────────────────────────────────────────
//   Motion: a parallelogram of four links keeps the output plate
//           parallel to the ground through the entire range of motion.
//   Range:  limited by link geometry; often combined with slides.
//
//   Advantages:  end effector stays LEVEL at all heights — ideal
//                for keeping a claw or intake horizontal.
//                Smooth, predictable arc with guaranteed orientation.
//   Limitations: more parts than a single pivot arm; geometry
//                must be precise for the parallelogram to work.
//   Typical FTC uses: intakes that must stay flat, scoring arms
//                     that deposit at a consistent angle.

// ── 4. CASCADE LIFT ──────────────────────────────────────────────
//   Motion: multiple slide stages extend sequentially — stage 2
//           begins extending only after stage 1 is fully out.
//   Range:  very long vertical reach from a compact starting height.
//
//   Advantages:  achieves the greatest vertical range for a given
//                robot height limit (e.g. 18″ starting constraint).
//                One motor can drive all stages via rigging or belt.
//   Limitations: most complex mechanism on this list — rigging,
//                tensioning, and alignment all critical.
//                Any binding in one stage stops all stages.
//   Typical FTC uses: high-goal scoring that demands maximum reach
//                     within the robot size limit.`,
      highlightLines: [2, 14, 26, 39],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'Each mechanism solves a different problem. Pivot arms are the fastest to build ' +
        'and easiest to maintain — start here for low-to-mid tasks. Linear slides keep ' +
        'the claw directly above the target as the robot lifts — ideal for precise ' +
        'vertical scoring. Four-bar linkages keep the end effector level through the ' +
        'whole arc — essential when the intake or claw must stay flat. Cascade lifts ' +
        'maximise reach within a height limit, but require careful construction.\n\n' +
        '🏁 Coach Tip: Keep mechanisms as light as possible to reduce motor load. ' +
        'Every gram of extra arm mass multiplies the torque demand at the motor.',
    },

    // ── 2. Fill-Blanks — Choose the Right Mechanism ──────────────────────────
    {
      id:    'm6-ex-2',
      title: 'Choose the Right Mechanism',
      kind:  'fill-blanks',
      description:
        'Five FTC game scenarios each call for a different lifting mechanism. ' +
        'Choose the most appropriate one for each situation.',
      codeTemplate:
`// ── Scenario 1: Lift a Game Piece to a High Goal ─────────────────
//   The robot must raise a cone ~90 cm vertically and drop it
//   into a tall pipe. Horizontal position must stay consistent.
//   Best mechanism: %%BLANK_s1%%

// ── Scenario 2: Reach Over a Low Barrier ─────────────────────────
//   The robot must sweep its claw over a 15 cm barrier to collect
//   a game element on the other side.
//   Best mechanism: %%BLANK_s2%%

// ── Scenario 3: Keep the Claw Level While Lifting ─────────────────
//   The intake is a tray that must stay horizontal at all heights
//   or the game piece slides out.
//   Best mechanism: %%BLANK_s3%%

// ── Scenario 4: Maximum Vertical Reach Within an 18″ Start Height ─
//   The game rewards placing elements at 120 cm. The robot starts
//   within an 18-inch height limit and must reach far above it.
//   Best mechanism: %%BLANK_s4%%

// ── Scenario 5: Extend Horizontally Without Tipping ──────────────
//   The robot must push an element forward ~25 cm from its body
//   without shifting its center of gravity enough to tip over.
//   Best mechanism: %%BLANK_s5%%`,
      blanks: {
        s1: {
          options: [
            'Linear slide lift — keeps claw at consistent horizontal position while rising',
            'Pivot arm — arcs the claw up to the goal quickly',
            'Cascade lift — best for any vertical task',
            'Four-bar linkage — guarantees level orientation at all heights',
          ],
          correct: 'Linear slide lift — keeps claw at consistent horizontal position while rising',
        },
        s2: {
          options: [
            'Pivot arm — sweeps in an arc over low obstacles easily',
            'Linear slide lift — extends vertically past the barrier',
            'Cascade lift — maximum reach for any barrier',
            'Four-bar linkage — stays level while reaching over',
          ],
          correct: 'Pivot arm — sweeps in an arc over low obstacles easily',
        },
        s3: {
          options: [
            'Four-bar linkage — parallelogram geometry keeps the tray horizontal at every height',
            'Linear slide lift — vertical travel keeps the tray stable',
            'Pivot arm — arcs smoothly without tipping the tray',
            'Cascade lift — the staged extension keeps the tray level',
          ],
          correct: 'Four-bar linkage — parallelogram geometry keeps the tray horizontal at every height',
        },
        s4: {
          options: [
            'Cascade lift — multiple stages give the greatest reach from a compact start height',
            'Linear slide lift — a single long slide reaches 120 cm',
            'Four-bar linkage — links extend far above the starting height',
            'Pivot arm — a long arm reaches 120 cm at full extension',
          ],
          correct: 'Cascade lift — multiple stages give the greatest reach from a compact start height',
        },
        s5: {
          options: [
            'Linear slide lift (horizontal) — extends forward without changing the robot height or shifting CoG drastically',
            'Pivot arm — sweeps forward over the ground safely',
            'Cascade lift — horizontal cascade stages extend forward',
            'Four-bar linkage — keeps the element level as it extends',
          ],
          correct: 'Linear slide lift (horizontal) — extends forward without changing the robot height or shifting CoG drastically',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 1000 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Match the motion to the need: vertical consistency → slide; arc sweep → pivot arm; ' +
        'level end effector → four-bar; maximum reach → cascade.',
      explanation:
        'Vertical slides keep the claw on a straight vertical path — exactly what a tall ' +
        'pipe goal needs. A pivot arm arc is the simplest way to sweep over an obstacle. ' +
        'The four-bar linkage\'s defining feature is keeping its output plate level — the ' +
        'only mechanism that does this automatically. Cascade lifts exist specifically to ' +
        'beat height limits with multiple stages. A horizontal linear slide extends forward ' +
        'with minimal CoG shift compared to a long pivot arm.',
    },

    // ── 3. Drag-Blocks — Build the Mechanism ─────────────────────────────────
    {
      id:    'm6-ex-3',
      title: 'Build the Mechanism',
      kind:  'drag-blocks',
      description:
        'You are assembling a linear slide lift driven by a motor through a gearbox. ' +
        'Arrange the six steps in the correct assembly order.',
      blocks: [
        { id: 'plan-mechanism',  label: 'Plan',     code: 'Choose linear slide lift — vertical task, consistent horizontal position needed' },
        { id: 'mount-gearbox',   label: 'Gearbox',  code: 'Mount motor and gearbox — select reduction ratio for the load (torque required)' },
        { id: 'install-slides',  label: 'Slides',   code: 'Install slide rails with bearings — check alignment, no binding during manual slide' },
        { id: 'add-supports',    label: 'Supports', code: 'Add cross-supports and bracing — prevent twist under load' },
        { id: 'attach-linkage',  label: 'Connect',  code: 'Connect drive belt or string from gearbox to slide carriage' },
        { id: 'test-mechanism',  label: 'Test',     code: 'Run at low speed — check for binding, twisting, or unusual noise' },
      ],
      solution: [
        'plan-mechanism',
        'mount-gearbox',
        'install-slides',
        'add-supports',
        'attach-linkage',
        'test-mechanism',
      ],
      robotBehavior: [
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Plan first, then build the power source, then the structure, then connect them. ' +
        'Always test before full-speed operation.',
      explanation:
        'Planning the mechanism type before picking parts saves rebuilds. The gearbox ' +
        'mounts before the slides because the gearbox position determines where the drive ' +
        'attachment connects. Slides must be aligned and checked for binding manually before ' +
        'any power is applied — a bound slide under motor torque can crack the carriage or ' +
        'strip gears. Supports and bracing go on before the drive connection because bracing ' +
        'geometry affects where the belt clamps to the carriage. Always test at low speed first.\n\n' +
        '🏁 Coach Tip: Test for binding before powering a lift. Push the carriage by hand ' +
        'through the full travel range — it should move smoothly with light finger pressure.',
    },

    // ── 4. Fill-Blanks — Balance the Robot ───────────────────────────────────
    {
      id:    'm6-ex-4',
      title: 'Balance the Robot',
      kind:  'fill-blanks',
      description:
        'Stability depends on where the robot\'s center of gravity (CoG) sits relative ' +
        'to its wheelbase. Complete the stability rules for each scenario.',
      codeTemplate:
`// ── Rule 1: CoG Height ────────────────────────────────────────────
//   A robot with a %%BLANK_cogHeight%% center of gravity is more stable
//   because the tipping moment (torque that causes tipping) is smaller
//   for the same horizontal offset.

// ── Rule 2: Extended Arm — CoG Shifts Forward ─────────────────────
//   When a long arm extends forward with a game piece, the CoG
//   moves %%BLANK_cogShift%%.
//   Risk: if the CoG moves past the front wheels, the robot tips forward.

// ── Rule 3: Battery Placement ─────────────────────────────────────
//   The battery is the heaviest single component (~500 g).
//   Mounting it %%BLANK_battery%% lowers the CoG and improves balance
//   when a heavy lift extends to one side.

// ── Rule 4: Tall Cascade Lift Retracted vs Extended ───────────────
//   A cascade lift retracted: CoG is %%BLANK_retracted%% — stable.
//   A cascade lift fully extended with a game element:
//   CoG rises and shifts — stability %%BLANK_extended%%.`,
      blanks: {
        cogHeight: {
          options: ['low', 'high', 'centered', 'variable'],
          correct: 'low',
        },
        cogShift: {
          options: ['toward the extended arm (forward)', 'toward the rear of the robot', 'upward only', 'does not move'],
          correct: 'toward the extended arm (forward)',
        },
        battery: {
          options: ['low and opposite the lift', 'high on the same side as the lift', 'on top of the control hub', 'at the front of the robot always'],
          correct: 'low and opposite the lift',
        },
        retracted: {
          options: ['low and centered — high stability', 'high and offset — low stability', 'at the front — forward tipping risk', 'at the rear — backward tipping risk'],
          correct: 'low and centered — high stability',
        },
        extended: {
          options: ['decreases — tipping risk increases', 'increases — taller lifts are more stable', 'stays the same — CoG height does not change stability', 'improves — weight is distributed along the lift'],
          correct: 'decreases — tipping risk increases',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Think about what happens to tipping torque as the CoG moves higher or toward ' +
        'the edge of the wheelbase. Lower and more central is always safer.',
      explanation:
        'A low CoG reduces the tipping torque for any given horizontal offset — the robot ' +
        'has to lean further before it falls. When an arm extends forward, the combined CoG ' +
        'of the robot + game piece shifts toward the extended side. If it passes beyond the ' +
        'front wheels, gravity takes over and the robot tips. Placing the battery low and on ' +
        'the opposite side of the lift is a standard FTC counterbalancing technique. A ' +
        'fully-extended cascade lift raises the CoG significantly — teams that ignore this ' +
        'often find their robot tips during scoring at high goals.\n\n' +
        '🏁 Coach Tip: A lower center of gravity improves stability, especially with tall lifts. ' +
        'Mount heavy components (battery, control hub) as low as physically possible.',
    },

    // ── 5. Fill-Blanks — Diagnose the Failure ────────────────────────────────
    {
      id:    'm6-ex-5',
      title: 'Diagnose the Failure',
      kind:  'fill-blanks',
      description:
        'Five robots have lifting or arm mechanism failures. ' +
        'Identify the most likely cause and best fix for each.',
      codeTemplate:
`// ── Problem 1: Arm Stalls Before Reaching the Top ────────────────
//   The pivot arm motor stalls halfway up. The arm is 40 cm long
//   and carries a 300 g game element. Gear ratio is 3:1.
//   Cause + Fix: %%BLANK_armStall%%

// ── Problem 2: Lift Twists While Extending ────────────────────────
//   The linear slide carriage rotates slightly as it rises,
//   preventing the claw from aligning with the goal.
//   Cause + Fix: %%BLANK_liftTwist%%

// ── Problem 3: Robot Tips Forward When Lifting ────────────────────
//   During testing, the robot rocks onto its front wheels as soon
//   as the arm rises above 45°. Battery is mounted at the top rear.
//   Cause + Fix: %%BLANK_robotTip%%

// ── Problem 4: Arm Shakes Under Load ──────────────────────────────
//   The arm vibrates noticeably when it holds a game element still.
//   The arm pivot shaft has 2 mm of side-to-side play.
//   Cause + Fix: %%BLANK_armShake%%

// ── Problem 5: Slide Binds During Extension ───────────────────────
//   The linear slide stops partway and makes a grinding noise.
//   The drive string is attached off-center on the carriage.
//   Cause + Fix: %%BLANK_slideBind%%`,
      blanks: {
        armStall: {
          options: [
            'Gear ratio too low — 3:1 provides insufficient torque for a 40 cm arm + 300 g load; increase to 10:1 or higher',
            'Arm is too heavy — remove the game element to prevent stalling',
            'Gear ratio too high — reduce ratio so the arm moves faster',
            'Motor is broken — replace with a higher-power motor immediately',
          ],
          correct: 'Gear ratio too low — 3:1 provides insufficient torque for a 40 cm arm + 300 g load; increase to 10:1 or higher',
        },
        liftTwist: {
          options: [
            'Insufficient anti-rotation support — the slide needs a second rail or guide to prevent rotation; add a parallel slide or anti-rotation bracket',
            'Gear ratio too high — high speed causes rotation; reduce motor speed',
            'Belt tension too low — loose belt allows carriage to rotate; increase tension',
            'Carriage is too heavy — reduce attachment weight to stop twisting',
          ],
          correct: 'Insufficient anti-rotation support — the slide needs a second rail or guide to prevent rotation; add a parallel slide or anti-rotation bracket',
        },
        robotTip: {
          options: [
            'CoG too high and too far forward — move the battery low and toward the rear to counterbalance the arm',
            'Arm gear ratio too low — arm rises too slowly; increase ratio',
            'Wheels are too small — larger wheels prevent tipping',
            'Motor is too powerful — reduce motor speed to prevent tipping',
          ],
          correct: 'CoG too high and too far forward — move the battery low and toward the rear to counterbalance the arm',
        },
        armShake: {
          options: [
            'Excessive shaft play — 2 mm of axial or radial play allows vibration under load; add shaft collars and a support bearing',
            'Gear ratio too high — reduce ratio to slow arm oscillation',
            'Arm is too light — add mass to dampen vibration',
            'Belt tension too high — overtensioned belt causes resonance; reduce tension',
          ],
          correct: 'Excessive shaft play — 2 mm of axial or radial play allows vibration under load; add shaft collars and a support bearing',
        },
        slideBind: {
          options: [
            'Off-center drive attachment creates a twisting force on the carriage — move the string attachment to the carriage centerline',
            'Slide rail is too long — shorten the rail to remove binding point',
            'Belt tension too high — reduce belt tension to allow smooth extension',
            'Gear ratio too low — increase ratio so the motor overcomes the binding',
          ],
          correct: 'Off-center drive attachment creates a twisting force on the carriage — move the string attachment to the carriage centerline',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Stalling = not enough torque. Twisting/binding = structural or alignment problem. ' +
        'Tipping = CoG outside the wheelbase. Shaking = mechanical play/slop in the pivot.',
      explanation:
        'A 40 cm arm carrying 300 g applies substantial torque at the pivot — 3:1 is far ' +
        'too low a reduction; experienced FTC teams use 20:1 or higher for long arms. ' +
        'Lift twist is almost always a missing second guide — a single slide cannot resist ' +
        'rotation under an off-center load. Robot tipping is a CoG problem, not a motor ' +
        'problem; relocating the battery is the correct fix. Shaft play causes vibration ' +
        'because the arm oscillates in the gap before the shaft engages the bearing. ' +
        'Off-center string attachment on a slide creates a moment arm that rotates the ' +
        'carriage into the rail — the classic cause of binding.',
    },

    // ── 6. Fill-Blanks — Mission: Score the Game Piece ───────────────────────
    {
      id:    'm6-ex-6',
      title: 'Mission: Score the Game Piece',
      kind:  'fill-blanks',
      description:
        'Configure the robot\'s scoring sequence. Choose the correct mechanism action ' +
        'for each phase of the scoring run.',
      codeTemplate:
`// ── Phase 1: Pick Up the Game Piece from the Floor ───────────────
//   The intake must sweep down to floor level to grab the element.
//   Mechanism action: %%BLANK_pickup%%

// ── Phase 2: Raise the Game Piece to Goal Height ─────────────────
//   The goal is at 90 cm. The claw must move straight up,
//   staying above the target position.
//   Mechanism action: %%BLANK_raise%%

// ── Phase 3: Extend to Reach the Goal Opening ────────────────────
//   The robot cannot drive closer — it must extend 20 cm forward
//   to reach the goal opening without shifting its CoG dangerously.
//   Mechanism action: %%BLANK_extend%%

// ── Phase 4: Place the Game Piece ────────────────────────────────
//   The claw must release the element cleanly at the goal height.
//   Mechanism action: %%BLANK_place%%

// ── Phase 5: Return to Starting Position ─────────────────────────
//   Retract and lower all mechanisms before driving away.
//   Order matters — wrong order risks tipping or collision.
//   Correct retraction order: %%BLANK_retract%%`,
      blanks: {
        pickup: {
          options: [
            'Lower the arm or slide to floor level, activate intake, grip game element',
            'Drive into the element at full speed to grab it',
            'Raise the arm to max height then sweep down in one motion',
            'Extend the horizontal slide to maximum then activate gripper',
          ],
          correct: 'Lower the arm or slide to floor level, activate intake, grip game element',
        },
        raise: {
          options: [
            'Extend linear slide vertically to 90 cm — claw tracks straight above the goal',
            'Sweep the pivot arm upward in an arc to 90 cm height',
            'Activate the cascade lift to maximum extension immediately',
            'Drive the robot forward while raising — combined motion saves time',
          ],
          correct: 'Extend linear slide vertically to 90 cm — claw tracks straight above the goal',
        },
        extend: {
          options: [
            'Extend a horizontal slide 20 cm forward — CoG shift is controlled and predictable',
            'Drive the robot 20 cm closer to the goal',
            'Swing the pivot arm forward — arc motion positions the claw over the goal',
            'Tilt the robot chassis forward to reduce the reaching distance',
          ],
          correct: 'Extend a horizontal slide 20 cm forward — CoG shift is controlled and predictable',
        },
        place: {
          options: [
            'Open the claw / stop the intake — release the element at goal height, hold position until element is seated',
            'Drop lift to floor before releasing — let the element fall from full height',
            'Drive away while releasing — motion helps eject the element into the goal',
            'Reverse the intake immediately after raising to deposit',
          ],
          correct: 'Open the claw / stop the intake — release the element at goal height, hold position until element is seated',
        },
        retract: {
          options: [
            'Retract horizontal extension first, then lower the vertical slide — CoG returns safely before driving',
            'Lower the vertical slide first, then retract horizontal — vertical always retracts before horizontal',
            'Retract both simultaneously — faster cycle time',
            'Drive away without retracting — retract during transit to save time',
          ],
          correct: 'Retract horizontal extension first, then lower the vertical slide — CoG returns safely before driving',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 500 },
        { kind: 'forward', duration: 900 },
        { kind: 'idle',    duration: 500 },
        { kind: 'idle',    duration: 500 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Work through the sequence logically: down to pick up, straight up to goal height, ' +
        'extend to reach, release, then retract extension before lowering.',
      explanation:
        'Lowering to the floor before activating the intake prevents the robot from driving ' +
        'into the element and knocking it away. A linear slide rise keeps the claw directly ' +
        'above the goal — critical for accurate deposit. Extending a horizontal slide adds ' +
        'a controlled, predictable 20 cm reach without swinging an arc that could overshoot. ' +
        'Releasing at height and holding position prevents the element from bouncing. ' +
        'Retracting horizontal extension first brings the CoG back inside the wheelbase before ' +
        'the vertical lower — doing this in the wrong order risks tipping during the drive away.\n\n' +
        '🏁 Coach Tip: Design for easy maintenance — you\'ll likely need to repair mechanisms ' +
        'during a competition. Keep fasteners accessible and avoid gluing anything structural.',
    },

    // ── 7a. Knowledge Check: Arm vs Lift ─────────────────────────────────────
    {
      id:    'm6-ex-7a',
      title: 'Knowledge Check: Arm vs Lift',
      kind:  'fill-blanks',
      description:
        'Complete the key difference between a pivot arm and a linear slide lift.',
      codeTemplate:
`A pivot arm moves its end effector in a %%BLANK_armMotion%%,
so the claw changes both height and horizontal position
at the same time.

A linear slide lift moves its end effector in a %%BLANK_liftMotion%%,
so the claw rises directly above its starting position
with no horizontal drift.`,
      blanks: {
        armMotion: {
          options: ['curved arc', 'straight vertical line', 'diagonal path', 'horizontal path only'],
          correct: 'curved arc',
        },
        liftMotion: {
          options: ['straight vertical line', 'curved arc', 'diagonal path', 'random path'],
          correct: 'straight vertical line',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Think about the geometry: a pivot rotates around a fixed point (arc); a slide translates along a fixed axis (line).',
      explanation:
        'A pivot arm traces an arc because it rotates around a fixed pivot — every degree ' +
        'of rotation changes both the height AND the horizontal position of the claw. ' +
        'A linear slide moves along a fixed axis — the claw rises straight up, staying ' +
        'directly above the same floor position. This makes slides the better choice for ' +
        'goals that require the claw to approach from directly above, like tall pipe goals.',
    },

    // ── 7b. Knowledge Check: Four-Bar Linkage ────────────────────────────────
    {
      id:    'm6-ex-7b',
      title: 'Knowledge Check: Four-Bar Linkage',
      kind:  'fill-blanks',
      description: 'What is the defining geometric property of a four-bar linkage?',
      codeTemplate:
`A four-bar linkage is constructed as a %%BLANK_shape%%.

This geometry guarantees that the output plate (end effector)
remains %%BLANK_orientation%% at every point in the range of motion.

This makes it the correct mechanism choice when the intake tray
or claw must stay flat regardless of arm height.`,
      blanks: {
        shape: {
          options: ['parallelogram (four links of equal opposite length)', 'triangle (three rigid links)', 'single pivot arm with a counterweight', 'cascade of two linear slides'],
          correct: 'parallelogram (four links of equal opposite length)',
        },
        orientation: {
          options: ['parallel to its starting orientation (level)', 'perpendicular to the ground', 'at a fixed 45° angle', 'perpendicular to the top link'],
          correct: 'parallel to its starting orientation (level)',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Opposite sides of a parallelogram always stay parallel — the output plate is one of those sides.',
      explanation:
        'The four-bar linkage is a parallelogram: opposite links are equal in length and ' +
        'remain parallel. The output (bottom) plate is parallel to the base at every position ' +
        'because it is the opposite link to the robot frame. No matter how high or low the ' +
        'arm sweeps, the output plate angle never changes. This is exactly what prevents a ' +
        'flat intake tray from tilting and spilling a game element during lifting.',
    },

    // ── 7c. Knowledge Check: Cascade Lift ────────────────────────────────────
    {
      id:    'm6-ex-7c',
      title: 'Knowledge Check: Cascade Lift Advantage',
      kind:  'fill-blanks',
      description: 'Why do FTC teams choose a cascade lift for maximum-height games?',
      codeTemplate:
`A cascade lift uses %%BLANK_stages%% slide stages that extend
sequentially, each adding to the total reach.

The key advantage is that it achieves the %%BLANK_advantage%%
vertical reach from the smallest retracted height.

This lets a robot meet the 18-inch starting height limit
while still scoring at 120 cm or beyond.`,
      blanks: {
        stages: {
          options: ['multiple stacked', 'a single long', 'two horizontal', 'angled parallel'],
          correct: 'multiple stacked',
        },
        advantage: {
          options: ['greatest', 'slowest', 'heaviest', 'least precise'],
          correct: 'greatest',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Each stage adds its full travel length to the total — n stages of length L gives n×L of reach.',
      explanation:
        'A cascade lift with three 40 cm stages provides 120 cm of total reach while ' +
        'folding into ~40 cm when retracted. A single slide of the same total length would ' +
        'be 120 cm tall in the retracted robot — instantly violating the starting height ' +
        'limit. The trade-off is complexity: each stage needs its own rigging (strings, ' +
        'belts) timed to extend in sequence, and alignment of all stages is critical. ' +
        'Any binding in one stage stops all stages above it.',
    },

  ],

  quiz: [
    {
      question: 'Which FTC lifting mechanism extends in a straight vertical line, keeping the end effector directly above its starting position?',
      choices: [
        'Pivot arm — rotates around a fixed joint',
        'Linear slide lift — translates along a fixed vertical axis',
        'Four-bar linkage — parallelogram keeps the plate level',
        'Cascade lift — multiple stages extend for maximum reach',
      ],
      correctIndex: 1,
      explanation:
        'A linear slide lift moves along a fixed axis — the carriage (and claw) travels ' +
        'straight up without any horizontal drift. Pivot arms trace an arc, moving both ' +
        'horizontally and vertically. Four-bar linkages also trace an arc but keep the ' +
        'output plate level. Cascade lifts are a type of linear slide, but the question ' +
        'specifically identifies the basic single-stage linear slide as the mechanism ' +
        'that keeps the claw directly above its floor position.',
    },
    {
      question: 'Which mechanism pivots around a fixed joint and sweeps its end effector in an arc?',
      choices: [
        'Linear slide lift',
        'Cascade lift',
        'Pivot arm',
        'Four-bar linkage',
      ],
      correctIndex: 2,
      explanation:
        'A pivot arm rotates around a fixed shaft or bearing. This produces an arc — the ' +
        'claw travels in a curved path, changing both height and horizontal position ' +
        'simultaneously. Linear slides translate along an axis (straight line). Cascade ' +
        'lifts are multi-stage linear slides. Four-bar linkages also rotate around a pivot ' +
        'but use a parallelogram geometry to keep the output plate level — still an arc, ' +
        'but with a special orientation-preserving property.',
    },
    {
      question: 'Why does a high center of gravity reduce robot stability?',
      choices: [
        'A high CoG makes the robot heavier, which increases tipping force',
        'A high CoG increases the tipping torque for the same horizontal CoG offset, making it easier for the robot to tip',
        'A high CoG causes motors to overheat because they must fight gravity harder',
        'A high CoG shifts weight to the back wheels, reducing traction on the front',
      ],
      correctIndex: 1,
      explanation:
        'Tipping torque = weight × horizontal distance from the tipping edge. A higher CoG ' +
        'means any horizontal extension (arm reaching forward, CoG shifting) produces a ' +
        'larger tipping moment for the same amount of reach. Think of it like a tall versus ' +
        'a short top — the tall top tips much more easily when pushed slightly off-center. ' +
        'A robot with a low CoG can tolerate more arm extension before the tipping moment ' +
        'exceeds the restoring moment from the rear wheels.',
    },
    {
      question: 'Which mechanism is best for keeping a game element tray level at all heights?',
      choices: [
        'Pivot arm — simple rotation keeps loads stable',
        'Linear slide lift — vertical travel minimises tray tilt',
        'Cascade lift — staged extension keeps each stage level',
        'Four-bar linkage — parallelogram geometry keeps the output plate level through the full range',
      ],
      correctIndex: 3,
      explanation:
        'The four-bar linkage is a parallelogram — the output plate is always parallel to ' +
        'the base. This property is geometric and automatic: no sensors or code required. ' +
        'Every other mechanism on this list tilts the end effector as the arm angle changes. ' +
        'Pivot arms and cascade lifts both rotate around a pivot (tilting the output). ' +
        'A linear slide carriage can be built to stay level, but it requires a separate ' +
        'mechanism or passive hardware — it does not do so automatically.',
    },
    {
      question: 'A linear slide lift carriage rotates slightly as it extends, preventing accurate scoring. What is the most likely cause?',
      choices: [
        'The gear ratio is too high — reducing ratio will stop the rotation',
        'The slide has no anti-rotation support — a single rail cannot resist rotation; add a second parallel rail or guide',
        'The belt tension is too low — tighten the drive belt to prevent carriage rotation',
        'The carriage is too heavy — remove attachment hardware to prevent twisting',
      ],
      correctIndex: 1,
      explanation:
        'A single linear slide rail provides linear constraint (prevents the carriage from ' +
        'moving off the rail) but cannot resist rotation around the rail axis. Any off-center ' +
        'load — even the weight of the claw — creates a moment that rotates the carriage. ' +
        'Adding a second parallel rail (or an anti-rotation guide in the same plane) eliminates ' +
        'this rotational degree of freedom. Belt tension and gear ratio do not affect rotational ' +
        'rigidity — they only control linear speed and force.',
    },
  ],
};
