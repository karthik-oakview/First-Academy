// ─── FTC Component Database ───────────────────────────────────────────────────
// Single source of truth for every FTC hardware component in the icon library.
//
// Rules:
//  • id must match the FTCIconName key used in FTCIcon.tsx
//  • svgFile is the filename under public/assets/ftc/
//  • shortDescription / commonUses / relatedComponents start empty and are
//    filled in by content authors — do NOT generate educational content here
//  • No lesson file should duplicate this data; lessons reference icons by name only

export interface FTCComponent {
  id:                 string;
  displayName:        string;
  svgFile:            string;
  category:           'Mechanical' | 'Electrical' | 'CAD' | 'Robot';
  shortDescription:   string;
  commonUses:         string[];
  relatedComponents:  string[];
}

export const FTC_COMPONENTS: FTCComponent[] = [
  {
    id: 'arm',
    displayName: 'Arm',
    svgFile: 'arm.svg',
    category: 'Robot',
    shortDescription:
      'A mechanism that lifts, lowers, or positions game elements during a match.',
    commonUses: [
      'Scoring game pieces',
      'Picking up objects',
      'Reaching elevated goals'
    ],
    relatedComponents: [
      'servo',
      'linear-slide',
      'claw'
    ],
  },
  {
    id: 'assembly',
    displayName: 'Assembly',
    svgFile: 'assembly.svg',
    category: 'CAD',
    shortDescription:
      'A CAD model that combines multiple parts to form a complete mechanism or robot.',
    commonUses: [
      'Building complete robots',
      'Checking part fit',
      'Testing mechanism movement'
    ],
    relatedComponents: [
      'constraint',
      'sketch',
      'extrude'
    ],
  },
  {
    id: 'battery',
    displayName: 'Battery',
    svgFile: 'battery.svg',
    category: 'Electrical',
    shortDescription:
      'Provides electrical power for all motors, sensors, and electronics on the robot.',
    commonUses: [
      'Powering the robot',
      'Running motors',
      'Supplying the Control Hub'
    ],
    relatedComponents: [
      'controller',
      'wire',
      'dc-motor'
    ],
  },
  {
    id: 'bearing',
    displayName: 'Bearing',
    svgFile: 'bearing.svg',
    category: 'Mechanical',
    shortDescription:
      'Reduces friction and allows a shaft to rotate smoothly.',
    commonUses: [
      'Wheel assemblies',
      'Robot arms',
      'Linear slides'
    ],
    relatedComponents: [
      'shaft',
      'hub',
      'spacer'
    ],
  },
  {
    id: 'bevel-gear',
    displayName: 'Bevel Gear',
    svgFile: 'bevel-gear.svg',
    category: 'Mechanical',
    shortDescription:
      'Transfers rotational motion between shafts that meet at an angle, usually 90 degrees.',
    commonUses: [
      'Corner drives',
      'Compact gearboxes',
      'Robot arms'
    ],
    relatedComponents: [
      'gear',
      'shaft',
      'spur-gear'
    ],
  },
  {
    id: 'bolt',
    displayName: 'Bolt',
    svgFile: 'bolt.svg',
    category: 'Mechanical',
    shortDescription:
      'A threaded fastener used with a nut to securely hold robot parts together.',
    commonUses: [
      'Frame assembly',
      'Mounting components',
      'Securing mechanisms'
    ],
    relatedComponents: [
      'nut',
      'washer',
      'standoff'
    ],
  },
  {
    id: 'bracket',
    displayName: 'Bracket',
    svgFile: 'bracket.svg',
    category: 'Mechanical',
    shortDescription:
      'Connects structural parts together and helps create rigid robot assemblies.',
    commonUses: [
      'Joining channels',
      'Mounting plates',
      'Supporting mechanisms'
    ],
    relatedComponents: [
      'channel',
      'plate',
      'bolt'
    ],
  },
  {
    id: 'chamfer',
    displayName: 'Chamfer',
    svgFile: 'chamfer.svg',
    category: 'CAD',
    shortDescription:
      'Creates a flat, angled edge by cutting away a corner.',
    commonUses: [
      'Removing sharp edges',
      'Helping parts fit together',
      'Improving manufacturability'
    ],
    relatedComponents: [
      'fillet',
      'extrude',
      'sketch'
    ],
  },
  {
    id: 'channel',
    displayName: 'Channel',
    svgFile: 'channel.svg',
    category: 'Mechanical',
    shortDescription:
      'A strong structural beam used to build robot frames and support mechanisms.',
    commonUses: [
      'Robot chassis',
      'Arm structures',
      'Mechanism supports'
    ],
    relatedComponents: [
      'plate',
      'bracket',
      'bolt'
    ],
  },
  {
    id: 'claw',
    displayName: 'Claw',
    svgFile: 'claw.svg',
    category: 'Robot',
    shortDescription:
      'A gripping mechanism used to hold, carry, and release game elements.',
    commonUses: [
      'Picking up objects',
      'Holding game pieces',
      'Scoring tasks'
    ],
    relatedComponents: [
      'servo',
      'arm',
      'intake'
    ],
  },
  {
    id: 'color-sensor',
    displayName: 'Color Sensor',
    svgFile: 'color-sensor.svg',
    category: 'Electrical',
    shortDescription:
      'Detects colors and measures reflected light from nearby objects.',
    commonUses: [
      'Detecting game elements',
      'Line following',
      'Object identification'
    ],
    relatedComponents: [
      'distance-sensor',
      'controller',
      'wire'
    ],
  },
  {
    id: 'constraint',
    displayName: 'Constraint',
    svgFile: 'constraint.svg',
    category: 'CAD',
    shortDescription:
      'Controls how sketch lines and shapes relate to one another.',
    commonUses: [
      'Keeping lines parallel',
      'Making circles concentric',
      'Fully defining sketches'
    ],
    relatedComponents: [
      'sketch',
      'dimension',
      'assembly'
    ],
  },
  {
    id: 'controller',
    displayName: 'Controller',
    svgFile: 'controller.svg',
    category: 'Electrical',
    shortDescription:
      'The robot’s main computer that controls motors, sensors, and executes programs.',
    commonUses: [
      'Running autonomous code',
      'Managing hardware',
      'Processing sensor data'
    ],
    relatedComponents: [
      'battery',
      'wire',
      'dc-motor'
    ],
  },
  {
    id: 'dc-motor',
    displayName: 'DC Motor',
    svgFile: 'dc-motor.svg',
    category: 'Electrical',
    shortDescription:
      'Converts electrical energy into rotational motion to drive robot mechanisms.',
    commonUses: [
      'Driving wheels',
      'Lifting arms',
      'Powering intakes'
    ],
    relatedComponents: [
      'encoder',
      'battery',
      'shaft'
    ],
  },
  {
    id: 'dimension',
    displayName: 'Dimension',
    svgFile: 'dimension.svg',
    category: 'CAD',
    shortDescription:
      'Defines the size and location of sketch features to create accurate designs.',
    commonUses: [
      'Sizing parts',
      'Positioning holes',
      'Controlling geometry'
    ],
    relatedComponents: [
      'sketch',
      'constraint',
      'extrude'
    ],
  },
  {
    id: 'distance-sensor',
    displayName: 'Distance Sensor',
    svgFile: 'distance-sensor.svg',
    category: 'Electrical',
    shortDescription:
      'Measures the distance between the robot and nearby objects without touching them.',
    commonUses: [
      'Obstacle detection',
      'Autonomous alignment',
      'Scoring accuracy'
    ],
    relatedComponents: [
      'color-sensor',
      'imu',
      'controller'
    ],
  },
  {
    id: 'drivetrain',
    displayName: 'Drivetrain',
    svgFile: 'drivetrain.svg',
    category: 'Robot',
    shortDescription:
      'The complete system that moves the robot around the playing field.',
    commonUses: [
      'Driving',
      'Turning',
      'Autonomous navigation'
    ],
    relatedComponents: [
      'dc-motor',
      'wheel',
      'mecanum-wheel'
    ],
  },
  
  {
    id: 'encoder',
    displayName: 'Encoder',
    svgFile: 'encoder.svg',
    category: 'Electrical',
    shortDescription:
      'Measures motor or shaft rotation so the robot knows how far it has moved.',
    commonUses: [
      'Precise driving',
      'Arm positioning',
      'Autonomous navigation'
    ],
    relatedComponents: [
      'dc-motor',
      'shaft',
      'controller'
    ],
  },
  {
    id: 'extrude',
    displayName: 'Extrude',
    svgFile: 'extrude.svg',
    category: 'CAD',
    shortDescription:
      'Turns a 2D sketch into a 3D solid by extending it to a specified distance.',
    commonUses: [
      'Creating plates',
      'Building brackets',
      'Making custom robot parts'
    ],
    relatedComponents: [
      'sketch',
      'dimension',
      'fillet'
    ],
  },
  {
    id: 'fillet',
    displayName: 'Fillet',
    svgFile: 'fillet.svg',
    category: 'CAD',
    shortDescription:
      'Rounds sharp edges or corners to improve strength and appearance.',
    commonUses: [
      'Reducing stress concentrations',
      'Improving part appearance',
      'Making safer edges'
    ],
    relatedComponents: [
      'chamfer',
      'extrude',
      'sketch'
    ],
  },
  {
    id: 'gear',
    displayName: 'Gear',
    svgFile: 'gear.svg',
    category: 'Mechanical',
    shortDescription:
      'Transfers rotational motion and can change speed, torque, or direction.',
    commonUses: [
      'Drivetrains',
      'Robot arms',
      'Lift mechanisms'
    ],
    relatedComponents: [
      'shaft',
      'spur-gear',
      'bevel-gear'
    ],
  },
  {
    id: 'shaft',
    displayName: 'Shaft',
    svgFile: 'shaft.svg',
    category: 'Mechanical',
    shortDescription:
      'Transfers rotational motion from a motor to wheels, gears, or other mechanisms.',
    commonUses: [
      'Drivetrains',
      'Robot arms',
      'Intake systems'
    ],
    relatedComponents: [
      'bearing',
      'hub',
      'gear'
    ],
  },
  {
    id: 'hub',
    displayName: 'Hub',
    svgFile: 'hub.svg',
    category: 'Mechanical',
    shortDescription:
      'Connects wheels, gears, or sprockets securely to a shaft.',
    commonUses: [
      'Mounting wheels',
      'Attaching gears',
      'Securing sprockets'
    ],
    relatedComponents: [
      'shaft',
      'bearing',
      'wheel'
    ],
  },
  {
    id: 'imu',
    displayName: 'IMU',
    svgFile: 'imu.svg',
    category: 'Electrical',
    shortDescription:
      'An Inertial Measurement Unit that measures the robot’s orientation and rotation.',
    commonUses: [
      'Heading correction',
      'Autonomous navigation',
      'Robot balancing'
    ],
    relatedComponents: [
      'controller',
      'encoder',
      'distance-sensor'
    ],
  },
  {
    id: 'intake',
    displayName: 'Intake',
    svgFile: 'intake.svg',
    category: 'Robot',
    shortDescription:
      'A mechanism that brings game elements into the robot for storage or scoring.',
    commonUses: [
      'Collecting game pieces',
      'Feeding scoring mechanisms',
      'Autonomous pickup'
    ],
    relatedComponents: [
      'wheel',
      'servo',
      'claw'
    ],
  },
  {
    id: 'linear-slide',
    displayName: 'Linear Slide',
    svgFile: 'linear-slide.svg',
    category: 'Mechanical',
    shortDescription:
      'A mechanism that allows robot parts to move smoothly in a straight line.',
    commonUses: [
      'Vertical lifts',
      'Extending arms',
      'Linear positioning'
    ],
    relatedComponents: [
      'bearing',
      'timing-belt',
      'pulley'
    ],
  },
  {
    id: 'mecanum-wheel',
    displayName: 'Mecanum Wheel',
    svgFile: 'mecanum-wheel.svg',
    category: 'Mechanical',
    shortDescription:
      'A wheel with angled rollers that allows the robot to move forward, backward, sideways, and diagonally without turning.',
    commonUses: [
      'Holonomic drivetrains',
      'Precision autonomous movement',
      'Fast alignment with game elements'
    ],
    relatedComponents: [
      'omni-wheel',
      'wheel',
      'drivetrain'
    ],
  },
  {
    id: 'nut',
    displayName: 'Nut',
    svgFile: 'nut.svg',
    category: 'Mechanical',
    shortDescription:
      'Threads onto a bolt to securely fasten robot components together.',
    commonUses: [
      'Frame assembly',
      'Attaching hardware',
      'Securing mechanisms'
    ],
    relatedComponents: [
      'bolt',
      'washer',
      'standoff'
    ],
  },
  {
    id: 'omni-wheel',
    displayName: 'Omni Wheel',
    svgFile: 'omni-wheel.svg',
    category: 'Mechanical',
    shortDescription:
      'A wheel with rollers around its edge that rolls freely sideways while providing forward traction.',
    commonUses: [
      'Robot intakes',
      'Passive support wheels',
      'Holonomic drive designs'
    ],
    relatedComponents: [
      'mecanum-wheel',
      'wheel',
      'drivetrain'
    ],
  },
  {
    id: 'plate',
    displayName: 'Plate',
    svgFile: 'plate.svg',
    category: 'Mechanical',
    shortDescription:
      'A flat structural piece used to mount, connect, and reinforce robot components.',
    commonUses: [
      'Robot frames',
      'Mounting motors',
      'Supporting mechanisms'
    ],
    relatedComponents: [
      'channel',
      'bracket',
      'bolt'
    ],
  },
  {
    id: 'pulley',
    displayName: 'Pulley',
    svgFile: 'pulley.svg',
    category: 'Mechanical',
    shortDescription:
      'Works with a timing belt to transfer rotational motion between shafts.',
    commonUses: [
      'Linear slides',
      'Robot arms',
      'Intake mechanisms'
    ],
    relatedComponents: [
      'timing-belt',
      'shaft',
      'bearing'
    ],
  },
  {
    id: 'servo',
    displayName: 'Servo',
    svgFile: 'servo.svg',
    category: 'Electrical',
    shortDescription:
      'A motor that moves to a specific position and holds that position precisely.',
    commonUses: [
      'Operating claws',
      'Moving small mechanisms',
      'Adjusting robot attachments'
    ],
    relatedComponents: [
      'controller',
      'arm',
      'claw'
    ],
  },
  {
    id: 'shaft',
    displayName: 'Shaft',
    svgFile: 'shaft.svg',
    category: 'Mechanical',
    shortDescription:
      'Transfers rotational motion from a motor to wheels, gears, or other mechanisms.',
    commonUses: [
      'Drivetrains',
      'Robot arms',
      'Intake systems'
    ],
    relatedComponents: [
      'bearing',
      'hub',
      'gear'
    ],
  },
  {
    id: 'sketch',
    displayName: 'Sketch',
    svgFile: 'sketch.svg',
    category: 'CAD',
    shortDescription:
      'A 2D drawing that forms the foundation for creating 3D models.',
    commonUses: [
      'Creating part profiles',
      'Designing robot components',
      'Starting new CAD models'
    ],
    relatedComponents: [
      'dimension',
      'extrude',
      'constraint'
    ],
  },
  {
    id: 'spacer',
    displayName: 'Spacer',
    svgFile: 'spacer.svg',
    category: 'Mechanical',
    shortDescription:
      'Keeps components the correct distance apart to reduce rubbing and improve alignment.',
    commonUses: [
      'Wheel assemblies',
      'Gear spacing',
      'Robot arms'
    ],
    relatedComponents: [
      'shaft',
      'bearing',
      'washer'
    ],
  },
  {
    id: 'sprocket',
    displayName: 'Sprocket',
    svgFile: 'sprocket.svg',
    category: 'Mechanical',
    shortDescription:
      'Works with a chain to transfer rotational motion over longer distances.',
    commonUses: [
      'Chain-driven drivetrains',
      'Elevator mechanisms',
      'Robot arms'
    ],
    relatedComponents: [
      'shaft',
      'hub',
      'timing-belt'
    ],
  },
  {
    id: 'spur-gear',
    displayName: 'Spur Gear',
    svgFile: 'spur-gear.svg',
    category: 'Mechanical',
    shortDescription:
      'A gear with straight teeth used to transfer motion between parallel shafts.',
    commonUses: [
      'Gearboxes',
      'Robot arms',
      'Drivetrains'
    ],
    relatedComponents: [
      'gear',
      'shaft',
      'bearing'
    ],
  },
  {
    id: 'standoff',
    displayName: 'Standoff',
    svgFile: 'standoff.svg',
    category: 'Mechanical',
    shortDescription:
      'Creates a fixed gap between components while providing structural support.',
    commonUses: [
      'Electronics mounting',
      'Frame spacing',
      'Supporting plates'
    ],
    relatedComponents: [
      'bolt',
      'nut',
      'spacer'
    ],
  },
  {
    id: 'timing-belt',
    displayName: 'Timing Belt',
    svgFile: 'timing-belt.svg',
    category: 'Mechanical',
    shortDescription:
      'A toothed belt that transfers motion without slipping between pulleys.',
    commonUses: [
      'Linear slides',
      'Robot arms',
      'Intake systems'
    ],
    relatedComponents: [
      'pulley',
      'shaft',
      'bearing'
    ],
  },
  {
    id: 'touch-sensor',
    displayName: 'Touch Sensor',
    svgFile: 'touch-sensor.svg',
    category: 'Electrical',
    shortDescription:
      'Detects when it is physically pressed or released.',
    commonUses: [
      'Limit switches',
      'Collision detection',
      'Safety stops'
    ],
    relatedComponents: [
      'controller',
      'wire',
      'distance-sensor'
    ],
  },
  {
    id: 'washer',
    displayName: 'Washer',
    svgFile: 'washer.svg',
    category: 'Mechanical',
    shortDescription:
      'Spreads the clamping force of a bolt or nut to protect parts and improve fastening.',
    commonUses: [
      'Bolt assemblies',
      'Bearing spacing',
      'Protecting structural parts'
    ],
    relatedComponents: [
      'bolt',
      'nut',
      'spacer'
    ],
  },
  {
    id: 'wheel',
    displayName: 'Wheel',
    svgFile: 'wheel.svg',
    category: 'Mechanical',
    shortDescription:
      'A traction wheel uses a high-grip surface to provide strong forward and backward movement.',
    commonUses: [
      'Tank drivetrains',
      'High-traction robots',
      'Pushing and climbing mechanisms'
    ],
    relatedComponents: [
      'mecanum-wheel',
      'omni-wheel',
      'hub'
    ],
  },
  {
    id: 'wire',
    displayName: 'Wire',
    svgFile: 'wire.svg',
    category: 'Electrical',
    shortDescription:
      'Carries electrical power and signals between the robot’s components.',
    commonUses: [
      'Connecting motors',
      'Connecting sensors',
      'Power distribution'
    ],
    relatedComponents: [
      'battery',
      'controller',
      'dc-motor'
    ],
  },
];

// ── Lookup helpers ─────────────────────────────────────────────────────────────

/** O(1) map for id → component. Built once at module load. */
export const FTC_COMPONENT_MAP: Readonly<Record<string, FTCComponent>> =
  Object.fromEntries(FTC_COMPONENTS.map((c) => [c.id, c]));

/** Returns the component for a given id, or undefined if not found. */
export function getFTCComponent(id: string): FTCComponent | undefined {
  return FTC_COMPONENT_MAP[id];
}
