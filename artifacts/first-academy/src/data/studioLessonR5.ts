import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-044 — "FTC Team Roles & The Engineering Process" (R5) ───────────────
// Rookie Academy lesson 5 — team roles, the engineering design cycle,
// and collaboration under competition conditions.
// 100 XP · Team Player badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_R5: StudioLesson = {
  missionId:  'MSN-044',
  title:      'FTC Team Roles & The Engineering Process',
  subtitle:
    'Successful FTC teams rely on collaboration, communication, and continuous improvement — ' +
    'not one person doing everything.',
  xp:            100,
  badge:         'team-player',
  badgeEmoji:    '🤝',
  badgeLabel:    'Team Player',
  passThreshold: 4,

  completionMessage:
    'Great teamwork, Rookie! You understand how FTC teams divide responsibilities, ' +
    'how the engineering design process guides a robot from idea to competition, ' +
    'and how collaboration under pressure keeps a team moving forward. ' +
    'No single person can build, program, drive, and document a competition robot alone — ' +
    'the best teams combine every role and improve together throughout the season.',

  exercises: [

    // ── 1. Fill-Blanks — Meet the Team ───────────────────────────────────────
    {
      id:    'r5-ex-1',
      title: 'Activity 1 — Meet the Team',
      kind:  'fill-blanks',
      description:
        'FTC teams work best when every member knows their role. ' +
        'For each team role below, identify the best description of their main responsibility.',
      codeTemplate:
`// ── FTC TEAM ROSTER ───────────────────────────────────────────────────────
//    Who does what — and why every role matters.

// ── Role 1: Team Captain ─────────────────────────────────────────────────
//   Primary responsibility:
//   %%BLANK_captain%%

// ── Role 2: Programmer ───────────────────────────────────────────────────
//   Primary responsibility:
//   %%BLANK_programmer%%

// ── Role 3: Mechanical Engineer ──────────────────────────────────────────
//   Primary responsibility:
//   %%BLANK_mechanical%%

// ── Role 4: Driver ───────────────────────────────────────────────────────
//   Primary responsibility:
//   %%BLANK_driver%%

// ── Role 5: Notebook/Documentation Lead ──────────────────────────────────
//   Primary responsibility:
//   %%BLANK_notebook%%`,
      blanks: {
        captain: {
          options: [
            'Coordinate the team — set goals, manage the schedule, keep communication clear between all sub-teams, and make sure everyone knows what needs to be done before the next practice or competition',
            'Write all the robot\'s code — the Team Captain is responsible for the autonomous program and TeleOp OpMode because they have the most experience with the FTC SDK and can write code faster than other members',
            'Operate the robot during matches — the Team Captain drives the robot because they have the best understanding of the overall strategy and can make real-time decisions on the field',
          ],
          correct:
            'Coordinate the team — set goals, manage the schedule, keep communication clear between all sub-teams, and make sure everyone knows what needs to be done before the next practice or competition',
        },
        programmer: {
          options: [
            'Write and maintain the robot\'s code — this includes the autonomous OpMode that runs without a driver at the start of each match and the TeleOp OpMode that responds to gamepad input during driver-controlled play',
            'Design and build the robot\'s mechanical systems — the Programmer uses CAD software to design parts and then builds them using the FTC kit components, which is why programming and mechanical work are combined into this single role',
            'Document the team\'s design decisions — the Programmer records each code change in the engineering notebook so judges can see how the software evolved throughout the season',
          ],
          correct:
            'Write and maintain the robot\'s code — this includes the autonomous OpMode that runs without a driver at the start of each match and the TeleOp OpMode that responds to gamepad input during driver-controlled play',
        },
        mechanical: {
          options: [
            'Design, build, and repair the robot\'s physical structure — this includes the chassis, drivetrain, arm mechanisms, and any game-specific mechanisms such as intakes, lifters, or claws',
            'Write the code that controls the robot\'s motors and servos — the Mechanical Engineer programs each actuator because they understand how each mechanism is built and what movement range it needs',
            'Drive the robot during matches — the Mechanical Engineer drives because they built the mechanisms and know exactly how each one behaves under competition conditions',
          ],
          correct:
            'Design, build, and repair the robot\'s physical structure — this includes the chassis, drivetrain, arm mechanisms, and any game-specific mechanisms such as intakes, lifters, or claws',
        },
        driver: {
          options: [
            'Operate the robot during matches — the Driver uses the gamepad to control the robot during TeleOp, executes the team\'s game strategy, and communicates with the drive coach to make real-time decisions on the field',
            'Write the TeleOp OpMode — the Driver writes the code that maps gamepad buttons to robot actions because they know exactly which controls feel most natural during competition',
            'Inspect the robot before every match — the Driver is responsible for running the full pre-match electrical and mechanical checklist because they are the person most familiar with how the robot behaves on the field',
          ],
          correct:
            'Operate the robot during matches — the Driver uses the gamepad to control the robot during TeleOp, executes the team\'s game strategy, and communicates with the drive coach to make real-time decisions on the field',
        },
        notebook: {
          options: [
            'Record the team\'s engineering journey — document design decisions, build iterations, test results, and team reflections in the engineering notebook so judges can evaluate the team\'s design process throughout the season',
            'Manage the team\'s social media accounts — the Notebook Lead posts updates about the team\'s progress online to build community support and attract sponsors for the next season',
            'Write the team\'s code comments — the Notebook Lead adds explanatory comments to every function in the robot\'s OpMode so that team members who did not write the code can understand it during a pit repair',
          ],
          correct:
            'Record the team\'s engineering journey — document design decisions, build iterations, test results, and team reflections in the engineering notebook so judges can evaluate the team\'s design process throughout the season',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Team Captain: goals, schedule, communication. ' +
        'Programmer: autonomous + TeleOp code. ' +
        'Mechanical Engineer: build and repair the physical robot. ' +
        'Driver: operates the robot during matches. ' +
        'Notebook Lead: documents the team\'s engineering process for judges.',
      explanation:
        'Every FTC role directly supports the robot\'s performance on the field:\n\n' +
        '**Team Captain**: without coordination, sub-teams work in isolation and miss deadlines. ' +
        'The Captain keeps everyone aligned on the same goal.\n\n' +
        '**Programmer**: the autonomous period can score points before a driver touches the gamepad — ' +
        'good autonomous code can decide a close match.\n\n' +
        '**Mechanical Engineer**: a mechanism that breaks during a match cannot score. ' +
        'Mechanical reliability is as important as design creativity.\n\n' +
        '**Driver**: knowing the robot\'s exact capabilities and limits — and making quick decisions under pressure — ' +
        'is a trained skill. The best drivers practice as much as the programmers code.\n\n' +
        '**Notebook Lead**: judges award points based on the engineering notebook. ' +
        'A strong notebook can earn awards that advance a team to state even with a mid-ranked robot.\n\n' +
        '🤝 Team Principle: no single person can do all of this well. Great teams distribute ownership.',
    },

    // ── 2. Variable-Match — Match the Role ───────────────────────────────────
    {
      id:    'r5-ex-2',
      title: 'Activity 2 — Match the Role',
      kind:  'variable-match',
      description:
        'Real FTC tasks happen every practice and every competition day. ' +
        'Match each task to the team role most responsible for completing it.',
      variableMatch: {
        pairs: [
          { varId: 'vm-code',      varName: '💻 Write the autonomous OpMode',                  valueId: 'val-code'      },
          { varId: 'vm-gearbox',   varName: '🔧 Repair a stripped gearbox before a match',      valueId: 'val-gearbox'   },
          { varId: 'vm-notebook',  varName: '📓 Document a design change in the notebook',      valueId: 'val-notebook'  },
          { varId: 'vm-drive',     varName: '🎮 Operate the robot during TeleOp',               valueId: 'val-drive'     },
          { varId: 'vm-captain',   varName: '📋 Set the agenda for the Saturday build session', valueId: 'val-captain'   },
        ],
        values: [
          {
            id: 'val-code',
            display:
              'Programmer — writing autonomous code requires understanding the FTC SDK, hardware map declarations, and sensor-based decision logic; the Programmer owns all OpMode files and is responsible for testing each change before competition',
          },
          {
            id: 'val-gearbox',
            display:
              'Mechanical Engineer — repairing a stripped gearbox is a mechanical task requiring knowledge of drivetrain components, correct replacement procedures, and post-repair testing; the Mechanical Engineer owns all physical robot systems',
          },
          {
            id: 'val-notebook',
            display:
              'Notebook/Documentation Lead — the engineering notebook is the primary judging document; the Documentation Lead records design rationale, iterations, and test results so judges can follow the team\'s engineering process throughout the season',
          },
          {
            id: 'val-drive',
            display:
              'Driver — TeleOp is the driver-controlled period of a match; the Driver operates the robot using the gamepad, executes the team\'s field strategy, and communicates with the drive coach to respond to changing match conditions',
          },
          {
            id: 'val-captain',
            display:
              'Team Captain — setting the agenda ensures every build session has clear goals; the Captain coordinates what each sub-team works on, tracks progress toward competition deadlines, and adjusts priorities when unexpected problems arise',
          },
        ],
      },
      hint:
        'Autonomous code → Programmer. ' +
        'Gearbox repair → Mechanical Engineer. ' +
        'Notebook entry → Documentation Lead. ' +
        'TeleOp operation → Driver. ' +
        'Build session agenda → Team Captain.',
      explanation:
        'In practice, FTC team members often help each other across roles — ' +
        'but having a primary owner for each task prevents things from falling through the cracks:\n\n' +
        '**Programmer** owns all code. When something breaks in software, there is one person who knows the codebase.\n\n' +
        '**Mechanical Engineer** owns all hardware. When something breaks on the robot, there is one person who knows how it was built.\n\n' +
        '**Documentation Lead** owns the notebook. Judges expect consistent documentation — ' +
        'a notebook written by five different people in five different styles is harder to follow.\n\n' +
        '**Driver** owns match operation. Practice builds muscle memory that cannot be replaced by a substitution on competition day.\n\n' +
        '**Team Captain** owns coordination. Without an agenda, build sessions lose hours to confusion about priorities.\n\n' +
        '🤝 Role Principle: own your area, support every other area.',
    },

    // ── 3. Drag-Blocks — Engineering Design Process ──────────────────────────
    {
      id:    'r5-ex-3',
      title: 'Activity 3 — Engineering Design Process',
      kind:  'drag-blocks',
      description:
        'FTC robots are not built in a single session — they improve through a repeating cycle. ' +
        'Arrange the seven steps of the engineering design process in the correct order.',
      blocks: [
        { id: 'problem',    label: 'Identify the Problem', code: 'Step: Identify the Problem — understand exactly what the robot needs to do to score points and what obstacles it must overcome in this season\'s game' },
        { id: 'brainstorm', label: 'Brainstorm Ideas',     code: 'Step: Brainstorm Ideas — generate multiple possible solutions as a team without immediately judging any of them; quantity before quality' },
        { id: 'design',     label: 'Design',               code: 'Step: Design — choose the best idea and plan it in detail: sketch the mechanism, select components, and decide how it will be built before any parts are cut' },
        { id: 'build',      label: 'Build',                code: 'Step: Build — construct the mechanism according to the design, being careful to document any changes made during assembly that differ from the original plan' },
        { id: 'test',       label: 'Test',                 code: 'Step: Test — run the robot through realistic scenarios and measure performance against the original goal; record all results in the engineering notebook' },
        { id: 'improve',    label: 'Improve',              code: 'Step: Improve — use the test results to identify what to change; return to the Design or Build step and iterate until performance meets the goal' },
        { id: 'compete',    label: 'Compete',              code: 'Step: Compete — bring the robot to a tournament and apply everything learned; use match results to start the cycle again for the next event' },
      ],
      solution: ['problem', 'brainstorm', 'design', 'build', 'test', 'improve', 'compete'],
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
        'Start with understanding the problem — you cannot design a solution without a clear goal. ' +
        'Brainstorm before committing to a design. ' +
        'Design before building. ' +
        'Test after building. ' +
        'Improve based on test results. ' +
        'Compete — then restart the cycle.',
      explanation:
        'The engineering design process is a cycle, not a one-time path:\n\n' +
        '**Identify the Problem first**: teams that skip this step often build solutions for the wrong goal. ' +
        'Read the game manual carefully — the problem is always defined by the game rules.\n\n' +
        '**Brainstorm before designing**: selecting the first idea that comes to mind rarely produces the best mechanism. ' +
        'Teams that brainstorm multiple options and compare them make better design decisions.\n\n' +
        '**Design before building**: cutting parts before planning leads to wasted material and misaligned mechanisms. ' +
        'Even a rough sketch is faster than rebuilding from scratch.\n\n' +
        '**Test with real game pieces**: testing on the pit table without game elements produces misleading results. ' +
        'Always test under conditions as close to competition as possible.\n\n' +
        '**Improve and repeat**: the Improve step leads back to Design or Build — this is what makes the cycle powerful. ' +
        'Elite FTC teams iterate their robots 10–20 times across a season.\n\n' +
        '**Compete and learn**: match results reveal problems that practice cannot. ' +
        'Every competition is the start of the next design cycle.\n\n' +
        '🤝 Season Principle: the team that improves fastest — not the team with the best first design — wins at championships.',
    },

    // ── 4. Fill-Blanks — Teamwork Challenge ──────────────────────────────────
    {
      id:    'r5-ex-4',
      title: 'Activity 4 — Teamwork Challenge',
      kind:  'fill-blanks',
      description:
        'Competition day creates problems that require team members to work together. ' +
        'For each situation below, identify which team members should collaborate to solve it — and what each should do.',
      codeTemplate:
`// ── COMPETITION DAY — TEAMWORK SITUATIONS ────────────────────────────────
//    Three problems. Who works together? What does each person do?

// ── Situation 1: Robot Breaks Before a Match ──────────────────────────────
//   10 minutes before your qualification match, the arm mechanism stops
//   responding. The Driver can move the drivetrain but the arm is dead.
//   Best team response: %%BLANK_break%%

// ── Situation 2: Autonomous Program Won't Run ─────────────────────────────
//   At the start of the match, the robot sits still during autonomous.
//   No error shows on the Driver Station. The mechanism worked in warm-up.
//   Best team response: %%BLANK_auto%%

// ── Situation 3: Battery Dies During Inspection ────────────────────────────
//   While the field inspector checks your robot, the battery drops to 11.8V.
//   The robot is powering on but driving sluggishly. Match starts in 8 minutes.
//   Best team response: %%BLANK_battery%%`,
      blanks: {
        break: {
          options: [
            'Mechanical Engineer + Programmer working in parallel — the Mechanical Engineer inspects the arm for loose connectors, a stripped gear, or a disconnected motor cable while the Programmer checks the hardware map and OpMode initialization for a software-side arm failure; the Team Captain coordinates to make sure both sub-teams communicate their findings before making any changes',
            'The entire team stops other activities and works on the arm together — more hands means faster repair; every team member who is not the Driver or Drive Coach should converge on the robot and begin disassembling and inspecting every component of the arm system simultaneously',
            'The Driver communicates to the scorekeeper that the robot needs a timeout — FTC rules allow one hardware timeout per team per day; using the timeout gives the Mechanical Engineer the full 5-minute window needed to diagnose and repair the arm safely',
          ],
          correct:
            'Mechanical Engineer + Programmer working in parallel — the Mechanical Engineer inspects the arm for loose connectors, a stripped gear, or a disconnected motor cable while the Programmer checks the hardware map and OpMode initialization for a software-side arm failure; the Team Captain coordinates to make sure both sub-teams communicate their findings before making any changes',
        },
        auto: {
          options: [
            'Programmer checks the selected OpMode and hardware map immediately — the most common cause of a robot sitting still in autonomous is an incorrect OpMode selection on the Driver Station, a sensor initialization failure, or an exception at the start of the autonomous method; the Programmer reviews these first while the Mechanical Engineer verifies all physical connections are secure',
            'The Driver replays the match — if autonomous fails, the Driver should focus 100% of effort on TeleOp scoring to recover the lost points; autonomous failures are a software issue and cannot be addressed during a match',
            'The entire team inspects the robot physically — autonomous failures are always caused by a disconnected cable or sensor; every team member should check all physical connections on the robot while the Driver restarts the Driver Station app',
          ],
          correct:
            'Programmer checks the selected OpMode and hardware map immediately — the most common cause of a robot sitting still in autonomous is an incorrect OpMode selection on the Driver Station, a sensor initialization failure, or an exception at the start of the autonomous method; the Programmer reviews these first while the Mechanical Engineer verifies all physical connections are secure',
        },
        battery: {
          options: [
            'Any team member with battery access swaps to a charged spare — battery management is a shared team responsibility and 8 minutes is enough time to swap, reseat the XT30 connector, and confirm the voltage before field entry; the Team Captain should confirm the spare is fully charged (≥ 12.5V) before the swap begins',
            'The Driver competes with the low battery — 11.8V is above the Control Hub\'s minimum operating voltage of 9V; the robot will function normally and the 0.7V difference from a charged battery will not affect match performance in a meaningful way',
            'The Electrical Engineer replaces the battery management system — a battery that drops to 11.8V under light load has reached the end of its service life; the team should install a new battery holder and management circuit before the robot enters the field',
          ],
          correct:
            'Any team member with battery access swaps to a charged spare — battery management is a shared team responsibility and 8 minutes is enough time to swap, reseat the XT30 connector, and confirm the voltage before field entry; the Team Captain should confirm the spare is fully charged (≥ 12.5V) before the swap begins',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 500 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 500 },
      ],
      hint:
        'Broken arm before match → Mechanical + Programmer in parallel; Captain coordinates. ' +
        'Autonomous won\'t run → Programmer checks OpMode/hardware map first. ' +
        'Low battery → any team member swaps to charged spare immediately.',
      explanation:
        'Competition problems are solved faster when the right people work together — ' +
        'and when every team member knows their lane:\n\n' +
        '**Broken arm**: a physical problem and a software problem can look identical from the Driver Station. ' +
        'Running both diagnoses in parallel cuts the response time in half. ' +
        'The Team Captain\'s job is to prevent both sub-teams from stepping on each other.\n\n' +
        '**Autonomous failure**: the Programmer reviews the software side first because software issues — ' +
        'wrong OpMode, sensor init failure, code exception — are the most common cause of a robot sitting still. ' +
        'Physical inspection runs in parallel, not first.\n\n' +
        '**Low battery**: battery swaps are fast, shared, and always correct when voltage is below the performance threshold. ' +
        '8 minutes is enough. A robot that competes on a low battery loses motor torque from the first second of autonomous.\n\n' +
        '🤝 Competition Rule: in the pit, everyone owns the problem — even if only one person does the repair.',
    },

    // ── 5. Read-Only — Mission Challenge ─────────────────────────────────────
    {
      id:    'r5-ex-5',
      title: '⭐ Mission Challenge — One Week to Competition',
      kind:  'read-only',
      description:
        'You have completed all four activities. Now apply everything in the Mission Challenge. ' +
        'Your team has one week before its first competition. ' +
        'Review the task list and assign each task to the right team member.',
      code:
`// ── COMPETITION COUNTDOWN — TASK ASSIGNMENT ──────────────────────────────
//    Team: FIRST Spark · Time remaining: 7 days · First event: Regional

// ── Remaining Build Tasks ─────────────────────────────────────────────────
//   Claw mechanism not yet mounted to arm  →  Mechanical Engineer  🔧
//   Wire claw servo, run to Control Hub    →  Mechanical Engineer  🔧
//   Battery strap not yet installed        →  Mechanical Engineer  🔧

// ── Programming Tasks ─────────────────────────────────────────────────────
//   Autonomous: park routine not complete  →  Programmer           💻
//   TeleOp: claw button mapping missing   →  Programmer           💻
//   Hardware map: add claw servo port     →  Programmer           💻

// ── Driver Training ───────────────────────────────────────────────────────
//   5 driver practice sessions this week  →  Driver               🎮
//   Strategy review with drive coach      →  Driver + Captain     🎮

// ── Documentation ────────────────────────────────────────────────────────
//   Document claw design decisions        →  Notebook Lead        📓
//   Record test session results           →  Notebook Lead        📓
//   Complete outreach section             →  Notebook Lead        📓

// ── Team Coordination ────────────────────────────────────────────────────
//   Schedule all practice sessions        →  Team Captain         📋
//   Confirm travel and pit assignments    →  Team Captain         📋
//   Run pre-competition robot inspection  →  Full Team            ✅

// ── Team Readiness Score ──────────────────────────────────────────────────
//   Build completion:      ██████████░░  83%  (claw installation remaining)
//   Programming:           ████████░░░░  67%  (autonomous + claw mapping)
//   Driver preparedness:   ████████████  100% (practice sessions scheduled)
//   Documentation:         ██████░░░░░░  50%  (3 notebook sections remaining)
//   Team coordination:     ████████████  100% (sessions and travel confirmed)
//
//   Overall Readiness:     82% — ON TRACK for first competition 🏁

// Press Continue to begin the Knowledge Check Quiz.`,
      highlightLines: [24],
    },

  ],

  // ── Knowledge Check Quiz — 5 Questions ────────────────────────────────────
  quiz: [
    {
      question:
        'Which FTC team role is primarily responsible for writing and maintaining the robot\'s autonomous and TeleOp code?',
      choices: [
        'Programmer — they write and test all OpMode files, including the autonomous routine that runs at the start of each match and the TeleOp routine that responds to gamepad input during driver-controlled play',
        'Team Captain — the Team Captain writes all critical code because they have the most experience and are responsible for every system on the robot',
        'Driver — the Driver writes the TeleOp OpMode because they know which controls feel most natural during competition and can map buttons to actions from their match experience',
        'Mechanical Engineer — the Mechanical Engineer writes the code that controls motors and servos because they built the mechanisms and know the exact range of motion each one requires',
      ],
      correctIndex: 0,
      explanation:
        'The Programmer owns all robot software — autonomous and TeleOp OpModes, hardware map configuration, and sensor integration. ' +
        'Other team members can contribute ideas and test results, but the Programmer is responsible for code quality and reliability. ' +
        'Autonomous code is especially important because it scores points before the Driver touches the gamepad.',
    },
    {
      question:
        'What is the correct first step in the engineering design process?',
      choices: [
        'Identify the Problem — you cannot design an effective solution without first understanding exactly what the robot needs to accomplish; the problem is defined by the game manual and the team\'s scoring strategy',
        'Brainstorm Ideas — generating as many ideas as possible before analyzing the problem leads to more creative solutions; the problem becomes clear as ideas are generated',
        'Build — starting construction immediately allows the team to discover what works through hands-on experimentation rather than spending time on planning that may not reflect reality',
        'Test — running physical tests on whatever components are available reveals the constraints of the design problem faster than any planning process',
      ],
      correctIndex: 0,
      explanation:
        'Identify the Problem is always first. A team that starts building without a clear goal may build a mechanism that is well-constructed but scores fewer points than a simpler design would. ' +
        'The game manual defines the problem. The team\'s scoring strategy refines it. ' +
        'Only after the problem is clearly stated can brainstorming produce solutions that actually address it.',
    },
    {
      question:
        'A robot arm stops responding 10 minutes before a qualification match. Which team members should work on the problem and what should each do?',
      choices: [
        'Mechanical Engineer and Programmer work in parallel — the Mechanical Engineer checks physical connections and hardware while the Programmer checks the hardware map and OpMode for software-side failures; working in parallel is faster than checking one system at a time',
        'The entire team works on the arm together — more people working on the same problem means faster diagnosis; everyone should inspect the arm mechanism simultaneously to find the issue before the match',
        'Only the Mechanical Engineer works on the arm — software cannot cause an arm to stop responding if it worked in the last practice session; physical inspection is always the correct first step',
        'Only the Programmer works on the arm — hardware problems are too complex to diagnose in 10 minutes; the Programmer should disable the arm in the OpMode and the team should compete without it',
      ],
      correctIndex: 0,
      explanation:
        'An arm that stops responding can have a physical cause (loose connector, stripped gear, disconnected cable) or a software cause (sensor init failure, wrong port in hardware map, code exception). ' +
        'Running both diagnoses in parallel is faster than checking one then the other. ' +
        'The Team Captain coordinates the two sub-teams so they do not interfere with each other. ' +
        'Having everyone work on the same problem simultaneously creates confusion and missed diagnoses.',
    },
    {
      question:
        'Why does the engineering design process repeat as a cycle rather than ending after a robot is built?',
      choices: [
        'Because test results always reveal improvements — no first build is perfect; every competition match shows the team what the robot cannot yet do, and the Improve step leads back to Design or Build to make the robot better for the next event',
        'Because FTC rules require teams to submit a new robot design before each tournament — the game manual changes for every event, which forces teams to rebuild their robots from scratch each time',
        'Because team members forget how the robot was built between sessions — repeating the cycle refreshes everyone\'s understanding of the current design before adding new mechanisms',
        'Because the first robot built by any FTC team always fails inspection — the cycle exists to give teams multiple chances to pass the official inspection before their first match',
      ],
      correctIndex: 0,
      explanation:
        'The engineering design process is iterative by design. ' +
        'A robot built in September is rarely the same robot competing at championships in February. ' +
        'Test results reveal scoring gaps, match footage shows strategic opportunities, and field experience uncovers reliability problems that practice could not predict. ' +
        'Elite FTC teams iterate their robots 10–20 times across a season. ' +
        'Each cycle makes the robot faster, more reliable, and better suited to the specific demands of the game.',
    },
    {
      question:
        'Which statement best describes how successful FTC teams work together?',
      choices: [
        'Every team member owns a specific area of responsibility, communicates progress and problems to the team, and supports other roles when their own work is complete — collaboration combined with clear ownership is more effective than one person doing everything',
        'The most experienced programmer takes over all technical decisions because software is the most important factor in FTC competition — mechanical and documentation work can be distributed to whoever has free time',
        'The Team Captain makes all decisions independently and assigns tasks to team members — clear top-down leadership without collaborative input is the fastest way to complete a robot build on a tight season schedule',
        'Team members work independently on their own areas without sharing progress — avoiding meetings keeps everyone focused and produces the most output per practice session',
      ],
      correctIndex: 0,
      explanation:
        'The best FTC teams combine two things: clear ownership (each person knows what they are responsible for) and active collaboration (everyone shares information and helps when needed). ' +
        'Clear ownership prevents things from falling through the cracks — if everyone owns everything, nothing gets done. ' +
        'Active collaboration prevents silos — a programmer who never talks to the mechanical team writes code that does not match the physical robot. ' +
        'Communication, coordination, and mutual support across all roles is what makes the difference between a robot that works in the lab and one that performs under competition pressure.',
    },
  ],
};
