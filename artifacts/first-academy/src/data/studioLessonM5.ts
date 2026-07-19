import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-028 — "Power Transmission – Gears, Belts & Chains" ──────────────────
// Lesson M5 in the Mechanical series.
// Teaches the three main power transmission systems (spur gears, timing belts,
// chain & sprockets), how to choose between them, and how to maintain them.
// 100 XP · Power Transfer Expert badge · ~25-30 min

export const STUDIO_LESSON_M5: StudioLesson = {
  missionId:  'MSN-028',
  title:      'Power Transmission',
  subtitle:   'Gears, belts & chains — moving power where it needs to go.',
  xp:         100,
  badge:      'power-transfer-expert',
  badgeEmoji: '🔗',
  badgeLabel: 'Power Transfer Expert',
  passThreshold: 4,

  completionMessage:
    "You can now explain how power flows from a motor to any robot mechanism, " +
    "identify the strengths and weaknesses of gears, belts, and chains, and choose " +
    "the right system for each FTC application. You also know what to inspect before " +
    "every match to keep your robot reliable. Ready for M6.",

  exercises: [

    // ── 1. Read-Only — Meet the Power Transmission Systems ───────────────────
    {
      id:    'm5-ex-1',
      title: 'Meet the Power Transmission Systems',
      kind:  'read-only',
      description:
        'FTC robots use three main power transmission systems to move energy from a ' +
        'motor to a mechanism. Each transfers power differently — through direct tooth ' +
        'contact, a flexible belt loop, or a rigid chain-and-sprocket link. ' +
        'Read through all three before moving on.',
      code:
`// ── 1. SPUR GEARS ────────────────────────────────────────────────
//   How power transfers: meshed teeth push against each other
//   directly — no flexible element between motor and output.
//
//   Advantages:  precise (zero slip), compact, highly efficient,
//                easy to adjust ratio by swapping gear sizes.
//   Disadvantages: shafts must be close together (fixed centre
//                  distance); higher noise at speed; backlash
//                  (small gap between teeth) can affect precision.
//   Typical FTC uses: drivetrains, arm pivots, intake rollers,
//                     any mechanism where shafts are close.

// ── 2. TIMING BELT & PULLEYS ─────────────────────────────────────
//   How power transfers: a toothed belt wraps around two pulleys;
//   teeth lock into pulley grooves — no slip, like a flexible gear.
//
//   Advantages:  quiet, lightweight, low friction, can span large
//                distances between shafts; no lubrication needed.
//   Disadvantages: must be tensioned correctly (too tight → bearing
//                  wear; too loose → tooth skip); belt can fray;
//                  limited torque capacity vs. chain.
//   Typical FTC uses: linear slide elevators, horizontal arm
//                     extensions, lift mechanisms, long-distance
//                     power routing across a robot frame.

// ── 3. CHAIN & SPROCKETS ─────────────────────────────────────────
//   How power transfers: rigid metal links wrap sprocket teeth —
//   positive engagement, high torque, long-distance capable.
//
//   Advantages:  handles heavy loads well; spans long distances;
//                very durable metal construction.
//   Disadvantages: heavier than belt; noisier; needs slight slack
//                  (not overtightened); links can jump if sprocket
//                  teeth wear; harder to install than belt.
//   Typical FTC uses: drivetrain secondary stage, heavy lift
//                     mechanisms, high-torque arm drives.`,
      highlightLines: [2, 14, 26],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'All three systems transfer rotational power — they differ in flexibility, ' +
        'noise, weight, and how far they can span. Gears are the most compact and ' +
        'precise but require close shaft spacing. Belts are quiet and light and can ' +
        'cross most of the robot frame. Chains handle the heaviest loads but add ' +
        'weight and noise. Most FTC robots use a combination of all three.\n\n' +
        '🏁 Coach Tip: Timing belts are often underrated. They are quieter, lighter, ' +
        'and require less maintenance than chain for the same job — if your load is ' +
        'within their torque limit, choose belt first.',
    },

    // ── 2. Fill-Blanks — Compare the Systems ─────────────────────────────────
    {
      id:    'm5-ex-2',
      title: 'Compare the Systems',
      kind:  'fill-blanks',
      description:
        'Three design attributes separate gears, belts, and chains. ' +
        'Complete the comparison table for each attribute.',
      codeTemplate:
`// ── Attribute 1: DISTANCE BETWEEN SHAFTS ─────────────────────────
//   Gears: shafts must be %%BLANK_gearDist%% together (fixed centre distance).
//   Belts: can span %%BLANK_beltDist%% distances across the robot frame.
//   Chain: also spans %%BLANK_chainDist%% distances, but heavier than belt.

// ── Attribute 2: NOISE LEVEL ──────────────────────────────────────
//   Gears: moderate noise at speed; tooth contact is direct.
//   Belts: %%BLANK_beltNoise%% — the quietest of the three systems.
//   Chain: %%BLANK_chainNoise%% — link-to-sprocket contact is louder.

// ── Attribute 3: MAINTENANCE REQUIREMENT ─────────────────────────
//   Gears: low — no tensioning needed; check for wear on teeth.
//   Belts: medium — must maintain %%BLANK_beltTension%%; inspect for fraying.
//   Chain: medium — needs %%BLANK_chainSlack%%; check for stretched links.`,
      blanks: {
        gearDist: {
          options: ['close', 'far apart', 'any distance', 'at least 10 cm'],
          correct: 'close',
        },
        beltDist: {
          options: ['long', 'short', 'fixed', 'zero'],
          correct: 'long',
        },
        chainDist: {
          options: ['long', 'short', 'fixed', 'zero'],
          correct: 'long',
        },
        beltNoise: {
          options: ['Very quiet', 'Very loud', 'Same as gears', 'Unpredictable'],
          correct: 'Very quiet',
        },
        chainNoise: {
          options: ['Louder', 'Quieter', 'Silent', 'Same as belt'],
          correct: 'Louder',
        },
        beltTension: {
          options: ['correct tension', 'maximum tension', 'zero tension', 'random tension'],
          correct: 'correct tension',
        },
        chainSlack: {
          options: ['slight slack', 'maximum tension', 'zero slack', 'extra links'],
          correct: 'slight slack',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Think about the physical shape of each system: gears mesh directly (close ' +
        'together), belts and chains are loops (can span any distance). Noise follows ' +
        'from how rigid the contact is.',
      explanation:
        'Gears require close shaft spacing because tooth mesh only works at the right ' +
        'centre distance — but they are the most compact option. Belts and chains are ' +
        'loops so they can span the full width of a robot frame. Belts are the quietest ' +
        'because the rubber teeth absorb vibration; chain links hit sprocket teeth with ' +
        'a hard click at every engagement. Both belt and chain need tensioning, but for ' +
        'opposite reasons: belt needs enough tension to prevent tooth skip; chain needs ' +
        'slight slack to avoid overloading bearings.\n\n' +
        '🏁 Coach Tip: Misaligned gears wear quickly and reduce efficiency. Always ' +
        'check shaft alignment when you hear unusual grinding during a drive test.',
    },

    // ── 3. Fill-Blanks — Choose the Best Solution ─────────────────────────────
    {
      id:    'm5-ex-3',
      title: 'Choose the Best Solution',
      kind:  'fill-blanks',
      description:
        'Six FTC design scenarios each call for one transmission system. ' +
        'Choose the best option — Gear, Belt, or Chain — and identify why.',
      codeTemplate:
`// ── Scenario 1: Lift Motor Driving a Pulley Several Inches Away ───
//   A linear slide must be driven by a motor mounted on the frame,
//   six inches from the top pulley.
//   Best system: %%BLANK_s1%%

// ── Scenario 2: Compact Intake Roller, Minimal Backlash ──────────
//   An intake roller needs direct, precise power from a motor
//   mounted 1 cm away. No slip allowed.
//   Best system: %%BLANK_s2%%

// ── Scenario 3: Heavy-Duty Arm Pivot, High Torque Required ────────
//   The arm must lift 800 g across a 30 cm frame gap.
//   Weight capacity is more important than noise.
//   Best system: %%BLANK_s3%%

// ── Scenario 4: Drivetrain Secondary Reduction Stage ─────────────
//   A gearbox output shaft must drive a wheel 15 cm away.
//   The team wants minimal noise and light weight.
//   Best system: %%BLANK_s4%%

// ── Scenario 5: Turret Rotation — Precise Positioning ────────────
//   A rotating turret must stop at exact angles.
//   Backlash (play between teeth) must be minimised.
//   Best system: %%BLANK_s5%%

// ── Scenario 6: Elevator with Very Long Travel Distance ───────────
//   A four-stage linear elevator must be driven from bottom to top.
//   The stages are spread across the full robot height (~40 cm).
//   Best system: %%BLANK_s6%%`,
      blanks: {
        s1: {
          options: [
            'Belt — spans distance quietly with correct tension',
            'Gear — close shaft spacing prevents bridging this gap',
            'Chain — better than belt for any distance over 5 cm',
            'No transmission needed — direct drive the pulley',
          ],
          correct: 'Belt — spans distance quietly with correct tension',
        },
        s2: {
          options: [
            'Gear — direct mesh, zero slip, precise, compact',
            'Belt — belts are always preferred for intakes',
            'Chain — chain handles high roller torque better',
            'Belt or Chain — either works equally well here',
          ],
          correct: 'Gear — direct mesh, zero slip, precise, compact',
        },
        s3: {
          options: [
            'Chain — handles heavy loads across the distance better than belt',
            'Belt — always quieter and preferred for arms',
            'Gear — gears are the strongest for any application',
            'Chain or Belt — both have equal torque capacity',
          ],
          correct: 'Chain — handles heavy loads across the distance better than belt',
        },
        s4: {
          options: [
            'Belt — light, quiet, and handles the 15 cm span well',
            'Chain — always better for drivetrains regardless of distance',
            'Gear — must use gears on all drivetrain stages',
            'Direct drive — no secondary stage needed',
          ],
          correct: 'Belt — light, quiet, and handles the 15 cm span well',
        },
        s5: {
          options: [
            'Gear — zero backlash possible with precision gears; direct mesh is most precise',
            'Belt — belts have less backlash than gears',
            'Chain — chains are the most precise transmission system',
            'Any system — backlash is the same across all three',
          ],
          correct: 'Gear — zero backlash possible with precision gears; direct mesh is most precise',
        },
        s6: {
          options: [
            'Belt — spans long distances, lightweight, low friction for tall elevators',
            'Chain — always preferred for any elevator mechanism',
            'Gear — gear stacks can bridge any length',
            'Direct drive — elevators do not need transmission',
          ],
          correct: 'Belt — spans long distances, lightweight, low friction for tall elevators',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 1000 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Ask two questions: How far apart are the shafts? How heavy is the load? ' +
        'Close shafts → gear. Long distance + light-medium load → belt. ' +
        'Long distance + heavy load → chain.',
      explanation:
        'Gears are the go-to for close, precise connections — intake rollers, ' +
        'turrets, and compact pivots. Belts win for long-distance, lightweight ' +
        'applications — elevators, slide drives, long-reach arms. Chain is the ' +
        'heavy-duty long-distance solution where belt torque capacity is not enough. ' +
        'Most robots end up using all three: a gearbox with spur gears feeding a ' +
        'belt to span the frame to a chain on the final heavy-lift stage.\n\n' +
        '🏁 Coach Tip: Inspect all power transmission systems before every match. ' +
        'One loose belt or stretched chain link can cost you an entire round.',
    },

    // ── 4. Drag-Blocks — Build the Power System ──────────────────────────────
    {
      id:    'm5-ex-4',
      title: 'Build the Power System',
      kind:  'drag-blocks',
      description:
        'You are assembling a belt-driven linear slide elevator. ' +
        'Arrange the seven steps in the correct assembly order.',
      blocks: [
        { id: 'select-system',  label: 'Plan',     code: 'Choose belt drive — elevator spans 35 cm, moderate load' },
        { id: 'mount-motor',    label: 'Motor',    code: 'Mount motor and attach drive pulley to motor shaft' },
        { id: 'route-belt',     label: 'Route',    code: 'Route timing belt around drive and idler pulleys' },
        { id: 'tension-belt',   label: 'Tension',  code: 'Adjust idler position to set correct belt tension (slight flex, no skip)' },
        { id: 'attach-carriage',label: 'Carriage', code: 'Clamp belt to the slide carriage using the belt clamp block' },
        { id: 'align-shafts',   label: 'Align',    code: 'Verify pulley alignment — belt must run straight, not at an angle' },
        { id: 'test-system',    label: 'Test',     code: 'Run motor at low power — check for belt skip, noise, or binding' },
      ],
      solution: [
        'select-system',
        'mount-motor',
        'route-belt',
        'tension-belt',
        'attach-carriage',
        'align-shafts',
        'test-system',
      ],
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
        'Choose the system before mounting anything. Tension before attaching ' +
        'the carriage — you cannot adjust tension once the carriage is clamped.',
      explanation:
        'Planning first prevents wasting time with the wrong system. The motor and ' +
        'drive pulley mount together before the belt is routed because the belt ' +
        'loop goes over both pulleys. Tension must be set before the carriage clamp ' +
        'is attached — once the carriage is clamped to the belt, the belt length is ' +
        'fixed. Alignment is checked after tension because a tensioned belt reveals ' +
        'pulley misalignment through uneven wear. Always test at low speed to confirm ' +
        'smooth operation before full-speed use.',
    },

    // ── 5. Fill-Blanks — Diagnose the Failure ────────────────────────────────
    {
      id:    'm5-ex-5',
      title: 'Diagnose the Failure',
      kind:  'fill-blanks',
      description:
        'Five robots have power transmission failures during practice. ' +
        'Identify the likely cause and the best fix for each problem.',
      codeTemplate:
`// ── Problem 1: Belt Slips Under Load ─────────────────────────────
//   The elevator moves slowly when empty but the belt skips teeth
//   when carrying a game element. Audible clicking during lifting.
//   Cause + Fix: %%BLANK_beltSlip%%

// ── Problem 2: Chain Jumps Off Sprocket Mid-Match ────────────────
//   The drivetrain chain derails when the robot hits the field wall.
//   The chain was very tight during assembly.
//   Cause + Fix: %%BLANK_chainJump%%

// ── Problem 3: Gears Skip Teeth When Arm Is Loaded ───────────────
//   The arm gear train clicks and skips when lifting a full cone.
//   The two gear shafts were spaced by eye during assembly.
//   Cause + Fix: %%BLANK_gearSkip%%

// ── Problem 4: Pulley Is Misaligned — Belt Wears Unevenly ────────
//   After three matches the belt edge is fraying on one side.
//   Drive and idler pulleys were installed without checking alignment.
//   Cause + Fix: %%BLANK_pulleyAlign%%

// ── Problem 5: Chain Overtightened — Bearing Wears Out Fast ──────
//   A wheel bearing fails after every two matches.
//   Chain tension was maximised to prevent derailing.
//   Cause + Fix: %%BLANK_chainTight%%`,
      blanks: {
        beltSlip: {
          options: [
            'Belt tension too low — belt teeth skip under load; increase tension by moving idler pulley outward',
            'Belt is too short — replace with a longer belt to reduce load',
            'Motor is underpowered — replace with a higher-torque motor',
            'Sprocket pitch is wrong — swap to a larger sprocket',
          ],
          correct: 'Belt tension too low — belt teeth skip under load; increase tension by moving idler pulley outward',
        },
        chainJump: {
          options: [
            'Chain is overtightened — no slack means impact forces derail the chain; add 1–2 mm of slack',
            'Chain is too loose — add more tension to keep it on the sprocket',
            'Sprocket is too small — upgrade to a larger sprocket',
            'The robot is driving too fast — reduce motor speed',
          ],
          correct: 'Chain is overtightened — no slack means impact forces derail the chain; add 1–2 mm of slack',
        },
        gearSkip: {
          options: [
            'Incorrect centre distance — shafts too far apart causes tooth skipping; measure and fix spacing precisely',
            'Gears are the wrong module — replace with matching gears',
            'Motor gear ratio is too high — reduce the reduction',
            'The arm is too heavy — reduce the cone mass',
          ],
          correct: 'Incorrect centre distance — shafts too far apart causes tooth skipping; measure and fix spacing precisely',
        },
        pulleyAlign: {
          options: [
            'Pulley misalignment — belt runs at an angle and wears one edge; re-align pulleys so they are coplanar',
            'Belt tension too high — belt edge frays under tension; reduce tension',
            'Belt is the wrong width — replace with a narrower belt',
            'Motor speed is too high — slow the motor to reduce belt wear',
          ],
          correct: 'Pulley misalignment — belt runs at an angle and wears one edge; re-align pulleys so they are coplanar',
        },
        chainTight: {
          options: [
            'Chain overtightened — excessive radial load destroys bearings; reduce tension to leave slight slack',
            'Bearing is undersized — upgrade to a larger bearing for the chain load',
            'Chain pitch is too fine — replace with a larger pitch chain',
            'Motor is running too fast — limit top speed in software',
          ],
          correct: 'Chain overtightened — excessive radial load destroys bearings; reduce tension to leave slight slack',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Skipping or jumping usually means tension is wrong (too low for belt, too high ' +
        'for chain). Rapid wear usually means misalignment or over-tension.',
      explanation:
        'Belt tooth skip means the belt is not tight enough to stay engaged under load — ' +
        'increase tension. Chain derailing after impact means there is no slack to absorb ' +
        'the shock — add a small amount of slack. Gear skipping is almost always a centre ' +
        'distance problem; eyeballing the gap is not precise enough for loaded gear trains. ' +
        'Belt edge fraying is the classic sign of pulley misalignment — a straight-edge or ' +
        'laser alignment tool catches this before the belt fails. Overtightened chain is the ' +
        'leading cause of premature bearing failure in FTC drivetrains.\n\n' +
        '🏁 Coach Tip: Timing belts are quieter and lighter but require proper tension. ' +
        'Check tension after every practice session — belts stretch slightly when new.',
    },

    // ── 6. Fill-Blanks — Reliability Challenge ───────────────────────────────
    {
      id:    'm5-ex-6',
      title: 'Reliability Challenge',
      kind:  'fill-blanks',
      description:
        'You are inspecting your robot before a competition match. ' +
        'Five power transmission issues are present. Identify each one and ' +
        'describe the correct maintenance action.',
      codeTemplate:
`// ── Inspection 1: Chain Tension ───────────────────────────────────
//   You push the chain sideways and it moves more than 2 cm.
//   Status: %%BLANK_chainStatus%%
//   Action: Adjust the motor or idler position to add slight tension.

// ── Inspection 2: Belt Condition ──────────────────────────────────
//   You see small white fibres visible on the belt edge.
//   Status: %%BLANK_beltStatus%%
//   Action: Replace the belt before the next match — frayed belts
//           snap under load without warning.

// ── Inspection 3: Gear Teeth ──────────────────────────────────────
//   The plastic gear teeth look rounded and smooth on the tips.
//   Status: %%BLANK_gearStatus%%
//   Action: Replace the worn gear — rounded teeth skip under load.

// ── Inspection 4: Shaft Collar ────────────────────────────────────
//   A shaft collar on the drive sprocket is loose — the sprocket
//   shifts axially during operation.
//   Status: %%BLANK_collarStatus%%
//   Action: Tighten the set screw and apply thread-locking compound.

// ── Inspection 5: Pulley Alignment ────────────────────────────────
//   You notice the belt is not centred on the pulley — it rides
//   toward one flange on both pulleys.
//   Status: %%BLANK_pulleyStatus%%
//   Action: Re-align the pulleys so they are parallel and coplanar.`,
      blanks: {
        chainStatus: {
          options: ['Chain too loose — excessive slack risks derailment', 'Chain correct — 2 cm is normal slack', 'Chain overtightened — reduce tension immediately', 'Chain is fine — no action needed'],
          correct: 'Chain too loose — excessive slack risks derailment',
        },
        beltStatus: {
          options: ['Belt frayed — replace before competition', 'Belt normal — surface fibres are cosmetic', 'Belt overtensioned — reduce tension immediately', 'Belt is fine — fibres are part of the weave'],
          correct: 'Belt frayed — replace before competition',
        },
        gearStatus: {
          options: ['Gear worn — rounded teeth skip under load; replace now', 'Gear normal — smooth tips reduce noise', 'Gear overtightened — increase centre distance', 'Gear fine — rounded tips are a sign of good break-in'],
          correct: 'Gear worn — rounded teeth skip under load; replace now',
        },
        collarStatus: {
          options: ['Shaft collar loose — sprocket will shift and chain will derail; fix now', 'Shaft collar correct — slight axial movement is normal', 'Shaft collar overtightened — loosen the set screw', 'Shaft collar fine — axial shift is absorbed by the chain'],
          correct: 'Shaft collar loose — sprocket will shift and chain will derail; fix now',
        },
        pulleyStatus: {
          options: ['Pulleys misaligned — belt will fray and jump; realign immediately', 'Pulleys correct — riding toward the flange centres the belt', 'Pulleys overtensioned — reduce idler pressure', 'Pulleys fine — flange contact is normal for timing belts'],
          correct: 'Pulleys misaligned — belt will fray and jump; realign immediately',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 1000 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Every issue here is a "fix it now or lose the match" level problem. ' +
        'Loose, frayed, worn, or misaligned components do not survive competition loads.',
      explanation:
        'Pre-match inspection is one of the highest-value habits an FTC team can build. ' +
        'A loose chain will derail at the worst moment; a frayed belt will snap under the ' +
        'first heavy lift; worn gear teeth skip the moment a game piece adds load; a loose ' +
        'shaft collar lets the sprocket walk sideways until the chain falls off. Pulley ' +
        'misalignment is a slow killer — it destroys the belt over multiple matches rather ' +
        'than instantly. Catching all five of these before a match takes about two minutes ' +
        'and can be the difference between a win and a technical failure.\n\n' +
        '🏁 Coach Tip: Make a pre-match checklist. Check chain slack, belt condition, ' +
        'gear surface, all shaft collars, and belt/pulley alignment before every single match.',
    },

    // ── 7a. Knowledge Check: Choose the System ───────────────────────────────
    {
      id:    'm5-ex-7a',
      title: 'Knowledge Check: Choosing the Right System',
      kind:  'fill-blanks',
      description:
        'A team\'s elevator motor is mounted at the bottom of the robot. The elevator ' +
        'carriage travels 40 cm up the frame. The load is a single game element (~300 g). ' +
        'Which transmission system should they use and why?',
      codeTemplate:
`Motor location:  bottom of robot frame
Carriage travel: 40 cm vertical
Load:            ~300 g game element (light-to-moderate)

Best system: %%BLANK_system%%

Primary reason: %%BLANK_reason%%`,
      blanks: {
        system: {
          options: ['Timing belt', 'Spur gears', 'Chain & sprockets', 'Direct drive shaft'],
          correct: 'Timing belt',
        },
        reason: {
          options: [
            'Spans the 40 cm distance quietly and efficiently; load is within belt torque capacity',
            'Gears could bridge 40 cm with a gear stack but would be heavy and complex',
            'Chain handles any distance and is always the strongest option',
            'Direct shaft eliminates power loss from transmission components',
          ],
          correct: 'Spans the 40 cm distance quietly and efficiently; load is within belt torque capacity',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: '40 cm is too far for gears. The load is light enough for belt. Save chain for heavier loads.',
      explanation:
        'A 40 cm span rules out spur gears (fixed centre distance). The load is ~300 g — ' +
        'well within timing belt torque capacity. Chain would work but adds unnecessary ' +
        'weight and noise for this light-duty application. Timing belt is the correct ' +
        'choice for most FTC elevator mechanisms where the load does not exceed the belt\'s ' +
        'rated pull strength.',
    },

    // ── 7b. Knowledge Check: Belt Maintenance ────────────────────────────────
    {
      id:    'm5-ex-7b',
      title: 'Knowledge Check: Belt Tension',
      kind:  'fill-blanks',
      description: 'Complete the two rules for correct timing belt tension.',
      codeTemplate:
`Rule 1: A belt that is too %%BLANK_tooLoose%% will skip teeth
        under load, causing the mechanism to jump or stall.

Rule 2: A belt that is too %%BLANK_tooTight%% will overload
        bearings, causing premature bearing failure and heat.

Correct tension: the belt should deflect slightly (≈ 3 mm)
when pressed with a finger at the midpoint.`,
      blanks: {
        tooLoose: {
          options: ['loose', 'tight', 'long', 'short'],
          correct: 'loose',
        },
        tooTight: {
          options: ['tight', 'loose', 'long', 'short'],
          correct: 'tight',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'Both extremes cause failures — just different kinds. Too little engagement vs. too much bearing load.',
      explanation:
        'Belt tension is a balance. Too loose: the belt teeth cannot fully engage the ' +
        'pulley grooves under torque, so they skip — the mechanism stutters or stalls. ' +
        'Too tight: the belt pulls the shaft toward the pulley with excessive force, ' +
        'overloading the bearing race and causing rapid wear. The finger-press test ' +
        '(≈3 mm deflection at the midpoint) is a quick field-calibration method used ' +
        'by experienced FTC teams.',
    },

    // ── 7c. Knowledge Check: Chain vs Belt ───────────────────────────────────
    {
      id:    'm5-ex-7c',
      title: 'Knowledge Check: Chain vs Belt',
      kind:  'fill-blanks',
      description:
        'A robot needs to drive a heavy arm (1.2 kg load) across a 25 cm span. ' +
        'The team is debating between belt and chain. Choose the better system.',
      codeTemplate:
`Load:            1.2 kg (heavy — near belt torque limit)
Span:            25 cm (medium — both systems can bridge it)
Priority:        load capacity over weight savings

Best system: %%BLANK_heavy%%

Key reason: chain handles %%BLANK_reason%% better than belt
            at this load level.`,
      blanks: {
        heavy: {
          options: ['Chain & sprockets', 'Timing belt', 'Spur gears', 'Direct drive'],
          correct: 'Chain & sprockets',
        },
        reason: {
          options: ['high sustained torque', 'low noise', 'light loads', 'long distances'],
          correct: 'high sustained torque',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 1500 }],
      hint: 'When the load approaches or exceeds a belt\'s torque rating, chain is the safer choice.',
      explanation:
        'At 1.2 kg across a 25 cm span, the torque demand is high enough that a timing ' +
        'belt is at risk of tooth skip or premature wear. Chain\'s metal link engagement ' +
        'handles sustained high torque reliably. The weight and noise penalty of chain is ' +
        'worth it when the alternative is a belt failure mid-match. Use belt for light-to-' +
        'moderate loads; switch to chain when load capacity becomes the critical constraint.',
    },

  ],

  quiz: [
    {
      question: 'Which power transmission system is best for driving a linear elevator carriage 40 cm above the motor?',
      choices: [
        'Spur gears — compact and precise',
        'Timing belt — spans long distances quietly and efficiently',
        'Chain — always the strongest for any distance',
        'Direct drive shaft — eliminates all power loss',
      ],
      correctIndex: 1,
      explanation:
        'Spur gears require close shaft spacing — bridging 40 cm with a gear stack is ' +
        'impractical. Chain works but adds weight and noise for a light-to-moderate load. ' +
        'Direct drive is not possible across 40 cm without a rigid shaft assembly. ' +
        'Timing belt is the standard FTC solution for long-distance, moderate-load ' +
        'applications like linear slide elevators.',
    },
    {
      question: 'A timing belt must be tensioned correctly. What happens if it is too loose?',
      choices: [
        'Belt teeth skip under load — the mechanism jumps or stalls',
        'Belt bearings overheat and fail prematurely',
        'Belt runs quieter but at lower efficiency',
        'Belt stretches permanently and becomes longer',
      ],
      correctIndex: 0,
      explanation:
        'Too-loose belt teeth cannot fully engage pulley grooves under torque. The belt ' +
        'skips — teeth jump past the pulley grooves instead of locking in. This causes ' +
        'the mechanism to stall, jerk, or lose position. Bearing overload is the result ' +
        'of too-tight tension, not too loose. A belt never "runs quieter" when loose — ' +
        'skipping teeth produce a loud clicking sound.',
    },
    {
      question: 'Which transmission system uses sprockets?',
      choices: [
        'Spur gears',
        'Timing belt & pulleys',
        'Chain & sprockets',
        'Bevel gears',
      ],
      correctIndex: 2,
      explanation:
        'Chain wraps around sprockets — toothed wheels with a specific pitch that matches ' +
        'the chain link spacing. Timing belts use pulleys (smooth or toothed flanged wheels). ' +
        'Spur gears mesh directly with other gears — no separate wheel is needed. ' +
        'Bevel gears are angled spur-style gears for 90° direction changes.',
    },
    {
      question: 'Which system offers the most direct, precise motion with minimal backlash?',
      choices: [
        'Chain — rigid metal links provide positive engagement',
        'Timing belt — rubber teeth have no play',
        'Spur gears — direct tooth mesh with precision spacing',
        'All three are equally precise',
      ],
      correctIndex: 2,
      explanation:
        'Spur gears with precise centre distance and tight tolerances produce the least ' +
        'backlash. Chain has inherent link-to-sprocket play. Timing belts have a small ' +
        'amount of tooth-to-groove play plus belt stretch under load. High-precision gear ' +
        'sets used on FTC turrets and arm pivots can achieve near-zero backlash, which is ' +
        'why gears are preferred for precise positioning tasks.',
    },
    {
      question: 'What is the most likely cause of a chain derailing when the robot hits the field wall?',
      choices: [
        'Chain is too loose — excess slack causes derailment on impact',
        'Chain is too tight — no slack means impact forces jump the chain off the sprocket',
        'Sprocket teeth are worn — new sprockets prevent all derailment',
        'Motor speed is too high — slow the drive motors to prevent derailment',
      ],
      correctIndex: 1,
      explanation:
        'A chain with zero slack has no room to absorb sudden load spikes from impact. ' +
        'When the robot hits a wall, the shock force peaks above the chain\'s engagement ' +
        'strength and the chain jumps the sprocket. Slight slack (1–2 mm of side play) ' +
        'absorbs impact without letting the chain derail. Too-loose chain is also a ' +
        'problem but causes gradual link fatigue and random derailing, not instant ' +
        'impact-related jumping.',
    },
  ],
};
