import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-062 — "Bearings, Shafts & Mechanical Alignment" ─────────────────────
// Lesson M10 in the Mechanical series.
// Students learn what bearings do, how shafts are properly supported, what
// spacers/collars/hubs contribute, why misalignment causes problems, how to
// recognize poor alignment, and how to test and correct it.
// 100 XP · Alignment Expert badge · ~20-25 min

export const STUDIO_LESSON_M10: StudioLesson = {
  missionId:  'MSN-062',
  title:      'Bearings, Shafts & Mechanical Alignment',
  subtitle:   'Learn how to support rotating shafts correctly and prevent friction, wobble, and binding.',
  xp:         100,
  badge:      'alignment-expert',
  badgeEmoji: '🔩',
  badgeLabel: 'Alignment Expert',
  passThreshold: 4,

  completionMessage:
    'You now understand bearings, shafts, and mechanical alignment. ' +
    'A bearing supports a rotating shaft and reduces friction at the contact point. ' +
    'Every shaft needs support at two points — one bearing is not enough. ' +
    'Spacers set axial position, collars lock the shaft, and hubs transfer torque to wheels and gears. ' +
    'Misalignment produces friction, wobble, heat, and binding — all signs of a shaft that needs attention. ' +
    'The test is simple: spin the shaft by hand and feel for resistance. ' +
    'You are ready for the Mechanical Academy Final Challenge.',

  exercises: [

    // ── 1. Read-Only — What Bearings Do ──────────────────────────────────────
    {
      id:    'm10-ex-1',
      title: 'What Bearings Do',
      kind:  'read-only',
      description:
        'Every rotating shaft in your FTC robot needs support. ' +
        'Without support, the shaft bends under load, rubs against surrounding parts, and wears out quickly. ' +
        'A bearing solves this problem by providing a smooth, low-friction surface for the shaft to spin against. ' +
        'Read through the bearing overview below — you will use this knowledge in the exercises that follow.',
      code:
`// ── WHAT A BEARING DOES ──────────────────────────────────────────
//
//   A bearing supports a rotating shaft at a fixed point.
//   It allows the shaft to spin freely while preventing
//   lateral (sideways) movement.
//
//   WITHOUT a bearing:
//     Shaft → contacts frame hole directly
//     → friction every rotation
//     → frame hole wears oval-shaped over time
//     → shaft wobbles, mechanism loses precision
//
//   WITH a bearing:
//     Shaft → contacts bearing inner race
//     Bearing outer race → sits in frame hole (fixed)
//     → rolling elements (balls) between inner and outer race
//     → nearly zero friction, shaft stays centered
//
// ── FTC BEARING TYPES ────────────────────────────────────────────
//
//   [1] BALL BEARING (most common in FTC)
//       Small steel balls between inner and outer ring.
//       Low friction, handles radial (sideways) loads well.
//       Example: supporting a drive wheel hex shaft in the drivetrain.
//
//   [2] PILLOW BLOCK BEARING
//       A ball bearing pre-installed in a plastic or metal housing.
//       Bolts directly to a structural plate.
//       Example: supporting the ends of a chain-driven axle.
//
//   [3] BUSHING (not a true bearing)
//       A plain sleeve of low-friction plastic (often Delrin or nylon).
//       Cheaper and lighter than a ball bearing, but more friction.
//       Example: supporting a low-load pivot like a passive idler.
//
// ── WHEN TO USE BEARINGS ─────────────────────────────────────────
//
//   Use a ball bearing whenever:
//     • The shaft carries a significant load (wheel, gear, sprocket)
//     • The shaft must spin at moderate to high speed
//     • Precise alignment is required (arm pivot, encoder shaft)
//
//   A bushing is acceptable for:
//     • Low-load, low-speed pivots
//     • Positions where weight saving matters more than friction`,
      highlightLines: [4, 5, 6, 19, 20, 21],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'A bearing keeps a rotating shaft centered and friction-free. ' +
        'The inner race spins with the shaft; the outer race sits fixed in the frame; ' +
        'steel balls roll between them so almost no energy is wasted as heat. ' +
        'In FTC, ball bearings are used on drive axles, arm pivots, gear train shafts, and encoder shafts. ' +
        'Pillow block bearings are popular for chain-driven axles because they bolt directly to a plate. ' +
        'The key rule: any shaft that carries a real load needs a proper bearing — not just a drilled hole.',
    },

    // ── 2. Variable-Box — Shafts, Spacers, Collars, and Hubs ─────────────────
    {
      id:    'm10-ex-2',
      title: 'Shafts, Spacers, Collars & Hubs',
      kind:  'variable-box',
      description:
        'A correctly assembled rotating shaft uses several components working together. ' +
        'Step through a typical FTC hex-shaft assembly — from the bare shaft to a fully supported, ' +
        'correctly spaced drive wheel — and see what each component adds.',
      code:
`// ── FTC HEX SHAFT ASSEMBLY (left to right) ───────────────────────
//
//   [Bearing]──[Spacer]──[HUB+WHEEL]──[Spacer]──[Collar]──[Bearing]
//       ↑                    ↑                      ↑          ↑
//   Left support         Torque transfer         Axial lock  Right support
//
//   Hex shaft runs through the center of all components.
//   The shaft profile is hexagonal — hubs grip the flats
//   to transfer torque without set screws slipping.`,
      variableBox: {
        variables: [
          { id: 'component', name: 'component',   value: '—' },
          { id: 'role',      name: 'role',         value: '—' },
          { id: 'problem',   name: 'withoutIt',    value: '—' },
        ],
        actions: [
          {
            label:   'Step 1 — Hex Shaft',
            updates: {
              component: { op: 'set', value: 'Hex shaft (REV or goBILDA 1/2" hex)'                  },
              role:      { op: 'set', value: 'The rotating axle — transmits torque from motor to wheel' },
              problem:   { op: 'set', value: 'Nothing to attach — all other components mount onto it' },
            },
            explanation:
              'The hex shaft is the axle. Its six flat sides let hubs and gears lock on without slipping. ' +
              'Round shafts require set screws that can loosen under vibration. ' +
              'Hex shafts transfer torque through geometry — a much more reliable connection.',
          },
          {
            label:   'Step 2 — Bearing (left support)',
            updates: {
              component: { op: 'set', value: 'Ball bearing (left side — pressed into frame plate)' },
              role:      { op: 'set', value: 'Supports the left end of the shaft; allows free rotation with minimal friction' },
              problem:   { op: 'set', value: 'Shaft contacts the frame hole directly → friction, wear, wobble' },
            },
            explanation:
              'The first bearing goes at the leftmost support point. ' +
              'It presses into a bearing seat in the structural plate. ' +
              'The shaft passes through the bearing inner race and spins freely. ' +
              'Without this bearing, the shaft rubs the frame every rotation.',
          },
          {
            label:   'Step 3 — Spacer (between bearing and hub)',
            updates: {
              component: { op: 'set', value: 'Spacer (precision-length plastic or aluminum tube)' },
              role:      { op: 'set', value: 'Sets the axial position of the hub — keeps it from drifting left' },
              problem:   { op: 'set', value: 'Hub and wheel slide left/right on the shaft — lateral slop in the mechanism' },
            },
            explanation:
              'A spacer fills the gap between the bearing and the hub. ' +
              'Without the right spacer length, the wheel can shift left or right on the shaft during operation. ' +
              'Spacers are precision-cut to specific lengths — using the wrong length or a stack of washers ' +
              'introduces slop and alignment error.',
          },
          {
            label:   'Step 4 — Hub + Wheel (torque transfer)',
            updates: {
              component: { op: 'set', value: 'Hex hub + drive wheel'                                 },
              role:      { op: 'set', value: 'Transfers motor torque to the wheel — the hex bore grips all six shaft flats' },
              problem:   { op: 'set', value: 'Wheel cannot be attached to the shaft — no torque transfer' },
            },
            explanation:
              'The hub presses onto the hex shaft with a hex-bore opening. ' +
              'The six flats of the shaft drive the six sides of the hub bore — no slipping, no set screws needed. ' +
              'The wheel bolts to the hub. ' +
              'This is the main torque path: motor → shaft → hub → wheel → floor.',
          },
          {
            label:   'Step 5 — Spacer (between hub and collar)',
            updates: {
              component: { op: 'set', value: 'Spacer (right side of hub)'                            },
              role:      { op: 'set', value: 'Prevents the hub from drifting right — mirrors the left spacer' },
              problem:   { op: 'set', value: 'Hub walks right under motor torque reaction — wheel rubs on frame' },
            },
            explanation:
              'The right spacer constrains the hub against moving toward the right bearing. ' +
              'Without it, torque reaction forces can slowly push the hub and wheel toward the right plate, ' +
              'causing the wheel to rub on the inner face of the structural panel.',
          },
          {
            label:   'Step 6 — Collar (shaft lock)',
            updates: {
              component: { op: 'set', value: 'Shaft collar (set screw locks to shaft)'                },
              role:      { op: 'set', value: 'Locks the shaft axially — prevents it from sliding out of the bearings' },
              problem:   { op: 'set', value: 'Shaft slides out under load — mechanism falls apart mid-match' },
            },
            explanation:
              'The collar clamps to the shaft with a set screw. ' +
              'It sits against the right spacer and prevents the entire shaft from sliding left or right out of the assembly. ' +
              'Check collar set screws at every inspection — they are the most common loose fastener on a drive shaft.',
          },
          {
            label:   'Step 7 — Bearing (right support)',
            updates: {
              component: { op: 'set', value: 'Ball bearing (right side — pressed into right frame plate)' },
              role:      { op: 'set', value: 'Supports the right end of the shaft — two-point support prevents deflection' },
              problem:   { op: 'set', value: 'Shaft cantilevered from one side only → bends under load → wobble and binding' },
            },
            explanation:
              'Every shaft needs support at two points. ' +
              'With only the left bearing, the shaft is cantilevered — it deflects under wheel load like a diving board. ' +
              'The right bearing holds the far end in place. ' +
              'Two bearings = two support points = straight, stable, low-friction rotation.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 200 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Work through each step in order. Notice that both ends of the shaft need a bearing — ' +
        'one bearing alone leaves the far end unsupported.',
      explanation:
        'A complete shaft assembly: Bearing → Spacer → Hub+Wheel → Spacer → Collar → Bearing. ' +
        'Bearings support; spacers position; hubs transfer torque; collars lock axially. ' +
        'The most common omissions: missing the right spacer (wheel drifts), missing the collar (shaft walks out), ' +
        'or only one bearing (shaft deflects under load).',
    },

    // ── 3. Robot-Dashboard ⭐ — Aligned vs Misaligned Shaft ──────────────────
    {
      id:    'm10-ex-3',
      title: '⭐ Shaft Alignment Visualizer',
      kind:  'robot-dashboard',
      description:
        'Compare what a correctly aligned shaft looks like versus a misaligned one — ' +
        'and see exactly what a bearing does at the support point. ' +
        'Click each scenario to inspect its characteristics and understand the consequences.',
      code:
`// ── SHAFT ALIGNMENT STATES ───────────────────────────────────────
//
//   ALIGNED:
//     ─────[Bearing]────────────────────[Bearing]─────
//                  ●──────────────────●
//                  (shaft perfectly straight, centered)
//
//   MISALIGNED:
//     ─────[Bearing]──────────────────[Frame hole]────
//                  ●──────────────/──●
//                  (shaft bent or angled — one end unsupported)
//
//   BEARING DETAIL:
//     Outer race (fixed) → [====●====] → Inner race (spins)
//                                ↑
//                          shaft passes through here`,
      robotDashboard: {
        variables: [
          { id: 'state',    label: 'Shaft state',        value: '— click a scenario below' },
          { id: 'support',  label: 'Support points',     value: '—'                        },
          { id: 'symptom',  label: 'What you feel/see',  value: '—'                        },
          { id: 'fix',      label: 'Correct action',     value: '—'                        },
        ],
        actions: [
          {
            label:   '✅ Correctly Aligned Shaft',
            updates: {
              state:   { op: 'set', value: '✅  ALIGNED — straight, centered in both bearings'         },
              support: { op: 'set', value: 'Two bearings: one at each end of the shaft span'            },
              symptom: { op: 'set', value: 'Spins freely by hand — no resistance, no wobble, no noise' },
              fix:     { op: 'set', value: 'No action needed — this is the target state'               },
            },
            explanation:
              'A correctly aligned shaft runs straight through both bearings. ' +
              'The inner race of each bearing contacts the shaft on its axis — no side load, no bending. ' +
              'Spin it by hand: it rotates freely with almost no resistance. ' +
              'Under motor power it will run quietly with minimal heat generation.',
          },
          {
            label:   '❌ Misaligned Shaft (angled / one unsupported end)',
            updates: {
              state:   { op: 'set', value: '❌  MISALIGNED — shaft angled or one end unsupported'         },
              support: { op: 'set', value: 'Only one bearing — far end contacts frame hole or is cantilevered' },
              symptom: { op: 'set', value: 'Resistance when spinning, wobble, vibration, heat after running'  },
              fix:     { op: 'set', value: 'Add a second bearing at the far end; re-align bearing seats'      },
            },
            explanation:
              'A misaligned shaft bends under load — it is like a lever with the fulcrum at the one bearing. ' +
              'Every rotation forces the shaft slightly sideways, grinding against the frame hole or bending against the bearing seat. ' +
              'Symptoms: stiff rotation by hand, visible wobble in the wheel, rapid wear on the frame hole, and heat after even a short run. ' +
              'Fix: add the missing bearing and ensure both bearing seats are co-axial (on the same axis).',
          },
          {
            label:   '🔩 What the Bearing Does (detail view)',
            updates: {
              state:   { op: 'set', value: 'BEARING — outer race fixed, inner race spins with shaft'             },
              support: { op: 'set', value: 'Outer race: pressed into frame (does not spin). Inner race: grips shaft (spins).' },
              symptom: { op: 'set', value: 'Rolling elements (balls) between races → nearly zero friction at contact point'  },
              fix:     { op: 'set', value: 'Press bearing flush into seat. Check for cracks or grit that causes roughness.'  },
            },
            explanation:
              'The bearing works because of the rolling elements between its two races. ' +
              'Sliding friction (shaft on hole) is much higher than rolling friction (balls on races). ' +
              'The outer race presses into the frame — it never moves. ' +
              'The inner race grips the shaft and spins with it. ' +
              'Between them, hardened steel balls roll in a circular groove. ' +
              'When a bearing feels rough or gritty, it has been contaminated or damaged — replace it.',
          },
          {
            label:   '⚠️ Misaligned Gear Train (two parallel shafts off-axis)',
            updates: {
              state:   { op: 'set', value: '⚠️  GEAR MISALIGNMENT — shafts not parallel, mesh distance wrong'    },
              support: { op: 'set', value: 'Both shafts present but mounting holes are not in correct positions'    },
              symptom: { op: 'set', value: 'Gear skipping, binding every N teeth, loud clicking noise under load' },
              fix:     { op: 'set', value: 'Re-measure center distance; use slots for adjustment; check gear mesh with hand spin' },
            },
            explanation:
              'Two meshing gears require their shafts to be exactly parallel at exactly the correct center distance. ' +
              'Too close: gears bind and teeth scrape. Too far apart: gears skip and lose contact. ' +
              'Not parallel: mesh pressure changes around every rotation, causing periodic binding. ' +
              'The hand test: rotate the gear train by hand through several full rotations. ' +
              'Any spot where it gets harder indicates a misalignment problem at that phase of the gear.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',      duration: 500 },
        { kind: 'idle',         duration: 300 },
        { kind: 'strafe-right', duration: 300 },
        { kind: 'idle',         duration: 300 },
        { kind: 'forward',      duration: 400 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'Click all four scenarios — aligned shaft, misaligned shaft, bearing detail, and gear misalignment. ' +
        'Pay attention to the "What you feel/see" row — these are the symptoms you will diagnose in the next exercise.',
      explanation:
        'Aligned shaft: free spin, no wobble. Misaligned shaft: resistance, wobble, heat, wear. ' +
        'Bearing: outer race fixed, inner race spins, rolling elements provide low friction. ' +
        'Gear misalignment: periodic binding, clicking, skipping at specific rotation points. ' +
        'The diagnosis tool is your hand — spin every mechanism by hand before powering it up.',
    },

    // ── 4. Mission-Sequence — Troubleshooting Activity ────────────────────────
    {
      id:    'm10-ex-4',
      title: 'Troubleshooting: Which Problem Causes This Symptom?',
      kind:  'mission-sequence',
      description:
        'A pit technician reports three symptoms from three different mechanisms. ' +
        'For each symptom, identify the most likely mechanical root cause. ' +
        'Use what you know about bearings, shaft support, spacers, and alignment.',
      missionSequence: {
        introMessage:
          '> Pit diagnostic mode active...\n' +
          '> Three mechanisms flagged before qualifications.\n' +
          '> Identify the root cause for each symptom.',
        steps: [
          {
            id:             'diag-wobble',
            consoleMessage: '> Mechanism 1: drive wheel wobbles visibly at speed, motor runs warm after 30 seconds...',
            question:
              'The left drive wheel wobbles visibly when the robot drives. The motor driving it runs noticeably warm after 30 seconds. What is the most likely cause?',
            choices: [
              'Missing or failed bearing on the far end of the drive shaft — cantilevered shaft bends under wheel load',
              'The wheel is the wrong diameter for this drivetrain',
              'The motor encoder is misconfigured in software',
              'The battery voltage is too low, causing the motor to overheat',
            ],
            correct:     'Missing or failed bearing on the far end of the drive shaft — cantilevered shaft bends under wheel load',
            explanation:
              'A visible wobble at the wheel means the shaft is deflecting — bending slightly with every rotation. ' +
              'This almost always means the far end of the shaft has no bearing (or a failed one). ' +
              'The cantilevered shaft flexes under the robot\'s weight, ' +
              'the motor fights the bending load, and extra current produces heat. ' +
              'Fix: inspect both shaft ends for proper bearing installation. Replace any rough or cracked bearing.',
          },
          {
            id:             'diag-binding',
            consoleMessage: '> Mechanism 2: arm pivot binds at one specific angle every full rotation...',
            question:
              'The arm pivot binds — becomes noticeably harder to move — at exactly the same angle every full rotation. Everywhere else it moves freely. What is the most likely cause?',
            choices: [
              'The arm pivot shaft is misaligned — two support points are not on the same axis, causing a periodic tight spot',
              'The arm is too heavy for the motor — the motor stalls at that angle',
              'A programming error causes the motor to command less power at that position',
              'The gearbox ratio is incorrect for the arm length',
            ],
            correct:     'The arm pivot shaft is misaligned — two support points are not on the same angle, causing a periodic tight spot',
            explanation:
              'Periodic binding — tighter at one specific angle, free everywhere else — is the classic sign of misalignment. ' +
              'When two bearing seats are not perfectly co-axial, the shaft is forced to bend slightly every time it rotates through the tight spot. ' +
              'A heavy arm or wrong gearbox would make it hard throughout the entire rotation, not just at one angle. ' +
              'Fix: loosen the fasteners on the bearing seats, spin the mechanism by hand to find the freest position, then re-tighten.',
          },
          {
            id:             'diag-drift',
            consoleMessage: '> Mechanism 3: gear on the intake shaft slides sideways during operation, meshing distance changes...',
            question:
              'During operation, a gear on the intake shaft slowly slides sideways — changing its mesh distance with the adjacent gear. This causes the gears to skip. What is the most likely cause?',
            choices: [
              'Missing shaft collar or incorrectly sized spacer — the gear has no axial constraint and walks under the reaction force of meshing',
              'The gear is the wrong pitch and the teeth are too small',
              'The motor is running in the wrong direction',
              'The chain connecting the shafts has stretched and must be replaced',
            ],
            correct:     'Missing shaft collar or incorrectly sized spacer — the gear has no axial constraint and walks under the reaction force of meshing',
            explanation:
              'A gear that slides sideways along the shaft is missing its axial constraint. ' +
              'When gears mesh, the tooth contact produces a small axial (sideways) force. ' +
              'Without a collar or correctly sized spacers, this force slowly pushes the gear along the shaft over many rotations. ' +
              'Fix: install a shaft collar on each side of the gear, or use correctly sized spacers that leave no gap for the gear to move into.',
          },
        ],
        successMessage:
          '> ✅ Diagnostic complete!\n' +
          '> Wobble + heat → missing/failed bearing at far shaft end\n' +
          '> Periodic binding at one angle → shaft misalignment between support points\n' +
          '> Gear slides sideways → missing collar or wrong-length spacer\n' +
          '> Spin by hand first — every symptom above is detectable before powering up.',
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Each symptom maps directly to a support/alignment concept: ' +
        'wobble = no bearing; periodic binding = misaligned seats; sliding gear = no axial lock.',
      explanation:
        'Three core diagnostic rules: ' +
        '(1) Visible wobble or heat at the wheel → inspect both shaft ends for bearing support. ' +
        '(2) Binding at one repeatable angle → bearing seats are not co-axial — loosen and re-align. ' +
        '(3) Gear or wheel slides axially → missing collar or wrong spacer — add axial constraint. ' +
        'The hand-spin test catches all three before the first power-on of the match day.',
    },

    // ── 5. Fill-Blanks — Test and Correct Alignment ───────────────────────────
    {
      id:    'm10-ex-5',
      title: 'Testing and Correcting Alignment',
      kind:  'fill-blanks',
      description:
        'The alignment check procedure follows a specific sequence of steps. ' +
        'Complete the procedure by selecting the correct action or tool for each blank.',
      codeTemplate:
`// ── FTC SHAFT ALIGNMENT CHECK PROCEDURE ─────────────────────────
//
// Step 1 — Visual check
//   Inspect the shaft end-on: the shaft should pass through the
//   center of each bearing. If it looks off-center, mark that bearing.
//   Tool: %%BLANK_visual%%
//
// Step 2 — Hand-spin test
//   Power the robot OFF. Spin the mechanism by hand through several
//   full rotations. A correctly aligned shaft feels: %%BLANK_aligned_feel%%
//
// Step 3 — Locate the tight spot
//   If resistance is felt, note WHICH angle the binding occurs at.
//   Binding at one angle = misalignment.
//   Binding throughout = %%BLANK_throughout%%
//
// Step 4 — Correction
//   Loosen the fasteners on ONE bearing seat at a time.
//   Spin the shaft again to find the freest position.
//   Re-tighten the fasteners %%BLANK_tighten%%.
//
// Step 5 — Verify
//   Re-spin the shaft by hand. If still binding, repeat Step 4
//   for the other bearing seat. If free: %%BLANK_verify%%`,
      blanks: {
        visual: {
          options: [
            'Your eyes — look straight down the shaft axis from one end; the shaft should appear centered in each bearing bore',
            'A multimeter — measure the voltage drop across the bearing to check for misalignment',
            'The Driver Station phone — use the camera to photograph the bearing for analysis',
            'A tachometer — measure the RPM to detect speed variation caused by misalignment',
          ],
          correct: 'Your eyes — look straight down the shaft axis from one end; the shaft should appear centered in each bearing bore',
        },
        aligned_feel: {
          options: [
            'Smooth and consistent throughout the full rotation — no stiff spots, no catching, no roughness',
            'Slightly stiff at the start and then free — this is normal bearing break-in behavior',
            'Free in one direction but stiffer in the opposite direction — expected due to bearing design',
            'Variable resistance depending on speed — the hand-spin test is not reliable at slow speed',
          ],
          correct: 'Smooth and consistent throughout the full rotation — no stiff spots, no catching, no roughness',
        },
        throughout: {
          options: [
            'Contaminated or failed bearing — grit, damage, or corrosion inside the bearing itself; replace the bearing',
            'Normal bearing preload — all bearings resist rotation slightly throughout; no action needed',
            'The shaft is too long — trim it to the correct length and the binding will stop',
            'The spacers are the wrong material — replace plastic spacers with aluminum for smoother operation',
          ],
          correct: 'Contaminated or failed bearing — grit, damage, or corrosion inside the bearing itself; replace the bearing',
        },
        tighten: {
          options: [
            'While holding the shaft in the freest position — tighten gradually in a cross pattern to avoid pulling the seat off-axis as you tighten',
            'As fast as possible — rapid tightening locks the seat before it can shift',
            'Only on one side — leave the other side loose until competition to allow self-alignment',
            'With the robot powered on and running — motor vibration helps seat the bearing correctly',
          ],
          correct: 'While holding the shaft in the freest position — tighten gradually in a cross pattern to avoid pulling the seat off-axis as you tighten',
        },
        verify: {
          options: [
            'Power the robot on and verify the mechanism runs quietly with no excess heat after 60 seconds',
            'The alignment is permanently fixed — no further verification is needed after hand-spin check',
            'Run the mechanism at maximum speed immediately to stress-test the alignment under load',
            'Apply thread-locker to all fasteners and mark the assembly as complete without re-testing',
          ],
          correct: 'Power the robot on and verify the mechanism runs quietly with no excess heat after 60 seconds',
        },
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Step 1 = look down the shaft axis (eyes). ' +
        'Aligned feel = smooth throughout. ' +
        'Binding throughout = bad bearing. ' +
        'Tighten = while in the freest position. ' +
        'Final step = power on and listen.',
      explanation:
        'The five-step alignment check: visual (eyes on axis) → hand-spin (feel for binding) → ' +
        'locate (which angle?) → correct (loosen, find free spot, re-tighten in cross pattern) → verify (power on, 60 seconds, check heat). ' +
        'This procedure works for drive shafts, arm pivots, gear train shafts, and any other rotating mechanism. ' +
        'Perform it at every inspection session — alignment can shift after collisions or repeated high-load use.',
    },

  ],

  quiz: [

    // Q1
    {
      question: 'What is the primary purpose of a bearing in an FTC robot mechanism?',
      choices: [
        'To support a rotating shaft and allow it to spin with minimal friction',
        'To lock a shaft in a fixed position so it cannot rotate',
        'To increase the torque transmitted from a motor to a wheel',
        'To connect two shafts end-to-end so they rotate as one unit',
      ],
      correct:     'To support a rotating shaft and allow it to spin with minimal friction',
      explanation:
        'A bearing supports the shaft at a fixed point while allowing it to spin freely. ' +
        'The outer race is fixed in the frame; the inner race spins with the shaft. ' +
        'Rolling elements (balls) between the races produce very low friction. ' +
        'Without a bearing, the shaft rubs the frame hole directly — high friction, rapid wear, wobble.',
    },

    // Q2
    {
      question: 'A drive shaft has a bearing at the left end but no support at the right end. What symptom would you most likely see?',
      choices: [
        'The wheel wobbles visibly and the motor runs warm — the cantilevered shaft bends under wheel load',
        'The motor runs faster than expected because there is less friction from the removed bearing',
        'The shaft slides out of the left bearing because there is nothing holding it on the right',
        'The wheel turns in the wrong direction because the bearing is missing on one side',
      ],
      correct:     'The wheel wobbles visibly and the motor runs warm — the cantilevered shaft bends under wheel load',
      explanation:
        'With only one bearing, the shaft is cantilevered — like a diving board clamped at one end. ' +
        'The wheel load bends the shaft, producing visible wobble. ' +
        'The motor fights this bending every rotation, drawing extra current that generates heat. ' +
        'Every shaft needs two support points — one bearing is never enough for a loaded shaft.',
    },

    // Q3
    {
      question: 'An arm pivot mechanism binds at exactly the same angle on every full rotation, but moves freely everywhere else. What is the most likely cause?',
      choices: [
        'The two bearing seats are not co-axial — misalignment creates a tight spot at one rotational position',
        'The motor is stalling because the arm is too heavy for the gearbox ratio',
        'The arm collides with the robot frame at that specific angle',
        'A programming error reduces motor power at that encoder position',
      ],
      correct:     'The two bearing seats are not co-axial — misalignment creates a tight spot at one rotational position',
      explanation:
        'Periodic binding at one repeatable angle is the diagnostic signature of misalignment. ' +
        'When the two bearing seats are not exactly on the same axis, the shaft is forced to deviate slightly ' +
        'at one point in the rotation. Every other angle it is free because the deviation is elsewhere. ' +
        'Fix: loosen both bearing seats, hand-spin to the freest position, re-tighten gradually.',
    },

    // Q4
    {
      question: 'What does a shaft collar do in a rotating shaft assembly?',
      choices: [
        'Locks the shaft axially — prevents it from sliding out of the bearing seats during operation',
        'Reduces friction between the shaft and the bearing inner race',
        'Transfers torque from the shaft to an attached wheel or gear',
        'Acts as a spacer to set the correct distance between two bearings',
      ],
      correct:     'Locks the shaft axially — prevents it from sliding out of the bearing seats during operation',
      explanation:
        'A shaft collar clamps to the shaft with a set screw. ' +
        'It prevents the shaft from sliding left or right out of the bearing assembly during operation. ' +
        'Without a collar, motor reaction forces and field collisions can push the shaft out of position. ' +
        'Check collar set screws at every inspection — they are the most common loose fastener on a drive shaft.',
    },

    // Q5
    {
      question: 'What is the correct procedure to verify a shaft is properly aligned after tightening bearing seats?',
      choices: [
        'Power the robot OFF and spin the shaft by hand through several full rotations — it should feel smooth with no stiff spots',
        'Power the robot ON and run the mechanism at maximum speed for 10 seconds — if it does not fail, alignment is acceptable',
        'Measure the shaft diameter with calipers — correct diameter confirms correct alignment',
        'Check the motor encoder value in Driver Station — a consistent reading confirms alignment',
      ],
      correct:     'Power the robot OFF and spin the shaft by hand through several full rotations — it should feel smooth with no stiff spots',
      explanation:
        'The hand-spin test with power OFF is the first and most reliable alignment check. ' +
        'A correctly aligned shaft spins smoothly with consistent, minimal resistance through all rotation angles. ' +
        'Any stiff spot indicates a remaining misalignment. ' +
        'After the hand-spin passes, power the robot on and verify the mechanism runs quietly with no excess heat after 60 seconds.',
    },

  ],
};
