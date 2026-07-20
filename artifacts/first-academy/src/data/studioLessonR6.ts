import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-045 — "Your First FTC Competition" (R6) ─────────────────────────────
// Rookie Academy Final Challenge — competition day flow, pit readiness,
// match decisions, and team communication under pressure.
// 500 XP · FTC Rookie Graduate badge · Rookie Academy Certificate · ~30-40 min
// Pass threshold: 12/15 (80%)

export const STUDIO_LESSON_R6: StudioLesson = {
  missionId:  'MSN-045',
  title:      'Your First FTC Competition',
  subtitle:
    'Every experienced FTC mentor and team member started as a rookie. ' +
    'Preparation, teamwork, and learning from each competition are the keys to long-term success.',
  xp:            500,
  badge:         'rookie-graduate',
  badgeEmoji:    '🎉',
  badgeLabel:    'FTC Rookie Graduate',
  passThreshold: 12,

  completionMessage:
    'Congratulations, Rookie — you\'re ready for your first FTC competition! ' +
    'You understand how a competition day flows, how to prepare the robot for match play, ' +
    'how to make smart decisions under pressure, and how to keep your team communicating when things get hectic. ' +
    'Every championship team started at their very first event, just like you. ' +
    'Now go compete.',

  exercises: [

    // ── 1. Drag-Blocks — Competition Timeline ─────────────────────────────────
    {
      id:    'r6-ex-1',
      title: 'Challenge 1 — Competition Timeline',
      kind:  'drag-blocks',
      description:
        'FTC competition days follow a structured schedule. ' +
        'Every team that arrives prepared and knows what comes next avoids unnecessary stress. ' +
        'Arrange the eight events of a competition day in the correct order.',
      blocks: [
        {
          id:    'arrival',
          label: 'Arrival',
          code:
            'Event: Arrival — teams arrive at the venue, check in, receive their pit assignment, ' +
            'and unload all equipment; arriving early gives time to set up without rushing before inspection',
        },
        {
          id:    'pit-setup',
          label: 'Pit Setup',
          code:
            'Event: Pit Setup — teams assemble their pit area with tools, spare parts, chargers, and the robot; ' +
            'a well-organized pit makes repairs faster during the competition day',
        },
        {
          id:    'inspection',
          label: 'Robot Inspection',
          code:
            'Event: Robot Inspection — a certified FTC inspector checks the robot against the game manual rules; ' +
            'the robot must pass inspection before it can compete in any match',
        },
        {
          id:    'driver-meeting',
          label: 'Driver Meeting',
          code:
            'Event: Driver Meeting — head referees and event staff explain the day\'s schedule, ' +
            'field rules, and any event-specific procedures; attendance is mandatory for all drive team members',
        },
        {
          id:    'qual-matches',
          label: 'Qualification Matches',
          code:
            'Event: Qualification Matches — each team plays a set number of randomly scheduled matches ' +
            'with different alliance partners; points from these matches determine seeding for alliance selection',
        },
        {
          id:    'alliance-selection',
          label: 'Alliance Selection',
          code:
            'Event: Alliance Selection — the top-seeded teams choose alliance partners for elimination play; ' +
            'teams with strong autonomous routines and reliable hardware are picked first',
        },
        {
          id:    'elimination-matches',
          label: 'Elimination Matches',
          code:
            'Event: Elimination Matches — alliances compete in a bracket tournament; ' +
            'the alliance that wins the required number of matches advances to the final and potentially to the championship',
        },
        {
          id:    'awards',
          label: 'Awards Ceremony',
          code:
            'Event: Awards Ceremony — judges present awards for Inspire, Think, Connect, Motivate, Design, ' +
            'Control, Innovate, and tournament champion; advancement awards send teams to the next level of competition',
        },
      ],
      solution: [
        'arrival',
        'pit-setup',
        'inspection',
        'driver-meeting',
        'qual-matches',
        'alliance-selection',
        'elimination-matches',
        'awards',
      ],
      robotBehavior: [
        { kind: 'idle',    duration: 300 },
        { kind: 'idle',    duration: 300 },
        { kind: 'idle',    duration: 300 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 700 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 700 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'Inspection must happen before matches. ' +
        'The driver meeting happens after inspection and before matches begin. ' +
        'Alliance selection only happens after all qualification matches are complete. ' +
        'The awards ceremony is always the final event of the day.',
      explanation:
        'Understanding the competition day schedule prevents costly mistakes:\n\n' +
        '**Robot Inspection before matches**: a robot that has not passed inspection cannot play. ' +
        'Teams that skip setup time or arrive late risk starting the day with an inspection failure.\n\n' +
        '**Driver Meeting is mandatory**: referees announce field clarifications and event rules here. ' +
        'Missing the driver meeting means missing information that affects strategy in every match.\n\n' +
        '**Qualification matches determine seeding**: performance in qual matches decides which teams ' +
        'get to pick their alliance partners first during Alliance Selection.\n\n' +
        '**Alliance Selection precedes elimination**: only top-seeded teams pick partners; ' +
        'other teams wait to be picked or remain as alternate teams.\n\n' +
        '**Awards Ceremony closes the day**: judged awards (Inspire, Think, Connect, etc.) ' +
        'advance teams independently of robot performance — a team with a strong engineering notebook ' +
        'can advance to State even without winning on the field.\n\n' +
        '🏁 Competition Principle: know the schedule, be early for every event, and never skip inspection.',
    },

    // ── 2. Fill-Blanks — Pit Crew ─────────────────────────────────────────────
    {
      id:    'r6-ex-2',
      title: 'Challenge 2 — Pit Crew',
      kind:  'fill-blanks',
      description:
        'Your first qualification match is 30 minutes away. ' +
        'Work through the pre-match pit checklist — five checks before the robot leaves the pit. ' +
        'Choose the correct action for each step.',
      codeTemplate:
`// ── PRE-MATCH PIT CHECKLIST ────────────────────────────────────────────────
//    Team: FIRST Spark · Match 1 in 30 minutes · Location: Pit Area

// ── Check 1: Battery ───────────────────────────────────────────────────────
//   The voltage indicator on the Driver Station shows 12.3V.
//   Correct action: %%BLANK_battery%%

// ── Check 2: Robot Inspection Status ──────────────────────────────────────
//   The team received an "Inspection Pending" sticker but no "Passed" sticker.
//   Correct action: %%BLANK_inspect%%

// ── Check 3: Driver Station Setup ─────────────────────────────────────────
//   The Driver Hub is connected to the robot's Wi-Fi but OpMode list is empty.
//   Correct action: %%BLANK_driverstation%%

// ── Check 4: Safety Check ─────────────────────────────────────────────────
//   A team member notices a wire touching one of the drive wheels.
//   Correct action: %%BLANK_safety%%

// ── Check 5: Tool Check ────────────────────────────────────────────────────
//   The team's only 10mm wrench is missing from the pit tool bag.
//   Correct action: %%BLANK_tools%%`,
      blanks: {
        battery: {
          options: [
            'Swap the battery immediately — 12.3V is at the low end of the acceptable range; a battery that starts a match at 12.3V will drop further under load during autonomous, reducing motor torque and potentially causing the Control Hub to brown out mid-match',
            'Leave the battery as-is — 12.3V is above the Control Hub\'s minimum operating voltage of 9V and will not affect match performance; swapping batteries unnecessarily wastes time that should be spent on other checklist items',
            'Charge the battery for 10 minutes — a partial charge is faster than a full swap and will raise the voltage enough for the match without requiring a spare battery',
          ],
          correct:
            'Swap the battery immediately — 12.3V is at the low end of the acceptable range; a battery that starts a match at 12.3V will drop further under load during autonomous, reducing motor torque and potentially causing the Control Hub to brown out mid-match',
        },
        inspect: {
          options: [
            'Return to the inspection table immediately and complete the inspection process — no robot may compete without a passed inspection sticker; the team should go now, before the match queue opens, to avoid a last-minute inspection rush',
            'Proceed to the field — "Inspection Pending" means the inspector reviewed the robot and it is cleared to play; the "Passed" sticker is only distributed at the end of the day as part of the awards process',
            'Wait until after Match 1 — completing a match without a passed inspection sticker is allowed for the first qualification match to give new teams extra time; the inspection can be completed between matches',
          ],
          correct:
            'Return to the inspection table immediately and complete the inspection process — no robot may compete without a passed inspection sticker; the team should go now, before the match queue opens, to avoid a last-minute inspection rush',
        },
        driverstation: {
          options: [
            'Restart the Driver Hub app and check that the correct OpMode is deployed on the Control Hub — an empty OpMode list usually means the app needs to reconnect or the code was not pushed to the robot; confirm the program is loaded before leaving the pit',
            'Replace the Driver Hub with the backup tablet — an empty OpMode list means the Driver Hub is defective and cannot communicate with the Control Hub; the backup Driver Station should be configured and ready to use for every match',
            'Contact the FTC field staff — an empty OpMode list is a field infrastructure problem caused by Wi-Fi interference from other teams; only event staff have the tools to resolve wireless communication issues between the Driver Hub and Control Hub',
          ],
          correct:
            'Restart the Driver Hub app and check that the correct OpMode is deployed on the Control Hub — an empty OpMode list usually means the app needs to reconnect or the code was not pushed to the robot; confirm the program is loaded before leaving the pit',
        },
        safety: {
          options: [
            'Fix the wire routing before the match — a wire contacting a rotating wheel can be cut or torn loose mid-match, causing a motor or sensor to disconnect and potentially creating a hazard; always secure loose wires before leaving the pit',
            'Leave the wire in place — wires are flexible and will move out of the way when the wheel spins; addressing wire routing is a low-priority cosmetic issue that should wait until after the competition to avoid wasting time before the first match',
            'Tape the wire to the outside of the robot frame — any tape is sufficient to secure the wire temporarily; the goal is to prevent the wire from contacting the wheel, and tape achieves this faster than re-routing the wire through the robot',
          ],
          correct:
            'Fix the wire routing before the match — a wire contacting a rotating wheel can be cut or torn loose mid-match, causing a motor or sensor to disconnect and potentially creating a hazard; always secure loose wires before leaving the pit',
        },
        tools: {
          options: [
            'Ask a neighboring team if they can lend a 10mm wrench for the day — FTC pit culture strongly supports lending tools between teams; most experienced teams carry extras and asking is expected; record the loan and return the tool promptly after each use',
            'Compete without the wrench — the robot is already fully assembled and no 10mm fasteners should need adjustment during the competition day; the missing wrench only becomes a problem if a fastener loosens, which is unlikely on a well-built robot',
            'Purchase a new wrench before the first match — a hardware store near the venue will have a 10mm wrench in stock; the 30-minute window before the match is sufficient time to leave the venue, buy the tool, and return to the pit',
          ],
          correct:
            'Ask a neighboring team if they can lend a 10mm wrench for the day — FTC pit culture strongly supports lending tools between teams; most experienced teams carry extras and asking is expected; record the loan and return the tool promptly after each use',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 600 },
        { kind: 'forward', duration: 800 },
        { kind: 'idle',    duration: 600 },
        { kind: 'forward', duration: 800 },
        { kind: 'idle',    duration: 600 },
      ],
      hint:
        'Battery at 12.3V → swap before the match. ' +
        '"Inspection Pending" → return to inspection table now. ' +
        'Empty OpMode list → restart Driver Hub and verify code is deployed. ' +
        'Wire near wheel → fix routing immediately, it\'s a safety issue. ' +
        'Missing tool → ask a neighboring team.',
      explanation:
        '**Battery**: competition matches demand full motor torque from the first second of autonomous. ' +
        'A low-voltage battery causes brownouts under load — the Control Hub reboots mid-match and the robot goes offline.\n\n' +
        '**Inspection**: every team must pass inspection before competing. ' +
        '"Inspection Pending" means the process is incomplete. The inspector holds the passed sticker until all criteria are met.\n\n' +
        '**Driver Station**: an empty OpMode list is almost always a software connectivity issue. ' +
        'Restarting the app and confirming code deployment takes two minutes and resolves the problem in most cases.\n\n' +
        '**Wire safety**: wires near rotating components are a reliability risk and a safety hazard. ' +
        'A cut or disconnected wire during a match cannot be repaired until the match ends.\n\n' +
        '**FTC Pit Culture**: tool lending between teams is a cornerstone of FTC. ' +
        'Teams at every skill level borrow tools. Asking is not a sign of poor preparation — ' +
        'refusing to ask and competing without the tool is.\n\n' +
        '🔧 Pit Principle: your robot is only as ready as the slowest item on the checklist.',
    },

    // ── 3. Fill-Blanks — Match Day Decisions ──────────────────────────────────
    {
      id:    'r6-ex-3',
      title: 'Challenge 3 — Match Day Decisions',
      kind:  'fill-blanks',
      description:
        'Competition day never goes exactly as planned. ' +
        'How your team responds to unexpected situations determines how the rest of the day goes. ' +
        'Choose the best response to each match day situation.',
      codeTemplate:
`// ── MATCH DAY SITUATIONS ──────────────────────────────────────────────────
//    Four real competition scenarios. What does your team do?

// ── Situation 1: Battery Left on the Field ────────────────────────────────
//   Your team forgot to collect the robot battery after your last match.
//   The field reset crew is already resetting the field for the next match.
//   Best response: %%BLANK_battery%%

// ── Situation 2: Late to the Queue ────────────────────────────────────────
//   Your next match starts in 3 minutes. The robot is in the pit with a loose
//   motor mount. The queue line is at the other end of the venue.
//   Best response: %%BLANK_queue%%

// ── Situation 3: Robot Fails Re-inspection ────────────────────────────────
//   After adding a new mechanism between matches, the robot fails re-inspection
//   because the new part exceeds the weight limit by 0.3 kg.
//   Best response: %%BLANK_inspect%%

// ── Situation 4: Alliance Partner Requests Strategy Meeting ───────────────
//   Your alliance partner approaches before Match 3 and asks to discuss
//   autonomous start positions and TeleOp roles. You have 8 minutes.
//   Best response: %%BLANK_alliance%%`,
      blanks: {
        battery: {
          options: [
            'Notify a field staff member or volunteer immediately — field reset crews are not permitted to handle team equipment; a team member should alert a field supervisor who can pause the reset and retrieve the battery safely without disrupting the next match setup',
            'Run onto the field and retrieve the battery yourself — the battery belongs to your team and the fastest way to get it back is to collect it directly; always ask field staff permission before approaching the field',
            'Leave the battery on the field for now — field reset crews will place it in the lost and found area; retrieve it after the day\'s matches are complete when the field is no longer in active use',
          ],
          correct:
            'Notify a field staff member or volunteer immediately — field reset crews are not permitted to handle team equipment; a team member should alert a field supervisor who can pause the reset and retrieve the battery safely without disrupting the next match setup',
        },
        queue: {
          options: [
            'Send the robot to queue immediately with one person and have the rest of the pit crew fix the motor mount in the queue staging area — teams are allowed to make minor repairs in the queue; arrive on time and continue the repair while waiting; missing the queue entirely results in a no-show match',
            'Fix the motor mount completely before going to queue — a loose motor mount is a safety issue and the robot should not leave the pit until it is fully repaired; it is better to miss the match than to compete with a compromised robot',
            'Ask a team member to queue in your place without the robot — the field staff allow teams to hold their field position for up to 5 minutes; this gives the pit crew the full 3 minutes to complete the motor mount repair before bringing the robot to the field',
          ],
          correct:
            'Send the robot to queue immediately with one person and have the rest of the pit crew fix the motor mount in the queue staging area — teams are allowed to make minor repairs in the queue; arrive on time and continue the repair while waiting; missing the queue entirely results in a no-show match',
        },
        inspect: {
          options: [
            'Remove the new mechanism or reduce its weight to bring the robot within the limit, then return to the inspection table for re-approval — the robot must pass re-inspection before competing with any new mechanism; removing 0.3 kg of hardware or substituting lighter components is faster than missing matches',
            'Compete with the mechanism anyway — inspection weight limits have a 10% tolerance margin built into the rules; a 0.3 kg overage is within the tolerance and does not require re-inspection as long as the mechanism was added in the pit area and not on the field',
            'File a protest with the head referee — re-inspection failures for new mechanisms can be overruled by the head referee if the team believes the measurement was incorrect; most weight limit disputes at the referee level are resolved in the team\'s favor',
          ],
          correct:
            'Remove the new mechanism or reduce its weight to bring the robot within the limit, then return to the inspection table for re-approval — the robot must pass re-inspection before competing with any new mechanism; removing 0.3 kg of hardware or substituting lighter components is faster than missing matches',
        },
        alliance: {
          options: [
            'Accept the meeting immediately and use the 8 minutes productively — alliance strategy discussions are a core part of FTC; knowing your partner\'s autonomous start position prevents collisions, and agreeing on TeleOp roles (who scores where) improves combined performance; 8 minutes is more than enough for a focused discussion',
            'Decline the meeting and focus on robot preparation — strategy discussions distract the drive team from the mental preparation needed before a match; experienced FTC teams do not hold alliance meetings because each robot\'s autonomous is pre-programmed and cannot be changed',
            'Accept the meeting but keep it under 2 minutes — longer strategy discussions give the alliance partner too much influence over your team\'s approach; each team should operate independently to avoid confusion on the field when plans change mid-match',
          ],
          correct:
            'Accept the meeting immediately and use the 8 minutes productively — alliance strategy discussions are a core part of FTC; knowing your partner\'s autonomous start position prevents collisions, and agreeing on TeleOp roles (who scores where) improves combined performance; 8 minutes is more than enough for a focused discussion',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 500 },
        { kind: 'forward', duration: 700 },
        { kind: 'idle',    duration: 500 },
        { kind: 'forward', duration: 700 },
      ],
      hint:
        'Battery on field → notify field staff, don\'t run onto the field yourself. ' +
        'Late to queue → go now, repair in staging. ' +
        'Fail re-inspection → fix the weight issue and re-inspect, don\'t skip it. ' +
        'Alliance partner wants to talk → always say yes and use the time well.',
      explanation:
        '**Battery on field**: running onto an active field without permission is a safety violation. ' +
        'Field supervisors know how to pause the reset process without delaying the next match.\n\n' +
        '**Late to queue**: showing up on time — even with a robot that needs a minor repair — ' +
        'is better than a no-show. No-show matches are scored as losses and hurt your qualification ranking. ' +
        'Pit crews can make minor repairs in the staging area while waiting.\n\n' +
        '**Re-inspection**: there are no tolerance exceptions for robot weight limits. ' +
        'A robot that fails inspection cannot compete with the failing mechanism. ' +
        'Fixing the issue and returning to inspection is the only correct path.\n\n' +
        '**Alliance strategy**: the teams that win FTC events communicate with their partners. ' +
        'Knowing start positions, autonomous paths, and TeleOp responsibilities prevents field collisions ' +
        'and improves combined scoring. Always accept a strategy meeting.\n\n' +
        '🏁 Competition Principle: problems are normal — fast, calm decisions separate prepared teams from unprepared ones.',
    },

    // ── 4. Read-Only — Team Communication / Competition Readiness ─────────────
    {
      id:    'r6-ex-4',
      title: 'Challenge 4 — Team Communication',
      kind:  'read-only',
      description:
        'A competition day has dozens of tasks happening simultaneously. ' +
        'Review how your team prioritizes actions across the day — then begin the Final Certification Exam.',
      code:
`// ── COMPETITION DAY PRIORITY BOARD ──────────────────────────────────────────
//    Team: FIRST Spark · Event: Regional Qualifier · Day: Match Day

// ── Immediate (Before Next Match) ────────────────────────────────────────────
//   [ ✅ ] Queue for next match on time            Drive team + robot
//   [ ✅ ] Charge replacement battery              Any pit crew member
//   [ ✅ ] Fix loose wire found after Match 2      Mechanical Engineer
//   [ ✅ ] Sync with alliance partner on strategy  Driver + Drive Coach

// ── Between Matches ──────────────────────────────────────────────────────────
//   [ 📋 ] Document Match 2 performance issues     Notebook Lead
//   [ 📋 ] Test repaired mechanism in pit           Mechanical + Programmer
//   [ 📋 ] Update autonomous strategy if needed    Programmer

// ── End of Qualification Rounds ──────────────────────────────────────────────
//   [ ⏳ ] Review match scores and ranking          Team Captain
//   [ ⏳ ] Prepare robot for potential pick         Full team
//   [ ⏳ ] Brief judges (if scheduled)              Outreach Lead + Captain

// ── Competition Readiness Score ───────────────────────────────────────────────
//   Queue discipline:     ████████████  100%  (never missed a queue)
//   Battery management:   ██████████░░   85%  (one low-voltage start caught early)
//   Pit communication:    ████████████  100%  (all issues flagged and resolved)
//   Alliance coordination:████████░░░░   70%  (missed pre-match meeting for Match 1)
//   Documentation:        ██████░░░░░░   55%  (notebook entries behind schedule)
//
//   Overall Readiness:    82% — STRONG ROOKIE PERFORMANCE 🌟
//
//   Note: Alliance coordination improves by holding a brief meeting
//   before EVERY match, not just elimination rounds.
//   Documentation catches up fastest when the Notebook Lead takes
//   notes during matches instead of only writing after the day.

// Press Continue to begin the Final Certification Exam.`,
      highlightLines: [22],
    },

  ],

  // ── Final Certification Exam — 15 Questions ───────────────────────────────
  quiz: [
    {
      question:
        'What must happen before a robot is allowed to compete in its first qualification match?',
      choices: [
        'The robot must pass a formal inspection conducted by a certified FTC inspector who verifies that the robot complies with all game manual rules including size, weight, and electronics requirements',
        'The Team Captain must sign a waiver acknowledging that the robot was built according to FTC construction rules — the waiver replaces the physical inspection at most regional events to save time',
        'The robot must complete one practice match on the competition field with a field staff member present — this confirms the robot is functional before it enters official match play',
        'The Driver must demonstrate three successful autonomous runs to the head referee — autonomous performance is the primary criterion for field eligibility at FTC qualification events',
      ],
      correctIndex: 0,
      explanation:
        'Every FTC robot must pass an official inspection before competing. ' +
        'An FTC-certified inspector checks size (fits inside the sizing box), weight (within the game manual limit), ' +
        'electronics (only approved components), and other game-specific rules. ' +
        'A robot without a passed inspection sticker cannot enter the playing field for any match.',
    },
    {
      question:
        'Which sequence correctly describes the order of events at an FTC competition day?',
      choices: [
        'Arrival → Pit Setup → Robot Inspection → Driver Meeting → Qualification Matches → Alliance Selection → Elimination Matches → Awards Ceremony',
        'Arrival → Robot Inspection → Qualification Matches → Pit Setup → Driver Meeting → Elimination Matches → Alliance Selection → Awards Ceremony',
        'Arrival → Driver Meeting → Robot Inspection → Pit Setup → Qualification Matches → Elimination Matches → Alliance Selection → Awards Ceremony',
        'Arrival → Pit Setup → Driver Meeting → Qualification Matches → Robot Inspection → Alliance Selection → Elimination Matches → Awards Ceremony',
      ],
      correctIndex: 0,
      explanation:
        'Inspection happens before any matches — no inspection, no play. ' +
        'The driver meeting follows inspection and briefs all drive teams on field rules and the day\'s schedule. ' +
        'Qualification matches determine seeding. Alliance selection follows qualifications. ' +
        'Elimination matches determine the tournament champion. Awards close the day.',
    },
    {
      question:
        'Your robot\'s battery reads 12.3V before your first match. What should you do?',
      choices: [
        'Swap to a fully charged spare battery — 12.3V will drop further under load during the match, reducing motor torque and risking a Control Hub brownout that reboots the robot mid-autonomous',
        'Compete with the current battery — 12.3V is well above the Control Hub\'s 9V minimum; the voltage difference from a fully charged battery is too small to affect match performance',
        'Charge the battery for 5 minutes — a brief charge raises the voltage enough to safely start the match without needing a full swap',
        'Notify the head referee that the battery is too low to compete safely — event rules require teams to report any battery below 12.5V to field staff before entering the queue',
      ],
      correctIndex: 0,
      explanation:
        'FTC drive motors draw high current during acceleration, which causes battery voltage to sag. ' +
        'A battery starting at 12.3V can drop to 11V or lower under peak load. ' +
        'The REV Control Hub has a protection circuit that brownouts (temporarily reboots) when voltage drops too low, ' +
        'making the robot unresponsive for several seconds — often during the most critical moments of a match. ' +
        'Always start a match with a fully charged battery (≥ 12.8V).',
    },
    {
      question:
        'Which FTC team role is responsible for writing and maintaining the engineering notebook?',
      choices: [
        'Notebook/Documentation Lead — this team member records design decisions, build iterations, test results, and team reflections throughout the season; the notebook is a primary judging document that can earn advancement awards independently of robot performance',
        'Team Captain — the Team Captain writes the notebook because they have the broadest understanding of every system on the robot and can document all aspects of the engineering process accurately',
        'Programmer — the Programmer documents all code changes in the engineering notebook to create an accurate record of the software development process for judges to evaluate',
        'All team members contribute equally to the notebook — FTC judges expect to see writing from every team member in the engineering notebook; entries from only one person indicate poor team collaboration',
      ],
      correctIndex: 0,
      explanation:
        'The Notebook/Documentation Lead owns the engineering notebook. ' +
        'This role records design rationale, iteration history, test data, and team reflections. ' +
        'Judges evaluate the notebook for the Inspire Award — the top award in FTC — which advances teams to state championships. ' +
        'A well-documented engineering process can advance a team even if its robot finishes mid-ranked on the field.',
    },
    {
      question:
        'What is the correct first step in the FTC engineering design process?',
      choices: [
        'Identify the problem — understanding exactly what the robot needs to accomplish is required before any useful solution can be designed; the problem is defined by the game manual and the team\'s scoring strategy',
        'Brainstorm ideas — generating solution options before committing to a problem definition allows the team to discover creative approaches that a strict problem statement might exclude',
        'Build a prototype — physical construction reveals design constraints faster than planning; FTC teams that build first and plan later produce more iterations per season',
        'Test existing components — understanding what materials and motors are available shapes the problem definition; teams should inventory parts before writing any design requirements',
      ],
      correctIndex: 0,
      explanation:
        'Identify the Problem is always the first step. ' +
        'A team that builds without a clear goal may construct an elegant mechanism that solves the wrong problem. ' +
        'The game manual defines the scoring objectives. The team\'s strategy refines which objectives to prioritize. ' +
        'Only after the problem is stated clearly can brainstorming produce solutions that actually address it.',
    },
    {
      question:
        'Your team\'s robot arrives late to the match queue with a loose motor mount. What is the best response?',
      choices: [
        'Go to the queue immediately with the robot and continue the repair in the staging area — arriving late is better than not arriving at all; teams can make minor repairs while waiting in queue, and a no-show match counts as a loss that hurts qualification ranking',
        'Stay in the pit and complete the full repair before going to the queue — competing with a loose motor mount is a safety risk; it is better to take a no-show loss than to damage the robot or another robot during a match',
        'Ask field staff to delay the match — FTC event rules allow teams to request a 5-minute match delay once per event for hardware emergencies; use this delay to complete the motor mount repair in the pit',
        'Send the robot to the field without the repair — motor mounts are structural components and loosening during a match is unlikely; the robot can compete safely and the mount can be tightened between matches',
      ],
      correctIndex: 0,
      explanation:
        'No-show matches count as losses and significantly hurt a team\'s qualification ranking and ranking points. ' +
        'Teams are permitted to make minor repairs in the staging area while waiting for their match. ' +
        'Arriving late with a robot that needs a quick repair is almost always better than missing the match entirely. ' +
        'Field staff and referees understand that minor pit repairs happen — communicate the situation clearly and keep moving.',
    },
    {
      question:
        'Your alliance partner asks for a strategy meeting 8 minutes before your next match. What should you do?',
      choices: [
        'Accept immediately and use the full 8 minutes — discussing autonomous start positions prevents robot collisions, and agreeing on TeleOp roles improves combined scoring; alliance communication is one of the most effective ways to gain match points',
        'Decline politely and focus on robot preparation — strategy discussions distract the drive team from the pre-match mental preparation required to perform well; each team should execute its own program without coordinating with the partner',
        'Accept but limit the meeting to 2 minutes — longer discussions give the partner too much influence over your team\'s autonomous program, which cannot be changed between matches anyway',
        'Accept the meeting but only discuss TeleOp — autonomous programs are pre-written and cannot be altered between matches; there is no value in discussing autonomous strategy since neither team can change their program',
      ],
      correctIndex: 0,
      explanation:
        'Alliance strategy meetings are a cornerstone of competitive FTC. ' +
        'Knowing your partner\'s autonomous start position is critical — two robots starting in conflicting positions collide in autonomous, ' +
        'wasting scoring time for both. Agreeing on TeleOp roles (who scores the high goal, who collects game elements) ' +
        'prevents both robots from doing the same thing while missing other scoring opportunities. ' +
        '8 minutes is more than enough for a productive, focused alliance discussion.',
    },
    {
      question:
        'What does "Alliance Selection" mean in FTC competition?',
      choices: [
        'The top-seeded teams from qualification matches choose alliance partners for elimination play — higher-seeded teams pick first, and the selected partners join them in the elimination bracket',
        'All teams are randomly assigned to alliances before qualification matches begin — the random assignment ensures fairness because every team has an equal chance of being partnered with a strong team',
        'Coaches from each team select which of their own members will drive during elimination matches — drive team changes between qualification and elimination play require a formal alliance selection process',
        'The event coordinator assigns alliances based on engineering notebook scores — teams with higher judged scores form stronger alliances to balance competitive performance across the bracket',
      ],
      correctIndex: 0,
      explanation:
        'Alliance Selection happens after all qualification matches are complete. ' +
        'Teams are ranked by their performance in qualifications (ranking points and match points). ' +
        'The highest-ranked team picks first, then the second-ranked team, and so on. ' +
        'Each top-seeded team selects one or two partners. ' +
        'Teams that were picked cannot refuse, and the selection process continues until all alliances are formed. ' +
        'Teams with strong autonomous routines, reliable hardware, and good ranking points are picked early.',
    },
    {
      question:
        'A tool-sharing situation arises in the pit. Your team is missing a wrench that another team might have. What should you do?',
      choices: [
        'Ask the neighboring team if they can lend the wrench — FTC pit culture is built on gracious professionalism; teams are expected to share tools, and most experienced teams carry extras specifically for this purpose',
        'Compete without the wrench — the robot is already assembled and the wrench is only needed for repairs; if no fastener loosens during the match, the tool is not necessary',
        'Go to the event information table and report the missing tool — event organizers maintain a communal tool library that teams can borrow from throughout the day',
        'Purchase a replacement at a nearby hardware store — buying your own tool ensures you always have it available and avoids creating a dependency on other teams for equipment',
      ],
      correctIndex: 0,
      explanation:
        'Gracious Professionalism — one of FIRST\'s core values — means competing hard while treating everyone with respect and kindness. ' +
        'In the FTC pit, this means sharing tools, helping other teams, and asking for help without embarrassment. ' +
        'Experienced FTC teams bring extra common tools (10mm, 8mm wrenches, hex keys, pliers) specifically to lend. ' +
        'Asking is expected, and most teams will say yes immediately.',
    },
    {
      question:
        'After adding a new mechanism between matches, your robot fails re-inspection because it exceeds the weight limit. What is the correct next step?',
      choices: [
        'Remove the mechanism or reduce its weight to meet the limit, then return to the inspection table for re-approval before the next match',
        'Compete with the mechanism in the next match — weight tolerance errors under 5% are permitted by FTC rules for mechanisms added during competition day, as long as the mechanism does not pose a safety risk',
        'Ask the head referee to waive the re-inspection requirement — referees have authority to approve mechanisms that fail inspection if the team can demonstrate the mechanism does not provide an unfair competitive advantage',
        'Remove the mechanism only if the next match is an elimination match — qualification matches have more relaxed inspection standards to allow teams to experiment with new mechanisms without penalty',
      ],
      correctIndex: 0,
      explanation:
        'Any mechanism that causes the robot to fail inspection cannot be used in competition until the robot passes re-inspection. ' +
        'There are no tolerance exceptions or referee waivers for weight limit failures. ' +
        'The correct process is: remove or modify the mechanism to comply, return to the inspection table, receive a passed re-inspection, and then compete. ' +
        'This process protects the integrity of the competition and ensures all robots meet the same rules.',
    },
    {
      question:
        'What is the purpose of the FTC Driver Meeting?',
      choices: [
        'Referees and event staff explain the day\'s schedule, clarify field rules, and announce any event-specific procedures — attendance is mandatory for all drive team members because this information affects every match',
        'Drive teams practice operating their robots on the competition field before qualification matches begin — the driver meeting is a supervised warm-up session that helps drivers adapt to the event\'s specific field conditions',
        'Team Captains introduce their robots and describe their autonomous programs to head referees — this allows referees to anticipate robot behavior during autonomous and flag potential rule violations before they occur in a match',
        'Judges interview drive teams about their robot\'s design and engineering process — the driver meeting is the primary opportunity for teams to earn points toward the Think and Design awards',
      ],
      correctIndex: 0,
      explanation:
        'The Driver Meeting is a mandatory briefing conducted by the head referee and event coordinator. ' +
        'It covers the day\'s schedule, field-specific rules, any game manual clarifications that apply to this event, ' +
        'and procedures for handling common situations (battery swaps, queue timing, field reset). ' +
        'Drive team members who miss the driver meeting may miss critical information that affects their performance in every match that day.',
    },
    {
      question:
        'Which statement best describes FTC\'s concept of Gracious Professionalism?',
      choices: [
        'Competing with intensity and skill while treating competitors, volunteers, and spectators with respect and kindness — the goal is to win, but never at the cost of treating others poorly',
        'Allowing other teams to score points in close matches to demonstrate sportsmanship — FTC judges award points to teams that voluntarily reduce their own score when winning by a wide margin',
        'Avoiding all contact with opposing robots during matches — gracious professionalism requires designing robots that cannot accidentally interfere with other robots\' mechanisms during play',
        'Sharing robot designs and code openly with all competing teams before the event — gracious professionalism means treating proprietary technical work as community property available to any team that requests it',
      ],
      correctIndex: 0,
      explanation:
        'Gracious Professionalism is one of FIRST\'s founding values, introduced by Dr. Woodie Flowers. ' +
        'It means pursuing excellence in competition while maintaining respect for other teams, volunteers, and the spirit of the program. ' +
        'In practice: help a struggling team even if they\'re your competition, lend tools, cheer for good play by opposing teams, ' +
        'and never celebrate another team\'s mechanical failure. ' +
        'FTC judges actively evaluate Gracious Professionalism and it is a criterion for several awards.',
    },
    {
      question:
        'What happens during the Elimination Matches phase of an FTC competition?',
      choices: [
        'Alliance teams compete in a bracket tournament where the winning alliance in each round advances — the alliance that wins the required number of matches in the final round becomes the tournament champion and may advance to the next level of competition',
        'All remaining teams compete in additional qualification matches — elimination matches are scored the same as qualification matches and the results are added to each team\'s qualification ranking points',
        'Individual robots compete one-on-one rather than in alliances — the elimination format removes the alliance structure so that judges can evaluate each robot\'s performance independently for award consideration',
        'Only the top two ranked teams from qualifications participate in elimination matches — all other teams are eliminated after the qualification round and do not compete further that day',
      ],
      correctIndex: 0,
      explanation:
        'Elimination Matches use a bracket format. Alliances formed during Alliance Selection compete in a series of matches. ' +
        'The alliance that wins the required number of matches in each round advances. ' +
        'Losing alliances are eliminated from the bracket. ' +
        'The final match determines the tournament champion. ' +
        'The winning alliance (and sometimes the finalist alliance) may receive advancement to the next level of competition — ' +
        'regional championship, state championship, or the FIRST Championship.',
    },
    {
      question:
        'Which action best prepares a team for robot inspection?',
      choices: [
        'Read the game manual inspection criteria before the event and verify that the robot meets every requirement — arrive at the inspection table with the robot fully configured for competition, including all mechanisms that will be used in matches',
        'Arrive at the inspection table early on competition day without reviewing the criteria — inspectors will identify any issues and give the team time to fix them before the first match begins',
        'Build the robot exactly as shown in the FTC kit instructions — robots built from the official kit without modifications always pass inspection without requiring any additional preparation',
        'Ask the head referee to review the robot informally before the official inspection — an informal referee review identifies rule violations in advance and guarantees that the official inspection will result in a pass',
      ],
      correctIndex: 0,
      explanation:
        'The game manual contains the complete inspection checklist including size limits (the sizing box test), ' +
        'weight limits, approved electronics lists, and specific rules for mechanisms. ' +
        'Teams that review these criteria before the event and verify compliance at home rarely fail inspection. ' +
        'Teams that arrive without reviewing the criteria often discover last-minute problems that require pit repairs under time pressure. ' +
        'Arriving configured for competition means all mechanisms attached and the robot in its competition-ready state.',
    },
    {
      question:
        'How does completing Rookie Academy prepare you for the rest of First Academy and your first FTC season?',
      choices: [
        'Rookie Academy establishes the foundation — you understand your robot\'s hardware, power systems, driving, how teams work together, and how competitions are structured; these fundamentals make every advanced topic in Programming, Mechanical, and Electrical Academy easier to learn and apply',
        'Rookie Academy replaces the need for further training — completing all six Rookie lessons means you have all the knowledge required for a successful FTC season; the advanced academies cover optional topics for teams that want extra challenge',
        'Rookie Academy is only relevant for the first competition — the information covered in Rookie lessons becomes outdated as teams gain experience; the advanced academies replace Rookie knowledge entirely by mid-season',
        'Rookie Academy prepares students to become Team Captains immediately — all six Rookie lessons focus on leadership and coordination skills that qualify graduates to lead a team without additional training in technical areas',
      ],
      correctIndex: 0,
      explanation:
        'Rookie Academy covers the foundation every FTC student needs before specializing:\n\n' +
        '- **R1**: what your robot is made of and how components connect\n' +
        '- **R2**: how to power the robot safely\n' +
        '- **R3**: how to connect the Driver Station and run an OpMode\n' +
        '- **R4**: how to drive the robot with skill and confidence\n' +
        '- **R5**: how FTC teams are organized and how engineering projects evolve\n' +
        '- **R6**: how a competition day works from arrival to awards\n\n' +
        'With this foundation, Programming Academy code makes sense because you know the hardware. ' +
        'Mechanical Academy builds and repairs make sense because you\'ve already driven the robot. ' +
        'Electrical Academy wiring makes sense because you already understand the power system. ' +
        'The advanced academies build on what you learned here — they don\'t replace it.',
    },
  ],
};
