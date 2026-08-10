import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-061 — "Advanced Autonomous Integration" ─────────────────────────────
// Lesson P22 in the Advanced Programming series.
// Students learn how State Machines + IMU/Sensors + AprilTags + PID/Feedback
// work together as a system in a real FTC autonomous routine.
// 100 XP · Autonomous Integrator badge · ~20-25 min

export const STUDIO_LESSON_P22: StudioLesson = {
  missionId:  'MSN-061',
  title:      'Advanced Autonomous Integration',
  subtitle:   'Combine state machines, sensors, vision, and feedback into one autonomous routine.',
  xp:         100,
  badge:      'autonomous-integrator',
  badgeEmoji: '🤖',
  badgeLabel: 'Autonomous Integrator',
  passThreshold: 6,

  completionMessage:
    'You\'ve mastered Advanced Autonomous Integration. ' +
    'A complete FTC autonomous routine is a system: a state machine controls the sequence, ' +
    'the IMU provides heading data for straight driving and turning, ' +
    'AprilTags identify the correct visual target, ' +
    'and PID/feedback control corrects each movement precisely. ' +
    'Recovery states handle sensor failures so the robot always completes a safe fallback. ' +
    'These four technologies, combined, produce a robot that is reliable, accurate, and adaptable on the field. ' +
    'Outstanding work completing the Advanced Programming track!',

  exercises: [

    // ── 1. Robot-Dashboard — Autonomous as a System ───────────────────────────
    {
      id:    'p22-ex-1',
      title: 'Autonomous as a System',
      kind:  'robot-dashboard',
      description:
        'A real FTC autonomous routine is not a single program — it is four technologies ' +
        'working together. Each one contributes a specific capability. ' +
        'Click each component to see its role in the system.',
      code:
`// Advanced autonomous — four technologies:
//
//   State Machine  → controls the sequence
//   IMU            → provides heading data
//   AprilTag       → identifies visual targets
//   PID / Feedback → corrects movement precisely
//
// Together, they produce an autonomous routine
// that is accurate, reliable, and recoverable.`,
      robotDashboard: {
        variables: [
          { id: 'component', label: 'Component',    value: '— click a component' },
          { id: 'role',      label: 'Role',         value: '—'                   },
          { id: 'data',      label: 'Data it gives', value: '—'                  },
          { id: 'example',   label: 'FTC example',  value: '—'                   },
        ],
        actions: [
          {
            label:   '🔄 State Machine — controls the sequence',
            updates: {
              component: { op: 'set', value: 'State Machine'                                               },
              role:      { op: 'set', value: 'Defines what the robot does and when'                        },
              data:      { op: 'set', value: 'Current state: DRIVE / DETECT / SCORE / PARK'                },
              example:   { op: 'set', value: 'switch(state) { case DRIVE: ... case DETECT: ... }'          },
            },
            explanation:
              'The state machine is the brain — it decides which action runs at any moment. ' +
              'Without it, the robot would not know when to stop driving and start detecting. ' +
              'It transitions between states based on sensor readings and completion conditions. ' +
              'Every other technology reports to the state machine.',
          },
          {
            label:   '🧭 IMU — heading and orientation',
            updates: {
              component: { op: 'set', value: 'IMU (Inertial Measurement Unit)'                             },
              role:      { op: 'set', value: 'Measures heading — helps drive straight and turn precisely'   },
              data:      { op: 'set', value: 'Current heading: 2.3° (small drift to the right)'            },
              example:   { op: 'set', value: 'double heading = imu.getRobotYawPitchRollAngles().getYaw();'  },
            },
            explanation:
              'The IMU detects the robot\'s orientation in space. ' +
              'Even at full power, wheels do not spin at exactly the same rate — ' +
              'the robot drifts. The IMU measures that drift in degrees. ' +
              'PID then corrects the motor powers to keep the heading at zero.',
          },
          {
            label:   '👁️ AprilTag — visual target identification',
            updates: {
              component: { op: 'set', value: 'AprilTag Vision'                                              },
              role:      { op: 'set', value: 'Identifies which scoring zone to use'                         },
              data:      { op: 'set', value: 'Tag ID: 3 — center scoring position, distance: 48 cm'         },
              example:   { op: 'set', value: 'if (detection.id == TARGET_TAG) { approachTarget(); }'        },
            },
            explanation:
              'The camera and vision library detect AprilTags and return the tag ID, position, and distance. ' +
              'In FTC autonomous, the game randomizes which zone is correct. ' +
              'The robot sees the tag, reads its ID, and chooses the right scoring behavior. ' +
              'This is the only way to know which zone to score in without hardcoding a guess.',
          },
          {
            label:   '🎛️ PID/Feedback — precise movement correction',
            updates: {
              component: { op: 'set', value: 'PID / Feedback Control'                                       },
              role:      { op: 'set', value: 'Corrects motor power to hit exact targets'                     },
              data:      { op: 'set', value: 'error = 2.3°  →  correction = Kp × 2.3 applied to motors'    },
              example:   { op: 'set', value: 'motor.setPower(basePower + Kp * headingError);'                },
            },
            explanation:
              'PID closes the loop around the IMU. ' +
              'If the IMU reports a 2.3° drift, PID computes a correction and adjusts left vs right motor power. ' +
              'The same idea applies to arm positioning and turning: ' +
              'measure the error, compute a correction, apply it, repeat until error is zero.',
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
        'Click all four components — State Machine, IMU, AprilTag, and PID — ' +
        'to see what each one contributes to the complete autonomous system.',
      explanation:
        'The four technologies of advanced autonomous: ' +
        'State Machine (sequence control), IMU (heading), AprilTag (target ID), PID (correction). ' +
        'Each depends on the others — the state machine reads sensor data to decide transitions; ' +
        'PID uses IMU data; the tag ID determines which state to enter next.',
    },

    // ── 2. Variable-Box — State Machine Integration ───────────────────────────
    {
      id:    'p22-ex-2',
      title: 'State Machine Integration',
      kind:  'variable-box',
      description:
        'The state machine controls every phase of the autonomous routine. ' +
        'Each state has an entry action, an exit condition, and a next state. ' +
        'Step through a full autonomous state machine and see how sensors trigger transitions.',
      code:
`enum State { INIT, DRIVE, ALIGN, DETECT, SCORE, PARK, DONE }
State current = State.INIT;

while (opModeIsActive()) {
    switch (current) {
        case DRIVE:
            driveStraight();           // IMU keeps heading
            if (atTarget()) current = State.ALIGN;
            break;
        case DETECT:
            int tagId = detectTag();   // camera scans
            if (tagId > 0) current = State.SCORE;
            break;
        // ...
    }
}`,
      variableBox: {
        variables: [
          { id: 'state',     name: 'currentState',  value: '—' },
          { id: 'sensor',    name: 'activeSensor',  value: '—' },
          { id: 'condition', name: 'exitCondition', value: '—' },
          { id: 'next',      name: 'nextState',     value: '—' },
        ],
        actions: [
          {
            label:   'INIT — initialize systems',
            updates: {
              state:     { op: 'set', value: 'INIT'                                          },
              sensor:    { op: 'set', value: 'IMU calibration, vision processor start'       },
              condition: { op: 'set', value: 'Systems ready'                                 },
              next:      { op: 'set', value: 'DRIVE'                                         },
            },
            explanation:
              'INIT prepares all systems: IMU resets its yaw reference, ' +
              'the vision processor begins scanning frames, timers are set. ' +
              'The robot does not move yet. Exit condition: all systems initialized.',
          },
          {
            label:   'DRIVE — travel toward scoring zone',
            updates: {
              state:     { op: 'set', value: 'DRIVE'                                                 },
              sensor:    { op: 'set', value: 'IMU heading: 0.8° drift detected'                      },
              condition: { op: 'set', value: 'Distance encoder reaches target (e.g. 90 cm)'          },
              next:      { op: 'set', value: 'ALIGN'                                                  },
            },
            explanation:
              'DRIVE runs the motors forward. The IMU continuously reports heading. ' +
              'PID computes a small left/right correction to stay at 0°. ' +
              'Exit condition: distance encoder crosses the target distance → transition to ALIGN.',
          },
          {
            label:   'ALIGN — turn to face the target wall',
            updates: {
              state:     { op: 'set', value: 'ALIGN'                                            },
              sensor:    { op: 'set', value: 'IMU heading: currently at 1.2°, target = 90°'    },
              condition: { op: 'set', value: 'IMU heading within ±1° of 90°'                   },
              next:      { op: 'set', value: 'DETECT'                                           },
            },
            explanation:
              'ALIGN turns the robot to face the scoring wall. ' +
              'PID runs a turn loop: error = 90° − current heading. ' +
              'Motor powers drive the turn until the IMU reads within ±1° of 90°. ' +
              'Exit condition: heading error within tolerance → transition to DETECT.',
          },
          {
            label:   'DETECT — scan for the target AprilTag',
            updates: {
              state:     { op: 'set', value: 'DETECT'                                           },
              sensor:    { op: 'set', value: 'Camera: Tag 3 detected — ID: 3, distance: 48 cm' },
              condition: { op: 'set', value: 'Tag ID > 0 (valid detection)'                    },
              next:      { op: 'set', value: 'SCORE (zone chosen by tag ID)'                   },
            },
            explanation:
              'DETECT runs getDetections() in a loop. ' +
              'When a tag is found, the tag ID is stored: targetZone = detection.id. ' +
              'Exit condition: a valid detection is returned → transition to SCORE.',
          },
          {
            label:   'SCORE — approach and score',
            updates: {
              state:     { op: 'set', value: 'SCORE'                                             },
              sensor:    { op: 'set', value: 'AprilTag distance: 48 → 10 cm (approaching)'      },
              condition: { op: 'set', value: 'Distance ≤ 10 cm  AND  scoring action complete'   },
              next:      { op: 'set', value: 'PARK'                                              },
            },
            explanation:
              'SCORE uses the stored tag ID to select the scoring zone and drives toward it. ' +
              'AprilTag position data (X offset, distance) feeds a PID approach. ' +
              'When the arm extends and the piece is delivered, exit to PARK.',
          },
          {
            label:   'PARK — drive to parking zone',
            updates: {
              state:     { op: 'set', value: 'PARK'                                    },
              sensor:    { op: 'set', value: 'IMU heading, distance encoder'           },
              condition: { op: 'set', value: 'Robot inside parking zone boundary'      },
              next:      { op: 'set', value: 'DONE'                                    },
            },
            explanation:
              'PARK drives to the designated parking zone. ' +
              'IMU keeps the heading correct for the final movement. ' +
              'Once inside the zone boundary, the state transitions to DONE.',
          },
          {
            label:   'DONE — autonomous complete',
            updates: {
              state:     { op: 'set', value: 'DONE ✅'                                   },
              sensor:    { op: 'set', value: 'All sensors idle'                          },
              condition: { op: 'set', value: 'End of match — loop exits'                 },
              next:      { op: 'set', value: '(none — autonomous finished)'              },
            },
            explanation:
              'DONE stops all motors and exits the while loop. ' +
              'The state machine has completed all phases: drive, align, detect, score, park. ' +
              'This is the clean end of a well-structured autonomous routine.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',      duration: 500 },
        { kind: 'idle',         duration: 200 },
        { kind: 'strafe-right', duration: 300 },
        { kind: 'idle',         duration: 200 },
        { kind: 'forward',      duration: 400 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'Step through all 7 states in order: INIT → DRIVE → ALIGN → DETECT → SCORE → PARK → DONE. ' +
        'Notice which sensor is active in each state.',
      explanation:
        'Each state has one job. The state machine transition happens when the exit condition is met — ' +
        'not on a timer. This makes the routine adapt to actual robot position rather than guessing. ' +
        'The sensors (IMU, camera, encoder) provide the data that triggers each transition.',
    },

    // ── 3. Variable-Match — Choosing the Correct Sensor ──────────────────────
    {
      id:    'p22-ex-3',
      title: 'Choosing the Correct Sensor',
      kind:  'variable-match',
      description:
        'Each autonomous task needs a specific tool. ' +
        'Match each capability need to the technology that provides it.',
      code:
`// Four tools in the autonomous toolkit:
//
//   State Machine  → sequence and flow control
//   IMU            → heading and rotation data
//   AprilTag       → visual target identification
//   PID / Feedback → closed-loop movement correction`,
      variableMatch: {
        pairs: [
          { varId: 'need-seq',   varName: 'Control what happens and when — the overall sequence',      valueId: 'tech-sm'  },
          { varId: 'need-head',  varName: 'Measure how far the robot has drifted off heading',         valueId: 'tech-imu' },
          { varId: 'need-vis',   varName: 'Identify which AprilTag is visible and where it is',        valueId: 'tech-tag' },
          { varId: 'need-corr',  varName: 'Automatically correct motor power to hit an exact target',  valueId: 'tech-pid' },
        ],
        values: [
          { id: 'tech-sm',  display: '🔄 State Machine — sequence and transition logic'    },
          { id: 'tech-imu', display: '🧭 IMU — heading angle and rotation measurement'     },
          { id: 'tech-tag', display: '👁️ AprilTag — vision detection: ID, position, range' },
          { id: 'tech-pid', display: '🎛️ PID / Feedback — closed-loop correction'          },
        ],
      },
      robotBehavior: [
        { kind: 'strafe-left',  duration: 300 },
        { kind: 'idle',         duration: 200 },
        { kind: 'strafe-right', duration: 300 },
        { kind: 'idle',         duration: 200 },
      ],
      hint:
        'Sequence control = state machine. ' +
        'Heading drift = IMU. ' +
        'Visual target = AprilTag. ' +
        'Motor correction = PID.',
      explanation:
        'State Machine: controls WHEN each action runs. ' +
        'IMU: measures heading drift so PID can correct it. ' +
        'AprilTag: identifies the correct scoring zone by tag ID. ' +
        'PID: closes the control loop — measures error, computes correction, applies it. ' +
        'Using the wrong tool for a job leads to unreliable autonomous performance.',
    },

    // ── 4. Predict-Value — Feedback Control During Autonomous ─────────────────
    {
      id:    'p22-ex-4',
      title: 'Feedback Control During Autonomous',
      kind:  'predict-value',
      description:
        'During the DRIVE state, the IMU reports a small heading drift. ' +
        'PID computes a correction and adjusts left vs right motor power. ' +
        'Trace through the correction loop and predict the final motor behavior.',
      code:
`// Straight-drive with IMU heading correction:
// Target heading = 0°,  Kp = 0.03
//
// Loop 1: IMU reads  4° drift
//   error      = 0° - 4°  = -4°
//   correction = 0.03 × (-4) = -0.12
//   leftPower  = base - correction = 0.6 + 0.12 = 0.72
//   rightPower = base + correction = 0.6 - 0.12 = 0.48
//   → robot steers left to correct
//
// Loop 5: IMU reads  0° drift
//   error      = 0°,  correction = ???`,
      predictValue: {
        varName: 'motor correction when heading error = 0°',
        steps: [
          {
            code:        'IMU: 4° drift  →  error = -4°  →  correction = 0.03 × (-4) = -0.12',
            resultValue: 'Left motor boosted, right motor reduced — steers left',
          },
          {
            code:        'IMU: 1.5° drift  →  error = -1.5°  →  correction = 0.03 × (-1.5) = -0.045',
            resultValue: 'Small correction — nearly straight',
          },
          {
            code:        'IMU: 0° drift  →  error = 0°  →  correction = 0.03 × 0 = ???',
            resultValue: '0 — both motors run at equal base power',
          },
          {
            code:        'What does the robot do when heading error reaches exactly zero?',
            resultValue: '0 — both motors run at equal base power',
          },
        ],
        options: [
          '0 — both motors run at equal base power',
          'Maximum correction — the robot turns hard to stay straight',
          'The Kp gain is applied as a constant regardless of error',
          'The motor stops because error is zero',
        ],
        correct: '0 — both motors run at equal base power',
      },
      robotBehavior: [
        { kind: 'forward', duration: 600 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Correction = Kp × error. When error = 0, what is Kp × 0?',
      explanation:
        'correction = Kp × error = 0.03 × 0 = 0. ' +
        'When the robot is perfectly on heading, the correction is zero — ' +
        'both motors run at equal base power and the robot drives perfectly straight. ' +
        'This is why IMU + PID works: large drift gets a large correction, small drift gets a small one, ' +
        'and perfect heading gets none.',
    },

    // ── 5. Variable-Box — ⭐ Autonomous Simulator ─────────────────────────────
    {
      id:    'p22-ex-5',
      title: '⭐ Autonomous Simulator',
      kind:  'variable-box',
      description:
        'Run a complete advanced autonomous sequence. ' +
        'Step through every phase — START through COMPLETE — and see which technology ' +
        'is active and what the robot is doing in each state.',
      code:
`// Complete autonomous state sequence:
//
//  START → DRIVE → ALIGN → DETECT TAG → SCORE → PARK → COMPLETE
//
//  Each arrow is a state transition triggered by a sensor condition.
//  All four technologies (State Machine + IMU + AprilTag + PID)
//  are used at different points in the sequence.`,
      variableBox: {
        variables: [
          { id: 'phase',      name: 'phase',          value: '—' },
          { id: 'technology', name: 'activeTech',     value: '—' },
          { id: 'status',     name: 'robotStatus',    value: '—' },
          { id: 'trigger',    name: 'nextTrigger',    value: '—' },
        ],
        actions: [
          {
            label:   '▶️  START — autonomous begins',
            updates: {
              phase:      { op: 'set', value: 'START'                                              },
              technology: { op: 'set', value: 'State Machine (INIT state)'                        },
              status:     { op: 'set', value: '🟡 Systems initializing — IMU zeroing, camera on'  },
              trigger:    { op: 'set', value: 'Systems ready → transition to DRIVE'               },
            },
            explanation:
              'Autonomous starts with initialization. The IMU resets its yaw to 0°. ' +
              'The vision processor begins capturing frames. ' +
              'The state machine enters INIT and waits for all systems to be ready.',
          },
          {
            label:   '🚗 DRIVE — travel toward scoring zone',
            updates: {
              phase:      { op: 'set', value: 'DRIVE'                                                           },
              technology: { op: 'set', value: 'IMU + PID (heading correction)'                                  },
              status:     { op: 'set', value: '🟢 Driving forward — IMU: 1.2° drift corrected by PID'          },
              trigger:    { op: 'set', value: 'Distance encoder ≥ 90 cm → transition to ALIGN'                  },
            },
            explanation:
              'The DRIVE state runs both motors forward. ' +
              'Every loop: read IMU heading, compute PID correction, adjust left/right motor powers. ' +
              'The robot drives straight even if wheel speeds differ. ' +
              'Exit: distance encoder reaches the target distance.',
          },
          {
            label:   '📐 ALIGN — rotate to face the scoring wall',
            updates: {
              phase:      { op: 'set', value: 'ALIGN'                                                         },
              technology: { op: 'set', value: 'IMU + PID (turn to heading)'                                   },
              status:     { op: 'set', value: '🟢 Turning — IMU: 87° of 90° — PID correction easing off'     },
              trigger:    { op: 'set', value: 'IMU heading within ±1° of 90° → transition to DETECT TAG'      },
            },
            explanation:
              'ALIGN turns the robot until the IMU reads 90°. ' +
              'PID drives the turn: large error = fast turn, small error = slow turn, error = 0 = stop. ' +
              'This is the same principle as arm control, applied to rotation.',
          },
          {
            label:   '👁️  DETECT TAG — identify the scoring target',
            updates: {
              phase:      { op: 'set', value: 'DETECT TAG'                                                    },
              technology: { op: 'set', value: 'AprilTag camera vision'                                        },
              status:     { op: 'set', value: '🟢 Camera scanning — Tag ID 3 detected at 48 cm'              },
              trigger:    { op: 'set', value: 'Tag ID > 0 (valid detection) → transition to SCORE'            },
            },
            explanation:
              'DETECT TAG calls getDetections() every loop. ' +
              'When Tag 3 is found, its ID is stored: targetZone = 3. ' +
              'The tag\'s X offset and distance will guide the SCORE approach. ' +
              'Exit: valid detection returned.',
          },
          {
            label:   '🎯 SCORE — approach and deliver the game piece',
            updates: {
              phase:      { op: 'set', value: 'SCORE'                                                         },
              technology: { op: 'set', value: 'AprilTag (position) + PID (approach correction)'               },
              status:     { op: 'set', value: '🟢 Approaching — Tag X: 12 → 0 cm, Distance: 48 → 10 cm'     },
              trigger:    { op: 'set', value: 'Distance ≤ 10 cm AND scoring complete → transition to PARK'    },
            },
            explanation:
              'SCORE uses the tag\'s X offset and distance as feedback. ' +
              'PID steers the robot toward tag center (X error → 0) while closing distance. ' +
              'When close enough, the arm actuates and scores. Exit: scoring complete.',
          },
          {
            label:   '🅿️  PARK — move into the parking zone',
            updates: {
              phase:      { op: 'set', value: 'PARK'                                                          },
              technology: { op: 'set', value: 'IMU + distance encoder'                                        },
              status:     { op: 'set', value: '🟢 Driving to parking zone — IMU heading corrected'            },
              trigger:    { op: 'set', value: 'Robot inside zone boundary → transition to COMPLETE'           },
            },
            explanation:
              'PARK drives to the parking zone with IMU heading correction. ' +
              'The encoder tracks distance and the robot stops when it crosses the zone boundary.',
          },
          {
            label:   '✅ COMPLETE — autonomous finished',
            updates: {
              phase:      { op: 'set', value: 'COMPLETE ✅'                                      },
              technology: { op: 'set', value: 'State Machine (DONE state)'                      },
              status:     { op: 'set', value: '✅ All motors stopped — autonomous succeeded!'   },
              trigger:    { op: 'set', value: '(none — end of autonomous period)'               },
            },
            explanation:
              'COMPLETE halts all motors and exits the loop. ' +
              'The state machine successfully navigated: START → DRIVE → ALIGN → DETECT TAG → SCORE → PARK. ' +
              'All four technologies played their part: ' +
              'State Machine (sequence), IMU (heading), AprilTag (target), PID (correction).',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward',      duration: 500 },
        { kind: 'idle',         duration: 200 },
        { kind: 'strafe-right', duration: 400 },
        { kind: 'forward',      duration: 400 },
        { kind: 'idle',         duration: 200 },
        { kind: 'strafe-left',  duration: 300 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'Step through all 7 phases in order. ' +
        'Note which technology is active in each phase — no two consecutive phases use the exact same tool.',
      explanation:
        'The complete sequence: START → DRIVE (IMU+PID) → ALIGN (IMU+PID) → DETECT TAG (AprilTag) ' +
        '→ SCORE (AprilTag+PID) → PARK (IMU) → COMPLETE. ' +
        'The state machine orchestrates the handoff between technologies. ' +
        'Each phase ends when a sensor condition is met — not on a fixed timer.',
    },

    // ── 6. Mission-Sequence — Handling a Vision Failure ───────────────────────
    {
      id:    'p22-ex-6',
      title: 'Handling a Vision Failure',
      kind:  'mission-sequence',
      description:
        'Cameras can fail: poor lighting, occlusion, or a tag that\'s out of frame. ' +
        'A robust autonomous routine includes recovery states — fallback behaviors when a sensor fails. ' +
        'Answer two questions about how to handle failures in the sequence.',
      missionSequence: {
        introMessage:
          '> Autonomous diagnostic running...\n' +
          '> Simulating sensor failure scenarios...\n' +
          '> Verify recovery behavior.',
        steps: [
          {
            id:             'recovery-vision',
            consoleMessage: '> DETECT TAG state: camera returns empty list after 2 seconds...',
            question:
              'The camera scans for 2 seconds and finds no AprilTag. What should the autonomous routine do?',
            choices: [
              'Transition to a FALLBACK state and score at a default zone',
              'Keep scanning forever until a tag is found',
              'Stop all motors and wait for the driver to intervene',
              'Restart the entire autonomous routine from INIT',
            ],
            correct:     'Transition to a FALLBACK state and score at a default zone',
            explanation:
              'Waiting forever or stopping fails the match. Restarting wastes time. ' +
              'The correct strategy: after a timeout (e.g. 2 seconds), transition to FALLBACK ' +
              'and score at a pre-programmed default zone. ' +
              'The robot completes the autonomous even without vision — it just cannot choose the optimal zone. ' +
              'Partial points are better than zero.',
          },
          {
            id:             'recovery-imu',
            consoleMessage: '> DRIVE state: IMU reports heading error > 15° — robot has collided...',
            question:
              'During DRIVE, the IMU reports an unusually large heading error (> 15°) after a collision. What should the state machine do?',
            choices: [
              'Transition to a RECOVER_HEADING state to re-align before continuing',
              'Continue driving and hope the error corrects itself',
              'Stop immediately and skip SCORE',
              'Increase Kp to maximum to force a fast correction',
            ],
            correct:     'Transition to a RECOVER_HEADING state to re-align before continuing',
            explanation:
              'A 15° error is too large to correct during normal driving — the robot would drive at an angle. ' +
              'The state machine should detect this condition and transition to RECOVER_HEADING: ' +
              'stop forward motion, run a PID turn to re-align to 0°, then resume DRIVE. ' +
              'Increasing Kp to maximum risks oscillation. Skipping SCORE loses points unnecessarily.',
          },
        ],
        successMessage:
          '> ✅ Recovery states verified!\n' +
          '> Vision failure → FALLBACK → default zone scoring\n' +
          '> IMU error > threshold → RECOVER_HEADING → resume\n' +
          '> A robust autonomous handles failures without stopping.',
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'In competition, partial points beat zero points. ' +
        'A recovery state that keeps the robot moving is always better than stopping or waiting.',
      explanation:
        'Recovery states are essential in FTC autonomous. ' +
        'Vision failure: set a timeout, transition to FALLBACK, score at default zone. ' +
        'IMU large error: transition to RECOVER_HEADING, re-align, then continue. ' +
        'A well-designed state machine has a path for every failure — ' +
        'it never gets stuck waiting for a sensor that may never respond.',
    },

    // ── 7. Fill-Blanks — Build the Autonomous Sequence ────────────────────────
    {
      id:    'p22-ex-7',
      title: 'Build the Autonomous Sequence',
      kind:  'fill-blanks',
      description:
        'Complete the state machine code that controls the full autonomous sequence. ' +
        'Choose the correct transition condition for each state.',
      codeTemplate:
`enum State { DRIVE, ALIGN, DETECT, SCORE, PARK, DONE }
State current = State.DRIVE;

while (opModeIsActive() && current != State.DONE) {
    switch (current) {
        case DRIVE:
            driveStraight();
            if (encoder.getDistance() >= TARGET_DIST)
                current = State.%%BLANK_after_drive%%;
            break;
        case ALIGN:
            turnToHeading(90);
            if (Math.abs(imu.getYaw() - 90) < 1.0)
                current = State.%%BLANK_after_align%%;
            break;
        case DETECT:
            int id = detectTag();
            if (id > 0) { targetZone = id; current = State.SCORE; }
            else if (timeout()) current = State.SCORE; // fallback
            break;
        case SCORE:
            approachAndScore(targetZone);
            if (scoringComplete()) current = State.PARK;
            break;
    }
}`,
      blanks: {
        after_drive: {
          options: ['ALIGN', 'DETECT', 'SCORE', 'DONE'],
          correct: 'ALIGN',
        },
        after_align: {
          options: ['DETECT', 'SCORE', 'DRIVE', 'PARK'],
          correct: 'DETECT',
        },
      },
      robotBehavior: [
        { kind: 'forward',      duration: 500 },
        { kind: 'idle',         duration: 200 },
        { kind: 'strafe-right', duration: 400 },
        { kind: 'forward',      duration: 400 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'The sequence is DRIVE → ALIGN → DETECT → SCORE → PARK. ' +
        'After driving to position, the next step is to face the wall (ALIGN). ' +
        'After aligning, the camera scans for the tag (DETECT).',
      explanation:
        'After DRIVE reaches the target distance, the robot must ALIGN — turn to face the scoring wall. ' +
        'After ALIGN achieves the correct heading (within ±1°), the robot enters DETECT to scan for the tag. ' +
        'These transitions are triggered by sensor conditions (encoder, IMU), not timers. ' +
        'The fallback in DETECT ensures the routine continues even if no tag is found.',
    },

  ],

  quiz: [

    // Q1
    {
      question: 'What is the role of a state machine in an FTC autonomous routine?',
      choices: [
        'It controls the sequence — what the robot does and when it transitions to the next action',
        'It measures the robot\'s heading and corrects motor power',
        'It detects AprilTags and returns their ID and position',
        'It calculates the proportional gain (Kp) for motor control',
      ],
      correct:     'It controls the sequence — what the robot does and when it transitions to the next action',
      explanation:
        'The state machine is the orchestrator. It decides which behavior runs at any moment ' +
        'and transitions to the next state when a sensor condition is met. ' +
        'All other technologies (IMU, AprilTag, PID) serve the state machine by providing data for transitions.',
    },

    // Q2
    {
      question: 'Which sensor provides heading information to help a robot drive straight?',
      choices: [
        'IMU (Inertial Measurement Unit)',
        'AprilTag camera',
        'Distance encoder',
        'Touch sensor',
      ],
      correct:     'IMU (Inertial Measurement Unit)',
      explanation:
        'The IMU measures the robot\'s orientation — specifically its yaw (rotation around the vertical axis). ' +
        'During DRIVE, PID reads the IMU\'s yaw to detect heading drift and corrects left/right motor power. ' +
        'The camera sees tags but not heading; encoders measure distance, not rotation.',
    },

    // Q3
    {
      question: 'What does AprilTag vision provide during the DETECT state?',
      choices: [
        'The tag\'s ID number, X position, and distance from the camera',
        'The robot\'s current heading angle',
        'The motor\'s current power level',
        'The elapsed autonomous time',
      ],
      correct:     'The tag\'s ID number, X position, and distance from the camera',
      explanation:
        'An AprilTag detection returns: the tag ID (which zone to score in), ' +
        'the X offset (left/right of camera center), and the range (distance from camera). ' +
        'The code uses the ID to choose a zone and the position data to guide the approach.',
    },

    // Q4
    {
      question: 'What does PID / feedback control correct during autonomous?',
      choices: [
        'Motor power — it adjusts output to reduce the error between the target and current measurement',
        'The AprilTag ID — it filters incorrect tag detections',
        'The state machine transitions — it decides when to change state',
        'The vision processor frame rate',
      ],
      correct:     'Motor power — it adjusts output to reduce the error between the target and current measurement',
      explanation:
        'PID computes: correction = Kp × error + Ki × integral + Kd × derivative. ' +
        'That correction adjusts motor power to close the gap between target and current. ' +
        'In autonomous, this is used for straight driving (IMU error), turning (heading error), ' +
        'and approaching a tag (X offset and distance error).',
    },

    // Q5
    {
      question: 'What is a recovery state in an autonomous routine?',
      choices: [
        'A fallback behavior the robot enters when a sensor fails or returns unexpected data',
        'A state that restarts the entire autonomous routine from the beginning',
        'A state that stops all motors and waits for the driver',
        'A state that runs at maximum motor power to recover lost time',
      ],
      correct:     'A fallback behavior the robot enters when a sensor fails or returns unexpected data',
      explanation:
        'Recovery states keep the robot moving even when something goes wrong. ' +
        'Vision failure → FALLBACK → score at default zone. ' +
        'IMU large error → RECOVER_HEADING → re-align → continue. ' +
        'A robot that scores partially is better than one that stops entirely.',
    },

    // Q6
    {
      question: 'In the sequence START → DRIVE → ALIGN → DETECT TAG → SCORE → PARK → COMPLETE, what triggers the transition from DRIVE to ALIGN?',
      choices: [
        'The distance encoder reports the robot has traveled the target distance',
        'The AprilTag camera detects a tag',
        'The IMU reports a heading error greater than 5°',
        'A fixed 2-second timer expires',
      ],
      correct:     'The distance encoder reports the robot has traveled the target distance',
      explanation:
        'DRIVE exits when the encoder reaches the target distance (e.g. 90 cm). ' +
        'Using a sensor condition instead of a timer is more reliable — ' +
        'the robot transitions only when it has actually reached the position, ' +
        'regardless of how fast it was moving or whether it was slowed by friction.',
    },

    // Q7
    {
      question: 'Why should an autonomous routine include a vision failure fallback?',
      choices: [
        'Because cameras can fail or see no tag — scoring at a default zone earns more points than stopping',
        'Because the state machine cannot run without camera input',
        'Because the IMU cannot function when the camera is active',
        'Because FTC rules require a vision failure mode in every routine',
      ],
      correct:     'Because cameras can fail or see no tag — scoring at a default zone earns more points than stopping',
      explanation:
        'Poor lighting, occlusion, and camera angle can all cause missed detections. ' +
        'If the routine waits forever for a tag, it earns nothing from the remaining states. ' +
        'A fallback transitions after a timeout: score at a pre-programmed default zone. ' +
        'Partial points from the fallback are always better than zero points from stopping.',
    },

  ],
};
