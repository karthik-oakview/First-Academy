import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-059 — "Computer Vision & AprilTags" ─────────────────────────────────
// Lesson P20 in the Advanced Programming series.
// Students learn how computer vision allows a robot to detect AprilTag markers,
// what detection data looks like, how tag IDs drive autonomous decisions, and
// the basic limitations of camera-based sensing.
// 100 XP · Vision Pilot badge · ~20-25 min

export const STUDIO_LESSON_P20: StudioLesson = {
  missionId:  'MSN-059',
  title:      'Computer Vision & AprilTags',
  subtitle:   'Use a camera and AprilTags to give your robot sight during autonomous.',
  xp:         100,
  badge:      'vision-pilot',
  badgeEmoji: '👁️',
  badgeLabel: 'Vision Pilot',
  passThreshold: 5,

  completionMessage:
    'You\'ve mastered computer vision and AprilTags. ' +
    'Computer vision lets a robot extract useful information from camera images. ' +
    'An AprilTag is a visual marker — each one has a unique ID that a camera can detect and decode. ' +
    'Detection data includes the tag ID, its position relative to the camera, and its distance. ' +
    'The robot reads that ID in code and picks the correct autonomous action: ' +
    'if (detection.id == TARGET) { approachTarget(); } ' +
    'Vision is powerful but has limits — poor lighting, occlusion, and camera angle all affect reliability. ' +
    'Outstanding work completing the Advanced Programming track!',

  exercises: [

    // ── 1. Robot-Dashboard — What Is Computer Vision? ─────────────────────────
    {
      id:    'p20-ex-1',
      title: 'What Is Computer Vision?',
      kind:  'robot-dashboard',
      description:
        'Computer vision allows a robot to extract useful information from camera images. ' +
        'In FTC, the robot\'s camera captures frames every fraction of a second and passes them to a ' +
        'vision library that scans for known visual targets. ' +
        'Click each stage of the pipeline to see what happens.',
      code:
`// FTC vision pipeline overview:
//
//   📷 Camera
//       ↓
//   🖼️  Image (captured frame)
//       ↓
//   ⚙️  Vision Processing (library scans frame)
//       ↓
//   🎯  Detected Target (ID, position, distance)
//       ↓
//   🤖  Robot Decision (code responds to target)`,
      robotDashboard: {
        variables: [
          { id: 'stage',   label: 'Pipeline Stage',    value: '— click a stage below' },
          { id: 'what',    label: 'What happens',      value: '—'                     },
          { id: 'example', label: 'FTC example',       value: '—'                     },
        ],
        actions: [
          {
            label:   '📷 Camera — captures images',
            updates: {
              stage:   { op: 'set', value: 'CAMERA'                                              },
              what:    { op: 'set', value: 'Captures images of the field environment'             },
              example: { op: 'set', value: 'USB webcam mounted to the robot\'s front panel'       },
            },
            explanation:
              'The camera is the robot\'s eye. ' +
              'In FTC, teams typically use a USB webcam connected to the Control Hub. ' +
              'The camera continuously captures frames — usually 30 per second — and feeds them to ' +
              'the vision processing library.',
          },
          {
            label:   '🖼️ Image — raw pixel data',
            updates: {
              stage:   { op: 'set', value: 'IMAGE (raw frame)'                                      },
              what:    { op: 'set', value: 'Each frame is a grid of pixels the processor can analyze' },
              example: { op: 'set', value: '640×480 pixels captured and sent to processing library'  },
            },
            explanation:
              'Each image is a grid of colored pixels. ' +
              'The vision library receives this raw frame and begins scanning it for recognizable patterns. ' +
              'Without processing, a raw image is just numbers — the robot cannot act on pixels alone.',
          },
          {
            label:   '⚙️ Vision Processing — pattern recognition',
            updates: {
              stage:   { op: 'set', value: 'VISION PROCESSING'                                          },
              what:    { op: 'set', value: 'Algorithms scan the image for known visual patterns'          },
              example: { op: 'set', value: 'AprilTag library searches every frame for tag border patterns' },
            },
            explanation:
              'The vision library — such as the FTC AprilTag library — scans each frame looking for ' +
              'the distinctive border and binary grid pattern of an AprilTag. ' +
              'If a match is found, it decodes the embedded tag ID and calculates position data. ' +
              'This all happens multiple times per second.',
          },
          {
            label:   '🎯 Detected Target — ID, position, distance',
            updates: {
              stage:   { op: 'set', value: 'DETECTED TARGET'                                                   },
              what:    { op: 'set', value: 'Vision system reports: which tag was found and where it is'          },
              example: { op: 'set', value: 'AprilTag ID 3 detected — X: 12 cm, Y: -4 cm, Distance: 45 cm'       },
            },
            explanation:
              'When a tag is found, the library returns an AprilTagDetection object. ' +
              'It contains: the tag\'s ID number, its position in centimeters relative to the camera, ' +
              'its orientation, and the size of its detection boundary in the frame. ' +
              'Your robot code reads these values to decide what to do next.',
          },
          {
            label:   '🤖 Robot Decision — code responds',
            updates: {
              stage:   { op: 'set', value: 'ROBOT DECISION'                                           },
              what:    { op: 'set', value: 'Robot code uses detection data to choose an action'        },
              example: { op: 'set', value: 'if (detection.id == 3) { approachTarget(); }' },
            },
            explanation:
              'The robot\'s Java code reads the detection data and makes a decision. ' +
              'This is where vision connects to action: the tag ID determines which autonomous behavior runs. ' +
              'Without vision, the robot would have to guess which target to approach. ' +
              'With vision, it knows exactly what it sees.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Click all five stages in order — from Camera to Robot Decision. ' +
        'Each stage builds on the previous one.',
      explanation:
        'The FTC vision pipeline: Camera → Image → Vision Processing → Detected Target → Robot Decision. ' +
        'Every stage is necessary — skipping one breaks the chain. ' +
        'The camera captures images; the library processes them; the code acts on the results.',
    },

    // ── 2. Predict-Value — What Is an AprilTag? ────────────────────────────────
    {
      id:    'p20-ex-2',
      title: 'What Is an AprilTag?',
      kind:  'predict-value',
      description:
        'An AprilTag is a visual marker — like a QR code — that a vision library can detect and identify. ' +
        'Each tag has a unique binary grid pattern that encodes its ID number. ' +
        'Trace through the detection process below and identify what makes each AprilTag unique.',
      code:
`// What a vision library "sees" when it scans a frame:
//
//  ┌─────────────────────┐
//  │  ████  ██  ████  ██ │  ← unique binary
//  │  ██  ████  ██  ████ │    grid pattern
//  │  ████  ██  ████  ██ │
//  │  ██  ████  ██  ████ │
//  └─────────────────────┘
//       AprilTag (ID: 3)
//
// AprilTagDetection detection = ...
// int id = detection.id;  // → 3`,
      predictValue: {
        varName: 'what makes each AprilTag unique',
        steps: [
          {
            code:        'Camera captures frame — AprilTag border pattern detected in image',
            resultValue: 'border found',
          },
          {
            code:        'Vision library reads the 6×6 binary grid inside the border',
            resultValue: 'pattern decoded',
          },
          {
            code:        'Binary pattern maps to a number  →  detection.id = 3',
            resultValue: 'ID: 3',
          },
          {
            code:        'What makes Tag 3 different from Tag 1 or Tag 5?',
            resultValue: 'Its unique ID number (encoded in the binary pattern)',
          },
        ],
        options: [
          'Its unique ID number (encoded in the binary pattern)',
          'Its physical size — each tag ID is a different size',
          'Its color — each tag ID is a different color',
          'Its position on the field — tags in different spots have different IDs',
        ],
        correct: 'Its unique ID number (encoded in the binary pattern)',
      },
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'AprilTags are all printed in black and white. ' +
        'The only thing that differs between them is the pattern of black and white squares inside.',
      explanation:
        'Each AprilTag has a unique binary grid pattern that encodes its ID number. ' +
        'The pattern is always the same black and white design — tags are not distinguished by color, size, or position. ' +
        'The vision library decodes the binary grid and returns the integer ID. ' +
        'Your code then uses that ID to decide what to do. ' +
        'detection.id gives you the integer tag number.',
    },

    // ── 3. Robot-Dashboard — Detection Information ─────────────────────────────
    {
      id:    'p20-ex-3',
      title: 'Reading Detection Data',
      kind:  'robot-dashboard',
      description:
        'When the vision library detects an AprilTag, it returns a package of data: ' +
        'the tag ID, its position relative to the camera, and its distance. ' +
        'Click each detected tag below to see its detection panel. ' +
        'The robot is looking for Tag 3.',
      code:
`// Reading AprilTag detection data:
List<AprilTagDetection> detections =
    aprilTag.getDetections();

for (AprilTagDetection d : detections) {
    int    id       = d.id;
    double xOffset  = d.ftcPose.x;  // cm
    double yOffset  = d.ftcPose.y;  // cm
    double distance = d.ftcPose.range; // cm
}`,
      robotDashboard: {
        variables: [
          { id: 'tagId',    label: 'Tag ID',             value: '— scan a tag below'  },
          { id: 'xPos',     label: 'X offset (cm)',      value: '—'                   },
          { id: 'yPos',     label: 'Y offset (cm)',      value: '—'                   },
          { id: 'distance', label: 'Distance (cm)',      value: '—'                   },
          { id: 'match',    label: 'Target match?',      value: '—'                   },
        ],
        actions: [
          {
            label:   'Scan: Tag 1 detected (left side)',
            updates: {
              tagId:    { op: 'set', value: '1'                                   },
              xPos:     { op: 'set', value: '-18 cm  (to the left of camera)'    },
              yPos:     { op: 'set', value: '2 cm'                               },
              distance: { op: 'set', value: '62 cm'                              },
              match:    { op: 'set', value: '❌  ID 1 ≠ 3 — not the target'     },
            },
            explanation:
              'Tag 1 is to the left of the camera (negative X = left). ' +
              'The code checks: if (detection.id == 3) — this is false, so the robot ignores Tag 1. ' +
              'The loop continues to the next detection.',
          },
          {
            label:   'Scan: Tag 3 detected (center)',
            updates: {
              tagId:    { op: 'set', value: '3'                                   },
              xPos:     { op: 'set', value: '12 cm  (to the right of camera)'    },
              yPos:     { op: 'set', value: '-4 cm'                              },
              distance: { op: 'set', value: '45 cm'                              },
              match:    { op: 'set', value: '✅  ID 3 == 3 — TARGET FOUND!'      },
            },
            explanation:
              'Tag 3 matches the target! The robot\'s code sees detection.id == 3 is TRUE. ' +
              'X: 12 cm means the tag is 12 cm to the right of center — ' +
              'the robot can use this to steer toward the tag. ' +
              'Distance: 45 cm tells the robot how far to drive.',
          },
          {
            label:   'Scan: Tag 5 detected (right side)',
            updates: {
              tagId:    { op: 'set', value: '5'                                   },
              xPos:     { op: 'set', value: '8 cm  (slightly right of camera)'   },
              yPos:     { op: 'set', value: '6 cm'                               },
              distance: { op: 'set', value: '71 cm'                              },
              match:    { op: 'set', value: '❌  ID 5 ≠ 3 — not the target'     },
            },
            explanation:
              'Tag 5 is also visible in the frame, but its ID does not match. ' +
              'The code skips it and continues. ' +
              'This is why checking the tag ID is essential — the camera may see multiple tags at once, ' +
              'and the robot must respond only to the correct one.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',     duration: 500 },
        { kind: 'idle',        duration: 300 },
        { kind: 'strafe-left', duration: 400 },
        { kind: 'idle',        duration: 300 },
      ],
      hint:
        'Click all three tags — 1, 3, and 5 — and note which one triggers a target match. ' +
        'Pay attention to the X offset: negative = left, positive = right.',
      explanation:
        'AprilTag detection data includes: ID (which tag), X offset (left/right from camera center), ' +
        'Y offset (up/down), and distance (range to tag). ' +
        'The robot compares detection.id to the target ID. ' +
        'Only Tag 3 triggers a match — Tags 1 and 5 are ignored. ' +
        'This is exactly how FTC autonomous routines choose their behavior based on what they see.',
    },

    // ── 4. Variable-Box — Vision Simulator ────────────────────────────────────
    {
      id:    'p20-ex-4',
      title: '⭐ Vision Simulator',
      kind:  'variable-box',
      description:
        'Step through a full FTC vision detection sequence. ' +
        'The field has three AprilTags: IDs 1, 3, and 5. ' +
        'The robot must detect Tag 3 and execute the correct behavior.',
      code:
`// Top-down view:
//  ┌─────────────────────────┐
//  │   [Tag 1]               │
//  │                         │
//  │  🤖→        [Tag 3]     │
//  │                         │
//  │             [Tag 5]     │
//  └─────────────────────────┘
//
final int TARGET_ID = 3;
List<AprilTagDetection> detections =
    aprilTag.getDetections();`,
      variableBox: {
        variables: [
          { id: 'target',   name: 'TARGET_ID',     value: '—'      },
          { id: 'camera',   name: 'cameraStatus',  value: '—'      },
          { id: 'detected', name: 'detectedTag',   value: '—'      },
          { id: 'action',   name: 'robotAction',   value: '—'      },
        ],
        actions: [
          {
            label:   'Set target tag ID',
            updates: {
              target:   { op: 'set', value: '3'                         },
              camera:   { op: 'set', value: 'OFF — not yet activated'   },
              detected: { op: 'set', value: '(none)'                    },
              action:   { op: 'set', value: 'Waiting to scan...'        },
            },
            explanation:
              'TARGET_ID is set to 3 before autonomous begins. ' +
              'The camera is not yet running — vision must be initialized before it can detect tags.',
          },
          {
            label:   'Activate vision system',
            updates: {
              target:   { op: 'set', value: '3'                         },
              camera:   { op: 'set', value: 'ACTIVE — scanning frames'  },
              detected: { op: 'set', value: 'Scanning...'               },
              action:   { op: 'set', value: 'Processing frames...'      },
            },
            explanation:
              'The vision processor is now running — it reads camera frames and scans for AprilTag patterns. ' +
              'aprilTag.getDetections() will return a list of every tag currently visible to the camera.',
          },
          {
            label:   'Tag 1 detected — checking ID...',
            updates: {
              target:   { op: 'set', value: '3'                                          },
              camera:   { op: 'set', value: 'ACTIVE — scanning frames'                  },
              detected: { op: 'set', value: 'ID: 1  ❌  (1 ≠ 3 — skip)'                },
              action:   { op: 'set', value: 'Not target — continue loop'                },
            },
            explanation:
              'The first detection in the list is Tag 1. ' +
              'The code checks: if (detection.id == 3) — this is FALSE. ' +
              'The loop body is skipped and iteration continues to the next detection.',
          },
          {
            label:   'Tag 3 detected — target found!',
            updates: {
              target:   { op: 'set', value: '3'                                          },
              camera:   { op: 'set', value: 'ACTIVE — target acquired'                  },
              detected: { op: 'set', value: 'ID: 3  ✅  TARGET FOUND!'                  },
              action:   { op: 'set', value: 'Executing: approachTarget()'               },
            },
            explanation:
              'Tag 3 is in the detection list! ' +
              'The condition detection.id == 3 is TRUE — approachTarget() executes. ' +
              'The robot now knows where Tag 3 is (X: 12 cm, Distance: 45 cm) and can drive toward it.',
          },
          {
            label:   'Robot responds — approach complete',
            updates: {
              target:   { op: 'set', value: '3'                                          },
              camera:   { op: 'set', value: 'ACTIVE — monitoring position'              },
              detected: { op: 'set', value: 'ID: 3  ✅  (in range)'                     },
              action:   { op: 'set', value: '✅ Target reached — autonomous continues'  },
            },
            explanation:
              'The robot used vision data to navigate to Tag 3 successfully. ' +
              'The autonomous routine now continues — next state, scoring, parking, etc. ' +
              'Without vision, the robot would not have known which target was which.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',      duration: 500 },
        { kind: 'idle',         duration: 300 },
        { kind: 'strafe-right', duration: 400 },
        { kind: 'forward',      duration: 500 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'Step through all five actions in order. ' +
        'Notice how the loop skips Tag 1 and only acts when it finds Tag 3.',
      explanation:
        'The full vision detection sequence: ' +
        'set target ID → activate vision → scan detections → check each ID → act on the match. ' +
        'The for loop is key — it iterates through every detection and tests each one. ' +
        'Only when detection.id == TARGET_ID does the robot execute its behavior.',
    },

    // ── 5. Variable-Match — Vision + Robot Decisions ──────────────────────────
    {
      id:    'p20-ex-5',
      title: 'Vision + Robot Decisions',
      kind:  'variable-match',
      description:
        'The robot\'s code uses the detected tag ID to choose its behavior. ' +
        'The autonomous routine has three possible actions — one for each tag. ' +
        'Match each detected tag ID to the action the robot should take.',
      code:
`if (detection.id == 1) {
    scoreLeft();      // tag 1 → left goal
} else if (detection.id == 3) {
    scoreCenter();    // tag 3 → center goal
} else if (detection.id == 5) {
    scoreRight();     // tag 5 → right goal
}`,
      variableMatch: {
        pairs: [
          { varId: 'tag-1', varName: 'Detected: Tag 1', valueId: 'act-1' },
          { varId: 'tag-3', varName: 'Detected: Tag 3', valueId: 'act-3' },
          { varId: 'tag-5', varName: 'Detected: Tag 5', valueId: 'act-5' },
        ],
        values: [
          { id: 'act-1', display: '⬅️ scoreLeft()   — approach left goal'   },
          { id: 'act-3', display: '⬆️ scoreCenter() — approach center goal'  },
          { id: 'act-5', display: '➡️ scoreRight()  — approach right goal'   },
        ],
      },
      robotBehavior: [
        { kind: 'strafe-left',  duration: 400 },
        { kind: 'idle',         duration: 200 },
        { kind: 'strafe-right', duration: 400 },
        { kind: 'idle',         duration: 200 },
      ],
      hint:
        'Match each ID to the action named in the if-else chain in the code.',
      explanation:
        'This is the core pattern of vision-driven autonomous: ' +
        'one if-else chain maps each tag ID to a unique robot behavior. ' +
        'Tag 1 → left, Tag 3 → center, Tag 5 → right. ' +
        'In FTC, game organizers randomize which tag is visible before autonomous — ' +
        'the robot detects which one it sees and chooses the correct scoring location automatically.',
    },

    // ── 6. Mission-Sequence — Vision and Autonomous ───────────────────────────
    {
      id:    'p20-ex-6',
      title: 'Vision in Autonomous: Correct Sequence',
      kind:  'mission-sequence',
      description:
        'A vision-enabled autonomous routine follows a specific sequence of steps. ' +
        'Getting the order wrong means the robot reads data that does not exist yet. ' +
        'Answer two questions to wire up the correct sequence.',
      missionSequence: {
        introMessage:
          '> Loading autonomous vision routine...\n' +
          '> Mission: detect AprilTag and choose scoring position.\n' +
          '> Verify sequence and timing.',
        steps: [
          {
            id:             'seq-order',
            consoleMessage: '> Selecting step order for vision-enabled autonomous...',
            question:
              'Which sequence correctly describes a vision-enabled FTC autonomous routine?',
            choices: [
              'Start → Activate vision → Detect tag → Read ID → Choose behavior → Continue',
              'Start → Choose behavior → Activate vision → Detect tag → Read ID → Continue',
              'Start → Read ID → Activate vision → Detect tag → Continue',
              'Start → Detect tag → Read ID → Activate vision → Choose behavior',
            ],
            correct:     'Start → Activate vision → Detect tag → Read ID → Choose behavior → Continue',
            explanation:
              'Vision must be activated before any detection can happen. ' +
              'You cannot read a tag ID before the camera is running and a detection has occurred. ' +
              'Choosing behavior must come last — the robot needs the tag ID first to know which behavior to run. ' +
              'The correct order mirrors the physical reality: camera on → see tag → decode ID → act.',
          },
          {
            id:             'seq-timing',
            consoleMessage: '> Verifying detection timing...',
            question:
              'Why must vision be activated BEFORE the robot reads tag data?',
            choices: [
              'Because vision data is only available after the camera is initialized and running',
              'Because the robot must choose its behavior before looking',
              'Because autonomous starts after the vision system stops',
              'It does not matter — vision data is always available regardless of initialization',
            ],
            correct:     'Because vision data is only available after the camera is initialized and running',
            explanation:
              'aprilTag.getDetections() returns an empty list if the camera has not started. ' +
              'There is no tag data to read before the vision system is running. ' +
              'In FTC, you initialize the vision processor during the INIT phase ' +
              'and start reading detections at the beginning of autonomous. ' +
              'Attempting to read before initialization will silently return no results.',
          },
        ],
        successMessage:
          '> ✅ Autonomous vision routine configured!\n' +
          '> Sequence: Activate → Detect → Read ID → Decide → Act\n' +
          '> Vision initialized before autonomous begins\n' +
          '> Ready to detect AprilTags on the field.',
      },
      robotBehavior: [
        { kind: 'forward',      duration: 500 },
        { kind: 'idle',         duration: 300 },
        { kind: 'strafe-right', duration: 400 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'Think about what has to exist before you can use it. ' +
        'Can you read data from a camera that hasn\'t been turned on yet?',
      explanation:
        'Vision-enabled autonomous has a strict order: ' +
        'initialize vision → start autonomous → read detections → check ID → choose behavior. ' +
        'Reversing any step breaks the chain. ' +
        'In FTC, this means setting up the AprilTag processor in your OpMode\'s init() phase ' +
        'so it is ready the moment autonomous begins.',
    },

    // ── 7. Fill-Blanks — FTC Code Challenge ────────────────────────────────────
    {
      id:    'p20-ex-7',
      title: '⭐ FTC Code Challenge',
      kind:  'fill-blanks',
      description:
        'Complete the AprilTag detection loop. ' +
        'The camera sees Tags 1, 3, and 5. The autonomous routine needs Tag 3.',
      codeTemplate:
`// Autonomous routine — target is Tag 3.
// Camera currently detects: Tags 1, 3, and 5.

final int TARGET_TAG = %%BLANK_target%%;

for (AprilTagDetection detection : detections) {
    if (detection.id == TARGET_TAG) {
        // Correct tag found — approach it!
        approachTarget();
        %%BLANK_exit%%;  // stop checking other tags
    }
}`,
      blanks: {
        target: {
          options: ['3', '1', '5', '0'],
          correct: '3',
        },
        exit: {
          options: ['break', 'continue', 'return', 'reset'],
          correct: 'break',
        },
      },
      robotBehavior: [
        { kind: 'forward',      duration: 500 },
        { kind: 'idle',         duration: 300 },
        { kind: 'strafe-right', duration: 400 },
        { kind: 'forward',      duration: 400 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'TARGET_TAG is the ID of the tag the robot is looking for. ' +
        'Once the correct tag is found and approachTarget() runs, ' +
        'there is no reason to keep checking the remaining detections — ' +
        'which Java keyword exits a loop immediately?',
      explanation:
        '3 is the correct target — the autonomous routine responds to Tag 3. ' +
        'break is the correct exit keyword — once the target tag is found, ' +
        'the loop exits immediately without checking the remaining detections. ' +
        'continue would skip to the next iteration (wrong — we already found the target). ' +
        'return would exit the entire method (too aggressive here). ' +
        'reset is not a Java keyword. ' +
        'TARGET_TAG = 3 + break is the standard FTC pattern for single-tag detection.',
    },

  ],

  quiz: [

    // Q1 — What is computer vision?
    {
      question: 'What does computer vision allow an FTC robot to do?',
      choices: [
        'Control its drive motors wirelessly',
        'Extract useful information from camera images',
        'Download field maps from the internet',
        'Measure battery voltage',
      ],
      correctIndex: 1,
      explanation:
        'Computer vision lets the robot process camera images to extract meaningful data — ' +
        'such as the presence, identity, and position of an AprilTag. ' +
        'Without vision, the robot has no way to "see" the field; ' +
        'it must rely entirely on pre-programmed paths.',
    },

    // Q2 — What is an AprilTag?
    {
      question: 'What is an AprilTag?',
      choices: [
        'A type of FTC motor controller',
        'A visual marker with a unique ID that a vision system can detect',
        'A wireless communication protocol used in FTC',
        'A Java library for controlling servos',
      ],
      correctIndex: 1,
      explanation:
        'An AprilTag is a printable visual marker — similar to a QR code — that contains an encoded ID number. ' +
        'A camera paired with the AprilTag vision library can detect the marker and decode its ID, ' +
        'position, and orientation. FTC uses AprilTags to let robots identify scoring locations.',
    },

    // Q3 — What identifies an AprilTag?
    {
      question: 'What information uniquely identifies an AprilTag?',
      choices: [
        'Its color',
        'Its physical size',
        'Its ID number encoded in the binary pattern',
        'Its position on the field wall',
      ],
      correctIndex: 2,
      explanation:
        'Every AprilTag has a unique binary grid pattern printed inside its border. ' +
        'The vision library decodes that grid into an integer ID number — for example, 1, 3, or 5. ' +
        'Tags are always black and white; color, size, and field position do not distinguish them.',
    },

    // Q4 — How does tag info influence autonomous?
    {
      question: 'How can AprilTag information influence autonomous behavior?',
      choices: [
        'The robot uses the tag\'s color to choose a motor speed',
        'The robot reads the detected tag ID and executes the matching behavior in code',
        'The tag automatically drives the robot to the correct position',
        'The tag transmits a signal that the Control Hub intercepts',
      ],
      correctIndex: 1,
      explanation:
        'The robot\'s Java code reads detection.id and uses it in an if-else or switch statement ' +
        'to choose the correct autonomous action. ' +
        'For example: if (detection.id == 3) { scoreCenter(); } ' +
        'The tag itself does not do anything — the robot code makes the decision.',
    },

    // Q5 — What makes vision unreliable?
    {
      question: 'Which situation is most likely to make AprilTag detection unreliable?',
      choices: [
        'The robot moving quickly across the field',
        'Poor lighting or the camera being partially blocked',
        'The Control Hub running two OpModes at once',
        'Using a USB cable longer than 30 cm',
      ],
      correctIndex: 1,
      explanation:
        'Camera-based vision depends on light and a clear line of sight. ' +
        'Poor lighting makes the tag\'s binary pattern harder to distinguish from the background. ' +
        'Partial occlusion (another robot, a game element) can hide part of the tag border, ' +
        'causing the library to miss the detection entirely. ' +
        'Teams aim their camera and check lighting conditions during setup for this reason.',
    },

    // Q6 — What should the robot do after detecting target tag?
    {
      question: 'After the robot\'s vision system detects its target AprilTag, what should it do next?',
      choices: [
        'Stop autonomous and wait for the driver',
        'Restart the vision processor',
        'Read the tag\'s ID and execute the corresponding autonomous behavior',
        'Turn off the camera to save power',
      ],
      correctIndex: 2,
      explanation:
        'Once the target tag is detected, the robot reads detection.id and uses that value ' +
        'to execute the correct behavior — approaching the target, scoring, or navigating. ' +
        'Stopping autonomous would waste scoring opportunities. ' +
        'Turning off the camera might be done later to free resources, but only after the decision is made.',
    },

  ],
};
