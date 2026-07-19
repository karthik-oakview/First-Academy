import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-038 — "Wiring & Cable Management – Building Reliable Electrical Systems" (E5) ──
// Electrical Academy lesson 5 — proper cable routing, connector management,
// strain relief, and how wiring quality directly determines robot reliability.
// 100 XP · Wiring Expert badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_E5: StudioLesson = {
  missionId:  'MSN-038',
  title:      'Wiring & Cable Management – Building Reliable Electrical Systems',
  subtitle:   'Learn to route cables safely, secure connectors correctly, add strain relief, and avoid the wiring mistakes that cause match failures.',
  xp:         100,
  badge:      'e5-wiring-expert',
  badgeEmoji: '🔌',
  badgeLabel: 'Wiring Expert',
  passThreshold: 4,

  completionMessage:
    'Outstanding work, Engineer. You can now build wiring systems that survive a full FTC season. ' +
    'You know how to route cables away from moving parts, add strain relief at every connector, ' +
    'leave the right amount of slack at moving joints, and diagnose the wiring problems that cause match failures. ' +
    'Inspectors notice organized wiring — and so do the robots that keep running when others stop.',

  exercises: [

    // ── 1. Fill-Blanks — Good Wiring vs Bad Wiring ───────────────────────────
    {
      id:    'e5-ex-1',
      title: 'Activity 1 — Good Wiring vs Bad Wiring',
      kind:  'fill-blanks',
      description:
        'Two robot wiring layouts are documented below. For each wiring decision, identify which practice is correct ' +
        'and understand why the wrong approach causes match failures, hardware damage, or inspection violations. ' +
        'FTC inspectors check wiring — and judges notice it too.',
      codeTemplate:
`// ── WIRING AUDIT REPORT — Robot APEX-7 ───────────────────────────────────
//    Pre-competition wiring inspection: 5 areas reviewed

// ── Area 1: Drive Motor Cable Routing ────────────────────────────────────
//
//   Layout A: Cables routed along the inner frame rail, zip-tied every 8cm,
//             no cable within 3cm of any wheel or drive shaft rotation path.
//
//   Layout B: Cables run diagonally across the chassis for shortest path,
//             no zip ties, cables hanging within 1cm of spinning drive wheels.
//
//   Which layout follows correct practice?
//   %%BLANK_drive_route%%

// ── Area 2: Servo Cables at Moving Mechanisms ─────────────────────────────
//
//   Layout A: Each servo cable has 4cm of extra slack looped near the pivot
//             point, allowing the cable to flex as the mechanism travels its
//             full range of motion without tension on the connector.
//
//   Layout B: Each servo cable is cut to the exact minimum length between
//             the servo and the Control Hub, with no extra slack anywhere.
//
//   Which layout follows correct practice?
//   %%BLANK_servo_slack%%

// ── Area 3: Battery Cable Strain Relief ──────────────────────────────────
//
//   Layout A: The XT30 battery cable is zip-tied to the frame within 2cm
//             of the connector on both ends. The cable is also secured at
//             two additional points along its length to the battery tray.
//
//   Layout B: The battery cable hangs freely from the battery to the
//             Control Hub with no zip ties. The connector carries all
//             mechanical stress from cable weight and robot vibration.
//
//   Which layout follows correct practice?
//   %%BLANK_battery%%

// ── Area 4: Cables Near Moving Parts ─────────────────────────────────────
//
//   Layout A: Every cable is routed outside the full sweep zone of all
//             gears, wheels, and arms. Each cable is then zip-tied to a
//             fixed structural member before it reaches the moving zone.
//
//   Layout B: Cables take the shortest available path between connection
//             points, passing through whatever space is available,
//             including gaps between gears and over rotating shafts.
//
//   Which layout follows correct practice?
//   %%BLANK_near_moving%%

// ── Area 5: Cable Securing Intervals ─────────────────────────────────────
//
//   Layout A: Cables are secured every 5-10cm on all long runs. No
//             unsecured cable span is longer than one hand-width.
//             Short cables between nearby connectors are individually secured.
//
//   Layout B: Cables are secured only at their two endpoints (the connector
//             and the port). The middle sections hang freely to make
//             maintenance and future cable swaps easier.
//
//   Which layout follows correct practice?
//   %%BLANK_securing%%`,
      blanks: {
        drive_route: {
          options: [
            'Layout A — routing along the frame with zip ties every 8cm keeps cables away from the drive wheels; an unsecured cable near a spinning wheel will be caught, pulled, and disconnected mid-match; the shortest diagonal path is always wrong when it crosses a wheel\'s rotation zone',
            'Layout B — shorter cable runs reduce the total resistance in the circuit, improving motor performance; the few milliseconds it takes a caught cable to disconnect are usually long enough to complete the robot\'s scoring task before the failure matters',
          ],
          correct: 'Layout A — routing along the frame with zip ties every 8cm keeps cables away from the drive wheels; an unsecured cable near a spinning wheel will be caught, pulled, and disconnected mid-match; the shortest diagonal path is always wrong when it crosses a wheel\'s rotation zone',
        },
        servo_slack: {
          options: [
            'Layout A — the 4cm slack loop allows the cable to flex through the mechanism\'s full range without putting tension on the connector; a cable cut to exact minimum length will pull the connector out of the servo or port when the mechanism reaches its extreme position, causing an immediate and difficult-to-diagnose failure',
            'Layout B — exact-length cables are cleaner, lighter, and reduce the chance of the slack loop catching on other mechanisms; if the servo connector is properly seated and the mechanism\'s range is within design spec, there is never enough tension to pull the connector loose',
          ],
          correct: 'Layout A — the 4cm slack loop allows the cable to flex through the mechanism\'s full range without putting tension on the connector; a cable cut to exact minimum length will pull the connector out of the servo or port when the mechanism reaches its extreme position, causing an immediate and difficult-to-diagnose failure',
        },
        battery: {
          options: [
            'Layout A — strain relief zip ties within 2cm of both XT30 connectors transfer mechanical stress (cable weight, vibration, accidental tugs) to the zip tie and frame, not the connector contacts; the high-current battery connection is the single most critical electrical joint on the robot and must not be stressed',
            'Layout B — freely hanging battery cables are easier to disconnect quickly between matches for charging; the XT30 connector\'s metal housing and spring-loaded contacts are designed to withstand continuous mechanical stress, so strain relief is an optional quality improvement, not a safety requirement',
          ],
          correct: 'Layout A — strain relief zip ties within 2cm of both XT30 connectors transfer mechanical stress (cable weight, vibration, accidental tugs) to the zip tie and frame, not the connector contacts; the high-current battery connection is the single most critical electrical joint on the robot and must not be stressed',
        },
        near_moving: {
          options: [
            'Layout A — routing outside every sweep zone and securing to fixed structure before the moving zone guarantees cables cannot contact moving parts; a cable that touches a gear for even one rotation will be shredded or pulled through the gearbox, destroying both the cable and potentially the mechanism',
            'Layout B — modern FTC robots are designed with cable channels integrated into the structural members; cables routed through the shortest available path automatically stay inside these channels without additional securing; zip-tying to frame members is redundant and adds unnecessary weight',
          ],
          correct: 'Layout A — routing outside every sweep zone and securing to fixed structure before the moving zone guarantees cables cannot contact moving parts; a cable that touches a gear for even one rotation will be shredded or pulled through the gearbox, destroying both the cable and potentially the mechanism',
        },
        securing: {
          options: [
            'Layout A — securing every 5-10cm prevents cables from shifting during match vibration and contact events; an unsecured mid-span cable vibrates at its natural frequency during driving, fatiguing the wire at the connector and eventually snapping it internally; organized cables also speed up troubleshooting because individual cable runs are visible and traceable',
            'Layout B — securing only at endpoints is standard practice among experienced FTC teams because it dramatically reduces pit-time for maintenance and cable swaps; cables that are zip-tied at every 8cm require full removal of all ties to replace a single cable, which is impractical in a 12-minute pit window',
          ],
          correct: 'Layout A — securing every 5-10cm prevents cables from shifting during match vibration and contact events; an unsecured mid-span cable vibrates at its natural frequency during driving, fatiguing the wire at the connector and eventually snapping it internally; organized cables also speed up troubleshooting because individual cable runs are visible and traceable',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Good wiring: route along frame members, not diagonally. ' +
        'Moving mechanisms: always leave 3-4cm slack at the joint. ' +
        'Battery cable: zip-tie within 2cm of both XT30 connectors (strain relief). ' +
        'Near gears/wheels: route OUTSIDE the sweep zone, never through it. ' +
        'Securing interval: every 5-10cm, no unsecured span longer than one hand-width.',
      explanation:
        'Five wiring rules that experienced FTC teams follow on every build:\n\n' +
        '1. **Route along structure**: cables take the frame path, not the shortest path. ' +
        'Shortest path almost always crosses moving zones.\n\n' +
        '2. **Leave slack at every moving joint**: mechanisms travel farther than expected and ' +
        'exact-length cables get yanked out. 3-4cm of slack is the safety margin.\n\n' +
        '3. **Strain relief at every connector**: the XT30 battery connection carries 20+ amps. ' +
        'A zip tie 2cm from the connector means a vibration or tug stresses the tie, not the contact.\n\n' +
        '4. **Never route through a sweep zone**: gears and wheels eat cables in one rotation. ' +
        'There is no recovery once a cable is shredded in a gearbox mid-match.\n\n' +
        '5. **Secure every 5-10cm**: unsecured cable spans vibrate and fatigue. ' +
        'A cable that looks fine externally can have broken internal conductors from vibration damage — ' +
        'causing intermittent failures that are nearly impossible to find during a match.\n\n' +
        '🔌 Inspection Tip: FTC head referees and inspectors appreciate clean wiring. ' +
        'Organized cables demonstrate engineering maturity and make it much easier to pass inspection quickly.',
    },

    // ── 2. Variable-Match — Match the Cable ──────────────────────────────────
    {
      id:    'e5-ex-2',
      title: 'Activity 2 — Match the Cable',
      kind:  'variable-match',
      description:
        'Match each cable or connector type to the device it connects. ' +
        'Using the wrong cable type or connector results in devices that don\'t function, ' +
        'hardware damage from incorrect voltage, or intermittent failures that are nearly impossible to diagnose.',
      variableMatch: {
        pairs: [
          { varId: 'vm-xt30',     varName: '🔋 XT30 High-Current Cable',   valueId: 'val-battery'  },
          { varId: 'vm-motor',    varName: '⚙️ XT30 Motor Power Cable',     valueId: 'val-motor'    },
          { varId: 'vm-servo',    varName: '🦾 3-Pin Servo Cable (GND/PWR/SIG)', valueId: 'val-servo'    },
          { varId: 'vm-i2c',      varName: '🌈 4-Pin JST I2C Cable',        valueId: 'val-i2c'     },
          { varId: 'vm-digital',  varName: '🔲 3-Pin Digital Cable',        valueId: 'val-digital'  },
        ],
        values: [
          { id: 'val-battery',  display: 'Main Battery — high-current connection (up to 40A); the XT30 connector is rated for 30A continuous; always add strain relief within 2cm of this connector' },
          { id: 'val-motor',    display: 'DC Drive Motor — carries 12V at up to 20A continuous; keyed connector prevents reversal; plugs into Control Hub Motor Port (XT30 receptacle)' },
          { id: 'val-servo',    display: 'Servo Motor — 5V regulated power on the center pin, ground on the outer pin, PWM signal on the remaining pin; polarity matters: check the black (GND) wire position before plugging in' },
          { id: 'val-i2c',     display: 'Color Sensor / Distance Sensor — 4-pin JST carries VCC, GND, SDA, and SCL; the I2C bus allows multiple sensors on one cable run at different device addresses' },
          { id: 'val-digital',  display: 'Touch Sensor — 3-pin connector carries VCC, GND, and a single digital signal (HIGH/LOW); the signal wire tells the Control Hub whether the button is pressed' },
        ],
      },
      hint:
        'XT30 = high current (battery + motor power). Both use XT30 but the battery cable is heavier gauge. ' +
        'Servo = 3-pin (GND center, or check the black wire). ' +
        'I2C = 4-pin JST (VCC/GND/SDA/SCL) → Color and Distance sensors. ' +
        'Digital = 3-pin (VCC/GND/SIG) → Touch sensor (simple HIGH/LOW).',
      explanation:
        'Two important connector distinctions:\n\n' +
        '**Both the battery cable and the motor power cable use XT30 connectors** — but they are different gauges. ' +
        'The battery cable uses heavier wire (typically 12 AWG) to handle 30-40A startup current. ' +
        'Motor cables are lighter (typically 16 AWG) because individual motors draw far less current. ' +
        'Never substitute a motor cable for a battery cable — the thinner wire will overheat.\n\n' +
        '**Servo cables and digital cables both use 3-pin connectors** — but the pinouts differ by manufacturer. ' +
        'Always check which pin is ground (usually the black wire or the pin closest to the outer edge of the port). ' +
        'Inserting a servo cable backward applies voltage to the signal pin and can destroy the servo\'s electronics.\n\n' +
        '**I2C cables are 4-pin** because they need two data wires (SDA and SCL) in addition to power and ground. ' +
        'This is what allows multiple I2C sensors to share a single cable run on the same bus.',
    },

    // ── 3. Fill-Blanks — Find the Wiring Problems ────────────────────────────
    {
      id:    'e5-ex-3',
      title: 'Activity 3 — Find the Wiring Problems',
      kind:  'fill-blanks',
      description:
        'Five wiring problems found during pit inspection. For each one, identify the specific problem ' +
        'and the best fix. Catching these issues before a match prevents failures that are impossible to repair on the field.',
      codeTemplate:
`// ── WIRING PROBLEM REPORT — Robot APEX-7 ─────────────────────────────────
//    Pit crew inspection: 5 problems found

// ── Problem 1: Intermittent Motor Dropout ─────────────────────────────────
//   The left front drive motor cuts out randomly during hard driving.
//   The XT30 cable appears connected when the robot is stationary,
//   but the motor loses power during sharp turns and collisions.
//   Specific problem and fix: %%BLANK_loose_connector%%

// ── Problem 2: Cable Against the Drive Wheel ──────────────────────────────
//   An encoder cable runs from the left drive motor to the Control Hub
//   via the shortest path — directly behind the left drive wheel,
//   within 5mm of the wheel's outer edge.
//   Specific problem and fix: %%BLANK_cable_wheel%%

// ── Problem 3: Servo Cable Pulled Tight ───────────────────────────────────
//   The claw servo was wired with a cable cut to exact minimum length.
//   When the claw opens to its maximum position, the cable becomes
//   completely taut with no slack remaining.
//   Specific problem and fix: %%BLANK_tight_cable%%

// ── Problem 4: Encoder Cable Over Gear Teeth ──────────────────────────────
//   To reach the shortest path to the Control Hub, the right-side
//   drivetrain encoder cable passes directly over the outer face of
//   the first reduction gear in the gearbox.
//   Specific problem and fix: %%BLANK_cable_gear%%

// ── Problem 5: Battery Cable Without Strain Relief ────────────────────────
//   The main battery XT30 cable connects directly from the battery
//   to the Control Hub power input with no zip ties anywhere along
//   its length. The connector is seated but unsupported.
//   Specific problem and fix: %%BLANK_no_strain%%`,
      blanks: {
        loose_connector: {
          options: [
            'The XT30 connector is not fully seated — XT30 connectors require firm, deliberate insertion until they click; a partially inserted connector makes contact when stationary but the contact force drops during vibration and impacts, causing dropout; press the connector firmly until it clicks, then tug to confirm it is locked, and optionally add a cable retainer clip',
            'The motor port on the Control Hub is failing — high-current draw during sharp turns exceeds the port\'s maximum rated current and triggers an internal thermal cutoff; reduce the motor\'s maximum power setting in code from 1.0 to 0.85 to stay within the port\'s safe operating range',
            'The motor\'s internal brushes are making intermittent contact — DC motors with worn brushes lose contact during rapid direction changes; replace the motor and retain the old one as a backup for use during low-stakes driver practice sessions only',
            'The OpMode is commanded to stop the motor during turning — a gamepad input mapping error causes the left front motor\'s power to be set to zero whenever the driver pushes the stick diagonally; correct the mecanum drive math in the TeleOp code to apply the correct power value on all turning vectors',
          ],
          correct: 'The XT30 connector is not fully seated — XT30 connectors require firm, deliberate insertion until they click; a partially inserted connector makes contact when stationary but the contact force drops during vibration and impacts, causing dropout; press the connector firmly until it clicks, then tug to confirm it is locked, and optionally add a cable retainer clip',
        },
        cable_wheel: {
          options: [
            'The cable is in the wheel\'s rotation path — when the robot drives or the wheel flexes over a bump, the wheel will contact the cable; even a single wheel contact can shred the cable\'s insulation and short the encoder signal line to ground; reroute the cable inside the chassis frame, secure it every 5cm with zip ties, and verify that no cable is within 2cm of any wheel at full suspension travel',
            'The cable is too close to the wheel\'s magnetic field — the motor\'s magnetic field extends 5-10mm past the wheel surface and induces noise into nearby signal cables; the solution is to use shielded encoder cable, available from GoBilda, which blocks electromagnetic interference without requiring rerouting',
            'The cable is creating aerodynamic drag — at competition driving speeds the cable flap generates turbulence that makes the robot harder to control; route the cable flat against the chassis to eliminate drag and improve driver feel',
            'The cable is reducing wheel traction — the cable touching the wheel surface acts as a friction brake that reduces grip asymmetrically, causing the robot to pull left; remove the cable contact to restore full traction on the left drive wheel',
          ],
          correct: 'The cable is in the wheel\'s rotation path — when the robot drives or the wheel flexes over a bump, the wheel will contact the cable; even a single wheel contact can shred the cable\'s insulation and short the encoder signal line to ground; reroute the cable inside the chassis frame, secure it every 5cm with zip ties, and verify that no cable is within 2cm of any wheel at full suspension travel',
        },
        tight_cable: {
          options: [
            'No slack at the moving joint — when the claw opens fully the taut cable pulls with force on the servo connector and the Control Hub servo port; over 20-30 cycles this tension will pull the 3-pin connector loose, causing the claw to lose signal mid-match; replace the cable with one that has 3-4cm of extra slack looped near the pivot point and secure the slack loop to a fixed structure with a loose zip tie',
            'The cable is too long for the port — servo ports only accept cables up to the rated slack limit of 5cm; a cable with more than 5cm of slack will cause the servo to oscillate because the extra cable length adds inductance to the PWM signal line; use only exact-length cables when connecting to servo ports',
            'The cable is the wrong gauge — minimum-length cables must use 26 AWG wire to minimize stiffness at the connector; if the cable was built with 22 AWG wire it is too stiff to flex at the connector and the pulling force is transmitted directly to the solder joint inside the servo housing',
            'The claw mechanism needs a software end-stop — the servo should never be commanded past 0.85 position to prevent the cable from going fully taut; add a max position clamp in the OpMode and the cable length becomes irrelevant',
          ],
          correct: 'No slack at the moving joint — when the claw opens fully the taut cable pulls with force on the servo connector and the Control Hub servo port; over 20-30 cycles this tension will pull the 3-pin connector loose, causing the claw to lose signal mid-match; replace the cable with one that has 3-4cm of extra slack looped near the pivot point and secure the slack loop to a fixed structure with a loose zip tie',
        },
        cable_gear: {
          options: [
            'The cable crosses a gear\'s rotation path — when the gear turns, the teeth will catch the cable and either shred its insulation in seconds or pull the entire cable through the gearbox, destroying the encoder cable and potentially jamming the gearbox; reroute the cable completely around the outside of the gearbox enclosure, secure it to the gearbox frame mount, and verify clearance at every gear\'s maximum tooth reach',
            'The cable is creating magnetic interference with the gear\'s metal — steel gears magnetize slightly over time and can induce noise into nearby encoder cables, causing false position counts; switch to a plastic or aluminum gear at the first reduction stage to eliminate the interference source',
            'The cable is adding friction to the gear rotation — contact between the cable insulation and the gear\'s outer surface creates a braking torque that reduces gearbox efficiency; a 5-10% efficiency loss over the first reduction stage is acceptable, but above 10% the motor current draw increases to the point of overheating',
            'The cable needs a ferrite bead — wrapping the encoder cable around a ferrite core before it passes near the gear absorbs the high-frequency switching noise generated by the gear teeth passing close to the cable, restoring clean encoder counts without rerouting',
          ],
          correct: 'The cable crosses a gear\'s rotation path — when the gear turns, the teeth will catch the cable and either shred its insulation in seconds or pull the entire cable through the gearbox, destroying the encoder cable and potentially jamming the gearbox; reroute the cable completely around the outside of the gearbox enclosure, secure it to the gearbox frame mount, and verify clearance at every gear\'s maximum tooth reach',
        },
        no_strain: {
          options: [
            'No strain relief — the XT30 connector is the only mechanical support for the cable; robot vibration, driver collisions, and battery swap forces all act directly on the connector\'s crimped terminals and the solder joint where the wire meets the connector; add a zip tie within 2cm of the connector body on both the battery end and the Control Hub end so mechanical stress is transferred to the zip tie and frame, not the electrical contact',
            'No strain relief is needed for XT30 connectors — the XT30 is a locking connector rated for 10,000 insertion cycles; its internal spring contact maintains constant pressure even under vibration and lateral forces; strain relief is only required for the 3-pin servo connectors, which have no locking mechanism',
            'The cable is too long — a battery cable without strain relief that also has excess length creates a pendulum effect that amplifies vibration forces on the connector; shorten the cable to the minimum length and the pendulum effect is eliminated, removing the need for strain relief',
            'Replace with an Anderson Powerpole connector — the Powerpole\'s ratcheting housing provides built-in strain relief and is the standard high-current connector used in professional robotics; it does not require additional zip tie strain relief and is approved for FTC competition use',
          ],
          correct: 'No strain relief — the XT30 connector is the only mechanical support for the cable; robot vibration, driver collisions, and battery swap forces all act directly on the connector\'s crimped terminals and the solder joint where the wire meets the connector; add a zip tie within 2cm of the connector body on both the battery end and the Control Hub end so mechanical stress is transferred to the zip tie and frame, not the electrical contact',
        },
      },
      robotBehavior: [{ kind: 'idle', duration: 2000 }],
      hint:
        'Intermittent dropout → XT30 not fully clicked in — press until it locks, then tug. ' +
        'Cable near wheel → reroute inside frame, 2cm minimum clearance at full travel. ' +
        'Cable pulled tight → no slack at moving joint; add 3-4cm slack loop. ' +
        'Cable over gear → immediate reroute around gearbox exterior — gears eat cables instantly. ' +
        'No strain relief → zip tie within 2cm of BOTH ends of the battery cable.',
      explanation:
        'Five wiring problems, five patterns:\n\n' +
        '1. **Intermittent dropout** = partially seated connector. Stationary contact ≠ reliable contact. ' +
        'The XT30 click is mandatory.\n\n' +
        '2. **Cable near wheel** = pre-failure condition. The wheel hasn\'t eaten it yet, ' +
        'but it will. Any cable within the wheel\'s plane must be rerouted before it touches.\n\n' +
        '3. **Tight cable** = tension failure waiting to happen. ' +
        'Mechanisms always reach their extremes during matches. Exact-length cables always pull loose eventually.\n\n' +
        '4. **Cable over gear** = the most catastrophic wiring mistake. ' +
        'Gear teeth move at high speed and shred cables in one rotation. No cable can cross a gear\'s tooth path.\n\n' +
        '5. **No strain relief** = slow failure mode. The battery connection handles 20-40A. ' +
        'Vibration loosens crimped terminals over hundreds of matches. ' +
        'Strain relief makes this the last joint that fails, not the first.',
    },

    // ── 4. Fill-Blanks — Build a Reliable Wiring Layout ─────────────────────
    {
      id:    'e5-ex-4',
      title: 'Activity 4 — Build a Reliable Wiring Layout',
      kind:  'fill-blanks',
      description:
        'Apply the wiring rules to specific layout decisions. For each decision point on robot APEX-7, ' +
        'choose the correct approach. These choices determine whether the robot finishes every match ' +
        'or has wiring failures that the pit crew cannot fix in time.',
      codeTemplate:
`// ── WIRING LAYOUT DECISIONS — Robot APEX-7 ───────────────────────────────
//    Engineer: apply the correct standard for each decision

// ── Decision 1: Zip Tie Spacing ───────────────────────────────────────────
//   You are securing a 40cm motor cable run along the chassis rail.
//   The correct maximum spacing between zip tie securing points is:
//   %%BLANK_spacing%%

// ── Decision 2: Slack at the Wrist Servo ──────────────────────────────────
//   The wrist servo cable must travel across a pivot that rotates 120°.
//   The correct amount of extra cable length to leave at the pivot is:
//   %%BLANK_slack%%

// ── Decision 3: Cable Path Near the Drivetrain ────────────────────────────
//   An encoder cable must travel from the front motor to the Control Hub.
//   The direct path crosses 2cm behind the front wheel.
//   The correct routing decision is:
//   %%BLANK_path%%

// ── Decision 4: Strain Relief Location ────────────────────────────────────
//   You have just seated the battery XT30 connector into the Control Hub.
//   Where should the first strain relief zip tie be placed?
//   %%BLANK_strain%%

// ── Decision 5: Pre-Match Wiring Check ────────────────────────────────────
//   The robot is queued for a match. You have 3 minutes.
//   Which wiring check has the highest priority?
//   %%BLANK_priority_check%%`,
      blanks: {
        spacing: {
          options: [
            'Every 5-10cm — a maximum unsecured span of one hand-width (8-10cm) ensures that even if one zip tie breaks, the cable cannot shift far enough to enter a moving zone; longer unsecured spans vibrate and fatigue the wire at the connector',
            'Every 20-25cm — modern FTC cables are rated for vibration resistance up to 25cm unsecured spans; tighter spacing is unnecessary and increases pit maintenance time because all ties must be cut to service any single cable',
            'Only at the two endpoints — the connector and the port are the only mechanical support points needed; zip ties in the middle of a cable run add weight without improving reliability because the connector ferrules already handle all mechanical stress',
            'Every 2-3cm — maximum security requires the tightest possible zip tie spacing; each cable should be effectively immobile for its entire length except at intentional flex points like moving joints',
          ],
          correct: 'Every 5-10cm — a maximum unsecured span of one hand-width (8-10cm) ensures that even if one zip tie breaks, the cable cannot shift far enough to enter a moving zone; longer unsecured spans vibrate and fatigue the wire at the connector',
        },
        slack: {
          options: [
            '3-4cm of extra cable length, formed into a small loop and secured to a fixed point near the pivot — this is enough slack to allow 120° of rotation without tension while keeping the loop small enough that it cannot catch on adjacent mechanisms',
            '0cm — the correct approach is to program a software end-stop at 110° so the mechanism never reaches 120°; this eliminates the need for slack and produces the cleanest possible cable run',
            '10-15cm of extra cable — more slack is always safer; a large loop at the pivot cannot go taut even at the extremes of travel and also allows future mechanism range-of-motion increases without rewiring',
            '1cm — just enough slack to prevent the cable from going completely rigid; a minimal loop is harder for opposing robots to catch and reduces the weight on the servo\'s output shaft',
          ],
          correct: '3-4cm of extra cable length, formed into a small loop and secured to a fixed point near the pivot — this is enough slack to allow 120° of rotation without tension while keeping the loop small enough that it cannot catch on adjacent mechanisms',
        },
        path: {
          options: [
            'Reroute the cable inside the chassis frame, adding 8-12cm to the cable run — 2cm behind the wheel is within the contact zone when the robot hits a bump or the wheel flexes; the longer safe route is always the correct choice when the direct route crosses a moving zone',
            'Use the direct path and add a cable sleeve over the section near the wheel — rubber cable sleeve protects the wire insulation from abrasion and the smooth sleeve surface prevents the wheel from catching the cable even on direct contact',
            'Use the direct path but secure the cable with a zip tie to the wheel guard — anchoring the cable to the guard keeps it fixed relative to the wheel, eliminating relative motion and preventing the wire from being caught by the wheel edge',
            'Use the direct path and monitor it during driver practice — if the cable is not contacted during one full driver practice session it is unlikely to be contacted during competition; only reroute cables that have already shown evidence of contact damage',
          ],
          correct: 'Reroute the cable inside the chassis frame, adding 8-12cm to the cable run — 2cm behind the wheel is within the contact zone when the robot hits a bump or the wheel flexes; the longer safe route is always the correct choice when the direct route crosses a moving zone',
        },
        strain: {
          options: [
            'Within 2cm of the XT30 connector body — this transfers all pull and vibration forces from the connector\'s metal contacts to the zip tie and the frame structure, protecting the high-current electrical joint from mechanical stress',
            'At the midpoint of the cable — the center is where vibration amplitude is highest; anchoring there prevents the cable from resonating and fatigue-fracturing the wire internally',
            'At the battery end only — the Control Hub connector is secured by the Control Hub\'s internal retention spring and does not need additional strain relief; adding a zip tie near the Control Hub port blocks access for battery swap',
            'No zip tie needed — the XT30 connector\'s locking plastic housing is the strain relief; the housing design transfers all lateral forces to the outer shell, not the electrical pins',
          ],
          correct: 'Within 2cm of the XT30 connector body — this transfers all pull and vibration forces from the connector\'s metal contacts to the zip tie and the frame structure, protecting the high-current electrical joint from mechanical stress',
        },
        priority_check: {
          options: [
            'Tug every XT30 motor and battery connector firmly — partial insertions are the leading cause of match-time electrical failures; a firm tug on each connector in 30 seconds covers the highest-risk failure mode before any other check',
            'Verify all sensor I2C addresses in the REV Hardware Client — sensor address conflicts are the most common cause of autonomous failures and require a full software fix if caught at the field; catching them in queue prevents a zero-score autonomous run',
            'Inspect all zip ties for tightness — loose zip ties are the leading cause of cable shift during matches; a quick visual scan of all cable securing points in 3 minutes confirms the wiring is match-ready',
            'Test all servos through their full range of motion — servo cable failures are the hardest to diagnose mid-match; moving every servo manually before queuing confirms all cable slack loops are intact and no cables have gone taut',
          ],
          correct: 'Tug every XT30 motor and battery connector firmly — partial insertions are the leading cause of match-time electrical failures; a firm tug on each connector in 30 seconds covers the highest-risk failure mode before any other check',
        },
      },
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 600 },
      ],
      hint:
        'Zip tie spacing: every 5-10cm, max one hand-width unsecured. ' +
        'Slack at pivot: 3-4cm loop secured to fixed structure. ' +
        'Cable near wheel: ALWAYS reroute — no sleeve or clip substitutes for a safe route. ' +
        'Strain relief: within 2cm of the XT30 connector body. ' +
        'Pre-match priority: tug every XT30 connector first — fastest check, most critical failure mode.',
      explanation:
        'The five decisions summarize the complete wiring standard:\n\n' +
        '**5-10cm** is the universal securing interval. Long enough to stay manageable in the pit, ' +
        'short enough that any single broken tie cannot allow a cable to drift into a moving zone.\n\n' +
        '**3-4cm slack** at every pivot. Not 0cm (tension), not 10cm (catching hazard). ' +
        'The loop must be secured so it can\'t shift into adjacent mechanisms.\n\n' +
        '**Reroute near moving parts** — always. No sleeve, guard, or zip tie can substitute for ' +
        'a route that doesn\'t cross a moving zone. The question is never "how do I protect a bad route?" ' +
        'but "how do I build a safe route?"\n\n' +
        '**Strain relief within 2cm** — closer is better. The goal is for the tie to be the ' +
        'first thing that resists a pull, not the connector contacts.\n\n' +
        '**Tug the XT30s first** in any time-limited inspection. The most consequential failure ' +
        '(loss of drive power) takes 30 seconds to check and costs zero tools.',
    },

    // ── 5. Read-Only — Mission Challenge Intro ────────────────────────────────
    {
      id:    'e5-ex-5',
      title: '⭐ Mission Challenge — Pre-Inspection Wiring Prep',
      kind:  'read-only',
      description:
        'You have completed all four activities. Now apply your knowledge in the Mission Challenge. ' +
        'Robot APEX-7 must pass the FTC wiring inspection before it takes the field. ' +
        'Your task: secure all connectors, route cables safely, protect wires from moving parts, ' +
        'verify the battery cable, and check all sensor wiring. Inspectors are watching.',
      code:
`// ── PRE-INSPECTION WIRING CHECKLIST ──────────────────────────────────────
//    Robot: APEX-7 · Target: Pass Wiring Inspection
//    Time to inspection: 20 minutes

// ── Step 1: Secure All Connectors ────────────────────────────────────────
//   → Tug every XT30 motor cable firmly — it must not move at all
//   → Tug the battery XT30 connector on both ends — click = seated
//   → Press every servo 3-pin connector fully home
//   → Press every I2C 4-pin JST connector until flush with the port
//   → Press every digital 3-pin sensor connector to full depth
//   → Result: zero loose connections in the wiring harness

// ── Step 2: Route Cables Safely ──────────────────────────────────────────
//   → Visually trace every cable run from connector to port
//   → Confirm no cable passes within 2cm of any wheel at full travel
//   → Confirm no cable crosses any gear tooth path
//   → Confirm no cable crosses any arm or mechanism sweep zone
//   → Re-route any cable that fails the above checks before proceeding
//   → Result: every cable run is outside all moving zones

// ── Step 3: Protect Wires from Moving Parts ──────────────────────────────
//   → Check zip tie spacing: no unsecured span longer than one hand-width
//   → Add zip ties to any span that exceeds 10cm
//   → Confirm each moving joint has 3-4cm of slack loop
//   → Confirm slack loops are themselves secured to a fixed point
//   → Trim all zip tie tails flush (sharp tails catch game elements)
//   → Result: all cables secured, all moving joints have slack

// ── Step 4: Verify Battery Cable ─────────────────────────────────────────
//   → Confirm zip tie within 2cm of XT30 connector on both battery ends
//   → Confirm battery cable does not cross any mechanism path
//   → Confirm battery slides out for swap without pulling on connectors
//   → Confirm battery retention strap or holder is in place
//   → Result: battery cable passes strain relief and routing checks

// ── Step 5: Check Sensor Wiring ──────────────────────────────────────────
//   → Confirm all I2C sensor cables (Color, Distance) are in I2C ports
//   → Confirm Touch Sensor cable is in a Digital port (not I2C)
//   → Confirm all four encoder cables (4-pin JST) are seated at motors
//   → Run a quick telemetry check: all sensors report valid data
//   → Result: all sensor connections confirmed

// Wiring Reliability Score:
//   5/5 steps complete = 100% — Cleared for inspection
//   4/5 steps = 80%  — Complete remaining step before taking the field
//   ≤3/5 steps = Fail — Do not present the robot for inspection

// Press Continue to begin the Knowledge Check Quiz.`,
      highlightLines: [19],
    },

  ],

  // ── Knowledge Check Quiz — 5 Questions ───────────────────────────────────────
  quiz: [
    {
      question: 'Why must wires be kept away from gears, wheels, and other moving mechanisms?',
      choices: [
        'Moving parts can catch, pull, and destroy cables in a single rotation — a cable that contacts a spinning gear or wheel will be shredded or pulled through the mechanism, causing immediate electrical failure and possible mechanical damage',
        'Moving parts generate electromagnetic interference that degrades signal quality in nearby cables — keeping wires 10cm away from motors and gears prevents noise from corrupting encoder and sensor readings',
        'Cables touching moving parts add friction that reduces motor efficiency — the insulation material creates a braking effect that can increase current draw by up to 15% and trigger the Control Hub\'s current limiting circuit',
        'FTC inspection rules require all cables to be more than 5cm from all moving parts — violation results in immediate disqualification from the next match and a mandatory re-inspection before the team can compete again',
      ],
      correctIndex: 0,
      explanation:
        'Moving parts physically destroy cables. A gear tooth rotating at speed will snag a cable and either shred its insulation in one rotation or pull the entire cable through the gearbox. ' +
        'A spinning drive wheel will grab a cable and disconnect it instantly. ' +
        'The result is immediate electrical failure with no field repair possible. ' +
        'The rule is simple: no cable can be within the sweep path of any rotating or translating mechanism. ' +
        'If the direct cable run crosses a moving zone, the route must be changed — no sleeve or bracket can substitute for a route that doesn\'t cross the danger zone.',
    },
    {
      question: 'Why must cables connected to moving mechanisms have extra slack at the pivot point?',
      choices: [
        'When a mechanism moves through its range, the cable must flex and stretch across the joint; without slack the cable goes taut and pulls the connector loose or breaks the wire internally at the connector — 3-4cm of slack loop at the pivot prevents tension from building',
        'Extra slack reduces the signal resistance of the cable — a straight taut cable has higher DC resistance than a looped cable because the loop shortens the effective electrical path length between the connector and the port',
        'Moving mechanisms vibrate at their natural resonant frequency; extra slack acts as a vibration damper that prevents the resonance from propagating through the cable and loosening other connectors elsewhere on the robot',
        'FTC rules require all cables to have at least 5cm of slack at every connection point as a safety measure — a taut cable under tension could snap and create a hazard for drivers, field staff, and other robots',
      ],
      correctIndex: 0,
      explanation:
        'As a mechanism rotates or translates, the cable must accommodate the changing distance between its endpoints. ' +
        'A cable cut to exact minimum length goes completely taut when the mechanism reaches its end position. ' +
        'Over 20-30 cycles, the tension pulls the 3-pin connector loose from the servo body — usually mid-match. ' +
        'The fix is a 3-4cm slack loop formed at the pivot point and secured with a loose zip tie to a fixed structure near the joint. ' +
        'The loop provides enough cable length for the full range of motion while the zip tie prevents the loop from shifting into adjacent mechanisms.',
    },
    {
      question: 'Which cable and connector type connects a servo motor to the Control Hub?',
      choices: [
        'A 3-pin cable (GND / Power / Signal) — the three pins carry ground, 5V regulated power, and a PWM signal; the PWM duty cycle tells the servo which position to move to',
        'An XT30 cable — the same high-current connector used for motors; the servo port has an XT30 receptacle that steps the 12V battery voltage down to 5V internally before delivering it to the servo',
        'A 4-pin JST I2C cable — modern digital servos communicate over the I2C bus, allowing multiple servos to be addressed individually on a single two-wire cable run from the Control Hub',
        'A USB-C cable — REV Smart Robot Servos use USB-C for both power and bidirectional position feedback; the Control Hub\'s built-in USB hub provides enough current for up to six servos simultaneously',
      ],
      correctIndex: 0,
      explanation:
        'Servos use a 3-pin cable. The three pins carry: ground (usually the black or brown wire), ' +
        '5V power (usually the red wire), and a PWM signal (usually orange, yellow, or white). ' +
        'The PWM signal\'s duty cycle encodes the target position (0.0 to 1.0 in FTC SDK terms). ' +
        'This is completely different from the XT30 motor power cable, which carries 12V and up to 20A. ' +
        'Never connect an XT30 motor cable to a servo port — the 12V would immediately destroy the servo\'s 5V-rated electronics. ' +
        'Always check the black wire (GND) position before inserting a servo connector, as polarity varies by manufacturer.',
    },
    {
      question: 'What is strain relief and why is it required at high-current connectors like the XT30?',
      choices: [
        'Strain relief is a physical anchor (such as a zip tie near the connector) that transfers mechanical forces — vibration, pulling, and weight — from the electrical contact inside the connector to the cable jacket and frame, protecting the crimped terminals from fatigue failure',
        'Strain relief is an insulating sleeve slid over the connector body after insertion that prevents arcing between adjacent connectors when the battery delivers high startup current to multiple motors simultaneously',
        'Strain relief is the process of programming current limits in the OpMode code so that peak motor demand never exceeds the XT30 connector\'s rated 30A capacity, preventing thermal damage to the connector housing',
        'Strain relief is a mechanical locking collar added to both ends of a high-current cable that prevents the connector from being accidentally unplugged during a match when a team member bumps the robot during a driver station reset',
      ],
      correctIndex: 0,
      explanation:
        'Strain relief protects the electrical joint inside a connector from mechanical stress. ' +
        'When a cable vibrates, gets bumped, or is pulled during a battery swap, the force travels along the cable. ' +
        'Without strain relief, that force acts directly on the crimped terminal inside the XT30 connector — the contact that carries 20-40 amps. ' +
        'With strain relief (a zip tie within 2cm of the connector body), the force is transferred to the zip tie and the structural frame instead. ' +
        'The electrical contact sees no mechanical stress. ' +
        'The battery cable must have strain relief at BOTH ends — the battery-side XT30 and the Control Hub-side XT30 — because both are subject to mechanical loads.',
    },
    {
      question: 'Why do experienced FTC teams invest significant time in cable management before competitions?',
      choices: [
        'Organized wiring dramatically reduces match failures — unsecured cables get caught in mechanisms, loose connectors cause intermittent power loss, and cables in moving zones get destroyed; clean wiring also speeds up pit troubleshooting because every cable run is visible and traceable',
        'FTC scoring awards bonus points for wiring quality — judges score cable management on a 1-10 scale and the top three scoring teams in each category receive advancement points that count toward the tournament seed',
        'Organized wiring reduces robot weight — a team that replaces long unsecured cable runs with precisely routed short runs can reduce total cable weight by 200-400 grams, which improves acceleration and allows a heavier mechanism to be added within the weight limit',
        'Cable management is required for software deployment — the REV Hardware Client cannot connect to the Control Hub via USB if any cable exceeds 30cm of unsecured length, because excessive cable inductance interferes with the USB communication signal integrity',
      ],
      correctIndex: 0,
      explanation:
        'Cable management is a reliability investment. Most FTC match failures trace back to a wiring issue: ' +
        'a motor cable that worked at practice but disconnected in the first collision, ' +
        'an encoder cable caught in a wheel during autonomous, ' +
        'or a servo connector pulled loose by a taut cable during the endgame. ' +
        'These failures could have been prevented by proper wiring. ' +
        'Clean wiring also means faster pit repairs — when every cable is visible, labeled, and routed logically, ' +
        'a broken cable can be found and replaced in minutes instead of searching through a tangled harness. ' +
        'FTC inspectors notice organized wiring, and it demonstrates engineering maturity that reflects well in judging.',
    },
  ],
};
