import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-046 — "Introduction to CAD & Design Thinking" (C1) ──────────────────
// CAD Academy lesson 1 — what CAD is, why FTC teams use it,
// the Engineering Design Process, trade-offs, and design reviews.
// 100 XP · CAD Explorer badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_C1: StudioLesson = {
  missionId:  'MSN-046',
  title:      'Introduction to CAD & Design Thinking',
  subtitle:
    'Great robots start on paper — or on a screen. ' +
    'Before cutting a single piece of metal, the best FTC teams plan, model, and review every system in CAD.',
  xp:            100,
  badge:         'cad-explorer',
  badgeEmoji:    '📐',
  badgeLabel:    'CAD Explorer',
  passThreshold: 4,

  completionMessage:
    'Excellent design thinking, Engineer! You now understand what CAD is and why the top FTC teams ' +
    'spend time planning before building. You can walk through the Engineering Design Process, ' +
    'recognize that engineering trade-offs rarely have one perfect answer, and evaluate a design ' +
    'using a structured review. These skills will guide every robot you design throughout CAD Academy ' +
    'and beyond — because the best builds always begin with the best plans.',

  exercises: [

    // ── 1. Fill-Blanks — Why Use CAD? ────────────────────────────────────────
    {
      id:    'c1-ex-1',
      title: 'Activity 1 — Why Use CAD?',
      kind:  'fill-blanks',
      description:
        'Two FTC teams receive the same game challenge on kickoff day. ' +
        'Team A grabs tools immediately. Team B opens CAD software first. ' +
        'Complete the statements below to see what designing first actually gains.',
      codeTemplate:
`// ── TEAM COMPARISON: Build First vs Design First ─────────────────────────────
//    FTC Season begins. The game is released. What happens next?

// ── Team A: Build First ───────────────────────────────────────────────────────
//    "Let's start building — we'll figure it out as we go."
//
//    Week 3 status:
//      ✗ Drivetrain frame doesn't clear the field barrier (wrong dimensions)
//      ✗ Robot exceeds the 42 lb weight limit — must rebuild
//      ✗ Team disagrees on which arm design to use
//      ✗ Only 2 weeks left for programming and driver practice

// ── Team B: Design First ──────────────────────────────────────────────────────
//    "Let's model the robot in CAD before cutting any metal."
//
//    Before purchasing a single part, Team B can:
//
//    1. %%BLANK_catch%%
//
//    2. %%BLANK_compare%%
//
//    3. %%BLANK_share%%
//
//    Week 3 status:
//      ✓ CAD model reviewed — arm clears field barrier with 15mm margin
//      ✓ Virtual weight check: 38.6 lb (within limit)
//      ✓ Entire team has reviewed and approved the design
//      ✓ Build begins on a verified, agreed-upon design`,
      blanks: {
        catch: {
          options: [
            'Catch design problems early — measure clearances, check weight limits, and verify part fitment on screen before any material is cut or drilled',
            'Guarantee the robot will win the competition — CAD software includes FTC game simulation that predicts match scores based on the robot\'s modeled dimensions and motor specifications',
            'Replace the Engineering Notebook — a complete CAD model satisfies all FTC judging documentation requirements so the team doesn\'t need to maintain a separate notebook',
          ],
          correct:
            'Catch design problems early — measure clearances, check weight limits, and verify part fitment on screen before any material is cut or drilled',
        },
        compare: {
          options: [
            'Compare multiple design concepts side-by-side on screen — the team can model three different arm designs and choose the best one before committing to any build',
            'Automatically order the optimal parts — CAD software integrates with FTC supplier catalogs and places orders for the exact components the model requires, eliminating purchasing errors',
            'Skip the prototyping phase entirely — a verified CAD model means the first physical build will always be perfect, removing the need to test or iterate after the initial assembly',
          ],
          correct:
            'Compare multiple design concepts side-by-side on screen — the team can model three different arm designs and choose the best one before committing to any build',
        },
        share: {
          options: [
            'Share the design with every team member so builders, programmers, and the drive coach all understand how the robot will work before a single part is ordered',
            'Share the design file with FTC officials for pre-approval — submitting a CAD model to the inspectors before kickoff allows teams to reserve their desired weight and size allocation',
            'Automatically generate the robot\'s autonomous code — CAD software maps the physical model to Java OpMode functions, so programmers receive working code the moment the design is finalized',
          ],
          correct:
            'Share the design with every team member so builders, programmers, and the drive coach all understand how the robot will work before a single part is ordered',
        },
      },
      hint:
        'Think about what you can do in software that saves physical time and materials. ' +
        'CAD helps you find problems, evaluate options, and communicate — all before touching any tools.',
      explanation:
        '**Finding problems early** is CAD\'s highest value. Fixing a dimension error in software takes minutes; ' +
        'fixing it after cutting metal can cost days and significant material expense.\n\n' +
        '**Comparing concepts** is only practical in CAD. Physically prototyping three different arm designs ' +
        'takes weeks — modeling them takes hours. Teams that compare concepts build the best version first.\n\n' +
        '**Sharing the design** keeps the team aligned. When every member can view the 3D model, ' +
        'builders construct what was designed, programmers know joint ranges and sensor positions, ' +
        'and the drive coach understands what the robot can and cannot do.\n\n' +
        '🔑 FTC Insight: Experienced FTC teams spend 30–40% of their build season in CAD before manufacturing ' +
        'any parts. The investment in planning consistently produces more reliable, capable robots.',
    },

    // ── 2. Drag-Blocks — Engineering Design Process ───────────────────────────
    {
      id:    'c1-ex-2',
      title: 'Activity 2 — Engineering Design Process',
      kind:  'drag-blocks',
      description:
        'Engineering is a structured, repeatable process — not random trial and error. ' +
        'Arrange the seven steps of the Engineering Design Process in the correct order. ' +
        'Two extra blocks are decoys — they are real engineering activities, but they are not ' +
        'part of the core seven-step cycle.',
      blocks: [
        {
          id:    'edp-identify',
          code:  '// ① Identify the Problem\n// Define what the robot must accomplish.\n// What game elements must it score?',
          label: 'Identify',
        },
        {
          id:    'edp-research',
          code:  '// ② Research\n// Study past robots, FTC game rules,\n// and available REV kit components.',
          label: 'Research',
        },
        {
          id:    'edp-brainstorm',
          code:  '// ③ Brainstorm\n// Generate multiple design ideas.\n// No concept is wrong at this stage.',
          label: 'Brainstorm',
        },
        {
          id:    'edp-design',
          code:  '// ④ Design\n// Select the best idea and model\n// it in detail using CAD software.',
          label: 'Design',
        },
        {
          id:    'edp-prototype',
          code:  '// ⑤ Prototype\n// Build a physical version to test\n// whether the concept works in reality.',
          label: 'Prototype',
        },
        {
          id:    'edp-test',
          code:  '// ⑥ Test\n// Evaluate the prototype against\n// the actual FTC game requirements.',
          label: 'Test',
        },
        {
          id:    'edp-improve',
          code:  '// ⑦ Improve\n// Refine based on test results,\n// then repeat the cycle as needed.',
          label: 'Improve',
        },
        // Decoys
        {
          id:    'edp-present',
          code:  '// Present to Judges\n// Show the engineering notebook\n// to the FTC judging panel.',
          label: 'Present',
        },
        {
          id:    'edp-manufacture',
          code:  '// Mass Manufacture\n// Produce identical parts in large\n// quantities using CNC equipment.',
          label: 'Manufacture',
        },
      ],
      solution: [
        'edp-identify',
        'edp-research',
        'edp-brainstorm',
        'edp-design',
        'edp-prototype',
        'edp-test',
        'edp-improve',
      ],
      hint:
        'The process flows from understanding the problem → gathering information → generating ideas → ' +
        'refining one idea → building it → evaluating it → improving it. ' +
        'The two decoy blocks (Present, Manufacture) happen in engineering, but outside the core design cycle.',
      explanation:
        '**Identify → Research → Brainstorm → Design → Prototype → Test → Improve**\n\n' +
        'This is the Engineering Design Process. It is intentionally cyclic — after **Improve**, ' +
        'engineers often return to **Design** or even **Brainstorm** with new insights from testing.\n\n' +
        '**Why it matters for FTC**: Teams that follow this process build more reliable robots. ' +
        'Those that skip Brainstorm build the first idea instead of the best idea. ' +
        'Those that skip Test only discover problems on the competition field.\n\n' +
        '🔁 **Iterative principle**: No design is perfect on the first cycle. ' +
        'FTC champions often complete 4–6 full design cycles on a single subsystem before competition.',
    },

    // ── 3. Fill-Blanks — Engineering Trade-offs ───────────────────────────────
    {
      id:    'c1-ex-3',
      title: 'Activity 3 — Engineering Trade-offs',
      kind:  'fill-blanks',
      description:
        'Engineering rarely has one perfect answer. Every design decision involves trade-offs — ' +
        'advantages gained in one area often come at a cost in another. ' +
        'For each FTC scenario, choose the better design decision and understand why.',
      codeTemplate:
`// ── FTC ENGINEERING TRADE-OFF DECISIONS ──────────────────────────────────────
//    Review each scenario. Choose the better design decision.
//    Hint: there is no universally correct material or mechanism — context decides.

// ── Scenario 1: Drivetrain Frame Material ────────────────────────────────────
//    Option A: 1" aluminum extrusion — lightweight, easy to cut, within weight limit
//    Option B: 1" steel tubing — very rigid, but adds 420g (puts robot over 42 lb limit)
//    Better choice:
//    %%BLANK_frame%%

// ── Scenario 2: First-Competition Claw Design ────────────────────────────────
//    Option A: Simple 2-bar claw — 6 parts total, fast to build and repair
//    Option B: Complex 4-bar parallel linkage — better reach and geometry,
//              but 22 parts, each a potential failure point
//    For your team's first competition robot:
//    %%BLANK_claw%%

// ── Scenario 3: Drive Speed vs Pushing Power ─────────────────────────────────
//    This season's game: robots score by quickly cycling game elements.
//    Defense (pushing other robots) is rarely useful in this game.
//    High gear ratio = 5.0 m/s top speed · Low gear ratio = 2.5 m/s, high torque
//    Better choice for this game:
//    %%BLANK_speed%%

// ── Scenario 4: Control Hub Mounting Location ────────────────────────────────
//    Option A: Inside a protected frame pocket — shielded from impacts,
//              but cables are difficult to reach during pit stops
//    Option B: External side plate with a partial shield — fully accessible
//              for fast cable swaps and troubleshooting, moderate impact protection
//    Better choice for a competition robot:
//    %%BLANK_hub%%`,
      blanks: {
        frame: {
          options: [
            'Aluminum extrusion — a robot that exceeds the 42 lb weight limit cannot compete; choosing a material that keeps the robot legal is a non-negotiable constraint, not just a preference',
            'Steel tubing — rigidity is more important than weight for FTC robots; all robots exceed the weight limit and the inspectors allow a 10% tolerance at most regional events',
            'Either material is equally correct — frame material choice is a purely aesthetic decision in FTC because the REV kit motors are powerful enough to drive any weight robot effectively',
          ],
          correct:
            'Aluminum extrusion — a robot that exceeds the 42 lb weight limit cannot compete; choosing a material that keeps the robot legal is a non-negotiable constraint, not just a preference',
        },
        claw: {
          options: [
            'Simple 2-bar claw — for a first competition robot, reliability beats complexity; six parts have six failure points, while twenty-two parts have twenty-two; a working simple mechanism scores more than a broken complex one',
            'Complex 4-bar linkage — FTC judges give higher scores to teams with sophisticated mechanisms; a 22-part claw demonstrates more engineering effort and will always outscore a simpler design regardless of field performance',
            'Neither — claws are illegal in FTC; all end effectors must use suction cup or magnetic attachment systems as defined in the FTC game manual',
          ],
          correct:
            'Simple 2-bar claw — for a first competition robot, reliability beats complexity; six parts have six failure points, while twenty-two parts have twenty-two; a working simple mechanism scores more than a broken complex one',
        },
        speed: {
          options: [
            'High gear ratio (fast) — when the game rewards quick cycles, a fast robot completes more cycles per match and scores more points; optimize the drivetrain for the actual scoring strategy, not for general-purpose defense',
            'Low gear ratio (powerful) — a high-torque drivetrain is always the correct choice in FTC because field defense is permitted in every game and pushing power prevents opponents from blocking your scoring path',
            'Identical gear ratios on left and right sides — the most important drivetrain design criterion is equal torque distribution; speed and pushing power are secondary concerns in every FTC game',
          ],
          correct:
            'High gear ratio (fast) — when the game rewards quick cycles, a fast robot completes more cycles per match and scores more points; optimize the drivetrain for the actual scoring strategy, not for general-purpose defense',
        },
        hub: {
          options: [
            'External side plate with a partial shield — competition robots require fast repairs between matches; an accessible Control Hub lets a pit crew swap a cable in 30 seconds rather than 5 minutes; moderate impact protection is acceptable at this mounting location',
            'Inside a protected frame pocket — the Control Hub is the most expensive and critical component on the robot; it must be fully shielded from all impacts, and cable difficulty is acceptable because experienced technicians can access it with the right tools',
            'Roof-mounted on top of the robot — the highest mounting position gives the Control Hub the maximum clearance from field impacts and also improves Wi-Fi signal strength between the robot and the Driver Station',
          ],
          correct:
            'External side plate with a partial shield — competition robots require fast repairs between matches; an accessible Control Hub lets a pit crew swap a cable in 30 seconds rather than 5 minutes; moderate impact protection is acceptable at this mounting location',
        },
      },
      hint:
        'In FTC, reliability and rules compliance are always constraints, not preferences. ' +
        'Trade-off decisions depend on the specific game, the team\'s experience level, and competition context. ' +
        'The "right" choice for one season may be wrong for the next.',
      explanation:
        '**Frame material**: Weight limits are hard rules. A robot that fails inspection cannot compete. ' +
        'Aluminum extrusion is the correct choice because it satisfies both the constraint (legal weight) ' +
        'and the preference (lighter, faster robot).\n\n' +
        '**Claw complexity**: Reliability is the most important property of a competition mechanism. ' +
        'Teams that build simple, reliable mechanisms consistently outperform teams with complex, ' +
        'unreliable ones. Start simple — add complexity once the baseline works.\n\n' +
        '**Drive speed**: Always optimize for the actual game. Read the game manual carefully each season. ' +
        'If the game rewards fast cycles, build a fast robot. If it rewards power, gear for torque.\n\n' +
        '**Control Hub access**: Robots face real stress during competitions. Components fail, cables ' +
        'disconnect, and sensors need to be swapped. Design for maintainability — your pit crew ' +
        'will thank you during the five-minute break between qualification matches.\n\n' +
        '⚖️ Engineering principle: every trade-off decision requires context. There is no universal answer.',
    },

    // ── 4. Read-Only — Your First Design Review ───────────────────────────────
    {
      id:    'c1-ex-4',
      title: 'Activity 4 — Your First Design Review',
      kind:  'read-only',
      description:
        'Design reviews are a formal process where an engineering team evaluates a concept ' +
        'before committing to building it. Experienced FTC teams hold internal design reviews after ' +
        'the CAD model is complete. Review the robot concept below — then continue to the Mission Challenge.',
      code:
`// ── FTC ROBOT DESIGN REVIEW — FIRST SPARK TEAM ───────────────────────────────
//    Concept: Freight Frenzy Scout — Season Kickoff Design
//    Reviewer: Engineering Lead
//    Status: Pre-Build Review

// ── Robot Concept Summary ─────────────────────────────────────────────────────
//    Drivetrain:  4-wheel mecanum drive · 20:1 gearboxes · 312 RPM
//    Arm system:  Single-stage linear slide (0–450mm extension)
//    End effector: 2-bar servo claw (open/close via CR servo)
//    Sensors:     IMU (Control Hub built-in) · 1× color sensor (front)
//    Dimensions:  17" × 17" × 14" (fits inside 18" cube — legal ✓)
//    Est. weight: 38.2 lb (under 42 lb limit — legal ✓)

// ── Design Strengths ──────────────────────────────────────────────────────────
//    ✓ Mecanum drive enables strafing — flexible field positioning
//    ✓ Linear slide is simple, reliable, and easy to repair
//    ✓ 2-bar claw: only 6 parts, fast field repairs
//    ✓ All components within legal size and weight — no redesign required
//    ✓ Color sensor enables autonomous game piece detection

// ── Design Weaknesses ─────────────────────────────────────────────────────────
//    ✗ Single-stage slide limits reach to 450mm — misses high-goal scoring
//    ✗ No intake mechanism — driver must align claw manually (slow cycle time)
//    ✗ Control Hub mounted inside frame pocket — difficult cable access in pit
//    ✗ No backup battery connector — single point of failure for power system

// ── Recommended Improvements ─────────────────────────────────────────────────
//    Priority 1: Add a second slide stage to reach 750mm — enables high goal
//    Priority 2: Add passive intake ramp to reduce driver alignment time
//    Priority 3: Relocate Control Hub to external plate (see Activity 3 trade-off)
//    Priority 4: Wire a second XT30 connector as a backup power path

// ── Design Review Score ───────────────────────────────────────────────────────
//    Rules compliance:    ████████████  100%  (size and weight verified in CAD)
//    Mechanical design:   ████████░░░░   67%  (functional but limited reach)
//    Reliability:         ██████████░░   83%  (simple claw, one power concern)
//    Competition readiness:████████░░░░  67%  (needs high-goal capability)
//    Documentation:       ██████░░░░░░   50%  (CAD model only — needs drawings)
//
//    Overall Design Score: 73% — PROMISING CONCEPT, IMPROVEMENTS NEEDED
//
//    Action: Implement Priority 1 and 2 improvements, then hold a second review.
//    Timeline: 5 days to revised CAD model.

// Press Continue to begin the Mission Challenge.`,
      highlightLines: [29, 30, 31, 32],
    },

    // ── 5. Read-Only — Mission Challenge ─────────────────────────────────────
    {
      id:    'c1-ex-5',
      title: 'Mission Challenge — Design Readiness Score',
      kind:  'read-only',
      description:
        'Your team has just received this season\'s FTC game. Before build season begins, ' +
        'you must create a design plan. Review how your team should prioritize the first two weeks ' +
        'of the design process — then complete the Knowledge Check to earn your CAD Explorer badge.',
      code:
`// ── DESIGN PLAN: SEASON KICKOFF PROTOCOL ─────────────────────────────────────
//    Team: FIRST Spark · Season Start: Week 1
//    Goal: Complete design plan before any parts are ordered or fabricated

// ── Phase 1: Understand the Game (Days 1–2) ───────────────────────────────────
//    [ ✅ ] Read full FTC game manual — all team members
//    [ ✅ ] Watch field setup video — identify all scoring elements
//    [ ✅ ] List every scoring opportunity with point values
//    [ ✅ ] Identify robot constraints: size, weight, extension limits
//    [ ✅ ] Define must-have vs nice-to-have robot capabilities

// ── Phase 2: Brainstorm (Days 3–4) ───────────────────────────────────────────
//    [ ✅ ] Each sub-team generates 2+ design concepts independently
//    [ ✅ ] Hold a 60-minute brainstorm session — all concepts presented
//    [ ✅ ] Score each concept on: feasibility · time to build · game impact
//    [ ✅ ] Narrow to top 2 concepts for CAD modeling

// ── Phase 3: Sketch and Model (Days 5–8) ─────────────────────────────────────
//    [ ✅ ] Create hand sketches of both concepts with dimensions
//    [ ✅ ] Model top concept in CAD — check size and weight in software
//    [ ✅ ] Model second concept as backup — compare in design review
//    [ ⏳ ] Hold formal design review — select final concept

// ── Phase 4: Finalize and Build (Days 9–14) ──────────────────────────────────
//    [ ⏳ ] Incorporate design review feedback into final CAD model
//    [ ⏳ ] Generate part drawings and cut list
//    [ ⏳ ] Order any non-kit components
//    [ ⏳ ] Begin fabrication of drivetrain (first priority)

// ── Design Readiness Score ────────────────────────────────────────────────────
//    Game understanding:  ████████████  100%  (full manual reviewed by all)
//    Brainstorm quality:  ████████████  100%  (3 concepts evaluated, 2 modeled)
//    CAD completeness:    ████████░░░░   67%  (1 model verified, 1 in progress)
//    Design review:       ██████░░░░░░   50%  (scheduled, not yet completed)
//    Documentation:       ████████░░░░   67%  (sketches done, drawings pending)
//
//    Overall Design Readiness: 77% — STRONG START ⚡
//
//    Complete the design review to reach Build-Ready status.
//    No parts should be fabricated until the design review is passed.

// CAD Academy C1 complete — proceed to the Knowledge Check.`,
      highlightLines: [38],
    },

  ],

  // ── Knowledge Check — 5 Questions ────────────────────────────────────────────
  quiz: [
    {
      question:
        'Which best describes what CAD (Computer-Aided Design) software does for an FTC team?',
      choices: [
        'CAD allows engineers to create detailed 2D drawings and 3D models of parts and assemblies, enabling teams to design, measure, and verify their robot before manufacturing any physical parts',
        'CAD software automatically generates the Java code for a robot\'s OpModes based on the 3D model dimensions, eliminating the need for a separate programmer on the FTC team',
        'CAD is primarily used to calculate a robot\'s expected match score based on mechanism speed and field positioning — teams input their design and the software predicts qualification ranking',
        'CAD software connects directly to FTC supplier catalogs and automatically orders the optimal parts for the robot design, reducing build time by eliminating manual purchasing decisions',
      ],
      correctIndex: 0,
      explanation:
        'CAD (Computer-Aided Design) is software that lets engineers create 2D drawings and 3D models. ' +
        'In FTC, teams use CAD to design robot parts and assemblies digitally — checking dimensions, ' +
        'clearances, and weight before committing to physical fabrication. ' +
        'This dramatically reduces wasted material and build time by catching problems early.',
    },
    {
      question:
        'What is the FIRST step in the Engineering Design Process?',
      choices: [
        'Identify the Problem — define exactly what the robot must accomplish based on the game rules before any other design work begins',
        'Brainstorm — generating ideas should come first so the team doesn\'t constrain their creativity by reading rules before thinking freely',
        'Prototype — building a rough physical model first reveals the real constraints faster than any planning or research phase',
        'Design — opening CAD software and creating a model immediately captures the team\'s initial ideas before they are forgotten',
      ],
      correctIndex: 0,
      explanation:
        'The Engineering Design Process always begins with **Identify the Problem**. ' +
        'You cannot design a good solution without first understanding exactly what you are solving. ' +
        'In FTC, this means reading the full game manual and listing precisely what the robot must do ' +
        '(which game elements to score, which zones to reach, what constraints apply). ' +
        'Skipping this step leads to designing solutions for the wrong problem.',
    },
    {
      question:
        'Why is the Engineering Design Process described as "iterative"?',
      choices: [
        'Because after testing a prototype, engineers use what they learned to improve the design and often cycle through design → prototype → test → improve multiple times before reaching the final version',
        'Because all seven steps must be completed exactly once and in a strict forward-only sequence — skipping or repeating any step invalidates the engineering process',
        'Because the process was developed by the International Technology and Engineering Educators Association (ITEEA) and updated annually with new research findings on effective design methodologies',
        'Because each step in the process takes exactly the same amount of time — the total project duration is calculated by multiplying the number of steps by the time per iteration',
      ],
      correctIndex: 0,
      explanation:
        '"Iterative" means the process repeats. After **Testing**, engineers **Improve** the design ' +
        'and then cycle back — often to Design or even Brainstorm — with new knowledge. ' +
        'In FTC, a single mechanism like a claw or intake might go through 4–6 full design cycles ' +
        'during a build season before reaching competition-ready quality. ' +
        'Each cycle produces a better design than the last.',
    },
    {
      question:
        'Your team must choose between a fast drivetrain (high gear ratio) and a powerful drivetrain ' +
        '(low gear ratio). This season\'s game rewards quick cycles with no defensive play. ' +
        'What guides the correct trade-off decision?',
      choices: [
        'The specific game strategy — since this season rewards quick cycles, a fast drivetrain scores more points per match; trade-off decisions must be made based on actual game context, not general preferences',
        'Always choose the powerful drivetrain — high torque is universally superior in FTC because robots frequently need to push opponents aside to access scoring zones, regardless of the game\'s official rules',
        'Always choose the fast drivetrain — FTC game designers always reward speed over power, so teams should always gear for maximum RPM regardless of the season\'s specific game objectives',
        'The choice doesn\'t matter because FTC rules require teams to swap between high-speed and high-torque configurations between matches depending on the alliance partner\'s robot capabilities',
      ],
      correctIndex: 0,
      explanation:
        '**Trade-offs are context-dependent** — this is the core lesson of engineering decisions. ' +
        'There is no universally correct gear ratio. The right choice depends on what the game rewards. ' +
        'If the game rewards quick cycles, build fast. If it rewards pushing power, build for torque. ' +
        'Read the game manual carefully every season and make design decisions based on this year\'s scoring, ' +
        'not last year\'s robot or a general "always best" preference.',
    },
    {
      question:
        'What is the primary purpose of a design review in FTC engineering?',
      choices: [
        'To evaluate a CAD model or prototype before committing to building it — identifying strengths, weaknesses, and required improvements while changes are still easy and inexpensive to make',
        'To present the completed robot to FTC judges for advance approval — passing a design review before the competition season begins allows a team to reserve their scoring strategy as a proprietary approach',
        'To satisfy the FTC engineering notebook requirement — a documented design review is the only required judging artifact; teams without a formal design review cannot qualify for advancement awards',
        'To assign manufacturing tasks to team members — design reviews are project management meetings where the team captain distributes the build schedule and sets fabrication deadlines for each subsystem',
      ],
      correctIndex: 0,
      explanation:
        'A design review is a structured evaluation of a design concept before building. ' +
        'The team examines strengths (what works well), weaknesses (what could fail or limit performance), ' +
        'and recommended improvements (what to fix before committing to fabrication). ' +
        'Design reviews are most valuable **before building** — catching a problem in CAD costs minutes; ' +
        'catching it after fabrication costs days and materials. ' +
        'Experienced FTC teams hold multiple design reviews throughout the build season.',
    },
  ],
};
