import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-050 — "FTC Parts Library – Designing with Real Robot Components" (C5)
// CAD Academy lesson 5 — identify FTC hardware, select components for mechanisms,
// and understand why standard parts improve reliability.
// 100 XP · Parts Specialist badge · ~20-25 min
// Pass threshold: 4/5 (80%)

export const STUDIO_LESSON_C5: StudioLesson = {
  missionId:  'MSN-050',
  title:      'FTC Parts Library – Designing with Real Robot Components',
  subtitle:
    'Great FTC robots are built from well-chosen standard components, not custom-invented parts. ' +
    'Knowing your hardware library — what each part does and when to use it — ' +
    'is one of the most practical engineering skills on the competition floor.',
  xp:            100,
  badge:         'parts-specialist',
  badgeEmoji:    '🗂️',
  badgeLabel:    'Parts Specialist',
  passThreshold: 4,

  completionMessage:
    'Outstanding work, Engineer! You can now identify every major FTC hardware category, ' +
    'explain what each component does, and select the right part for each mechanism task. ' +
    'You also know why reducing unnecessary complexity improves robot reliability — ' +
    'a principle the best FTC teams apply at every design review. ' +
    'The arm assembly is now fully stocked with real components. ' +
    'C6 will cover tolerances and fit: how to design parts that assemble correctly the first time.',

  exercises: [

    // ── 1. Variable-Match — Identify the Component ─────────────────────────
    {
      id:    'c5-ex-1',
      title: 'Activity 1 — Identify the Component',
      kind:  'variable-match',
      description:
        'Match each FTC component to its primary engineering function. ' +
        'Each component card in the CAD Parts Library (shown in this lesson) displays ' +
        'a flat SVG illustration, component name, and an FTC usage note.',
      variableMatch: {
        pairs: [
          { varId: 'bearing',  varName: 'Bearing',       valueId: 'val-bearing' },
          { varId: 'hub',      varName: 'Hub',           valueId: 'val-hub' },
          { varId: 'shaft',    varName: 'Shaft',         valueId: 'val-shaft' },
          { varId: 'spacer',   varName: 'Spacer',        valueId: 'val-spacer' },
          { varId: 'standoff', varName: 'Standoff',      valueId: 'val-standoff' },
          { varId: 'sprocket', varName: 'Sprocket',      valueId: 'val-sprocket' },
        ],
        values: [
          { id: 'val-bearing',  display: 'Supports shaft rotation with rolling steel balls' },
          { id: 'val-hub',      display: 'Clamps a gear or wheel onto a shaft' },
          { id: 'val-shaft',    display: 'Transfers rotation from motor to mechanism' },
          { id: 'val-spacer',   display: 'Sets axial gap between components on a shaft' },
          { id: 'val-standoff', display: 'Threaded hex rod that separates two parallel plates' },
          { id: 'val-sprocket', display: 'Toothed wheel that drives a chain' },
        ],
      },
      hint:
        'Shaft → rotation carrier. Bearing → supports shaft. Hub → clamps to shaft. ' +
        'Spacer → axial gap. Standoff → plate-to-plate distance. Sprocket → chain drive.',
      explanation:
        '**Bearing**: The ball bearings between the inner and outer races allow the shaft to spin ' +
        'with minimal friction. Without bearings, the shaft would grind against the bracket.\n\n' +
        '**Hub**: The interface between the rotating shaft and anything attached to it — wheel, gear, ' +
        'arm link. The hex bore prevents slipping; set screws or a clamp collar hold it axially.\n\n' +
        '**Shaft**: The central rotating member. In FTC, hex shafts (REV, goBILDA) are preferred ' +
        'because the hex profile transfers torque without slipping, unlike round shafts.\n\n' +
        '**Spacer**: A short hollow cylinder. Slides onto a shaft to fill the gap between a bearing ' +
        'inner race and the next component — preventing axial movement without clamping.\n\n' +
        '**Standoff**: A threaded hexagonal rod. Connects two parallel plates at a precise, fixed ' +
        'distance. Used extensively in control system panel builds and multi-layer robot structures.\n\n' +
        '**Sprocket**: Meshes with roller chain. Transmits power over a longer distance than gears ' +
        'and does not require the two shafts to be close together.',
    },

    // ── 2. Fill-Blanks — Match the Part to the Job ─────────────────────────
    {
      id:    'c5-ex-2',
      title: 'Activity 2 — Match the Part to the Job',
      kind:  'fill-blanks',
      description:
        'Each engineering task in an FTC robot calls for a specific component. ' +
        'Choose the best part for each mechanism design situation.',
      codeTemplate:
`// ── FTC MECHANISM DESIGN — COMPONENT SELECTION ───────────────────────────────
//    For each design task, select the most appropriate standard FTC component.

// ── Task 1: Support a Rotating Arm Pivot Shaft ───────────────────────────────
//    The arm pivot shaft rotates under load every time the arm moves.
//    It must be supported so it cannot deflect sideways under the arm's weight.
//    Best component: %%BLANK_pivot%%

// ── Task 2: Transmit Motor Power to the Arm (shaft is 150mm long) ────────────
//    The motor is 150mm away from the arm pivot — too far for direct gearing.
//    Power must be transferred between the two shafts without slipping.
//    Best component: %%BLANK_transmit%%

// ── Task 3: Mount the Motor to the Chassis Rail ──────────────────────────────
//    The motor body must be rigidly fixed to the chassis at a 90° angle.
//    The connection must be adjustable and allow maintenance access.
//    Best component: %%BLANK_mount%%

// ── Task 4: Connect the Arm Link to the Pivot Shaft ─────────────────────────
//    The arm link (plate) must rotate with the shaft — no slipping allowed.
//    The connection must be secure against the full torque of the gearbox.
//    Best component: %%BLANK_connect%%

// ── Task 5: Separate the Gear from the Bearing Inner Race ────────────────────
//    The gear and bearing sit on the same shaft section.
//    A 3mm axial gap is required between them to prevent the gear teeth
//    from rubbing against the bearing outer race.
//    Best component: %%BLANK_separate%%

// ── Task 6: Build the Chassis Frame ──────────────────────────────────────────
//    The robot needs rigid rails that can accept motor mounts, bearing blocks,
//    and panel plates anywhere along their length without custom drilling.
//    Best component: %%BLANK_frame%%`,
      blanks: {
        pivot: {
          options: [
            'Bearing — supports the shaft radially, allows rotation with minimal friction, and prevents shaft deflection under the arm load',
            'Hub — clamps onto the shaft at the pivot point and transfers arm load directly into the chassis structure',
            'Spacer — placed at the pivot location to set the axial position of the shaft and prevent it from deflecting sideways under load',
          ],
          correct:
            'Bearing — supports the shaft radially, allows rotation with minimal friction, and prevents shaft deflection under the arm load',
        },
        transmit: {
          options: [
            'Sprocket and chain — sprockets on both shafts connected by roller chain provide positive, slip-free power transfer over the 150mm separation',
            'Gear — mesh a gear on the motor shaft directly with a gear on the arm shaft; at 150mm separation the gear diameters must be very large to span the gap',
            'Shaft — extend the motor shaft 150mm to reach the arm pivot directly; no intermediate transmission component is needed for this separation distance',
          ],
          correct:
            'Sprocket and chain — sprockets on both shafts connected by roller chain provide positive, slip-free power transfer over the 150mm separation',
        },
        mount: {
          options: [
            'Bracket — an L-shaped plate with pre-drilled holes rigidly connects the motor body to the chassis rail at 90° and can be unbolted for maintenance',
            'Standoff — threaded hex rods hold the motor at a fixed distance from the chassis rail and allow fine position adjustment',
            'Channel — a C-profile extrusion section is clamped around the motor body to hold it against the chassis rail at any desired angle',
          ],
          correct:
            'Bracket — an L-shaped plate with pre-drilled holes rigidly connects the motor body to the chassis rail at 90° and can be unbolted for maintenance',
        },
        connect: {
          options: [
            'Hub — a hex-bore hub clamped onto the shaft transfers the full gearbox torque to the arm link without slipping; set screws lock it axially',
            'Bearing — a bearing pressed into the arm link allows the shaft to pass through and rotate freely, but requires a separate clamping collar to transfer torque',
            'Fastener — M4 bolts through the arm link and into a cross-drilled shaft directly attach the link to the shaft without needing an intermediate hub',
          ],
          correct:
            'Hub — a hex-bore hub clamped onto the shaft transfers the full gearbox torque to the arm link without slipping; set screws lock it axially',
        },
        separate: {
          options: [
            'Spacer — a 3mm hollow spacer slides onto the shaft between the gear and bearing, providing the exact axial gap needed to prevent contact between the two components',
            'Standoff — a threaded standoff of the correct length is used between the gear and bearing to set the required axial gap on the shaft',
            'Hub — a hub positioned between the gear and bearing provides the required separation and also ensures both components are driven together as a unit',
          ],
          correct:
            'Spacer — a 3mm hollow spacer slides onto the shaft between the gear and bearing, providing the exact axial gap needed to prevent contact between the two components',
        },
        frame: {
          options: [
            'Channel — a C-profile structural extrusion with a regular hole pattern accepts brackets, bearing blocks, and panel plates anywhere along its length without custom drilling',
            'Plate — flat plates are bolted together to form a rigid box frame; a grid of holes provides universal mounting locations for all subsystems',
            'Standoff — an array of standoffs forms the frame skeleton; control panels and subsystem mounts are attached between the standoffs at each junction',
          ],
          correct:
            'Channel — a C-profile structural extrusion with a regular hole pattern accepts brackets, bearing blocks, and panel plates anywhere along its length without custom drilling',
        },
      },
      hint:
        'Match the function to the part: rotation support → Bearing, long-distance power → Chain/Sprocket, ' +
        '90° rigid connection → Bracket, shaft attachment → Hub, axial gap → Spacer, frame rails → Channel.',
      explanation:
        '**Bearing for pivot**: the arm pivot shaft carries radial load (the weight of the arm and any game element). ' +
        'A bearing turns that load-carrying problem into a low-friction rotation problem.\n\n' +
        '**Sprocket/Chain for 150mm separation**: gears must mesh directly — at 150mm center-to-center, ' +
        'the gear diameters would be impractically large. Chain works at any center distance.\n\n' +
        '**Bracket for motor mounting**: L-shaped brackets with pre-drilled holes are the standard ' +
        'motor mounting solution across REV, goBILDA, and custom FTC designs.\n\n' +
        '**Hub for torque transfer**: the hex bore and set screws lock the hub to the shaft — no slipping ' +
        'under the full stall torque of a 435 RPM HD Hex Motor + 20:1 gearbox.\n\n' +
        '**Spacer for axial gap**: the simplest, lightest solution. Sized exactly to the required gap.\n\n' +
        '**Channel for frame**: REV extrusion and goBILDA channel have a 16mm hole grid — ' +
        'any component can attach anywhere without drilling. This flexibility is essential during iteration.',
    },

    // ── 3. Read-Only — Build the Subsystem ────────────────────────────────
    {
      id:    'c5-ex-3',
      title: 'Activity 3 — Build the Subsystem',
      kind:  'read-only',
      description:
        'Review the completed arm subsystem parts manifest below. ' +
        'Every component has been selected from the FTC Parts Library — ' +
        'the right part for each function, nothing missing, nothing redundant.',
      code:
`// ── ARM SUBSYSTEM — PARTS MANIFEST v1.0 ─────────────────────────────────────
//    Subsystem: Rotating Arm Drive · Builder: Lead Mechanical Engineer

// ── Structural Components ──────────────────────────────────────────────────────
//    [1×] Channel (REV 40mm × 40mm × 200mm)
//         Role: Chassis rail — motor bracket and bearing block mount to this.
//
//    [1×] Bracket (custom — designed in C2/C3)
//         Role: Mounts motor to chassis rail at 90°, positions motor shaft
//               parallel to arm pivot shaft.

// ── Motion Components ─────────────────────────────────────────────────────────
//    [1×] DC Motor (REV HD Hex Motor, 435 RPM)
//         Role: Primary power source for arm rotation.
//
//    [1×] Shaft (5mm Hex, 150mm length)
//         Role: Arm pivot shaft — transfers motor torque to the arm link.

// ── Transmission Components ───────────────────────────────────────────────────
//    [2×] Sprocket (15-tooth #25 chain sprocket)
//         Role: One on the motor output shaft, one on the arm pivot shaft.
//               Transfers power across 120mm center-to-center distance.
//
//    [1×] Chain (#25 roller chain, ~280mm length)
//         Role: Connects the two sprockets. Slip-free power transfer.

// ── Hardware Components ────────────────────────────────────────────────────────
//    [2×] Bearing (REV Through Bore, 5mm hex)
//         Role: Supports both ends of the pivot shaft in the bearing blocks.
//
//    [1×] Hub (REV UltraHex, 5mm hex bore)
//         Role: Clamps arm link plate to pivot shaft — transfers full torque.
//
//    [2×] Spacer (5mm bore, 3mm length)
//         Role: Sets axial gap between sprocket and bearing inner race.
//
//    [1×] Fastener set (M3×8 ×8, M3×12 ×4, M4×10 ×8 — all with Loctite 243)
//         Role: Secures all components. Thread-locked for vibration resistance.

// ── Component Selection Score ─────────────────────────────────────────────────
//    Correct component for each function:  ████████████  100%
//    No missing required components:       ████████████  100%
//    No unnecessary/redundant components:  ████████████  100%

// ── Assembly Completeness ─────────────────────────────────────────────────────
//    All structural members present:       ████████████  100%
//    All motion components present:        ████████████  100%
//    All transmission components present:  ████████████  100%
//    All hardware components present:      ████████████  100%

// ── Design Readiness ──────────────────────────────────────────────────────────
//    Subsystem mass (estimate):   320g     (within arm payload budget)
//    Unique part types:           10       (manageable inventory)
//    Standard components:         10/10    (100% from published vendor catalogs)
//    Custom parts required:       1        (bracket from C2/C3 — CAD already done)
//
//    Design Readiness: 100% — READY FOR ASSEMBLY ⚡

// Press Continue to begin Activity 4.`,
      highlightLines: [46, 47],
    },

    // ── 4. Fill-Blanks — Reduce Part Count ────────────────────────────────
    {
      id:    'c5-ex-4',
      title: 'Activity 4 — Reduce Part Count',
      kind:  'fill-blanks',
      description:
        'Two arm assembly layouts are presented below. Compare them and determine ' +
        'which design is simpler, easier to manufacture, and easier to maintain — ' +
        'then explain why reducing unnecessary complexity improves reliability.',
      codeTemplate:
`// ── DESIGN COMPARISON — ARM PIVOT ASSEMBLY ───────────────────────────────────

// ── Design A: Over-Engineered Layout ─────────────────────────────────────────
//    Pivot shaft:    custom-turned 8mm round shaft with flat milled
//    Bearings:       2× non-standard 8mm bore (must be special-ordered)
//    Clamping:       custom shaft collar with 3 set screws and a lock nut
//    Spacers:        3× custom-machined aluminum spacers (2mm, 4mm, 7mm)
//    Sprocket:       requires adapter plate to convert 8mm bore to chain pitch
//    Fasteners:      4 different bolt sizes (M3, M4, M5, M6) across the assembly
//    Custom parts:   4 (shaft, collar, 3 spacers, adapter plate)
//    Total parts:    21 components

// ── Design B: Optimized Standard-Component Layout ────────────────────────────
//    Pivot shaft:    REV 5mm hex shaft (stock length, no machining)
//    Bearings:       2× REV Through Bore 5mm hex (from vendor catalog)
//    Clamping:       REV UltraHex hub (hex bore — no set screws to strip)
//    Spacers:        2× standard 3mm hex spacer (from vendor catalog)
//    Sprocket:       15T #25 sprocket with integrated 5mm hex bore
//    Fasteners:      M3 bolts only — same size across the entire assembly
//    Custom parts:   0 (every component ships from vendor catalog)
//    Total parts:    12 components

// ── Analysis ─────────────────────────────────────────────────────────────────
//    The simpler design is: %%BLANK_simpler%%
//
//    Design B is easier to manufacture because: %%BLANK_manufacture%%
//
//    During competition, if the pivot shaft is damaged, Design B is easier
//    to repair because: %%BLANK_repair%%`,
      blanks: {
        simpler: {
          options: [
            'Design B — 12 components vs 21, all standard catalog parts, single fastener size, zero custom machining required',
            'Design A — the custom-machined components are precision-fit to exact tolerances, eliminating all clearance gaps that standard parts introduce',
            'Both designs are equivalent — part count is not a useful measure of design quality; performance and reliability depend on the engineering analysis, not component count',
          ],
          correct:
            'Design B — 12 components vs 21, all standard catalog parts, single fastener size, zero custom machining required',
        },
        manufacture: {
          options: [
            'no custom machining is required — all components ship from the vendor ready to assemble; Design B can be built in under an hour with standard tools, while Design A requires a machine shop for the shaft, collar, and spacers',
            'the REV hex system uses tighter tolerances than custom-machined parts, so all clearances are controlled at the factory and the team does not need to measure or adjust any fits during assembly',
            'Design B uses fewer fastener types, which means the assembly procedure is simpler to document; documentation quality is the primary driver of manufacturing ease in FTC',
          ],
          correct:
            'no custom machining is required — all components ship from the vendor ready to assemble; Design B can be built in under an hour with standard tools, while Design A requires a machine shop for the shaft, collar, and spacers',
        },
        repair: {
          options: [
            'a replacement REV hex shaft is stocked by most FTC teams and can be cut to length with bolt cutters in under two minutes; the Design A shaft requires a lathe to reproduce and may take days to obtain',
            'the hex profile makes it impossible for the Design B shaft to bend under arm load, so shaft damage is far less likely in Design B and a repair scenario is extremely unlikely to occur',
            'Design B uses M3 bolts exclusively, so the pit crew only needs one hex key to access the pivot shaft, making removal and reinstallation significantly faster than Design A',
          ],
          correct:
            'a replacement REV hex shaft is stocked by most FTC teams and can be cut to length with bolt cutters in under two minutes; the Design A shaft requires a lathe to reproduce and may take days to obtain',
        },
      },
      hint:
        'Count the custom parts in each design. Count the fastener sizes. ' +
        'Ask: "If this breaks at 7am on competition day, can we fix it with what\'s in our pit?"',
      explanation:
        '**Design B is simpler** — fewer parts, fewer unique fastener sizes, and zero custom machining. ' +
        'Every component is a published catalog item with a part number that can be reordered or sourced from another team.\n\n' +
        '**Easier to manufacture** because standard components require no machining setup time, no tolerancing decisions, ' +
        'and no inspection. The team orders the parts, they arrive, they assemble. ' +
        'Design A requires a machine shop, tooling, and lead time — all before a single bolt is turned.\n\n' +
        '**Easier to repair** because hex shafts are the single most common spare part in FTC pits. ' +
        'A broken REV shaft is replaced in minutes. A custom-turned shaft with a milled flat ' +
        'takes a machine shop and at minimum several hours — likely a competition DNF.\n\n' +
        '🔑 FTC Principle: Standard components are not a compromise — they are a strategic choice. ' +
        'Championship teams design around proven hardware, reserving custom parts only for ' +
        'geometry that cannot be achieved any other way.',
    },

    // ── 5. Read-Only — Mission Challenge ──────────────────────────────────
    {
      id:    'c5-ex-5',
      title: 'Mission Challenge — Parts Shipment Inspection',
      kind:  'read-only',
      description:
        'Your FTC team has received its parts shipment for the arm assembly. ' +
        'Review the receiving inspection report below — three issues were found. ' +
        'Then complete the Knowledge Check to earn your Parts Specialist badge.',
      code:
`// ── PARTS SHIPMENT RECEIVING INSPECTION ─────────────────────────────────────
//    Order: Arm Subsystem Components · Inspector: Pit Manager
//    Expected items: 12 components from Parts Manifest v1.0

// ── Packing List vs Received ──────────────────────────────────────────────────
//
//    ITEM                              EXPECTED    RECEIVED    STATUS
//    ─────────────────────────────────────────────────────────────────
//    Channel (40×40×200mm)             1           1           [ ✅ ] OK
//    Custom Bracket (C2/C3)            1           1           [ ✅ ] OK
//    REV HD Hex Motor (435 RPM)        1           1           [ ✅ ] OK
//    5mm Hex Shaft (150mm)             1           0           [ ⚠️ ] MISSING
//    15T Sprocket (×2)                 2           2           [ ✅ ] OK
//    #25 Chain (280mm)                 1           1           [ ✅ ] OK
//    REV Through Bore Bearing (×2)     2           2           [ ✅ ] OK
//    REV UltraHex Hub                  1           1           [ ✅ ] OK
//    3mm Hex Spacer (×2)               2           2           [ ✅ ] OK
//    M3 Bolt Assortment                1 set       1 set       [ ✅ ] OK

// ── Incorrect Components Found ────────────────────────────────────────────────
//
//    [ ⚠️ ] 8mm round shaft (200mm) found in box — NOT on order
//            This is a Design A component. Return to supplier.
//            Reason incorrect: our design uses 5mm hex shaft, not 8mm round.
//            A round shaft would slip inside the hub hex bore.

// ── Unnecessary Components Found ─────────────────────────────────────────────
//
//    [ ⚠️ ] 7-piece custom spacer set (various lengths) found in box
//            These are machined spacers from a previous season's design.
//            NOT required for this assembly — Design B uses 2× standard 3mm spacers.
//            Remove from build kit to prevent accidental installation.

// ── Actions Required ──────────────────────────────────────────────────────────
//    1. Order replacement: 5mm Hex Shaft, 150mm length (REV-41-1621)
//    2. Return: 8mm round shaft — wrong specification
//    3. Remove: custom spacer set — not required for this design

// ── Final Inspection Scores ───────────────────────────────────────────────────
//    Parts Selection Score:
//      Correct components identified and retained    ████████████  100%
//      Incorrect components identified and removed   ████████████  100%
//
//    Efficiency Score:
//      Unnecessary parts removed from build kit      ████████████  100%
//      Only standard catalog parts in final kit      ████████████  100%
//
//    Build Readiness:
//      Missing shaft on order — ETA 24 hours         ████████████   90%
//      All other components verified correct         ████████████  100%
//
//    Overall Build Readiness: 97% — ON TRACK ⚡
//    (Full 100% upon shaft arrival)

// CAD Academy C5 complete — proceed to the Knowledge Check.`,
      highlightLines: [41],
    },

  ],

  // ── Knowledge Check — 5 Questions ────────────────────────────────────────────
  quiz: [
    {
      question:
        'Why do successful FTC teams design around standard catalog components ' +
        'rather than custom-machining every part?',
      choices: [
        'Standard components have known, proven specifications — they can be reordered overnight, replaced from another team\'s pit, and assembled without machine shop access; custom parts add lead time, machining risk, and repair complexity that a competition schedule cannot absorb',
        'FTC inspection rules prohibit custom-machined parts on student robots — all components must be purchased from approved vendors to ensure safety and fair competition across all teams',
        'Standard components are always lighter and stronger than custom-machined alternatives, so they improve robot performance directly while also reducing manufacturing time',
        'Custom parts cannot be used in the CAD assembly environment because CAD software only supports components from its built-in vendor libraries; teams that design custom parts cannot complete an assembly model',
      ],
      correctIndex: 0,
      explanation:
        'Custom parts add risk at every stage: manufacturing lead time, machining variability, ' +
        'and worst of all — repairability at competition. ' +
        'If a custom shaft breaks at 7am during qualifications, the team has no replacement and may be done for the day. ' +
        'A standard hex shaft can be cut to length from a spare in under two minutes. ' +
        'Championship teams reserve custom parts for geometry that truly cannot be achieved any other way.',
    },
    {
      question:
        'What is the specific advantage of a hex-bore hub over a round-bore hub in FTC?',
      choices: [
        'The hex bore mates with a hex shaft and transfers torque through the flat surfaces of the hex profile, eliminating the set screw as the only anti-rotation feature and preventing the hub from spinning on the shaft under high load',
        'A hex bore allows the hub to be positioned at six different angular orientations on the shaft, giving the designer more flexibility in aligning attached components like gears or arm links',
        'The hex bore creates a larger contact area between the hub and shaft than a round bore, which reduces the contact stress and extends the service life of both the hub and the shaft',
        'Hex bore hubs are lighter than round bore hubs because the six flats of the hexagonal opening remove more material from the hub body than a round hole of equivalent nominal diameter',
      ],
      correctIndex: 0,
      explanation:
        'A round bore hub relies entirely on set screws to prevent the hub from rotating on the shaft — ' +
        'under high torque, set screws strip the shaft surface or loosen from vibration. ' +
        'A hex bore transfers torque through the six flat faces of the hex profile, ' +
        'which have a much larger contact area than a set screw point. ' +
        'The set screws in a hex hub only need to prevent axial sliding — not carry torque — ' +
        'so they are far less likely to fail. This is why the REV and goBILDA ecosystems use hex shaft throughout.',
    },
    {
      question:
        'An FTC team needs to transfer power from a motor to a wheel that is 140mm away from the motor shaft. ' +
        'Which transmission approach is most appropriate?',
      choices: [
        'Sprocket and chain — provides positive, slip-free power transfer between shafts at any center distance without requiring the shafts to be close together',
        'Direct gear mesh — gear the motor output directly to the wheel shaft; the combined pitch radius of the two gears must equal 140mm, which determines the required gear sizes',
        'Timing belt and pulley — a timing belt wraps around two pulleys and transfers power at a fixed ratio; the pulley diameter must be carefully chosen to achieve the 140mm center distance',
        'Rigid shaft extension — extend the motor output shaft 140mm with a coupler to bring the shaft directly to the wheel location without any intermediate transmission components',
      ],
      correctIndex: 0,
      explanation:
        'At 140mm center-to-center, a direct gear mesh would require two gears with a combined pitch diameter of 280mm — ' +
        'impractically large for an FTC robot. A timing belt is also a valid answer, ' +
        'but in FTC, #25 roller chain is more commonly used for power transfer over medium distances ' +
        'because it is more robust and readily available. ' +
        'Chain provides positive engagement (no slipping) and can handle the shock loads common in FTC mechanisms.',
    },
    {
      question:
        'A student installs a bearing onto an arm pivot shaft but does not add a spacer between the bearing ' +
        'and the adjacent gear. What problem is most likely to occur?',
      choices: [
        'The gear teeth will contact and rub against the bearing outer race during operation, causing noise, bearing wear, accelerated gear tooth damage, and eventually binding of the entire pivot mechanism',
        'Without the spacer, the bearing inner race cannot be pressed to the correct position on the shaft, so the bearing will not carry any of the shaft load and the bracket hole will wear instead',
        'The gear will slide along the shaft and disengage from the mating gear, because the spacer is the component that locks the gear at the correct axial position relative to the chain line',
        'The shaft cannot be inserted through the bearing bore without a spacer in place first, because the spacer provides the necessary lead-in chamfer that guides the shaft into the bearing inner race',
      ],
      correctIndex: 0,
      explanation:
        'The gear and bearing are adjacent on the shaft. Without a spacer between them, ' +
        'the gear body or its teeth will contact the bearing outer race. ' +
        'Since the bearing outer race is stationary (fixed to the bracket) and the gear rotates with the shaft, ' +
        'this creates sliding contact — friction, heat, wear debris, and eventually binding. ' +
        'The spacer creates the required axial clearance between the rotating gear face and the stationary bearing outer race.',
    },
    {
      question:
        'Which structural component in the FTC parts library provides a universal mounting surface ' +
        'that accepts brackets, bearing blocks, and panels anywhere along its length without custom drilling?',
      choices: [
        'Channel — a C-profile extrusion with a regular grid of pre-drilled holes (every 8mm or 16mm depending on vendor) allows any standard bracket or block to mount at any position along its length',
        'Plate — a flat rectangular plate with a grid of holes provides a universal 2D mounting surface; multiple plates bolted edge-to-edge form the robot frame',
        'Standoff — arrays of threaded standoffs form a 3D skeleton structure that accepts panels and mounting plates at any height; the threaded ends allow components to attach at any location',
        'Bracket — L-shaped brackets placed at regular intervals along the robot provide mounting points for subsystems; the spacing between brackets determines where components can attach',
      ],
      correctIndex: 0,
      explanation:
        'REV extrusion (40mm × 40mm aluminum channel) and goBILDA channel are the most common frame components in competitive FTC. ' +
        'Their defining feature is the pre-drilled hole grid — typically every 8mm or 16mm along the length. ' +
        'Motor brackets, bearing blocks, electronics mounts, and panel plates all bolt directly to these holes ' +
        'at any position along the channel with no modification. ' +
        'This is what makes them so powerful during the iterative FTC design process: ' +
        'move a motor mount 24mm forward by shifting three holes — no drilling required.',
    },
  ],
};
