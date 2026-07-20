import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-042 — "Electrical System Design – Engineer for Reliability" (E9) ────
// Electrical Academy lesson 9 — component placement, design trade-offs,
// layout improvement, and final system design with scorecard.
// 100 XP · Electrical Systems Designer badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_E9: StudioLesson = {
  missionId:  'MSN-042',
  title:      'Electrical System Design – Engineer for Reliability',
  subtitle:
    'High-performing FTC teams don\'t just wire robots that work — they design systems that are ' +
    'reliable, easy to inspect, quick to repair, and simple to maintain through an entire competition.',
  xp:            100,
  badge:         'e9-electrical-systems-designer',
  badgeEmoji:    '⚡',
  badgeLabel:    'Electrical Systems Designer',
  passThreshold: 4,

  completionMessage:
    'Excellent engineering, Designer. You can now plan a complete FTC electrical system from scratch. ' +
    'You know where to mount each component for reliability, which design trade-offs produce the best competition results, ' +
    'how to identify and fix weak layouts before they fail, and how to build a system that scores high on ' +
    'Reliability, Ease of Maintenance, Safety, and Competition Readiness. ' +
    'The teams that win aren\'t always the ones with the most power — they\'re the ones whose robots keep running.',

  exercises: [

    // ── 1. Fill-Blanks — Place the Components ────────────────────────────
    {
      id:    'e9-ex-1',
      title: 'Activity 1 — Place the Components',
      kind:  'fill-blanks',
      description:
        'An experienced FTC electrical engineer thinks carefully about where every major component lives ' +
        'on the robot before a single wire is run. ' +
        'For each component below, choose the placement that gives the best combination of reliability and serviceability.',
      codeTemplate:
`// ── FTC ELECTRICAL SYSTEM — Component Placement Decisions ────────────────
//    Where a component lives determines how reliably it performs
//    and how quickly a problem can be found and fixed.

// ── Component 1: Battery ──────────────────────────────────────────────────
//   Best placement for a 12V NiMH or LiPo competition battery:
//   %%BLANK_battery%%

// ── Component 2: Control Hub ──────────────────────────────────────────────
//   Best placement for the REV Control Hub:
//   %%BLANK_hub%%

// ── Component 3: Motor Cables ─────────────────────────────────────────────
//   Best routing approach for drive motor cables:
//   %%BLANK_motor_cables%%

// ── Component 4: Servo Cables ─────────────────────────────────────────────
//   Best routing approach for mechanism servo cables:
//   %%BLANK_servo_cables%%

// ── Component 5: Sensors ──────────────────────────────────────────────────
//   Best placement for distance and color sensors:
//   %%BLANK_sensors%%

// ── Component 6: Power Switch ─────────────────────────────────────────────
//   Best placement for the main robot power switch:
//   %%BLANK_switch%%`,
      blanks: {
        battery: {
          options: [
            'Mount low and centered on the robot frame — a low center of mass improves driving stability; a centered position keeps the weight distribution balanced so the robot does not tip or pull to one side; mount with a mechanical strap or latch that allows rapid swap in under 30 seconds during a pit stop',
            'Mount high on the robot superstructure — placing the battery near the top of the robot puts it as far as possible from the drive wheels, which reduces vibration transmitted to the battery connector; the elevated position also makes the voltage indicator LED visible to the driver during a match',
            'Mount on an exterior side panel — a side-mounted battery is easiest to swap because it requires no reaching over or around other components; the side position also improves heat dissipation because the battery is fully exposed to airflow rather than enclosed inside the robot frame',
          ],
          correct:
            'Mount low and centered on the robot frame — a low center of mass improves driving stability; a centered position keeps the weight distribution balanced so the robot does not tip or pull to one side; mount with a mechanical strap or latch that allows rapid swap in under 30 seconds during a pit stop',
        },
        hub: {
          options: [
            'Mount on an accessible side panel with all ports facing outward — accessible port orientation means connectors can be inspected, seated, and replaced without removing or partially disassembling the robot; mount with all four screws and position it where the LED is visible so status can be read at a glance during the pre-match inspection',
            'Mount in the geometric center of the robot interior — a central location minimizes the average cable run length to all motors and sensors, which reduces total cable mass and decreases the number of zip ties required; the central position also protects the hub from side impacts during field collisions',
            'Mount at the top rear of the robot — the top rear position keeps the Control Hub above all drive motors and mechanisms, which prevents mechanical vibration from being transmitted directly to the hub\'s PCB; the rear position ensures the Wi-Fi antenna has clear line-of-sight to the Driver Hub on the driver station table',
          ],
          correct:
            'Mount on an accessible side panel with all ports facing outward — accessible port orientation means connectors can be inspected, seated, and replaced without removing or partially disassembling the robot; mount with all four screws and position it where the LED is visible so status can be read at a glance during the pre-match inspection',
        },
        motor_cables: {
          options: [
            'Run cables the shortest direct path from each motor to the Control Hub, secured with zip ties every 4–6 inches, routed away from wheels and gears, with a small service loop of extra cable near each motor connector to allow reconnection without cutting new cables',
            'Run all motor cables together in a single large bundle along the robot centerline — bundling all cables together simplifies routing, reduces the number of individual zip ties required, and makes the electrical system easier to understand for new team members who are learning the robot layout',
            'Run motor cables along the exterior robot perimeter — exterior routing keeps cables away from the mechanical systems in the robot interior and makes every cable visible and inspectable without reaching inside the robot frame; exterior cables are also easier to replace because they are never surrounded by other components',
          ],
          correct:
            'Run cables the shortest direct path from each motor to the Control Hub, secured with zip ties every 4–6 inches, routed away from wheels and gears, with a small service loop of extra cable near each motor connector to allow reconnection without cutting new cables',
        },
        servo_cables: {
          options: [
            'Route servo cables with a small slack loop at each connector end — the slack loop absorbs the tension created when the mechanism moves through its range of motion; a cable pulled taut by mechanism movement will eventually pull its connector loose or fatigue the wire at the strain point; secure the cable body with zip ties and leave the loop free',
            'Route servo cables as tightly as possible with no slack — a tightly routed cable cannot catch on game elements, other mechanisms, or the field structure; excess cable is the most common cause of cable snags during a match; cut each cable to the exact length needed and replace with tightly routed spares',
            'Bundle servo cables with motor cables along the same routing path — consolidating servo and motor cables into shared runs reduces the total number of zip ties needed and makes the robot interior less cluttered; the shared routing path also makes the cable layout easier to follow for inspection and repair',
          ],
          correct:
            'Route servo cables with a small slack loop at each connector end — the slack loop absorbs the tension created when the mechanism moves through its range of motion; a cable pulled taut by mechanism movement will eventually pull its connector loose or fatigue the wire at the strain point; secure the cable body with zip ties and leave the loop free',
        },
        sensors: {
          options: [
            'Mount sensors at the location required for their function with cables routed to avoid flex points — a distance sensor must face the target it measures; a color sensor must be within spec distance of the surface it reads; once the functional position is determined, route the cable so no movement of the robot flexes the cable at the connector; add a zip tie for strain relief 1–2 inches from the port',
            'Mount all sensors at the highest point on the robot — an elevated mounting position gives sensors the widest field of view and the longest detection range; sensors mounted high are also less likely to be damaged by collisions with game elements on the field floor',
            'Mount sensors adjacent to the Control Hub to minimize cable length — short sensor cables reduce I2C signal degradation and connector failure probability; the closer a sensor is to the hub, the shorter the cable path and the lower the chance of intermittent connection failures under vibration',
          ],
          correct:
            'Mount sensors at the location required for their function with cables routed to avoid flex points — a distance sensor must face the target it measures; a color sensor must be within spec distance of the surface it reads; once the functional position is determined, route the cable so no movement of the robot flexes the cable at the connector; add a zip tie for strain relief 1–2 inches from the port',
        },
        switch: {
          options: [
            'Mount the power switch where it can be reached with one hand without tools and in the same location every match — consistent, accessible placement means any team member can power the robot on and off quickly; during an emergency on the field or in the pit, a switch that requires searching for or reaching around other components costs critical seconds',
            'Mount the power switch in a protected interior location — an interior-mounted switch is shielded from accidental activation by game elements or field collisions; an unintentional power-off during a match ends the round immediately; protection from accidental contact is the highest priority for switch placement',
            'Mount the power switch adjacent to the battery — placing the switch directly beside the battery minimizes the length of the main power cable between the battery output and the switch input; shorter high-current cable runs reduce resistance and voltage drop, which improves the power delivery to all robot systems',
          ],
          correct:
            'Mount the power switch where it can be reached with one hand without tools and in the same location every match — consistent, accessible placement means any team member can power the robot on and off quickly; during an emergency on the field or in the pit, a switch that requires searching for or reaching around other components costs critical seconds',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Battery: low and centered (stability + fast swap). ' +
        'Control Hub: accessible side panel, ports facing out, all 4 screws. ' +
        'Motor cables: shortest path, zip-tied, service loop at connector. ' +
        'Servo cables: slack loop at connector to absorb mechanism movement. ' +
        'Sensors: mount for function, cable routed to avoid flex. ' +
        'Power switch: one-hand reach, no tools, same location every match.',
      explanation:
        'Component placement is a design decision — not an afterthought:\n\n' +
        '**Battery low and centered**: keeps the center of mass low for driving stability and keeps weight balanced. ' +
        'The swap mechanism matters as much as the location — a battery that takes 2 minutes to swap loses you a match.\n\n' +
        '**Control Hub on an accessible panel**: ports facing outward means every connector can be inspected and reseated without disassembly. ' +
        'A hub buried inside the robot turns a 10-second connector fix into a 5-minute teardown.\n\n' +
        '**Motor cables — shortest path + service loop**: shortest path minimizes cable mass and routing complexity. ' +
        'The service loop is the key detail — without it, the first connector pull damages the cable.\n\n' +
        '**Servo cables — slack loop at connector**: servos move. The cable must move with them. ' +
        'A taut servo cable will pull its connector loose within one competition.\n\n' +
        '**Sensors — function first, then cable**: the sensor\'s position is defined by what it needs to detect. ' +
        'The cable route follows from there. Strain relief at the connector prevents intermittent failures under vibration.\n\n' +
        '**Power switch — one hand, no tools**: in a pit emergency, every second counts. ' +
        'The switch location should be memorized by every team member.',
    },

    // ── 2. Fill-Blanks — Design Trade-offs ───────────────────────────────
    {
      id:    'e9-ex-2',
      title: 'Activity 2 — Design Trade-offs',
      kind:  'fill-blanks',
      description:
        'Real electrical design involves trade-offs — every choice that makes one thing better ' +
        'often makes something else harder. ' +
        'For each engineering decision below, choose the approach that gives the best outcome ' +
        'for FTC competition reliability.',
      codeTemplate:
`// ── FTC ELECTRICAL DESIGN — Engineering Trade-off Decisions ──────────────
//    There is rarely a perfect answer — choose the option that produces
//    the best result under real competition conditions.

// ── Trade-off 1: Cable Length ─────────────────────────────────────────────
//   A motor is 18 inches from the Control Hub along the direct path,
//   but only 10 inches away if the cable crosses a gear train.
//   Decision: %%BLANK_cable_length%%

// ── Trade-off 2: Battery Position ─────────────────────────────────────────
//   Centered battery placement gives equal weight distribution but puts
//   the battery behind two cross-braces — swap takes 90 seconds.
//   Off-center placement makes the swap 20 seconds but adds slight pull to one side.
//   Decision: %%BLANK_battery_pos%%

// ── Trade-off 3: Cable Bundling ───────────────────────────────────────────
//   Option A: Run all cables (power + signal) in one tight bundle.
//   Option B: Separate power cables (motor) from signal cables (sensor/servo).
//   Decision: %%BLANK_bundle%%

// ── Trade-off 4: Cable Securing vs. Mechanism Movement ───────────────────
//   A lift mechanism arm travels 12 inches. The encoder cable runs along
//   the arm. Securing the cable tightly to the arm prevents snagging
//   but puts the cable in repeated flex as the arm moves.
//   Decision: %%BLANK_flex%%`,
      blanks: {
        cable_length: {
          options: [
            'Run the 18-inch cable along the safe path that avoids the gear train — the extra 8 inches of cable costs almost nothing in weight or resistance, but a cable routed across a gear train will be cut through in one or two matches; the short path is only an advantage when it does not cross a moving part',
            'Run the 10-inch cable across the gear train and protect it with a cable guard — a rigid cable guard mounted to the robot frame prevents the gear from contacting the cable; the shorter cable run reduces the number of zip ties required and keeps the robot interior less cluttered',
            'Run the 10-inch cable across the gear train and wrap the crossing section with two layers of electrical tape — electrical tape provides insulation that prevents the gear from cutting through the cable insulation on contact; the tape protection allows the shorter routing to be used without risk of cable damage',
          ],
          correct:
            'Run the 18-inch cable along the safe path that avoids the gear train — the extra 8 inches of cable costs almost nothing in weight or resistance, but a cable routed across a gear train will be cut through in one or two matches; the short path is only an advantage when it does not cross a moving part',
        },
        battery_pos: {
          options: [
            'Choose off-center placement for the 20-second swap — a slight weight imbalance can be corrected with driver technique or software, but a 90-second battery swap in a 3-minute pit window risks missing the next match entirely; competition serviceability is a reliability factor as important as mechanical balance',
            'Choose centered placement for perfect weight distribution — a balanced robot performs more consistently through all 30 autonomous seconds and all 90 TeleOp seconds; the 90-second swap time is only a problem if the battery is depleted, which proper battery management prevents',
            'Mount the battery on a sliding rail system so it can be repositioned for either weight distribution or swap speed depending on the match — an adjustable mounting system provides the advantages of both positions without the limitations of either; the additional hardware weight is offset by the flexibility gained',
          ],
          correct:
            'Choose off-center placement for the 20-second swap — a slight weight imbalance can be corrected with driver technique or software, but a 90-second battery swap in a 3-minute pit window risks missing the next match entirely; competition serviceability is a reliability factor as important as mechanical balance',
        },
        bundle: {
          options: [
            'Separate power cables from signal cables — high-current motor cables generate electromagnetic interference (EMI) that can corrupt I2C sensor signals and cause intermittent sensor read errors; routing power and signal cables separately, or at minimum maintaining 1–2 inches of separation between them, prevents interference and improves sensor reliability',
            'Bundle all cables together in one tight run — a single unified cable bundle is easier to secure, inspect, and route than multiple separate runs; modern FTC sensors and the REV Control Hub include filtering that eliminates any interference from adjacent power cables, making separation unnecessary',
            'Bundle signal cables together and keep power cables completely separate with their own zip ties and routing path on the opposite side of the robot — total separation eliminates all cross-cable interference and makes the robot\'s electrical layout self-documenting; anyone opening the robot can immediately identify power vs. signal by location',
          ],
          correct:
            'Separate power cables from signal cables — high-current motor cables generate electromagnetic interference (EMI) that can corrupt I2C sensor signals and cause intermittent sensor read errors; routing power and signal cables separately, or at minimum maintaining 1–2 inches of separation between them, prevents interference and improves sensor reliability',
        },
        flex: {
          options: [
            'Create a service loop of slack at the top and bottom of the arm travel path and secure the cable loosely along the arm — the slack loop absorbs the cable movement as the arm travels; securing tightly in a repeated-flex application fatigues the wire at the bend point and eventually breaks the conductor inside the insulation even when the outside looks intact',
            'Secure the cable tightly to the arm along its entire length — a tightly secured cable cannot snag on game elements or other mechanisms as the arm moves; cable snagging is the most common cause of mechanism failures during matches and tight securing prevents it regardless of the repeated bending',
            'Route the cable externally around the lift mechanism using a cable chain or drag chain — a cable chain guides the cable through the full range of arm motion without bending or flexing; this eliminates repeated flex entirely and is the preferred solution in industrial robotics applications',
          ],
          correct:
            'Create a service loop of slack at the top and bottom of the arm travel path and secure the cable loosely along the arm — the slack loop absorbs the cable movement as the arm travels; securing tightly in a repeated-flex application fatigues the wire at the bend point and eventually breaks the conductor inside the insulation even when the outside looks intact',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 600 },
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 600 },
      ],
      hint:
        'Cable length: always take the longer safe path over a shorter path through moving parts. ' +
        'Battery position: swap speed wins in competition — 20s vs 90s is a match-deciding difference. ' +
        'Bundling: separate power from signal to prevent sensor interference. ' +
        'Flex: service loops absorb movement — tight securing causes internal wire fatigue.',
      explanation:
        'Design trade-offs reveal how good engineers think:\n\n' +
        '**Cable length**: 8 extra inches of cable weighs almost nothing. ' +
        'A cable cut by a gear train ends the match. The "shorter" path is only better when it is also safer.\n\n' +
        '**Battery position**: weight balance matters — but a robot that misses a match because the battery swap took 90 seconds loses more points than a slight pull to one side. ' +
        'Competition serviceability is a design requirement, not a luxury.\n\n' +
        '**Cable bundling**: motor cables carrying high current generate electromagnetic fields. ' +
        'I2C sensor signals are vulnerable to that interference — intermittent sensor errors at competition are often caused by power-signal cable proximity, not hardware failure.\n\n' +
        '**Flex and service loops**: a wire bent repeatedly at the same point fails internally long before the insulation shows any damage. ' +
        'Service loops let the cable move with the mechanism instead of fighting it. ' +
        '🔧 Design Rule: if it moves, the cable must move with it.',
    },

    // ── 3. Variable-Match — Improve the Layout ───────────────────────────
    {
      id:    'e9-ex-3',
      title: 'Activity 3 — Improve the Layout',
      kind:  'variable-match',
      description:
        'A robot has arrived in the design review with five electrical layout weaknesses. ' +
        'Match each design problem to the correct improvement — and the engineering reason it increases reliability.',
      variableMatch: {
        pairs: [
          { varId: 'vm-long-run',   varName: '📏 Unnecessary 36-inch motor cable run (motor is 10 inches from hub)',  valueId: 'val-long-run'   },
          { varId: 'vm-battery',    varName: '🔋 Battery requires removing 3 cross-braces to access',                  valueId: 'val-battery'    },
          { varId: 'vm-hub-buried', varName: '🧠 Control Hub mounted inside the robot with ports facing inward',        valueId: 'val-hub-buried' },
          { varId: 'vm-crossing',   varName: '⚙️ Sensor cable crosses the path of a spinning intake roller',           valueId: 'val-crossing'   },
          { varId: 'vm-tension',    varName: '📡 Camera cable pulled taut when the camera pans to full rotation',       valueId: 'val-tension'    },
        ],
        values: [
          {
            id: 'val-long-run',
            display:
              'Replace with a correctly sized cable — a 36-inch cable for a 10-inch run has 26 inches of excess that must be bundled, tucked, or folded inside the robot; excess cable increases the number of unsecured sections that can catch on mechanisms, reduces airflow inside the robot frame, and adds unnecessary mass; route the correct-length cable directly with a service loop at the connector only',
          },
          {
            id: 'val-battery',
            display:
              'Redesign the battery mount for direct tool-free access — a battery that requires removing three cross-braces takes 3–5 minutes to swap, which is longer than a full pit window; battery swap speed is a competition reliability factor; mount the battery with a quick-release strap or lever latch accessible from the exterior of the robot with no fastener removal required',
          },
          {
            id: 'val-hub-buried',
            display:
              'Remount the Control Hub on an accessible panel with all ports facing outward — an inward-facing port orientation means every connector inspection or re-seating requires reaching inside the robot frame with no line-of-sight; connector problems found during inspection take 10 seconds to fix with outward-facing ports and 5 minutes with inward-facing ports; the LED must also be visible for status checks',
          },
          {
            id: 'val-crossing',
            display:
              'Reroute the sensor cable away from the roller path entirely — a cable crossing the travel path of a spinning intake roller will be grabbed and cut within one match; no amount of zip-tie securing protects a cable that passes through a rotating part\'s working zone; reroute above, below, or around the roller so no part of the cable can contact the spinning surface under any operating condition',
          },
          {
            id: 'val-tension',
            display:
              'Add a service loop with enough slack to cover the full pan range — a cable pulled taut at any point in the mechanism\'s travel range will fatigue at the tension point; internal conductor breakage from repeated flex tension produces intermittent failures that are impossible to diagnose without re-creating the exact movement that causes the failure; the service loop must have enough length to remain slack at maximum travel in every direction',
          },
        ],
      },
      hint:
        'Long cable run → replace with correct-length cable + service loop only at connector. ' +
        'Battery access blocked → redesign for tool-free exterior access. ' +
        'Hub buried, ports inward → remount accessible, ports outward, LED visible. ' +
        'Cable crossing roller → reroute entirely away from rotating part. ' +
        'Camera cable taut at full pan → add service loop sized for full travel range.',
      explanation:
        'Each layout weakness has a predictable failure mode:\n\n' +
        '**Excess cable**: 26 inches of unused cable is not neutral — it creates loop sections that snag, reduce airflow, and make the robot interior harder to inspect. ' +
        'Correct-length cables keep the layout clean and intentional.\n\n' +
        '**Inaccessible battery**: in a 3-minute pit window, a 5-minute battery swap is impossible. ' +
        'The robot misses the next match. Serviceability is a reliability requirement.\n\n' +
        '**Buried Control Hub**: "I can\'t reach that connector" is not an acceptable answer in a pit inspection. ' +
        'The Control Hub\'s mounting location must support the speed of the work done on the robot.\n\n' +
        '**Cable crossing rotating part**: this is always a disqualifying layout problem. ' +
        'No material, no amount of zip ties, and no tape protects a cable that enters a spinning part\'s operating zone.\n\n' +
        '**Taut camera cable**: repeated tension at a fixed flex point breaks conductors inside the insulation. ' +
        'The failure appears intermittent because it only occurs at specific pan angles — and is extremely difficult to diagnose. ' +
        '🔧 Design Rule: if the mechanism can put tension on a cable, the cable will eventually fail at that point.',
    },

    // ── 4. Fill-Blanks — Build the Best Electrical System ────────────────
    {
      id:    'e9-ex-4',
      title: 'Activity 4 — Build the Best Electrical System',
      kind:  'fill-blanks',
      description:
        'Make the final design decisions for a complete FTC competition robot. ' +
        'Each choice affects the robot\'s Reliability, Ease of Maintenance, Safety, and Competition Readiness scores.',
      codeTemplate:
`// ── FTC ELECTRICAL SYSTEM — Final Design Configuration ───────────────────
//    Five decisions. Four scores. One robot that keeps running.

// ── Decision 1: Battery Location ──────────────────────────────────────────
//   %%BLANK_battery_loc%%

// ── Decision 2: Control Hub Location ─────────────────────────────────────
//   %%BLANK_hub_loc%%

// ── Decision 3: Cable Routing ─────────────────────────────────────────────
//   %%BLANK_routing%%

// ── Decision 4: Sensor Placement ─────────────────────────────────────────
//   %%BLANK_sensor_place%%

// ── Decision 5: Service Access ────────────────────────────────────────────
//   %%BLANK_service%%

// ── Design Score Summary ──────────────────────────────────────────────────
//   Reliability:          [ calculated from decisions above ]
//   Ease of Maintenance:  [ calculated from decisions above ]
//   Safety:               [ calculated from decisions above ]
//   Competition Readiness:[ calculated from decisions above ]`,
      blanks: {
        battery_loc: {
          options: [
            'Low, centered, exterior strap with quick-release latch — maximizes stability, weight balance, and swap speed; the quick-release latch means any team member can swap the battery in under 20 seconds without tools, which is the competition standard for a robot that competes in back-to-back matches',
            'High rear mount with foam padding — the elevated position keeps the battery away from ground-level impacts during field play; foam padding absorbs vibration that could loosen the XT30 connector during aggressive driving; the rear position leaves the robot center clear for mechanisms and game element handling',
            'Interior center with two M3 screws — interior mounting protects the battery from side impacts and theft by opponents reaching into the robot during a match; the two-screw fastening is more mechanically robust than a strap under repeated match-level vibration',
          ],
          correct:
            'Low, centered, exterior strap with quick-release latch — maximizes stability, weight balance, and swap speed; the quick-release latch means any team member can swap the battery in under 20 seconds without tools, which is the competition standard for a robot that competes in back-to-back matches',
        },
        hub_loc: {
          options: [
            'Side panel, ports outward, LED visible, all 4 mounting screws — every port is accessible for inspection and connector service without disassembly; the LED provides instant status information during pre-match inspection; four screws ensure the hub cannot shift under match-level impacts that would otherwise disconnect cables',
            'Top center, ports facing up, zip-tied to a crossmember — upward-facing ports allow connectors to be inserted vertically with gravity assisting the seating; the top center position gives the internal Wi-Fi antenna the best unobstructed signal path to the Driver Hub; zip ties provide vibration resistance without requiring thread-locking compound on the mounting screws',
            'Interior rear, ports facing the robot back panel, one screw plus rubber standoffs — the rubber standoffs provide vibration isolation that reduces stress on the hub PCB; the single structural screw with standoffs is sufficient for the Control Hub\'s light mass; the rear position keeps cable runs uniform in length to all drive motors',
          ],
          correct:
            'Side panel, ports outward, LED visible, all 4 mounting screws — every port is accessible for inspection and connector service without disassembly; the LED provides instant status information during pre-match inspection; four screws ensure the hub cannot shift under match-level impacts that would otherwise disconnect cables',
        },
        routing: {
          options: [
            'Shortest safe path per cable, zip-tied every 4–6 inches, power and signal separated, service loops at all connectors, no cable crossing any moving part — this configuration achieves the highest possible scores for Reliability (no single-point mechanical failure), Ease of Maintenance (every cable identifiable and traceable), and Safety (no short-circuit risk from cable-on-frame contact)',
            'All cables bundled in one main trunk from hub to each quadrant, then branching to individual components — the trunk approach minimizes total zip-tie count and produces a clean, organized appearance; the bundled routing is easy to explain to new team members and makes the system self-documenting; all cables in one path means one zip-tie repair fixes all cables in that section simultaneously',
            'Cables routed along the exterior perimeter of the robot in a ring configuration — perimeter routing ensures every cable is fully visible for inspection without opening the robot; exterior cables can be swapped individually without reaching inside the robot frame; the ring topology means any section of cable can be replaced without disturbing adjacent sections',
          ],
          correct:
            'Shortest safe path per cable, zip-tied every 4–6 inches, power and signal separated, service loops at all connectors, no cable crossing any moving part — this configuration achieves the highest possible scores for Reliability (no single-point mechanical failure), Ease of Maintenance (every cable identifiable and traceable), and Safety (no short-circuit risk from cable-on-frame contact)',
        },
        sensor_place: {
          options: [
            'Each sensor at its required functional position with a strain-relief zip tie 1–2 inches from the port and cable routed away from flex points — functional position is determined by what the sensor must detect; strain relief and flex-free routing prevent the intermittent connector failures that are the most common sensor reliability problem in FTC',
            'All sensors clustered together near the Control Hub to minimize cable length — sensor clustering reduces total cable mass and simplifies inspection because all sensors are in one location; shorter I2C cable runs reduce signal degradation and the probability of intermittent failures under vibration',
            'Sensors mounted at the highest point on the robot to maximize detection range — elevated sensors have the widest field of view and are furthest from floor-level obstacles and game element interference; height is the single most important factor for sensor detection reliability in FTC',
          ],
          correct:
            'Each sensor at its required functional position with a strain-relief zip tie 1–2 inches from the port and cable routed away from flex points — functional position is determined by what the sensor must detect; strain relief and flex-free routing prevent the intermittent connector failures that are the most common sensor reliability problem in FTC',
        },
        service: {
          options: [
            'Every critical component reachable with one hand in under 30 seconds without tools — battery swap, Control Hub port access, and power switch reachable without disassembly; service access speed is a competition design requirement, not a convenience; a robot that requires tools to perform pit service between matches is a reliability liability',
            'Components arranged for mechanical protection rather than service speed — protected components survive field collisions that would damage externally accessible parts; a component that survives the match is more reliable than one that is fast to service but frequently damaged',
            'Components accessible from the robot top — top access means service can be performed by reaching down into the robot without tilting or turning it over; top-access service is faster than side-access for most repairs because the technician can see all components from the standing position without bending',
          ],
          correct:
            'Every critical component reachable with one hand in under 30 seconds without tools — battery swap, Control Hub port access, and power switch reachable without disassembly; service access speed is a competition design requirement, not a convenience; a robot that requires tools to perform pit service between matches is a reliability liability',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 500 },
        { kind: 'forward', duration: 800 },
        { kind: 'idle',    duration: 500 },
      ],
      hint:
        'Battery: low, centered, quick-release. ' +
        'Control Hub: side panel, ports out, all 4 screws. ' +
        'Routing: shortest safe path, separated, zip-tied, service loops. ' +
        'Sensors: functional position + strain relief. ' +
        'Service: every critical part reachable in under 30 seconds without tools.',
      explanation:
        'When all five decisions are made correctly, the robot scores maximum on all four dimensions:\n\n' +
        '**Reliability**: low battery (stable), all-four-screw hub (no shifting), service loops (no flex fatigue), ' +
        'separated cables (no EMI), sensors with strain relief (no intermittent failures). ' +
        'Each individual decision eliminates a specific failure mode.\n\n' +
        '**Ease of Maintenance**: ports outward, quick-release battery, one-hand access. ' +
        'Maintenance speed is designed in — not discovered in the pit.\n\n' +
        '**Safety**: correct cable routing with no cable-on-frame contact, no cables near moving parts, ' +
        'and a power switch reachable for an emergency stop.\n\n' +
        '**Competition Readiness**: a robot with all five correct decisions can be battery-swapped, ' +
        'fully inspected, and staged for the field in under 3 minutes — the actual pit window.\n\n' +
        '⚡ Design Principle: the best electrical system is the one that keeps running when everything else is going wrong.',
    },

    // ── 5. Read-Only — Mission Challenge ─────────────────────────────────
    {
      id:    'e9-ex-5',
      title: '⭐ Mission Challenge — Electrical Design Review',
      kind:  'read-only',
      description:
        'You have completed all four activities. Now apply everything in the Mission Challenge. ' +
        'Your team is preparing a brand-new robot for its first competition. ' +
        'Review the complete electrical system design and make final improvements before inspection.',
      code:
`// ── ELECTRICAL DESIGN REVIEW — Competition Readiness Report ──────────────
//    Engineer: YOU · Robot: APEX-1 · Target: First Competition

// ── Component Placement Review ────────────────────────────────────────────
//   Battery:     Low, centered, quick-release latch  ✅  (swap time: 18 sec)
//   Control Hub: Side panel, ports outward, LED visible, 4 screws  ✅
//   Power Switch: Right exterior panel, one-hand reach, no tools required  ✅
//
//   Problem found: Distance sensor mounted adjacent to drive motor  ⚠️
//   Fix applied:   Relocated sensor to front bumper — correct detection angle  🔧
//   Problem found: Encoder cable routed over top of gear train  ⚠️
//   Fix applied:   Rerouted below gear train along frame rail  🔧

// ── Cable Routing Review ──────────────────────────────────────────────────
//   Motor cables:  Shortest safe path, zip-tied every 5 inches  ✅
//   Servo cables:  Service loops at each connector, no taut sections  ✅
//   Sensor cables: Strain-relief zip tie at each port, flex-free routing  ✅
//   Separation:    Power cables and signal cables on separate paths  ✅
//
//   Problem found: Claw servo cable pulled taut at full open position  ⚠️
//   Fix applied:   Added 2-inch service loop at servo connector  🔧

// ── Service Access Review ─────────────────────────────────────────────────
//   Battery swap:       18 seconds, no tools  ✅
//   XT30 inspection:    One hand reach, ports facing out  ✅
//   Control Hub LED:    Visible without opening robot  ✅
//   Power switch:       Reachable in 2 seconds  ✅

// ── Final Design Score ────────────────────────────────────────────────────
//   Problems Identified:     3  (sensor position + encoder cable + servo loop)
//   Problems Corrected:      3
//   Problems Remaining:      0
//
//   Reliability:             ████████████  Excellent
//   Ease of Maintenance:     ████████████  Excellent
//   Safety:                  ████████████  Excellent
//   Competition Readiness:   ████████████  100% — APEX-1 cleared for competition

// Press Continue to begin the Knowledge Check Quiz.`,
      highlightLines: [20],
    },

  ],

  // ── Knowledge Check Quiz — 5 Questions ────────────────────────────────────
  quiz: [
    {
      question:
        'Why should the battery be mounted low and centered on an FTC robot, and why does the mount mechanism matter?',
      choices: [
        'Low and centered placement keeps the center of mass stable for consistent driving performance; the mount mechanism determines battery swap speed, which is a competition reliability factor — a battery that takes 90 seconds to swap can cause the robot to miss the next match in a back-to-back scheduling window',
        'Low and centered placement moves the battery away from the Control Hub, which prevents voltage spikes from the battery from corrupting the hub\'s I2C bus; the mount mechanism determines whether the battery can shift during aggressive driving, which causes the XT30 connector to experience repeated plug-unplug cycles',
        'Low and centered placement gives the battery the maximum physical separation from the driver station Wi-Fi antenna, which prevents the battery\'s power output from interfering with the Control Hub\'s wireless communication; the mount must be metallic to act as a Faraday shield against this interference',
        'Low and centered placement ensures the battery drains uniformly in all driving directions because gravity distributes the electrolyte evenly inside the cells; off-center mounting causes the cells on the low side to drain faster, reducing total match runtime by 15–20% compared to a centered battery',
      ],
      correctIndex: 0,
      explanation:
        'A low, centered battery keeps the robot stable — it does not tip under acceleration and does not pull to one side under full motor load. ' +
        'But the mount is equally critical: a battery held by three cross-braces that takes 90 seconds to swap becomes a competition liability when the pit window is 3 minutes. ' +
        'Quick-release latches and exterior-accessible straps are design requirements, not conveniences. ' +
        'Battery swap speed is a designed characteristic, not an afterthought.',
    },
    {
      question:
        'What is the most important reason to separate power cables (motor) from signal cables (sensor/servo) during cable routing?',
      choices: [
        'High-current motor cables generate electromagnetic interference (EMI) that can corrupt I2C sensor signals — routing power and signal cables separately prevents intermittent sensor read errors that are difficult to diagnose because they appear random rather than consistently reproducible',
        'Motor cables carry 12V while sensor cables carry 3.3V or 5V — if the cables contact each other, the higher voltage can travel along the signal cable and damage the sensor\'s internal electronics; physical separation prevents cross-contamination of voltage levels between the two cable types',
        'Power cables heat up during operation due to resistive losses, and heat transfer to adjacent signal cables causes the cable insulation to soften and become sticky — separated routing prevents the signal cables from bonding to the power cables during a match and tearing when the robot is serviced',
        'FTC rules require physical separation of power and signal cables as a safety regulation — robots that do not meet the cable separation requirement fail official inspection and cannot compete; separation is a compliance requirement rather than an engineering best practice',
      ],
      correctIndex: 0,
      explanation:
        'Motor cables carrying high current generate electromagnetic fields that induce noise on adjacent signal cables. ' +
        'I2C sensors are particularly vulnerable because the protocol uses voltage threshold detection that is easily confused by nearby EMI. ' +
        'The result is intermittent sensor read errors that appear at random during matches — often caused by driving at full speed when motor current is highest. ' +
        'Separating power and signal cables by 1–2 inches eliminates this interference source. ' +
        'Teams that experience "random" sensor failures during competition should audit their cable routing for power-signal proximity.',
    },
    {
      question:
        'A mechanism arm travels through a 12-inch range of motion. A servo cable runs along the arm. What is the correct way to manage this cable?',
      choices: [
        'Create a service loop with enough slack to remain loose throughout the full range of arm motion, and secure the cable loosely to the arm so it can move with the mechanism — a cable pulled taut at any travel point will fatigue internally at the tension location and fail intermittently before showing any external damage',
        'Secure the cable tightly to the arm along its entire length so it cannot catch on game elements or other mechanisms — a loose cable snag is more dangerous than cable fatigue because snags cause instant catastrophic failure while fatigue is gradual and predictable',
        'Route the cable in a fixed overhead arc from the robot frame to the arm tip without securing it to the arm at all — a free-hanging arc cable has no points of repeated bending because it redistributes flex across the entire arc length rather than concentrating it at one point',
        'Replace the servo cable with a wireless servo controller so that no cable needs to follow the arm through its range of motion — wireless servo controllers eliminate all cable management concerns for moving mechanisms and are approved for use in FTC competition',
      ],
      correctIndex: 0,
      explanation:
        'A wire bent repeatedly at the same point accumulates fatigue damage in the conductor — the metal crystalizes and eventually cracks inside the insulation. ' +
        'The failure appears intermittent because it only occurs when the arm is at the angle that stresses the fatigue point. ' +
        'The insulation looks fine. The robot works on the pit table. It fails at the worst moment on the field. ' +
        'Service loops absorb the movement. The cable moves with the mechanism instead of fighting it. ' +
        'The service loop must be large enough to remain slack at maximum travel in every direction the mechanism can reach.',
    },
    {
      question:
        'During a design review, you find that the Control Hub is mounted inside the robot with all ports facing the interior frame wall. What is the problem and the correct fix?',
      choices: [
        'Inward-facing ports require reaching inside the robot frame to inspect or re-seat any connector — a 10-second connector fix becomes a 5-minute operation; remount the Control Hub on an accessible side panel with all ports facing outward and all four mounting screws installed so the LED is visible for pre-match status checks',
        'Inward-facing ports cause the Wi-Fi antenna inside the Control Hub to be blocked by the metal robot frame — metal enclosures create a Faraday cage effect that attenuates the Wi-Fi signal; remount the hub at the top of the robot facing upward so the antenna has an unobstructed path to the Driver Hub',
        'Inward-facing ports cause cable tension on all connected cables because the cable runs must bend 180 degrees to exit the hub and reach the robot interior — the bend radius at each port is below the minimum for the cable jacket and will cause conductor fatigue within the first competition day',
        'Inward-facing ports violate the REV Control Hub mounting specification, which requires all ports to face either upward or toward the robot exterior to ensure the internal cooling fan receives adequate airflow; incorrect mounting orientation can cause the hub to overheat under sustained motor load and trigger a thermal shutdown',
      ],
      correctIndex: 0,
      explanation:
        'A Control Hub with inward-facing ports looks neat from the outside but creates a service nightmare in the pit. ' +
        'Every connector inspection, re-seating, or cable swap requires reaching past other components with no line of sight. ' +
        'A 10-second fix becomes a 5-minute operation that may require partial disassembly. ' +
        'Under competition time pressure, that is the difference between making the next match and missing it. ' +
        'Correct placement: accessible side panel, all ports facing outward, LED visible without opening the robot, ' +
        'all four mounting screws installed so the hub cannot shift under impact.',
    },
    {
      question:
        'What four scores should every FTC electrical system design be evaluated against before competition?',
      choices: [
        'Reliability, Ease of Maintenance, Safety, and Competition Readiness — these four dimensions cover mechanical durability of connections, speed and simplicity of pit service, protection from short-circuit and cable hazards, and the robot\'s ability to perform across multiple back-to-back matches without failure',
        'Speed, Precision, Weight, and Cost — an FTC electrical system should optimize for minimum weight to maximize mechanism payload, minimum cost to keep the team within budget, and maximum signal speed to reduce sensor latency and improve autonomous performance',
        'Voltage, Current, Resistance, and Power — the four electrical quantities from Ohm\'s Law are the only objective metrics for evaluating a robot\'s electrical system; all other evaluation criteria are subjective and cannot be measured consistently across different robot designs',
        'Waterproofing, Heat Dissipation, Shock Resistance, and Cable Length — competition robots are exposed to field debris and opponent contact; the electrical system must be evaluated against physical protection criteria first because a component that cannot survive the field cannot be reliable regardless of its design quality',
      ],
      correctIndex: 0,
      explanation:
        'The four design scores cover every dimension of competition electrical performance:\n\n' +
        '**Reliability**: will it keep running through all matches at the tournament? ' +
        '(connector seating, cable routing, component mounting)\n\n' +
        '**Ease of Maintenance**: can problems be found and fixed quickly in the pit? ' +
        '(port accessibility, battery swap speed, service tool requirements)\n\n' +
        '**Safety**: does the design prevent short circuits, cable damage, and fire risk? ' +
        '(cable routing, insulation integrity, no cables near moving parts)\n\n' +
        '**Competition Readiness**: can the robot be fully staged for the field in under 3 minutes? ' +
        '(all four scores combined determine whether the robot can compete through a full multi-match event)\n\n' +
        'A robot that scores well on all four is designed like a competition robot — not just a robot that works in the lab.',
    },
  ],
};
