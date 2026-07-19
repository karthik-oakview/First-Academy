import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-025 — "Fasteners & Hardware – Building a Strong Robot" ───────────────
// Lesson M2 in the Mechanical series.
// Teaches common FTC fasteners and hardware: screws, nuts, washers, spacers,
// bearings, collars, and standoffs — their purpose, selection, and assembly.
// 100 XP · Hardware Hero badge · ~20-25 min

export const STUDIO_LESSON_M2: StudioLesson = {
  missionId:  'MSN-025',
  title:      'Fasteners & Hardware',
  subtitle:   'Building a strong, reliable robot.',
  xp:         100,
  badge:      'hardware-hero',
  badgeEmoji: '🛠️',
  badgeLabel: 'Hardware Hero',
  passThreshold: 4, // 4/5 or 5/5 → pass; ≤3/5 → review + retry

  completionMessage:
    "You can now identify every common FTC fastener and hardware component by name " +
    "and purpose. You know how to assemble mechanisms correctly, avoid the most " +
    "common hardware mistakes, and choose the right hardware every time. " +
    "You're ready for Mechanical Lesson M3.",

  // ── Exercises ──────────────────────────────────────────────────────────────

  exercises: [

    // ── 1. Read-Only — Identify the Hardware ─────────────────────────────────
    {
      id:    'm2-ex-1',
      title: 'The Nine Hardware Essentials',
      kind:  'read-only',
      description:
        'FTC robots are held together by specialised hardware — not just any screws ' +
        'from a hardware store. Read through each of the nine hardware essentials ' +
        'you will use in the activities below.',
      code:
`// ── 1. SOCKET HEAD SCREW ────────────────────────────────────────
//   A cap-head bolt driven by a hex (Allen) key.
//   Used: structural joints, motor mounts, brackets.
//   Why: high torque capacity; head does not strip easily.

// ── 2. BUTTON HEAD SCREW ────────────────────────────────────────
//   Low-profile dome-head bolt, also hex-driven.
//   Used: tight spaces where a socket head would foul.
//   Why: slimmer profile reduces snag risk.

// ── 3. NYLOCK NUT ───────────────────────────────────────────────
//   Standard hex nut with a nylon insert inside the top.
//   Used: any fastener exposed to vibration.
//   Why: nylon grips the thread — the nut will NOT spin loose.

// ── 4. HEX NUT ──────────────────────────────────────────────────
//   Plain six-sided nut, no locking insert.
//   Used: low-vibration, adjustable joints (set and re-set often).
//   Why: easier to back off than a Nylock; use carefully.

// ── 5. WASHER ───────────────────────────────────────────────────
//   Flat disc placed under a bolt head or nut.
//   Used: everywhere a screw head bears on aluminium.
//   Why: spreads clamping load; prevents the head gouging soft metal.

// ── 6. SPACER ───────────────────────────────────────────────────
//   Precision tube that slides onto a shaft or bolt.
//   Used: between two parts that need a fixed gap.
//   Why: ensures consistent spacing without guesswork.

// ── 7. STANDOFF ─────────────────────────────────────────────────
//   Threaded aluminium post with a hollow hex body.
//   Used: stacking electronics boards, separating panels.
//   Why: provides rigid, measured separation and allows wiring.

// ── 8. BEARING ──────────────────────────────────────────────────
//   Ball-bearing race that lets a shaft spin freely in a housing.
//   Used: every rotating shaft — wheels, arms, intake rollers.
//   Why: reduces friction and wear; keeps shafts aligned.

// ── 9. SHAFT COLLAR ─────────────────────────────────────────────
//   Ring that clamps onto a shaft, secured by a set screw.
//   Used: stopping axial (sideways) movement along a shaft.
//   Why: keeps wheels, gears, and sprockets from sliding out.`,
      highlightLines: [2, 8, 14, 20, 26, 32, 38, 44, 50],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'Every piece of hardware has a specific job. Using the wrong one — a plain hex ' +
        'nut where vibration is present, no washer on a soft-metal bracket, or a ' +
        'bearing installed backwards — leads to failures mid-match. Knowing your ' +
        'hardware by name and purpose is the first step to a reliable robot.',
    },

    // ── 2. Fill-Blanks — Match the Hardware ──────────────────────────────────
    {
      id:    'm2-ex-2',
      title: 'Match the Hardware',
      kind:  'fill-blanks',
      description:
        'Each hardware component has one primary job. ' +
        'Complete the table by matching each item to its correct purpose.',
      codeTemplate:
`// ── Hardware Matching Table ──────────────────────────────────────

// NYLOCK NUT
//   Primary purpose: %%BLANK_nylock%%

// BEARING
//   Primary purpose: %%BLANK_bearing%%

// SPACER
//   Primary purpose: %%BLANK_spacer%%

// WASHER
//   Primary purpose: %%BLANK_washer%%`,
      blanks: {
        nylock: {
          options: [
            'prevents the fastener from loosening under vibration',
            'supports a rotating shaft inside a housing',
            'maintains a fixed gap between two parts',
            'spreads clamping load over a larger surface area',
          ],
          correct: 'prevents the fastener from loosening under vibration',
        },
        bearing: {
          options: [
            'supports a rotating shaft and reduces friction',
            'prevents the fastener from loosening under vibration',
            'maintains a fixed gap between two parts',
            'stops a wheel from sliding along an axle',
          ],
          correct: 'supports a rotating shaft and reduces friction',
        },
        spacer: {
          options: [
            'maintains a precise, fixed gap between two parts',
            'prevents the fastener from loosening under vibration',
            'spreads clamping load over a larger surface area',
            'stops a shaft from spinning inside a housing',
          ],
          correct: 'maintains a precise, fixed gap between two parts',
        },
        washer: {
          options: [
            'spreads clamping load and protects the surface from the bolt head',
            'prevents the fastener from loosening under vibration',
            'maintains a fixed gap between two parts',
            'supports a rotating shaft inside a housing',
          ],
          correct: 'spreads clamping load and protects the surface from the bolt head',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Each piece does exactly one job that no other piece does as well. ' +
        'Think about what problem each component solves.',
      explanation:
        'Nylock nuts resist vibration loosening (critical in FTC matches). ' +
        'Bearings reduce friction so rotating shafts spin freely and last longer. ' +
        'Spacers ensure consistent, repeatable gaps between moving parts. ' +
        'Washers prevent a bolt head from gouging soft aluminium brackets and distribute load.',
    },

    // ── 3. Drag-Blocks — Assemble the Mechanism ──────────────────────────────
    {
      id:    'm2-ex-3',
      title: 'Assemble the Mechanism',
      kind:  'drag-blocks',
      description:
        'You are bolting a bracket to a mounting plate. ' +
        'Arrange these six assembly steps in the correct order.',
      blocks: [
        { id: 'mount-bracket',  label: 'Position',  code: 'Align the bracket flush against the mounting plate' },
        { id: 'insert-screw',   label: 'Fasten',    code: 'Insert the socket head screw through the bracket hole' },
        { id: 'add-washer',     label: 'Protect',   code: 'Place a washer between the screw head and the bracket face' },
        { id: 'add-spacer',     label: 'Space',     code: 'Slide a spacer onto the bolt to maintain the correct gap' },
        { id: 'thread-nylock',  label: 'Secure',    code: 'Thread the Nylock nut onto the screw end by hand' },
        { id: 'torque-spec',    label: 'Torque',    code: 'Torque to spec with a hex key — do not hand-tighten' },
      ],
      solution: ['mount-bracket', 'insert-screw', 'add-washer', 'add-spacer', 'thread-nylock', 'torque-spec'],
      robotBehavior: [
        { kind: 'idle',    duration: 600 },
        { kind: 'idle',    duration: 600 },
        { kind: 'idle',    duration: 600 },
        { kind: 'idle',    duration: 600 },
        { kind: 'idle',    duration: 600 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'The washer goes between the screw head and the part surface — it must be in ' +
        'place before you can thread the nut. Torquing is always the final step.',
      explanation:
        'Order matters: align parts before inserting fasteners, add the washer before ' +
        'it is inaccessible, use a spacer to lock in the gap, then thread the Nylock ' +
        'nut. Always torque with a tool — hand-tightened fasteners will vibrate loose ' +
        'in the first match. This sequence applies to almost every bolted joint on an FTC robot.',
    },

    // ── 4. Fill-Blanks — Find the Mistake ────────────────────────────────────
    {
      id:    'm2-ex-4',
      title: 'Find the Mistake',
      kind:  'fill-blanks',
      description:
        'Three robots were assembled before a competition. Each has one hardware ' +
        'error. Identify the failure that will occur for each incorrect assembly.',
      codeTemplate:
`// ── Robot A — Wheel Mount Assembly ──────────────────────────────
//   Hardware used: M4 socket head screw, aluminium bracket,
//                  bearing, shaft collar.
//   MISSING: washer between screw head and bracket.
//   Failure: %%BLANK_robotA%%

// ── Robot B — Drive Shaft Assembly ──────────────────────────────
//   Hardware used: bearing, shaft collar, M4 screw.
//   PROBLEM: shaft collar set screw tightened by hand only.
//   Failure: %%BLANK_robotB%%

// ── Robot C — Electronics Panel ──────────────────────────────────
//   Hardware used: M3 screws, aluminium standoffs, Hex nuts.
//   PROBLEM: hex nuts used instead of Nylock nuts on a
//            vibrating electronics panel.
//   Failure: %%BLANK_robotC%%`,
      blanks: {
        robotA: {
          options: [
            'screw head digs into soft aluminium; joint loosens after impacts',
            'shaft slides sideways along the axle during driving',
            'bearing spins freely in the housing instead of holding the shaft',
            'electronics panel separates from the robot frame',
          ],
          correct: 'screw head digs into soft aluminium; joint loosens after impacts',
        },
        robotB: {
          options: [
            'collar migrates along the shaft; wheel falls off mid-match',
            'screw head strips the bracket surface',
            'bearing overheats and seizes during the match',
            'hex nuts spin loose on the standoffs',
          ],
          correct: 'collar migrates along the shaft; wheel falls off mid-match',
        },
        robotC: {
          options: [
            'nuts vibrate loose; control electronics disconnect at the worst moment',
            'collar migrates along the shaft; wheel falls off mid-match',
            'screw head digs into soft aluminium; joint loosens after impacts',
            'bearing spins in the housing instead of the shaft',
          ],
          correct: 'nuts vibrate loose; control electronics disconnect at the worst moment',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'For each robot, focus on the specific missing or wrong piece of hardware. ' +
        'What is that piece designed to prevent?',
      explanation:
        'Washers protect soft-metal surfaces from bolt-head damage and distribute clamping force. ' +
        'Shaft collar set screws must be torqued — not just finger-tight — or the collar walks ' +
        'during the first hard turn. Nylock nuts are mandatory wherever vibration is present; ' +
        'plain hex nuts on an electronics panel WILL loosen. These three mistakes end matches.',
    },

    // ── 5. Fill-Blanks — Build It Right ──────────────────────────────────────
    {
      id:    'm2-ex-5',
      title: 'Build It Right',
      kind:  'fill-blanks',
      description:
        'You are assembling a drive wheel support from scratch. ' +
        'Choose the correct hardware for each role in the assembly.',
      codeTemplate:
`// ── Wheel Support Assembly — Component Selection ─────────────────

// STEP 1: The shaft must rotate inside the wheel hub housing.
//   You need a %%BLANK_rotate%% to allow smooth rotation.

// STEP 2: The wheel must not slide left or right along the shaft.
//   You need a %%BLANK_slide%% to lock its axial position.

// STEP 3: The M4 bolt head is bearing against an aluminium bracket.
//   You need a %%BLANK_load%% to spread the clamping load.

// STEP 4: The bolt will be exposed to drivetrain vibration.
//   You need a %%BLANK_vib%% to prevent loosening.

// ── Result: correct hardware → smooth rotation, no wobble ✓`,
      blanks: {
        rotate: {
          options: ['bearing', 'spacer', 'shaft collar', 'hex nut'],
          correct: 'bearing',
        },
        slide: {
          options: ['shaft collar', 'bearing', 'washer', 'standoff'],
          correct: 'shaft collar',
        },
        load: {
          options: ['washer', 'spacer', 'bearing', 'Nylock nut'],
          correct: 'washer',
        },
        vib: {
          options: ['Nylock nut', 'hex nut', 'button head screw', 'standoff'],
          correct: 'Nylock nut',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 1000 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Match the hardware to the problem it solves: rotation, axial locking, ' +
        'load distribution, and vibration resistance.',
      explanation:
        'A correct wheel support uses all four hardware types working together. ' +
        'The bearing handles rotation, the shaft collar prevents axial drift, ' +
        'the washer protects the bracket, and the Nylock nut keeps everything locked ' +
        'despite vibration. Omit any one of them and the assembly will degrade during the match.',
    },

    // ── 6a. Fill-Blanks — Knowledge Check: Nylock Nuts ───────────────────────
    {
      id:    'm2-ex-6a',
      title: 'Knowledge Check: Nylock Nuts',
      kind:  'fill-blanks',
      description: 'Why do FTC teams use Nylock nuts instead of plain hex nuts on most joints?',
      codeTemplate:
`Nylock nuts contain a nylon insert that grips the screw thread.
This means the nut cannot %%BLANK_nylock%% when the robot
vibrates during driving, turning, or impacts — unlike a
plain hex nut, which has no resistance to vibration loosening.`,
      blanks: {
        nylock: {
          options: ['spin loose', 'tighten further', 'strip the thread', 'corrode the bolt'],
          correct: 'spin loose',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'The nylon insert provides friction that resists rotation of the nut.',
      explanation:
        'In FTC competition a robot experiences constant vibration from motors, ' +
        'collisions, and field surfaces. Plain hex nuts have nothing stopping them ' +
        'from rotating backward — they back off gradually and joints become loose. ' +
        'The nylon insert in a Nylock nut grips the thread under vibration and will ' +
        'not spin loose without a tool.',
    },

    // ── 6b. Fill-Blanks — Knowledge Check: Bearings ──────────────────────────
    {
      id:    'm2-ex-6b',
      title: 'Knowledge Check: Bearings',
      kind:  'fill-blanks',
      description: 'Why is a bearing used on every rotating shaft in an FTC robot?',
      codeTemplate:
`A ball bearing contains rows of steel balls that roll between
two rings (races). This allows the shaft to spin with very low
%%BLANK_bearing%%, which reduces heat, wear, and the power
required from the motor — and keeps the shaft precisely centred
inside the housing at all times.`,
      blanks: {
        bearing: {
          options: ['friction', 'weight', 'voltage', 'vibration'],
          correct: 'friction',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Ball bearings roll — rolling contact generates far less of this than sliding contact.',
      explanation:
        'Without a bearing a shaft would rub directly against the housing wall — ' +
        'sliding friction is many times higher than rolling friction. Higher friction ' +
        'means more motor power consumed, more heat generated, faster wear, and the ' +
        'shaft wobbling inside the hole. Bearings are non-negotiable on drive shafts, ' +
        'arm pivots, and intake rollers.',
    },

    // ── 6c. Fill-Blanks — Knowledge Check: Assembly Order ────────────────────
    {
      id:    'm2-ex-6c',
      title: 'Knowledge Check: Why Torque Matters',
      kind:  'fill-blanks',
      description: 'Complete the statement about fastener torque.',
      codeTemplate:
`When building an FTC robot, all bolts should be tightened with
a hex key or driver to the correct torque specification — not
just tightened by hand. A hand-tightened bolt has very low
clamping force and will %%BLANK_torque%% after the first few
minutes of competition vibration, causing joints to shift and
mechanisms to fall out of alignment.`,
      blanks: {
        torque: {
          options: ['vibrate loose', 'tighten automatically', 'strip its thread', 'rust in place'],
          correct: 'vibrate loose',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Low clamping force + vibration = the fastener gradually backs out.',
      explanation:
        'Torque is the rotational force applied when tightening. Proper torque creates ' +
        'enough clamping force between the mating surfaces that vibration cannot overcome ' +
        'it. Hand-tightening rarely achieves more than 20–30% of the rated torque, ' +
        'which is not enough for competition loads. Always use a proper hex key or driver ' +
        'and develop a feel for "snug, then a quarter turn more".',
    },

  ],

  // ── Final Quiz ──────────────────────────────────────────────────────────────
  // 5 multiple-choice questions. Pass threshold = 4/5.

  quiz: [
    {
      question:
        'Why should FTC teams use Nylock nuts instead of plain hex nuts on most robot joints?',
      choices: [
        'Nylock nuts are lighter than hex nuts',
        'Nylock nuts grip the thread with a nylon insert and will not spin loose from vibration',
        'Nylock nuts can be tightened by hand without tools',
        'Nylock nuts are cheaper and easier to find',
      ],
      correctIndex: 1,
      explanation:
        'The nylon insert inside a Nylock nut creates interference with the screw thread. ' +
        'This friction prevents the nut from rotating backward under vibration — a critical ' +
        'property in FTC where robots vibrate constantly from motors, driving, and impacts. ' +
        'Plain hex nuts have no such mechanism and will gradually back off.',
    },
    {
      question:
        'What does a ball bearing do in a robot drivetrain?',
      choices: [
        'It prevents the shaft from rotating too fast',
        'It locks the shaft so it cannot move axially',
        'It allows the shaft to spin with low friction and keeps it centred in its housing',
        'It distributes the clamping load of a bolt head',
      ],
      correctIndex: 2,
      explanation:
        'Ball bearings contain rows of steel balls that roll between two rings, reducing ' +
        'friction from sliding to rolling. This means the shaft spins easily, generates ' +
        'less heat, and stays precisely centred — all critical for consistent wheel ' +
        'speed and mechanism reliability.',
    },
    {
      question:
        'A team installs a drive wheel but omits the shaft collar on the axle. ' +
        'What will happen during competition?',
      choices: [
        'The bearing will seize and the wheel will stop spinning',
        'The wheel will wobble vertically and damage the bracket',
        'The wheel will slide sideways along the axle and may fall off mid-match',
        'The Nylock nut will loosen and the wheel will overheat',
      ],
      correctIndex: 2,
      explanation:
        'A shaft collar clamps to the axle and prevents axial (sideways) movement. ' +
        'Without it, driving forces and impacts push the wheel along the shaft. ' +
        'The wheel drifts away from its correct position and eventually works off ' +
        'the end of the axle entirely — a match-ending failure.',
    },
    {
      question:
        'Why is a washer placed between a bolt head and an aluminium bracket?',
      choices: [
        'To add extra thread engagement for the Nylock nut',
        'To increase the spacing between the bolt and the bearing',
        'To spread the clamping load over a larger area and protect the soft metal surface',
        'To prevent the bolt from rotating during tightening',
      ],
      correctIndex: 2,
      explanation:
        'A bolt head contacts a very small area of the bracket surface. Under tightening ' +
        'force, this small contact area concentrates enormous pressure that can dig into ' +
        'or deform soft aluminium. A washer distributes the same clamping force over a ' +
        'much larger area — well below the yield strength of the metal — protecting the ' +
        'joint from damage.',
    },
    {
      question:
        'Which assembly correctly builds a reliable wheel support?',
      choices: [
        'M4 bolt → aluminium bracket → hex nut hand-tightened (no washer, no bearing)',
        'M4 bolt → washer → aluminium bracket → bearing in hub → shaft collar → Nylock nut torqued to spec',
        'M4 bolt → spacer → aluminium bracket → Nylock nut hand-tightened (no washer, no bearing)',
        'M4 bolt → aluminium bracket → bearing in hub → hex nut torqued to spec (no washer, no collar)',
      ],
      correctIndex: 1,
      explanation:
        'A correct wheel support uses: washer (protects aluminium from bolt head), bracket ' +
        '(structural connection), bearing (allows shaft rotation with low friction), shaft ' +
        'collar (prevents axial shaft drift), and a Nylock nut properly torqued. Every ' +
        'other option is missing at least one critical piece of hardware, leading to ' +
        'loosening, wear, or the wheel falling off.',
    },
  ],
};
