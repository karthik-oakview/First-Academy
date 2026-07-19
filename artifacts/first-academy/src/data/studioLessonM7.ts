import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-030 — "End Effectors – Claws, Intakes & Manipulators" ───────────────
// Lesson M7 in the Mechanical series.
// Teaches five end effector types, how to match them to game piece shapes,
// how to assemble a manipulator, and how to diagnose common failures.
// 100 XP · Game Piece Handler badge · ~25-30 min

export const STUDIO_LESSON_M7: StudioLesson = {
  missionId:  'MSN-030',
  title:      'End Effectors',
  subtitle:   'Claws, intakes & manipulators — the hands of your FTC robot.',
  xp:         100,
  badge:      'game-piece-handler',
  badgeEmoji: '🤝',
  badgeLabel: 'Game Piece Handler',
  passThreshold: 4,

  completionMessage:
    "You can now explain what an end effector is, compare five common FTC designs, " +
    "choose the right manipulator for any game piece shape, and diagnose the most " +
    "common end effector failures before they cost you a match. Every season " +
    "introduces new game pieces — but the same engineering principles always apply. Ready for M8.",

  exercises: [

    // ── 1. Read-Only — Explore End Effectors ─────────────────────────────────
    {
      id:    'm7-ex-1',
      title: 'Explore End Effectors',
      kind:  'read-only',
      description:
        'An end effector is the part of the robot that directly touches and moves the ' +
        'game piece — the robot\'s "hand." FTC robots use five main designs. Each works ' +
        'best with specific game piece shapes. Read through all five before moving on.',
      code:
`// ── 1. TWO-FINGER CLAW ───────────────────────────────────────────
//   How it works: two servo-driven fingers close around the piece;
//                 friction and contact pressure hold it in place.
//   Best for:     rigid game pieces with grippable edges —
//                 cones, cylinders, blocks with flat sides.
//   Advantages:   precise placement; can hold one piece securely.
//   Limitations:  needs accurate positioning to close correctly;
//                 slow cycle time (open → grip → close sequence);
//                 slips on smooth spherical surfaces.

// ── 2. ROLLER INTAKE ─────────────────────────────────────────────
//   How it works: spinning wheels or rollers pull the piece
//                 inward by friction; a backstop stops it inside.
//   Best for:     balls, pucks, flat rings — anything round or
//                 flat that rolls or slides easily.
//   Advantages:   fast intake, forgiving of misalignment;
//                 can collect pieces at speed while driving.
//   Limitations:  cannot hold pieces against gravity without
//                 a separate retention mechanism; may launch
//                 pieces if rollers spin when ejecting.

// ── 3. PASSIVE INTAKE ────────────────────────────────────────────
//   How it works: no motors — a shaped funnel, bumpers, or wedge
//                 geometry guides the piece into a pocket purely
//                 by driving into it.
//   Best for:     game pieces that fit a fixed pocket shape;
//                 works best when the piece must drop into a slot.
//   Advantages:   zero moving parts — highly reliable;
//                 lightweight; no servo or motor needed.
//   Limitations:  zero flexibility — only works for one
//                 specific piece shape; no active control.

// ── 4. FUNNEL GUIDE ──────────────────────────────────────────────
//   How it works: angled walls funnel a game piece toward a
//                 central exit point, then a gate or roller
//                 controls release.
//   Best for:     scoring tasks that require precise alignment
//                 between the robot and a narrow target opening.
//   Advantages:   reduces driver precision demand — large
//                 capture zone funnels to a small exit.
//   Limitations:  pieces can jam if the funnel angle is too steep
//                 or if the piece bounces rather than slides.

// ── 5. MULTI-JAW CLAW ────────────────────────────────────────────
//   How it works: three or more servo-driven jaws close around
//                 the piece simultaneously from multiple angles.
//   Best for:     spheres, irregular shapes, and pieces that
//                 two fingers cannot grip reliably.
//   Advantages:   distributes grip force evenly; stable hold
//                 on round and irregular game pieces.
//   Limitations:  heavier than a two-finger claw; more complex
//                 servo linkage; harder to repair mid-competition.`,
      highlightLines: [2, 11, 20, 29, 38],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'Two-finger claws and multi-jaw claws are precise but slow — use them when ' +
        'placement accuracy matters more than cycle speed. Roller intakes are fast and ' +
        'forgiving — ideal for high-volume collection tasks. Passive intakes are the most ' +
        'reliable because they have no moving parts to break, but they only work for one ' +
        'specific piece shape. Funnel guides reduce the precision demand on the driver. ' +
        'Most competitive FTC robots combine designs — for example, a roller intake that ' +
        'feeds into a funnel guide before a claw scores the piece.\n\n' +
        '🏁 Coach Tip: Simple mechanisms are often more reliable than complex ones. ' +
        'A two-finger claw that opens and closes reliably beats a five-jaw precision gripper ' +
        'that jams under match-day stress.',
    },

    // ── 2. Fill-Blanks — Match the Mechanism ─────────────────────────────────
    {
      id:    'm7-ex-2',
      title: 'Match the Mechanism',
      kind:  'fill-blanks',
      description:
        'Five different game pieces each suit a different end effector. ' +
        'Choose the most appropriate mechanism for each piece shape.',
      codeTemplate:
`// ── Game Piece 1: Cube (rigid, flat faces, grippable corners) ────
//   The robot must pick up a cube from the floor and place it
//   on a shelf at exactly 60 cm height.
//   Best end effector: %%BLANK_cube%%

// ── Game Piece 2: Cone (tall, tapered, hollow base) ──────────────
//   The robot must collect a cone from the field floor and
//   stack it on a tall post at 90 cm. Precise positioning needed.
//   Best end effector: %%BLANK_cone%%

// ── Game Piece 3: Ball (smooth sphere, ~8 cm diameter) ────────────
//   The robot must collect 5 balls quickly while driving and
//   shoot them into a high goal. Speed matters more than precision.
//   Best end effector: %%BLANK_ball%%

// ── Game Piece 4: Pixel (thin flat hexagon, ~5 cm across) ────────
//   The robot must pick a pixel off a flat board and slide it
//   into a narrow slot on the backdrop. Slot is only 6 cm wide.
//   Best end effector: %%BLANK_pixel%%

// ── Game Piece 5: Ring (flat ring, ~10 cm outer diameter) ────────
//   The robot must collect rings quickly while driving and
//   launch them over a barrier. Volume and speed matter most.
//   Best end effector: %%BLANK_ring%%`,
      blanks: {
        cube: {
          options: [
            'Two-finger claw — flat faces and grippable corners suit two-finger contact; precise placement at 60 cm',
            'Roller intake — rolls cube in quickly for high-speed collection',
            'Passive intake — wedge geometry guides cube into a fixed pocket',
            'Funnel guide — angled walls align cube with the shelf slot',
          ],
          correct: 'Two-finger claw — flat faces and grippable corners suit two-finger contact; precise placement at 60 cm',
        },
        cone: {
          options: [
            'Two-finger claw or multi-jaw claw — grips the cone body for precise stacking on a narrow post',
            'Roller intake — rolls the cone inward for fast collection',
            'Passive intake — cone wedges into a shaped pocket automatically',
            'Funnel guide — guides the cone toward the post opening',
          ],
          correct: 'Two-finger claw or multi-jaw claw — grips the cone body for precise stacking on a narrow post',
        },
        ball: {
          options: [
            'Roller intake — high-speed spinning wheels collect balls quickly while driving; forgiving of misalignment',
            'Two-finger claw — grips each ball individually for accurate shooting',
            'Passive intake — shaped pocket catches balls as the robot drives over them',
            'Multi-jaw claw — three jaws grip a smooth sphere without slipping',
          ],
          correct: 'Roller intake — high-speed spinning wheels collect balls quickly while driving; forgiving of misalignment',
        },
        pixel: {
          options: [
            'Funnel guide — large capture zone funnels the thin pixel to the narrow 6 cm slot with reduced driver precision demand',
            'Two-finger claw — pinches the pixel edges for exact placement',
            'Roller intake — rollers spin the pixel into position quickly',
            'Passive intake — pixel drops into a shaped pocket without motors',
          ],
          correct: 'Funnel guide — large capture zone funnels the thin pixel to the narrow 6 cm slot with reduced driver precision demand',
        },
        ring: {
          options: [
            'Roller intake — spinning rollers pull rings in quickly while driving; ideal for high-volume collection',
            'Two-finger claw — grips each ring for accurate launching',
            'Multi-jaw claw — three jaws grip the ring outer edge securely',
            'Passive intake — rings slide into a fixed groove automatically',
          ],
          correct: 'Roller intake — spinning rollers pull rings in quickly while driving; ideal for high-volume collection',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 1000 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Ask two questions: Does the piece need precise placement (→ claw) or fast collection ' +
        '(→ rollers)? Is the piece grippable (→ claw) or smooth/round (→ rollers or multi-jaw)?',
      explanation:
        'Cubes and cones have grippable edges and require accurate placement — claws are ' +
        'the right tool. Balls and rings are smooth and round; two fingers cannot grip a ' +
        'sphere reliably under match loads, but spinning rollers pull them in quickly and ' +
        'consistently. A funnel guide solves the precision problem for narrow scoring targets ' +
        'like the 6 cm pixel slot — the large funnel entrance corrects driver aim error ' +
        'before the piece reaches the narrow exit.\n\n' +
        '🏁 Coach Tip: Test with real game pieces whenever possible, since friction and ' +
        'shape matter. A mechanism that works with a 3D-printed test piece may slip on ' +
        'the smooth plastic of the real game element.',
    },

    // ── 3. Drag-Blocks — Build Your Manipulator ───────────────────────────────
    {
      id:    'm7-ex-3',
      title: 'Build Your Manipulator',
      kind:  'drag-blocks',
      description:
        'You are assembling a two-finger claw for a cone-stacking robot. ' +
        'Arrange the six assembly steps in the correct order.',
      blocks: [
        { id: 'select-design',  label: 'Design',  code: 'Choose two-finger claw — cone has grippable body; precise stacking needed' },
        { id: 'mount-pivot',    label: 'Pivot',   code: 'Mount the claw pivot bracket to the arm end with two M3 bolts and a bearing' },
        { id: 'install-servo',  label: 'Servo',   code: 'Install the servo into the pivot bracket — align horn to the closed position' },
        { id: 'attach-fingers', label: 'Fingers', code: 'Attach claw fingers to servo linkage — check symmetrical travel on both sides' },
        { id: 'set-limits',     label: 'Limits',  code: 'Set open and closed position limits in code — confirm finger gap matches cone diameter' },
        { id: 'test-grip',      label: 'Test',    code: 'Test grip on a real cone — confirm it holds under a gentle tug without servo stalling' },
      ],
      solution: [
        'select-design',
        'mount-pivot',
        'install-servo',
        'attach-fingers',
        'set-limits',
        'test-grip',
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
        'Select the design before building. Mount the structure before installing the servo. ' +
        'Attach fingers before setting software limits — you need the physical assembly ' +
        'complete to know what the correct position values are.',
      explanation:
        'Choosing the design first prevents rework. The pivot bracket mounts to the arm ' +
        'before the servo because the bracket is the structure that holds everything else. ' +
        'The servo installs into the bracket before the fingers because the servo horn ' +
        'position determines the finger travel range. Fingers attach to the servo linkage ' +
        'before software limits are set — you cannot measure the correct open/close positions ' +
        'without the physical mechanism assembled. Always test with a real game piece under ' +
        'a tug test: a servo that stalls just holding the piece will overheat mid-match.',
    },

    // ── 4. Fill-Blanks — Diagnose the Problem ────────────────────────────────
    {
      id:    'm7-ex-4',
      title: 'Diagnose the Problem',
      kind:  'fill-blanks',
      description:
        'Five end effector problems appear during practice. ' +
        'Identify the most likely cause and best fix for each.',
      codeTemplate:
`// ── Problem 1: Claw Drops the Game Piece Mid-Transport ───────────
//   The claw grips the cone at the floor but drops it halfway up
//   the arm. The servo position is set correctly in code.
//   Cause + Fix: %%BLANK_drop%%

// ── Problem 2: Roller Intake Jams on Every Third Piece ───────────
//   The roller intake works for two cones then jams on the third.
//   Cones are accumulating at the entry point before being pulled in.
//   Cause + Fix: %%BLANK_jam%%

// ── Problem 3: Servo Does Not Fully Close ─────────────────────────
//   The claw fingers stop 2 cm apart and cannot grip the game piece.
//   The servo runs and reaches its target position without stalling.
//   Cause + Fix: %%BLANK_servo%%

// ── Problem 4: Game Piece Slips on Every Delivery ────────────────
//   The claw grips a smooth plastic ball reliably but it slips
//   out on every scoring attempt when the robot decelerates.
//   Cause + Fix: %%BLANK_slip%%

// ── Problem 5: Mechanism Grabs Inconsistently ─────────────────────
//   The roller intake picks up a cone successfully only about
//   50% of the time. The other 50% it deflects the cone sideways.
//   Cause + Fix: %%BLANK_inconsistent%%`,
      blanks: {
        drop: {
          options: [
            'Servo position drifts under sustained load — add a physical detent or latching mechanism, or increase the servo hold torque by choosing a higher-torque servo',
            'Servo position code is wrong — increase the closed position value to grip tighter',
            'Arm is moving too fast — slow the arm to prevent the piece from falling',
            'Cone is too heavy for any servo claw — switch to a roller intake instead',
          ],
          correct: 'Servo position drifts under sustained load — add a physical detent or latching mechanism, or increase the servo hold torque by choosing a higher-torque servo',
        },
        jam: {
          options: [
            'Entry gap too narrow — pieces queue and the third piece wedges against the second; widen the intake entry or add a guide to space pieces',
            'Roller speed too high — fast rollers throw pieces backward; reduce motor power',
            'Roller direction reversed — change motor direction in code to pull inward',
            'Pieces are too heavy — use a higher-torque motor for the intake rollers',
          ],
          correct: 'Entry gap too narrow — pieces queue and the third piece wedges against the second; widen the intake entry or add a guide to space pieces',
        },
        servo: {
          options: [
            'Finger linkage geometry is wrong — fingers physically cannot reach the closed position despite the servo completing its travel; adjust the linkage arm length or attachment point',
            'Servo position value too low — increase the closed setpoint in code',
            'Servo is installed backwards — reverse the servo direction in code',
            'Servo is underpowered — replace with a higher-torque servo to close the gap',
          ],
          correct: 'Finger linkage geometry is wrong — fingers physically cannot reach the closed position despite the servo completing its travel; adjust the linkage arm length or attachment point',
        },
        slip: {
          options: [
            'Insufficient grip friction on smooth surface — add grip tape, rubber tubing, or silicone pads to the finger contact faces',
            'Servo position too tight — overtightened fingers crack the ball surface; reduce grip force',
            'Claw is the wrong design for balls — switch to a multi-jaw claw for spheres',
            'Robot deceleration is too fast — add software ramping to slow the drivetrain stop',
          ],
          correct: 'Insufficient grip friction on smooth surface — add grip tape, rubber tubing, or silicone pads to the finger contact faces',
        },
        inconsistent: {
          options: [
            'Intake entry is too narrow or not centred relative to the drive approach — widen the entry zone or add angled guide plates so approach error is corrected before the piece contacts the rollers',
            'Roller intake motor is underpowered — increase motor speed to grab pieces more aggressively',
            'Cone is the wrong shape for a roller intake — switch to a two-finger claw',
            'Robot driving speed is too slow — drive faster so rollers have more contact time',
          ],
          correct: 'Intake entry is too narrow or not centred relative to the drive approach — widen the entry zone or add angled guide plates so approach error is corrected before the piece contacts the rollers',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Dropping = servo load or friction. Jamming = entry geometry. Servo not closing = ' +
        'linkage geometry, not servo power. Slipping = surface friction. Inconsistent = alignment.',
      explanation:
        'A servo that completes its travel but the claw still drops has a torque problem ' +
        'under sustained load — the servo fights gravity throughout the whole transport. ' +
        'Roller jams at the entry point are a geometry problem: two pieces cannot enter ' +
        'simultaneously, so the third queues and wedges. When a servo reaches its setpoint ' +
        'but the fingers do not close, the problem is in the physical linkage — the ' +
        'attachment point or arm length prevents the finger from swinging far enough. ' +
        'Grip tape on smooth surfaces is the fastest fix for slippage on plastic balls. ' +
        'Inconsistent roller intake performance almost always traces to approach angle — ' +
        'angled guide plates that funnel pieces to the center solve this.\n\n' +
        '🏁 Coach Tip: Design for slight misalignment — perfect driver accuracy is ' +
        'difficult during a match. Guide plates and wide intake entries are the mechanical ' +
        'equivalent of error correction.',
    },

    // ── 5. Fill-Blanks — Mission Challenge: Score the Game Piece ─────────────
    {
      id:    'm7-ex-5',
      title: 'Mission Challenge: Score the Game Piece',
      kind:  'fill-blanks',
      description:
        'Configure the complete scoring sequence. Choose the correct action for each ' +
        'phase to maximize reliability and score.',
      codeTemplate:
`// ── Phase 1: Select the End Effector ─────────────────────────────
//   The game piece is a cone with a tapered body (grippable).
//   The scoring target is a tall post at 90 cm — precise placement.
//   Best end effector: %%BLANK_select%%

// ── Phase 2: Pick Up the Game Piece ──────────────────────────────
//   The robot approaches the cone on the floor.
//   Correct pickup action: %%BLANK_pickup%%

// ── Phase 3: Transport Safely ─────────────────────────────────────
//   The arm rises while carrying the cone.
//   Key safety check during transport: %%BLANK_transport%%

// ── Phase 4: Score Into the Target ────────────────────────────────
//   The robot is positioned below the 90 cm post.
//   Correct scoring action: %%BLANK_score%%

// ── Phase 5: Release Successfully ────────────────────────────────
//   The cone must be released cleanly without dislodging
//   pieces already on the post.
//   Correct release action: %%BLANK_release%%`,
      blanks: {
        select: {
          options: [
            'Two-finger claw — cone body is grippable; precise stacking on a narrow post requires a claw',
            'Roller intake — fastest collection method for any game piece',
            'Passive intake — no moving parts means maximum reliability',
            'Funnel guide — reduces precision demand for the narrow post target',
          ],
          correct: 'Two-finger claw — cone body is grippable; precise stacking on a narrow post requires a claw',
        },
        pickup: {
          options: [
            'Lower the arm to floor, open the claw, align with the cone body, close claw, confirm grip before raising',
            'Drive into the cone at speed while the claw is closed — momentum forces the cone in',
            'Open the claw, raise the arm, then lower onto the cone from above',
            'Activate roller intake and drive over the cone to collect it',
          ],
          correct: 'Lower the arm to floor, open the claw, align with the cone body, close claw, confirm grip before raising',
        },
        transport: {
          options: [
            'Verify the claw servo is at the closed setpoint and the cone has not shifted — do not raise if grip is uncertain',
            'Raise as fast as possible — speed reduces the time the servo must fight gravity',
            'Open the claw slightly during transport so the cone can self-center on the fingers',
            'Extend the arm horizontally first so the cone clears the robot frame',
          ],
          correct: 'Verify the claw servo is at the closed setpoint and the cone has not shifted — do not raise if grip is uncertain',
        },
        score: {
          options: [
            'Lower the cone slowly over the post — align the cone base with the post tip before releasing',
            'Drop the cone from height — gravity seats it on the post correctly',
            'Open the claw immediately when the arm reaches 90 cm — momentum carries the cone onto the post',
            'Drive the robot into the post to force the cone down over the tip',
          ],
          correct: 'Lower the cone slowly over the post — align the cone base with the post tip before releasing',
        },
        release: {
          options: [
            'Open the claw smoothly and retract the arm straight upward — avoid lateral motion that could tip the stacked cone',
            'Open the claw quickly and back the robot away at full speed',
            'Drop the cone by reversing the arm down — cone stays on the post by gravity',
            'Reverse the intake rollers to eject the cone onto the post',
          ],
          correct: 'Open the claw smoothly and retract the arm straight upward — avoid lateral motion that could tip the stacked cone',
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
        'Grippable piece + precise target = claw. Verify grip before raising. ' +
        'Align before releasing. Retract straight up to avoid tipping stacked pieces.',
      explanation:
        'A cone on a narrow post is the classic claw challenge: the piece is grippable ' +
        'and the target is small. Roller intakes are fast but cannot hold a cone precisely ' +
        'above a post. Verifying grip before raising prevents dropping the cone halfway up ' +
        '— a dropped cone during transport costs the full cycle time. Lowering the cone ' +
        'onto the post rather than dropping it prevents the cone from bouncing off. ' +
        'Retracting straight upward after release is the detail that separates teams who ' +
        'consistently score from teams who accidentally knock pieces off with lateral arm ' +
        'motion during the return.',
    },

    // ── 6. Fill-Blanks — Reliability Under Competition Conditions ─────────────
    {
      id:    'm7-ex-6',
      title: 'Reliability Under Competition Conditions',
      kind:  'fill-blanks',
      description:
        'Competition conditions are different from practice. Complete the reliability ' +
        'rules that keep end effectors working match after match.',
      codeTemplate:
`// ── Rule 1: Simplicity vs Complexity ─────────────────────────────
//   A two-finger claw that opens and closes every time beats
//   a five-jaw precision gripper that jams under stress.
//   Design principle: prefer %%BLANK_simple%%

// ── Rule 2: Misalignment Tolerance ────────────────────────────────
//   Driver accuracy drops under time pressure during a match.
//   The end effector should %%BLANK_align%% small approach errors
//   rather than requiring perfect alignment every time.

// ── Rule 3: Friction Surfaces ─────────────────────────────────────
//   Smooth plastic game pieces are slippery.
//   Apply %%BLANK_friction%% to contact surfaces to improve grip
//   without increasing servo torque requirements.

// ── Rule 4: Pre-Match Inspection ──────────────────────────────────
//   Before every match, check:
//   □  Servo linkage pins are %%BLANK_pins%%
//   □  Rubber/grip material is not %%BLANK_worn%%
//   □  Claw fully opens and closes on the bench test

// ── Rule 5: Repairability ─────────────────────────────────────────
//   During a competition, a repair must be completed in
//   the time between matches (~5 minutes).
//   Design end effectors with %%BLANK_repair%% in mind.`,
      blanks: {
        simple: {
          options: [
            'fewer moving parts — simplicity beats sophistication under match pressure',
            'more complex mechanisms — complexity provides more options',
            'maximum servo count — redundancy prevents single points of failure',
            'heavier construction — mass absorbs game piece impact better',
          ],
          correct: 'fewer moving parts — simplicity beats sophistication under match pressure',
        },
        align: {
          options: [
            'forgive and correct — guide plates, wide openings, and funnels absorb',
            'require perfect — drivers must practice until alignment is exact',
            'ignore — most games do not require precise alignment',
            'automate — use sensors to correct alignment in code',
          ],
          correct: 'forgive and correct — guide plates, wide openings, and funnels absorb',
        },
        friction: {
          options: [
            'grip tape, rubber tubing, or silicone pads',
            'smooth polished metal',
            'lubricating grease',
            'velcro hook strips',
          ],
          correct: 'grip tape, rubber tubing, or silicone pads',
        },
        pins: {
          options: ['fully seated and secured', 'loosened for compliance', 'removed for cleaning', 'replaced with zip ties'],
          correct: 'fully seated and secured',
        },
        worn: {
          options: ['compressed or peeling', 'slightly damp', 'clean and dry', 'too thick'],
          correct: 'compressed or peeling',
        },
        repair: {
          options: [
            'easy access — no glue, accessible fasteners, and modular sub-assemblies',
            'permanent bonding — strong epoxy prevents field repairs from coming undone',
            'maximum complexity — thorough designs rarely fail',
            'cable management — organized wiring prevents accidental damage',
          ],
          correct: 'easy access — no glue, accessible fasteners, and modular sub-assemblies',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 1000 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Think about what breaks under match pressure: complexity, precision requirements, ' +
        'friction surfaces, loose linkage pins, and things that are hard to fix quickly.',
      explanation:
        'Every extra moving part is a potential failure point under competition stress. ' +
        'Guide plates and wide funnel entries are the mechanical equivalent of error correction — ' +
        'they make the end effector tolerant of driver aim error. Grip tape is one of the ' +
        'highest-value improvements an FTC team can make: cheap, easy to apply, and ' +
        'dramatically improves hold on smooth plastic game pieces. Loose linkage pins are ' +
        'the leading cause of mid-competition claw failure — they fall out after repeated ' +
        'open-close cycles. Worn rubber loses tack quickly under repeated sliding contact. ' +
        'Repairability is a design requirement, not an afterthought: if a bolt requires ' +
        'removing five other parts to access, that mechanism will not be fixed in five ' +
        'minutes between rounds.\n\n' +
        '🏁 Coach Tip: Make end effectors easy to repair between matches. The team that ' +
        'designs for repairability often outperforms the team with the more elegant mechanism.',
    },

    // ── 7a. Knowledge Check: What Is an End Effector? ────────────────────────
    {
      id:    'm7-ex-7a',
      title: 'Knowledge Check: What Is an End Effector?',
      kind:  'fill-blanks',
      description: 'Complete the definition of an end effector.',
      codeTemplate:
`An end effector is the part of the robot that directly
%%BLANK_def%% the game piece.

It is mounted at the %%BLANK_location%% of the robot arm
or lift — the point that interacts with the game field.

Examples: claws, roller intakes, passive intakes, funnels.`,
      blanks: {
        def: {
          options: ['touches and moves', 'measures and reports on', 'powers and drives', 'displays information about'],
          correct: 'touches and moves',
        },
        location: {
          options: ['end (distal tip)', 'base (proximal joint)', 'middle', 'center of mass'],
          correct: 'end (distal tip)',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Think about where the "hand" of a robot arm sits and what it physically does to the game piece.',
      explanation:
        'The word "end" in end effector refers to the distal end of the kinematic chain — ' +
        'the furthest point from the robot body, where the arm meets the game piece. ' +
        '"Effector" means "something that causes an effect" — it acts on the game piece. ' +
        'Every robot that scores or moves game elements has some form of end effector, ' +
        'even if it is as simple as a flat bumper that pushes pieces.',
    },

    // ── 7b. Knowledge Check: Simplicity ──────────────────────────────────────
    {
      id:    'm7-ex-7b',
      title: 'Knowledge Check: Why Simplicity Wins',
      kind:  'fill-blanks',
      description:
        'A team is choosing between a two-finger claw (2 parts, 1 servo) and a ' +
        'five-jaw precision gripper (14 parts, 3 servos). Both pick up the cone ' +
        'correctly in practice. Which should they use at competition and why?',
      codeTemplate:
`At competition, choose the %%BLANK_choice%%.

Reason 1: fewer parts means %%BLANK_r1%% points of failure.
Reason 2: %%BLANK_r2%% between matches is much faster
          with a simpler mechanism.
Reason 3: performance is more %%BLANK_r3%% under
          match-day stress and time pressure.`,
      blanks: {
        choice: {
          options: [
            'two-finger claw — simpler, fewer failure points, faster to repair',
            'five-jaw gripper — more sophisticated mechanisms score higher',
            'five-jaw gripper — three servos provide redundancy if one fails',
            'two-finger claw — only if the five-jaw gripper breaks first',
          ],
          correct: 'two-finger claw — simpler, fewer failure points, faster to repair',
        },
        r1: {
          options: ['fewer', 'more', 'equal', 'harder-to-predict'],
          correct: 'fewer',
        },
        r2: {
          options: ['Repair', 'Programming', 'Testing', 'Assembly'],
          correct: 'Repair',
        },
        r3: {
          options: ['consistent', 'impressive', 'automated', 'complex'],
          correct: 'consistent',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'If both work equally well in practice, what differentiates them at competition?',
      explanation:
        'In a controlled practice environment, complexity is manageable. Under competition ' +
        'conditions — match stress, time pressure, field impacts, and limited repair time — ' +
        'every additional part is a liability. A five-jaw gripper with 14 parts and 3 servos ' +
        'has 14 ways to break and takes three times as long to diagnose and repair. The ' +
        'two-finger claw with 2 parts and 1 servo has two failure modes that a student can ' +
        'fix in under two minutes. Reliability and repairability win championships more often ' +
        'than elegance.',
    },

    // ── 7c. Knowledge Check: Roller vs Claw ──────────────────────────────────
    {
      id:    'm7-ex-7c',
      title: 'Knowledge Check: Roller vs Claw',
      kind:  'fill-blanks',
      description:
        'A new game introduces a smooth foam ball (~12 cm). The robot must collect ' +
        '6 balls per match and shoot them into a high goal. Which end effector and why?',
      codeTemplate:
`Game piece: smooth foam ball, 12 cm diameter
Task:       collect 6 per match, shoot into high goal
Priority:   speed and volume over precision

Best choice: %%BLANK_choice%%

Key reason: a two-finger claw %%BLANK_reason%%, making it
            unsuitable for a smooth sphere at high volume.`,
      blanks: {
        choice: {
          options: [
            'Roller intake — fast collection, forgiving of alignment, handles smooth round pieces well',
            'Two-finger claw — precise grip prevents balls from bouncing away',
            'Multi-jaw claw — three jaws grip a 12 cm sphere without slipping',
            'Passive intake — no motors means maximum reliability for ball collection',
          ],
          correct: 'Roller intake — fast collection, forgiving of alignment, handles smooth round pieces well',
        },
        reason: {
          options: [
            'slips on smooth surfaces and is too slow for 6-ball volume collection',
            'opens and closes too quickly for a 12 cm ball',
            'requires too much torque to grip a foam ball without crushing it',
            'cannot reach low enough to collect balls from the floor',
          ],
          correct: 'slips on smooth surfaces and is too slow for 6-ball volume collection',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Smooth + round + high volume = roller. Grippable + precise placement = claw.',
      explanation:
        'A two-finger claw on a smooth foam ball will slip — two contact points cannot ' +
        'generate enough friction on a smooth curved surface to hold under the inertia ' +
        'of fast arm motion. More critically, the open-grip-close cycle for each of the ' +
        '6 balls would consume the entire match time. Roller intakes continuously pull ' +
        'balls inward as the robot drives — no stop-and-grip sequence required. They are ' +
        'also forgiving of approach angle, which is critical when collecting balls scattered ' +
        'across a field under time pressure.',
    },

  ],

  quiz: [
    {
      question: 'What is an end effector?',
      choices: [
        'The motor that drives the robot arm',
        'The part of the robot that directly touches and moves the game piece',
        'The sensor that detects game pieces on the field',
        'The gearbox at the base of the arm lift mechanism',
      ],
      correctIndex: 1,
      explanation:
        'An end effector is the terminal element of a robot\'s kinematic chain — the ' +
        'part that physically contacts and manipulates the game piece. It is always ' +
        'mounted at the distal tip of the arm or lift. Examples include claws, roller ' +
        'intakes, passive intakes, and funnel guides. Motors, gearboxes, and sensors ' +
        'are components that support the end effector but are not end effectors themselves.',
    },
    {
      question: 'Which end effector mechanism is commonly used to pull game pieces into a robot at high speed while driving?',
      choices: [
        'Two-finger claw — grips one piece at a time with servo-driven fingers',
        'Multi-jaw claw — three or more jaws close around irregular shapes',
        'Roller intake — spinning wheels pull pieces inward by friction',
        'Passive intake — no motors; a shaped pocket catches pieces automatically',
      ],
      correctIndex: 2,
      explanation:
        'Roller intakes use spinning wheels or rollers to pull game pieces inward by ' +
        'friction. They work while the robot is driving at speed and are forgiving of ' +
        'approach angle — the wheels grab the piece and pull it toward the center. This ' +
        'makes them the standard choice for high-volume collection tasks (balls, rings, ' +
        'flat pieces). Two-finger and multi-jaw claws require the robot to stop and ' +
        'precisely align before gripping — too slow for collecting many pieces per match.',
    },
    {
      question: 'Why is simplicity valuable in an end effector design?',
      choices: [
        'Simple mechanisms are lighter, which always improves robot top speed',
        'Fewer parts means fewer failure points and faster repairs between matches',
        'Simple designs score bonus points in the FTC judging criteria',
        'Simple mechanisms use less battery power during a match',
      ],
      correctIndex: 1,
      explanation:
        'Every additional part in a mechanism is a potential failure point under match ' +
        'stress. A simpler design with fewer parts fails less often, is easier to ' +
        'diagnose when something does go wrong, and can be repaired faster in the ' +
        'limited time between rounds at a competition. A more complex mechanism may ' +
        'perform better in practice, but if it breaks mid-event and cannot be repaired ' +
        'in five minutes, the simpler alternative wins every time.',
    },
    {
      question: 'What is the most likely cause when a servo-driven claw grips the game piece correctly but drops it mid-transport?',
      choices: [
        'The servo position setpoint is too high in code — reduce the closed value',
        'The servo is installed backwards — reverse direction in software',
        'The servo cannot maintain its hold torque under sustained load; needs a higher-torque servo or a latching mechanism',
        'The claw fingers are too wide — they must be narrowed to grip harder',
      ],
      correctIndex: 2,
      explanation:
        'When a servo reaches the correct closed position but drops the piece during ' +
        'the lift, the servo is losing the torque battle against gravity over time — ' +
        'not a position error. Many budget servos have rated holding torque values that ' +
        'drop significantly under sustained load and heat. The fix is either a ' +
        'higher-torque servo, a passive latch that removes the holding burden from the ' +
        'servo, or a physical detent. This is a very common FTC failure mode for ' +
        'heavy-game-piece seasons.',
    },
    {
      question: 'Which end effector design is best suited for collecting smooth foam balls quickly while driving?',
      choices: [
        'Two-finger claw — precise grip on each ball before transport',
        'Roller intake — spinning wheels pull balls in continuously while driving',
        'Multi-jaw claw — three jaws grip a sphere without slipping',
        'Funnel guide — angled walls direct balls toward the collection point',
      ],
      correctIndex: 1,
      explanation:
        'Smooth round game pieces cannot be reliably gripped by two or three contact ' +
        'points — the friction area is too small and the curved surface causes slipping. ' +
        'Roller intakes use the full face of the roller wheel against the ball surface ' +
        'and rely on friction across a larger area. They work continuously — the robot ' +
        'just drives toward the ball and the rollers do the work — making them ideal for ' +
        'high-volume collection without stopping to grip. Funnel guides help with ' +
        'alignment but do not collect on their own.',
    },
  ],
};
