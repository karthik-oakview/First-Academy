import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-031 — "Robot Reliability & Maintenance" ─────────────────────────────
// Lesson M8 in the Mechanical series.
// Teaches reliability engineering, preventive maintenance, pre-match inspection,
// match-day decision-making, and the Pit Crew workflow.
// 100 XP · Pit Crew Expert badge · ~20-25 min

export const STUDIO_LESSON_M8: StudioLesson = {
  missionId:  'MSN-031',
  title:      'Robot Reliability & Maintenance',
  subtitle:   'Building a robot that finishes every match — the Pit Crew mindset.',
  xp:         100,
  badge:      'pit-crew-expert',
  badgeEmoji: '🔧',
  badgeLabel: 'Pit Crew Expert',
  passThreshold: 4,

  completionMessage:
    'You can now perform a complete pre-match mechanical inspection, identify common ' +
    'failure modes before they happen, make smart repair decisions under match pressure, ' +
    'and run a pit crew workflow that keeps your robot competition-ready. ' +
    'A robot that finishes every match reliably will always outperform a faster robot ' +
    'that breaks. You are ready for M9.',

  exercises: [

    // ── 1. Read-Only — Robot Health Inspection ────────────────────────────────
    {
      id:    'm8-ex-1',
      title: 'Robot Health Inspection',
      kind:  'read-only',
      description:
        'Before every match, a systematic inspection catches problems before they cause ' +
        'a match failure. Read through all ten inspection points. Each one shows its ' +
        'current status and explains what to check and why it matters.',
      code:
`// ── PRE-MATCH INSPECTION — FTC ROBOT ─────────────────────────────

// ── 1. WHEELS                           ✅ Good Condition ─────────
//   Check: All four wheels spin freely; no wobble on the axle.
//   Why:   A seized or wobbling wheel causes unpredictable steering
//          and puts extra load on the drivetrain motors.

// ── 2. GEARBOXES                        ✅ Good Condition ─────────
//   Check: No grinding noise; output shaft spins by hand smoothly.
//   Why:   Worn gears shed metal debris that contaminate bearings
//          and accelerate further damage under match load.

// ── 3. CHAIN / BELT                     ⚠ Needs Attention ─────────
//   Check: Tension — chain should have ~3 mm of slack at midspan.
//   Why:   A loose chain skips teeth under acceleration; a tight
//          chain overstresses bearings and causes premature wear.
//   Fix:   Adjust the tensioner or move the idler until correct.

// ── 4. BEARINGS                         ✅ Good Condition ─────────
//   Check: No lateral play in any shaft; press-fit seats are firm.
//   Why:   A loose bearing lets shafts wobble, misaligning gears
//          and eating through sprocket teeth within one match.

// ── 5. SCREWS & BOLTS                   ⚠ Needs Attention ─────────
//   Check: All structural and drivetrain bolts are snug (not stripped).
//   Why:   Vibration works screws loose over repeated matches.
//          A loose chassis bolt can collapse a drive rail mid-match.
//   Fix:   Carry a hex driver; do a full torque pass before each match.

// ── 6. SHAFT COLLARS                    ✅ Good Condition ─────────
//   Check: Every shaft collar is seated against its reference face
//          and the set screw is tight.
//   Why:   A slipped collar lets the shaft slide, disconnecting
//          the mechanism from its motor in the middle of a match.

// ── 7. ARMS & PIVOT JOINTS              ✅ Good Condition ─────────
//   Check: Full range of motion without binding; pivot hardware snug.
//   Why:   Binding forces motors to stall, tripping motor controllers
//          and sometimes triggering the REV Hub protection cutoff.

// ── 8. LINEAR SLIDES                    ✅ Good Condition ─────────
//   Check: Slides extend and retract without racking (twisting).
//   Why:   A racked slide binds the carriage, putting side load on
//          the motor and causing rapid bearing wear.

// ── 9. BATTERY MOUNT                    ✅ Good Condition ─────────
//   Check: Battery is fully seated; retention strap is secured.
//   Why:   An unsecured battery shifts the robot's center of gravity
//          and can disconnect during a hard collision, killing the robot.

// ── 10. WIRING CLEARANCE                ⚠ Needs Attention ─────────
//   Check: No wire runs across a moving mechanism's path of travel.
//   Why:   A wire snagged by a moving arm is severed instantly,
//          disabling the motor controller for the rest of the match.
//   Fix:   Re-route and zip-tie; add strain relief at the connector.`,
      highlightLines: [10, 20, 29, 37, 45],
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      explanation:
        'Two of the ten items showed warnings: chain tension, loose screws, and wiring ' +
        'clearance are the three most common pre-match findings on FTC robots. ' +
        'Catching them takes 3–5 minutes — far less than the time lost to a match ' +
        'failure. The inspection order matters: start with the drivetrain (wheels, ' +
        'gearboxes, chain) because a drivetrain failure eliminates scoring ability ' +
        'entirely. Then check structure (screws, shaft collars) before mechanisms ' +
        '(arms, slides). End with electrical (battery, wiring) because electrical ' +
        'failures are the hardest to repair quickly.\n\n' +
        '🏁 Coach Tip: The fastest repair is the one you never have to make. ' +
        'Regular inspections prevent many failures.',
    },

    // ── 2. Fill-Blanks — Spot the Mechanical Problem ─────────────────────────
    {
      id:    'm8-ex-2',
      title: 'Spot the Mechanical Problem',
      kind:  'fill-blanks',
      description:
        'Five robots arrive at the inspection table before qualification matches. ' +
        'Each one has exactly one mechanical problem. Identify the correct diagnosis ' +
        'and immediate fix for each.',
      codeTemplate:
`// ── Robot 1: Drivetrain Pulls Hard to the Left ───────────────────
//   Symptom: Robot curves left at full power; drives straight at
//            half power. All four wheels spin when lifted off ground.
//   Problem + Fix: %%BLANK_pull%%

// ── Robot 2: Arm Slows Dramatically at Half Extension ─────────────
//   Symptom: Arm starts strong but slows to a crawl beyond 45°.
//            Motor is running at target power the entire time.
//   Problem + Fix: %%BLANK_arm%%

// ── Robot 3: Chain Skips During Hard Acceleration ─────────────────
//   Symptom: A loud clunk and brief power loss every time the
//            driver floors the joystick from a stop.
//   Problem + Fix: %%BLANK_chain%%

// ── Robot 4: Robot Loses Drive on the Right Side Mid-Match ────────
//   Symptom: Right wheels stop suddenly during a match. REV Hub
//            shows no error light. Motor cable is connected.
//   Problem + Fix: %%BLANK_shaft%%

// ── Robot 5: Slide Carriage Binds at Full Extension ───────────────
//   Symptom: The linear slide extends 80% smoothly then suddenly
//            requires much more motor force to continue.
//   Problem + Fix: %%BLANK_slide%%`,
      blanks: {
        pull: {
          options: [
            'Wheel rubbing the frame on one side — increased friction causes drag; inspect clearance on the left side and add a 1–2 mm spacer between the wheel and the frame rail',
            'Motor power imbalance in code — reduce left side power by 10% in software',
            'Bent drive shaft — replace the shaft before the next match',
            'Wrong wheel type on left side — swap all wheels to matching tread pattern',
          ],
          correct: 'Wheel rubbing the frame on one side — increased friction causes drag; inspect clearance on the left side and add a 1–2 mm spacer between the wheel and the frame rail',
        },
        arm: {
          options: [
            'Arm binding against a hard stop or wiring — increased friction fights the motor beyond 45°; check for a wire snagging, a loose screw catching, or a cable pulling tight at mid-extension',
            'Motor is underpowered for the arm length — add a counterbalance spring',
            'Gear ratio is too high — reduce ratio for more arm speed at full extension',
            'Battery is low — charge the battery between matches',
          ],
          correct: 'Arm binding against a hard stop or wiring — increased friction fights the motor beyond 45°; check for a wire snagging, a loose screw catching, or a cable pulling tight at mid-extension',
        },
        chain: {
          options: [
            'Chain tension too loose — the chain skips sprocket teeth under high torque acceleration; add a tensioner or move the driven sprocket outward by one chain link',
            'Sprocket is the wrong size — replace with a smaller sprocket to reduce chain speed',
            'Motor power is too high — reduce acceleration rate in software to prevent skip',
            'Chain is stretched — replace the chain with a new one of the same length',
          ],
          correct: 'Chain tension too loose — the chain skips sprocket teeth under high torque acceleration; add a tensioner or move the driven sprocket outward by one chain link',
        },
        shaft: {
          options: [
            'Shaft collar slipped — the shaft slid axially, disconnecting the wheel from the sprocket; reseat the collar against its reference face and tighten the set screw with a 3/32" hex key',
            'Motor controller port failure — move the motor cable to a different REV Hub port',
            'Motor burned out — replace the motor before the next match',
            'Encoder cable loose — reconnect the encoder so the motor controller can track position',
          ],
          correct: 'Shaft collar slipped — the shaft slid axially, disconnecting the wheel from the sprocket; reseat the collar against its reference face and tighten the set screw with a 3/32" hex key',
        },
        slide: {
          options: [
            'Slide racking (twisting under side load) — the carriage skews at full extension because the load is off-center; add a second slide rail in parallel or redistribute the mechanism weight to re-center the load',
            'Slide is the wrong length — replace with a longer slide to avoid the bind point',
            'Motor is underpowered — use a higher-torque motor for the slide',
            'Slide needs lubrication — apply dry lubricant to the slide rails',
          ],
          correct: 'Slide racking (twisting under side load) — the carriage skews at full extension because the load is off-center; add a second slide rail in parallel or redistribute the mechanism weight to re-center the load',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Match the symptom to a physical cause: pull = friction drag; slow arm = binding or snagging; ' +
        'chain skip = tension; sudden power loss with no error = shaft collar; slide bind = racking.',
      explanation:
        'Most competition failures trace to five root causes: friction (wheel rub, arm binding), ' +
        'tension (chain/belt slack), loose hardware (shaft collars, screws), racking (off-center ' +
        'loads on slides), and electrical disconnects. Recognizing the symptom pattern leads ' +
        'directly to the fix — no trial and error needed. Practice this mental model in the pit ' +
        'so you can diagnose and repair within the 5-minute window between matches.\n\n' +
        '🏁 Coach Tip: Keep a pit kit with hex drivers, spare shaft collars, chain links, ' +
        'zip ties, and a torque driver. If you cannot fix it in 5 minutes with what you have, ' +
        'you cannot fix it in time for the next match.',
    },

    // ── 3. Drag-Blocks — Pre-Match Checklist Order ───────────────────────────
    {
      id:    'm8-ex-3',
      title: 'Pre-Match Checklist',
      kind:  'drag-blocks',
      description:
        'Arrange the eight pre-match inspection steps into the correct order. ' +
        'The sequence matters — completing structure checks before mechanism checks ' +
        'prevents wasted rework.',
      blocks: [
        { id: 'battery',  label: 'Battery',  code: 'Seat and secure battery — confirm charge level and retention strap' },
        { id: 'hardware', label: 'Hardware', code: 'Tighten all structural hardware — drivetrain, arm pivots, slide mounts' },
        { id: 'wheels',   label: 'Wheels',   code: 'Verify wheel movement — spin freely, no rub against frame' },
        { id: 'chain',    label: 'Chain',    code: 'Inspect chain/belt tension — ~3 mm slack, no skip teeth' },
        { id: 'arm',      label: 'Arm',      code: 'Test arm through full range — no binding, collar seated, set screw tight' },
        { id: 'claw',     label: 'Claw',     code: 'Test claw/intake cycle — full open and close without servo stall' },
        { id: 'slides',   label: 'Slides',   code: 'Verify slides move smoothly — no racking at full extension' },
        { id: 'driver',   label: 'Driver',   code: 'Full driver test — drive, score, and park sequence on the practice field' },
      ],
      solution: [
        'battery',
        'hardware',
        'wheels',
        'chain',
        'arm',
        'claw',
        'slides',
        'driver',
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
        'Power first (battery), then structure (hardware, wheels, chain), ' +
        'then mechanisms (arm, claw, slides), then integration (driver test).',
      explanation:
        'Battery first — a robot without power cannot be tested. Hardware tightening ' +
        'comes before mechanism checks because a loose bolt can invalidate what you see ' +
        'in the mechanism test. Wheels and chain are checked before arms and slides ' +
        'because drivetrain failure removes all scoring ability. The driver test is last ' +
        'because it integrates every subsystem — passing it means all individual checks ' +
        'were correct. Skipping the driver test is the most common cause of surprises ' +
        'during the actual match.\n\n' +
        '🏁 Coach Tip: Assign one student as the pit checklist leader before every ' +
        'match. That person owns the checklist — no step is skipped.',
    },

    // ── 4. Fill-Blanks — Match Day Decisions ─────────────────────────────────
    {
      id:    'm8-ex-4',
      title: 'Match Day Decisions',
      kind:  'fill-blanks',
      description:
        'Real FTC scenarios require fast decisions under match pressure. ' +
        'Choose the best immediate action for each situation.',
      codeTemplate:
`// ── Scenario 1: Arm Suddenly Moves Slower ────────────────────────
//   The arm responds to controls but is visibly slower than normal.
//   There are 60 seconds left in the match.
//   Best action: %%BLANK_slow%%

// ── Scenario 2: Robot Drives Straight into the Barrier ───────────
//   During autonomous the robot veers left and hits the field wall.
//   It recovers and the driver has control. 45 seconds remain.
//   Best action: %%BLANK_veer%%

// ── Scenario 3: Chain Makes a Clunking Sound at Start ────────────
//   The drivetrain clunks once when the match starts then runs fine.
//   The robot appears to be driving normally with full power.
//   Best action: %%BLANK_clunk%%

// ── Scenario 4: Battery Voltage Warning Light Appears ─────────────
//   The Driver Station shows a low battery warning 90 seconds in.
//   The robot is still responding but noticeably less responsive.
//   Best action: %%BLANK_battery%%

// ── Scenario 5: Slide Stops at Half Extension ─────────────────────
//   The linear slide extends 50% and stops responding to controls.
//   The match has 30 seconds remaining.
//   Best action: %%BLANK_stall%%`,
      blanks: {
        slow: {
          options: [
            'Inspect for binding — slow arm almost always means increased friction (wire snag, loose screw catching, grease shifted); finish the match conservatively then diagnose in the pit',
            'Increase motor power in software — push more current to overcome the resistance',
            'Ignore it — slight speed variation is normal in competition conditions',
            'Stop using the arm — finish the match on drivetrain scoring only',
          ],
          correct: 'Inspect for binding — slow arm almost always means increased friction (wire snag, loose screw catching, grease shifted); finish the match conservatively then diagnose in the pit',
        },
        veer: {
          options: [
            'Continue the match manually and note the issue for the pit — do not stop; use driver control to compensate for the remaining match time and repair between rounds',
            'Stop the robot and reset autonomous — you have enough time to retry',
            'Increase the left motor power in software to counteract the veer',
            'Abandon autonomous and drive manually for the rest of the period',
          ],
          correct: 'Continue the match manually and note the issue for the pit — do not stop; use driver control to compensate for the remaining match time and repair between rounds',
        },
        clunk: {
          options: [
            'Note it and inspect the chain tension after the match — a single clunk that does not repeat usually means the chain skipped one tooth; monitor for recurrence and adjust tension in the pit',
            'Stop driving immediately — a clunk means imminent drivetrain failure',
            'Ignore it — clunks are normal in a competition environment',
            'Switch to a lower gear ratio in software to reduce drive chain load',
          ],
          correct: 'Note it and inspect the chain tension after the match — a single clunk that does not repeat usually means the chain skipped one tooth; monitor for recurrence and adjust tension in the pit',
        },
        battery: {
          options: [
            'Prioritize high-value scoring tasks in the remaining time and swap the battery immediately after the match — reduced voltage means reduced motor torque; plan the last 90 seconds around the robot\'s actual capability',
            'Stop the match and swap the battery — battery swaps during a match are allowed',
            'Ignore it — battery warnings appear often and the robot will finish the match',
            'Increase all motor power values in software to compensate for lower voltage',
          ],
          correct: 'Prioritize high-value scoring tasks in the remaining time and swap the battery immediately after the match — reduced voltage means reduced motor torque; plan the last 90 seconds around the robot\'s actual capability',
        },
        stall: {
          options: [
            'Cycle the slide back to zero and retry once — a motor protection cutoff may have tripped; if it does not recover, score with the drivetrain for the remainder of the match and diagnose in the pit',
            'Cut power to the slide motor to prevent further damage and finish without it',
            'Have the drive coach call a timeout to address the hardware issue',
            'Continue commanding the slide — sustained motor commands will clear the blockage',
          ],
          correct: 'Cycle the slide back to zero and retry once — a motor protection cutoff may have tripped; if it does not recover, score with the drivetrain for the remainder of the match and diagnose in the pit',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'The match always comes first — finish it, note the issue, repair after. ' +
        'Never stop the robot for a non-critical issue during a match.',
      explanation:
        'Good match-day decision-making follows a single rule: the match is always ' +
        'running. Finishing a match at 60% performance is almost always worth more points ' +
        'than stopping to diagnose. The exception is a safety issue — a robot that poses ' +
        'a field hazard must be stopped. For mechanical issues, the in-match strategy is ' +
        '"work around it now, fix it after." Every scenario above ends the same way: ' +
        'note the failure mode, finish the match, and address it in the pit.\n\n' +
        '🏁 Coach Tip: A robot that scores slightly fewer points but never breaks ' +
        'often outperforms a faster but unreliable robot over a full day of competition.',
    },

    // ── 5. Drag-Blocks — Pit Crew Mission ────────────────────────────────────
    {
      id:    'm8-ex-5',
      title: 'Pit Crew Mission',
      kind:  'drag-blocks',
      description:
        'The robot must pass inspection before qualification matches. ' +
        'Arrange the seven pit repair tasks in the correct priority order — ' +
        'critical failures first, verification last.',
      blocks: [
        { id: 'battery-secure', label: 'Battery',  code: 'Secure battery — reseat and tighten retention strap (robot cannot run without power)' },
        { id: 'shaft-collar',   label: 'Collar',   code: 'Reseat slipped shaft collar — right-side drive wheel was disconnected' },
        { id: 'chain-tension',  label: 'Chain',    code: 'Adjust chain tension — chain was skipping under acceleration' },
        { id: 'replace-spacer', label: 'Spacer',   code: 'Replace missing spacer — wheel was rubbing the frame on the left side' },
        { id: 'align-wheel',    label: 'Wheel',    code: 'Align the left front wheel — confirm clearance with a feeler gauge' },
        { id: 'reroute-wire',   label: 'Wiring',   code: 'Re-route and zip-tie wiring — arm cable was crossing the slide path' },
        { id: 'driver-test',    label: 'Test',     code: 'Cycle the full scoring sequence on the practice field — confirm all systems nominal' },
      ],
      solution: [
        'battery-secure',
        'shaft-collar',
        'chain-tension',
        'replace-spacer',
        'align-wheel',
        'reroute-wire',
        'driver-test',
      ],
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 900 },
      ],
      hint:
        'Power > mechanical disconnects > tension/clearance issues > wiring > full test. ' +
        'A robot with a dead battery cannot be tested. A disconnected shaft cannot be inspected ' +
        'by driving.',
      explanation:
        'Battery first — every subsequent test depends on it. The slipped shaft collar is ' +
        'next because it eliminates drivetrain testing until it is fixed. Chain tension is ' +
        'adjusted before wheel alignment because the chain must not skip during the test drive ' +
        'that verifies alignment. The missing spacer and wheel alignment are addressed together ' +
        'because they are related (spacer removes the rub, alignment confirms clearance). ' +
        'Wiring is re-routed last among the repairs because it does not affect the mechanical ' +
        'tests — but it must be done before the final driver test to ensure the arm does not ' +
        'sever its own cable. The driver test is always the final step: passing it means all ' +
        'repairs are correct under real load.\n\n' +
        '🏁 Coach Tip: Always carry spare hardware, shaft collars, belts, and common tools ' +
        'to competitions. The repair you cannot complete is the repair you did not bring parts for.',
    },

    // ── 6. Fill-Blanks — Reliability Principles ──────────────────────────────
    {
      id:    'm8-ex-6',
      title: 'Reliability Principles',
      kind:  'fill-blanks',
      description:
        'Complete the five engineering principles that separate competition-ready ' +
        'robots from robots that fail at the worst moment.',
      codeTemplate:
`// ── Principle 1: The Inspection Rule ─────────────────────────────
//   Finding a problem during a pre-match inspection costs you
//   3–5 minutes. Finding it during a match costs you %%BLANK_inspect%%

// ── Principle 2: The Simplicity Rule ──────────────────────────────
//   Under match pressure, complex mechanisms fail more often.
//   The best robot design uses %%BLANK_simple%%

// ── Principle 3: The Torque Rule ──────────────────────────────────
//   If a motor is working harder than it should, the first place
//   to look is %%BLANK_torque%%

// ── Principle 4: The Documentation Rule ───────────────────────────
//   After every repair, write down what broke, what caused it,
//   and what you changed. This prevents %%BLANK_doc%%

// ── Principle 5: The Driver Test Rule ─────────────────────────────
//   A robot that passes all individual part checks but fails
//   the driver test has %%BLANK_driver%%`,
      blanks: {
        inspect: {
          options: [
            'the entire match — an inspection that catches the problem first saves up to 2 minutes and 30 points',
            'the same 3–5 minutes — a match-time failure takes no longer to diagnose',
            'nothing — most match failures clear themselves between matches',
            'extra time — matches have a 30-second grace period for mechanical repairs',
          ],
          correct: 'the entire match — an inspection that catches the problem first saves up to 2 minutes and 30 points',
        },
        simple: {
          options: [
            'the minimum number of moving parts needed to accomplish the task reliably',
            'the most features to maximize scoring potential in every game phase',
            'the highest component count to provide redundancy against single failures',
            'the heaviest construction to absorb impact forces during matches',
          ],
          correct: 'the minimum number of moving parts needed to accomplish the task reliably',
        },
        torque: {
          options: [
            'friction — binding, misalignment, or mechanical interference is the cause of most over-torque conditions; fix the mechanical problem before increasing motor power',
            'the motor — increase motor torque rating before checking anything else',
            'the battery — a charged battery will restore full motor torque',
            'the gear ratio — increase the reduction to give the motor more mechanical advantage',
          ],
          correct: 'friction — binding, misalignment, or mechanical interference is the cause of most over-torque conditions; fix the mechanical problem before increasing motor power',
        },
        doc: {
          options: [
            'the same problem from appearing in match 6 when it already appeared in match 3 — documentation turns individual fixes into team knowledge',
            'the referee from penalizing the team for mechanical repairs between matches',
            'future design iterations from repeating successful choices unnecessarily',
            'the drive coach from making the same programming adjustments repeatedly',
          ],
          correct: 'the same problem from appearing in match 6 when it already appeared in match 3 — documentation turns individual fixes into team knowledge',
        },
        driver: {
          options: [
            'a system integration failure — subsystems that each work in isolation can still fail when combined; the driver test is the only check that validates the whole robot',
            'a software bug — rerun the driver test with updated code before the next match',
            'passed all the tests that matter — individual part checks are more thorough than a driver test',
            'a calibration drift — recalibrate each sensor before the next match cycle',
          ],
          correct: 'a system integration failure — subsystems that each work in isolation can still fail when combined; the driver test is the only check that validates the whole robot',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Match failure > match time. Fewer parts = fewer failure points. ' +
        'Over-torque = friction. Document to prevent recurrence. Driver test = system integration.',
      explanation:
        'These five principles form the foundation of FTC pit crew engineering. ' +
        'Pre-match inspection is the cheapest quality control step — it costs minutes ' +
        'instead of matches. Simplicity is a reliability strategy, not a limitation. ' +
        'The friction rule is the most important diagnostic shortcut: before adding ' +
        'motor power, always verify that mechanical resistance is not the actual cause. ' +
        'Documentation converts a one-time fix into a team procedure that prevents the ' +
        'same failure at the next event. And the driver test is the only check that ' +
        'exposes integration problems — it should never be skipped.\n\n' +
        '🏁 Coach Tip: Many elimination matches are decided by reliability rather than ' +
        'maximum scoring potential. The alliance that finishes every match beats the ' +
        'alliance that occasionally scores big but fails half the time.',
    },

  ],

  quiz: [
    {
      question: 'Why should you inspect hardware before every match?',
      choices: [
        'To meet the tournament referee\'s equipment requirements',
        'Vibration works screws and shaft collars loose over repeated matches — a 3-minute inspection prevents match failures that cost the entire match',
        'To comply with FTC robot weight limits before each round',
        'So the drive coach can practice the repair procedure',
      ],
      correctIndex: 1,
      explanation:
        'FTC competition involves heavy vibration, hard collisions, and repeated high-load cycles. ' +
        'Hardware that was tight at the morning inspection can be loose by the third match. ' +
        'A pre-match inspection with a hex driver takes 3 minutes and prevents the most ' +
        'common mechanical failures — loose chassis bolts, slipped shaft collars, and stripped screws.',
    },
    {
      question: 'A shaft collar slips during a match. What is the immediate effect?',
      choices: [
        'The motor overheats because it loses its load',
        'The shaft slides axially, disconnecting the wheel or sprocket from the drivetrain on that side',
        'The gear ratio changes, causing the robot to drive faster on one side',
        'The REV Hub trips a breaker and shuts down all motors',
      ],
      correctIndex: 1,
      explanation:
        'A shaft collar holds a wheel, sprocket, or gear at a fixed axial position on the shaft. ' +
        'When it slips, the shaft slides through the bore and the mechanism disconnects — ' +
        'the motor spins the shaft freely but nothing moves. On a drivetrain, this disables ' +
        'one side completely, making the robot spin in circles for the rest of the match.',
    },
    {
      question: 'Your chain skips under hard acceleration. What does this indicate?',
      choices: [
        'The chain is the wrong link pitch for the sprocket',
        'Chain tension is too loose — the chain lifts off the sprocket teeth under high torque and re-engages with a clunk',
        'The motor power setting is too high for the gear ratio',
        'The sprocket is too large for the available motor torque',
      ],
      correctIndex: 1,
      explanation:
        'A correctly tensioned chain maintains contact with the sprocket teeth under all load ' +
        'conditions. When tension is too loose, acceleration torque forces the chain to lift ' +
        'off the teeth. The chain then skips forward and re-seats with the characteristic ' +
        'clunk. The fix is to add a tensioner or adjust the driven sprocket position until ' +
        'the chain has approximately 3 mm of slack at midspan.',
    },
    {
      question: 'Which maintenance task should be performed before every match?',
      choices: [
        'Replace the chain with a fresh one to prevent stretch failures',
        'Recalibrate all motor encoders to account for match vibration',
        'Torque-check all structural and drivetrain hardware with a hex driver',
        'Swap the battery to maximum charge regardless of current level',
      ],
      correctIndex: 2,
      explanation:
        'A hardware torque check with a hex driver takes 3–5 minutes and catches the most ' +
        'common failures before they happen. Chain replacement is only needed when the chain ' +
        'is visibly stretched or worn. Encoder recalibration is not typically required between ' +
        'matches unless the robot hit a field element hard enough to move the sensor. ' +
        'Battery swaps should happen when the charge level is low, not as a routine step.',
    },
    {
      question: 'Why is preventive maintenance more effective than reactive repair?',
      choices: [
        'Reactive repair is faster because you know exactly what broke',
        'Preventive maintenance catches problems during inspection when the cost is minutes; reactive repair addresses failures during a match when the cost is the entire match',
        'FTC rules require preventive maintenance logs and penalize teams that skip them',
        'Preventive maintenance uses fewer spare parts than reactive repair over a season',
      ],
      correctIndex: 1,
      explanation:
        'The key difference is when the problem is found. A loose shaft collar found during ' +
        'inspection costs 2 minutes to fix. The same loose collar found mid-match costs the ' +
        'entire match — typically 30–60 points. Over a 10-match qualification day, a team ' +
        'that completes pre-match inspections consistently outperforms a team with the same ' +
        'robot that skips them, simply because they never lose a match to a preventable failure.',
    },
  ],
};
