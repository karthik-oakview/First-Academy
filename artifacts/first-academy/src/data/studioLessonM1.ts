import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-024 — "Robot Structure & Chassis" ────────────────────────────────────
// Lesson M1 in the Mechanical series.
// Teaches chassis components, structural design, weight distribution,
// and how to reinforce a robot frame.
// 100 XP · Chassis Builder badge · ~20-25 min

export const STUDIO_LESSON_M1: StudioLesson = {
  missionId:  'MSN-024',
  title:      'Robot Structure & Chassis',
  subtitle:   'Frame, rigidity, and weight distribution.',
  xp:         100,
  badge:      'chassis-builder',
  badgeEmoji: '🔩',
  badgeLabel: 'Chassis Builder',
  passThreshold: 4, // 4/5 or 5/5 → pass; ≤3/5 → review + retry

  completionMessage:
    "You understand how an FTC robot is built from the ground up. You know every " +
    "structural component, why rigidity matters, and how weight distribution affects " +
    "performance. You're ready for Mechanical Lesson M2.",

  // ── Exercises ──────────────────────────────────────────────────────────────

  exercises: [

    // ── 1. Read-Only — Structural Components ──────────────────────────────────
    {
      id:    'm1-ex-1',
      title: 'The Five Structural Components',
      kind:  'read-only',
      description:
        'Every FTC robot chassis is built from five structural components. ' +
        'Read through each one — you will use all of them in the next activity.',
      code:
`// ── 1. FRAME RAILS ─────────────────────────────────────────────
//   Long extruded aluminum channels that run the full
//   length of the robot. They form the backbone.
//   Why: bear all drive and impact forces.

// ── 2. CROSS MEMBERS ───────────────────────────────────────────
//   Horizontal bars that connect the two frame rails.
//   Why: prevent the frame from racking (twisting).

// ── 3. MOUNTING PLATES ─────────────────────────────────────────
//   Flat aluminum or polycarbonate plates bolted to the frame.
//   Why: provide flat surfaces to attach electronics, motors.

// ── 4. BRACKETS ────────────────────────────────────────────────
//   Corner and angle brackets that join rails at 90°.
//   Why: keep joints rigid under repeated impacts.

// ── 5. WHEEL MOUNTS ────────────────────────────────────────────
//   Hubs or pods that hold the drive wheels and motors.
//   Why: precise alignment keeps all four wheels on the ground.`,
      highlightLines: [2, 7, 12, 17, 22],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'A strong FTC chassis has all five components working together. Remove any ' +
        'one of them and the frame weakens: no cross members means it twists, no brackets ' +
        'means joints shake loose, no mounting plates means electronics hang unsupported.',
    },

    // ── 2. Drag-Blocks — Build the Chassis ────────────────────────────────────
    {
      id:    'm1-ex-2',
      title: 'Build the Chassis',
      kind:  'drag-blocks',
      description:
        'You are assembling a new FTC robot chassis from scratch. ' +
        'Arrange these five steps in the correct build order.',
      blocks: [
        { id: 'frame-rails',    label: 'Foundation', code: 'Lay the two frame rails parallel to each other' },
        { id: 'cross-members',  label: 'Structure',  code: 'Attach cross members to connect the rails' },
        { id: 'brackets',       label: 'Joints',     code: 'Bolt corner brackets at each rail junction' },
        { id: 'mount-plates',   label: 'Surfaces',   code: 'Fasten mounting plates for electronics and motors' },
        { id: 'wheel-mounts',   label: 'Drive',      code: 'Install wheel mounts on all four corners' },
      ],
      solution: ['frame-rails', 'cross-members', 'brackets', 'mount-plates', 'wheel-mounts'],
      robotBehavior: [
        { kind: 'idle',    duration: 700 },
        { kind: 'idle',    duration: 700 },
        { kind: 'idle',    duration: 700 },
        { kind: 'idle',    duration: 700 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Think about what must exist before each step can happen. ' +
        'You cannot bolt brackets if there are no rails to bolt them to.',
      explanation:
        'Frame rails first → cross members connect them → brackets lock the joints → ' +
        'mounting plates add surfaces → wheel mounts finish the drivetrain. ' +
        'Every step depends on the previous one being complete.',
    },

    // ── 3. Fill-Blanks — Strong vs Weak Design ────────────────────────────────
    {
      id:    'm1-ex-3',
      title: 'Spot the Weak Design',
      kind:  'fill-blanks',
      description:
        'Team Alpha and Team Beta each built a chassis. Read the descriptions ' +
        'and identify the design flaw that will cause Team Beta\'s robot to fail.',
      codeTemplate:
`// ── Team Alpha chassis ────────────────────────────
Frame Rails:    2× aluminium extrusion, full length
Cross Members:  3× cross braces, evenly spaced
Brackets:       8× corner brackets, all joints covered
Mounting Plates: Electronics centred on frame
Wheel Mounts:   4× aligned, all wheels contact floor
Result: rigid, balanced, competition-ready ✓

// ── Team Beta chassis ────────────────────────────
Frame Rails:    2× aluminium extrusion, full length
Cross Members:  NONE — skipped to save weight
Brackets:       4× corner brackets
Mounting Plates: Control Hub taped to top rail
Wheel Mounts:   4× but rear pair slightly higher
Result: %%BLANK_flaw%%`,
      blanks: {
        flaw: {
          options: [
            'frame will rack and twist under load',
            'robot is too heavy for the motors',
            'wheel mounts are the wrong size',
            'mounting plates are too thick',
          ],
          correct: 'frame will rack and twist under load',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'What is the ONE structural component Team Beta is missing? ' +
        'Think about which component prevents the frame from twisting.',
      explanation:
        'Without cross members, the two frame rails can flex sideways relative to each other — ' +
        'called "racking". Under competition loads (pushing, turning, being hit), the frame ' +
        'twists and joints loosen. Cross members are essential for rigidity.',
    },

    // ── 4. Fill-Blanks — Weight Distribution ──────────────────────────────────
    {
      id:    'm1-ex-4',
      title: 'Weight Distribution',
      kind:  'fill-blanks',
      description:
        'Placement of heavy components changes how the robot handles. ' +
        'Complete each statement about weight distribution.',
      codeTemplate:
`// The heaviest components in an FTC robot:
//   Battery ≈ 800 g
//   Control Hub ≈ 120 g
//   Drive Motors (×4) ≈ 200 g each

// RULE 1 — Center of Gravity
//   Mounting the battery LOW and near the CENTER
//   lowers the center of gravity, which %%BLANK_cog%%.

// RULE 2 — Side Balance
//   Placing all heavy parts on the LEFT side causes
//   the robot to %%BLANK_turn%% when driving straight.

// RULE 3 — Overhang
//   Heavy mechanisms hanging far BEHIND the robot
//   can cause the robot to %%BLANK_tip%%.`,
      blanks: {
        cog: {
          options: [
            'improves stability and reduces tipping',
            'makes the robot harder to steer',
            'increases top speed',
            'reduces battery life',
          ],
          correct: 'improves stability and reduces tipping',
        },
        turn: {
          options: [
            'drift or pull to one side',
            'accelerate faster',
            'stop more quickly',
            'drive in a straight line',
          ],
          correct: 'drift or pull to one side',
        },
        tip: {
          options: [
            'tip backwards during acceleration',
            'drive faster in reverse',
            'improve turning radius',
            'reduce motor load',
          ],
          correct: 'tip backwards during acceleration',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Think about what happens physically: gravity always pulls down, ' +
        'and an unbalanced mass creates a rotational force (torque).',
      explanation:
        'A low, centred battery stabilises the robot. Side imbalance causes consistent ' +
        'steering drift that is hard to compensate in code. Rear overhang creates a ' +
        'tipping moment — the robot does a wheelie under acceleration.',
    },

    // ── 5. Drag-Blocks — Reinforce the Robot ──────────────────────────────────
    {
      id:    'm1-ex-5',
      title: 'Reinforce the Robot',
      kind:  'drag-blocks',
      description:
        'This chassis is flexible and shakes during matches. ' +
        'Arrange these reinforcement steps in the correct order to fix it.',
      blocks: [
        { id: 'diagnose',     label: 'Assess',    code: 'Identify which joints are loose or flexing' },
        { id: 'add-braces',   label: 'Reinforce', code: 'Add diagonal braces across the problem joints' },
        { id: 'tighten-all',  label: 'Tighten',   code: 'Torque all bolts to spec — do not hand-tighten' },
        { id: 'test-flex',    label: 'Verify',    code: 'Apply force to each corner — check for movement' },
        { id: 'iterate',      label: 'Iterate',   code: 'Repeat until no measurable flex remains' },
      ],
      solution: ['diagnose', 'add-braces', 'tighten-all', 'test-flex', 'iterate'],
      robotBehavior: [
        { kind: 'idle',    duration: 600 },
        { kind: 'idle',    duration: 600 },
        { kind: 'idle',    duration: 600 },
        { kind: 'idle',    duration: 600 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'You must find the problem before you can fix it, and you must verify ' +
        'the fix before declaring success.',
      explanation:
        'Diagnose first so you add braces in the right places. Tighten properly — ' +
        'hand-tightened bolts vibrate loose during matches. Always verify by applying ' +
        'real force, and iterate until the chassis is rigid. This process is the same ' +
        'as the engineering design cycle: test → fix → retest.',
    },

    // ── 6a. Fill-Blanks — Knowledge Check: Components ────────────────────────
    {
      id:    'm1-ex-6a',
      title: 'Knowledge Check: Frame Components',
      kind:  'fill-blanks',
      description:
        'Complete the sentence with the correct structural component.',
      codeTemplate:
`The component that prevents an FTC chassis frame
from racking (twisting sideways) is called a
%%BLANK_component%%.`,
      blanks: {
        component: {
          options: ['cross member', 'wheel mount', 'mounting plate', 'frame rail'],
          correct: 'cross member',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Think about which component runs perpendicular to the frame rails.',
      explanation:
        'Cross members are the horizontal bars that tie the two frame rails together. ' +
        'They resist lateral forces that would cause the rails to shift relative to each other.',
    },

    // ── 6b. Fill-Blanks — Knowledge Check: Rigidity ───────────────────────────
    {
      id:    'm1-ex-6b',
      title: 'Knowledge Check: Rigidity',
      kind:  'fill-blanks',
      description: 'Why is structural rigidity critical in FTC competition?',
      codeTemplate:
`During a match, robots are pushed, bumped, and vibrated.
A flexible chassis causes bolts to %%BLANK_rigid%% over time,
which means mechanisms fall out of alignment and
the robot loses consistent, predictable performance.`,
      blanks: {
        rigid: {
          options: ['work loose', 'tighten automatically', 'rust', 'grow stronger'],
          correct: 'work loose',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Think about what repeated vibration does to a fastener.',
      explanation:
        'Vibration is the enemy of bolted joints. A rigid chassis absorbs and distributes ' +
        'impact forces across the whole structure rather than concentrating them at individual ' +
        'fasteners. Loose bolts mean mechanisms wobble, producing inconsistent results.',
    },

    // ── 6c. Fill-Blanks — Knowledge Check: Battery Placement ─────────────────
    {
      id:    'm1-ex-6c',
      title: 'Knowledge Check: Battery Placement',
      kind:  'fill-blanks',
      description:
        'Where should the robot battery be mounted for best performance?',
      codeTemplate:
`For maximum stability, mount the battery:
  • %%BLANK_battery%% on the chassis
  • As close to the centre of the robot as possible
  
This keeps the centre of gravity low, reducing the
risk of tipping during fast turns and acceleration.`,
      blanks: {
        battery: {
          options: ['as low as possible', 'as high as possible', 'at the rear', 'at the front'],
          correct: 'as low as possible',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Lower mass = lower centre of gravity = more stable.',
      explanation:
        'A lower battery lowers the centre of gravity. During fast turns the robot generates ' +
        'lateral forces — a high CoG amplifies tipping risk. Centring the battery also ' +
        'balances left/right weight, preventing consistent drift when driving straight.',
    },

  ],

  // ── Final Quiz ──────────────────────────────────────────────────────────────
  // 5 multiple-choice questions. Pass threshold = 4/5.

  quiz: [
    {
      question:
        'What is the PRIMARY purpose of a robot chassis?',
      choices: [
        'To power the motors and control hub',
        'To provide a rigid structure that supports all robot systems',
        'To store the battery during competition',
        'To control the robot wirelessly',
      ],
      correctIndex: 1,
      explanation:
        'The chassis is the structural backbone of the robot. It supports and connects ' +
        'every other system — motors, electronics, mechanisms, and wheels. Without a rigid ' +
        'chassis, nothing else can function reliably.',
    },
    {
      question:
        'A student builds a chassis with frame rails and brackets but no cross members. ' +
        'What will happen during competition?',
      choices: [
        'The robot will be lighter and faster',
        'The frame will rack and twist under impact forces',
        'The wheel mounts will be misaligned',
        'The battery will drain faster',
      ],
      correctIndex: 1,
      explanation:
        'Cross members prevent racking — the sideways twisting of the frame when forces ' +
        'are applied. Without them, the two frame rails can shift relative to each other, ' +
        'causing brackets to loosen and the whole robot to lose structural integrity.',
    },
    {
      question:
        'Where should the robot battery be mounted for the most stable robot?',
      choices: [
        'As high as possible, at the top of the robot',
        'At the rear of the robot for easy access',
        'Low and centred on the chassis',
        'On one side to leave room for mechanisms',
      ],
      correctIndex: 2,
      explanation:
        'Low and centred is the optimal battery position. It minimises the centre of ' +
        'gravity height (reducing tipping risk) and balances left/right weight distribution ' +
        '(preventing drift). Rear-mounting creates a tipping moment during acceleration.',
    },
    {
      question:
        'Why is structural rigidity important for an FTC robot?',
      choices: [
        'A rigid robot scores more points automatically',
        'Rigidity reduces wireless interference with the Control Hub',
        'A rigid chassis keeps bolts tight and mechanisms aligned under repeated impacts',
        'Rigid robots are lighter than flexible ones',
      ],
      correctIndex: 2,
      explanation:
        'Rigidity means all fasteners stay torqued and all mechanisms stay aligned. ' +
        'A flexible chassis under competition loads causes bolts to vibrate loose, ' +
        'wheels to toe in or out, and game-element handling to become unpredictable.',
    },
    {
      question:
        'Which chassis design is stronger?',
      choices: [
        'Design A: frame rails only, no cross members, bolts hand-tightened',
        'Design B: frame rails, three evenly-spaced cross members, all bolts torqued to spec, diagonal corner braces',
        'Design C: frame rails and one cross member, mounting plate only on the left side',
        'Design D: frame rails and brackets, no cross members, battery mounted high at the rear',
      ],
      correctIndex: 1,
      explanation:
        'Design B has all five structural components correctly implemented: frame rails, ' +
        'multiple cross members (preventing racking), proper fastener torque (preventing ' +
        'vibration loosening), and diagonal corner braces (adding triangulated strength). ' +
        'All other designs are missing critical elements.',
    },
  ],
};
