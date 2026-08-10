import type { StudioLesson } from '@/components/studio/types';

// ─── MSN-060 — "PID/PIDF & Feedback Control" ─────────────────────────────────
// Lesson P21 in the Advanced Programming series.
// Students learn how feedback control allows a robot to correct its behavior,
// what setpoint/measurement/error mean, how the P/I/D terms work individually,
// how to tune by reading symptoms, and where PIDF appears in FTC code.
// 100 XP · PID Control Expert badge · ~20-25 min

export const STUDIO_LESSON_P21: StudioLesson = {
  missionId:  'MSN-060',
  title:      'PID/PIDF & Feedback Control',
  subtitle:   'Teach your robot to correct itself and reach a target more accurately.',
  xp:         100,
  badge:      'pid-control-expert',
  badgeEmoji: '🎛️',
  badgeLabel: 'PID Control Expert',
  passThreshold: 6,

  completionMessage:
    'You\'ve mastered PID/PIDF feedback control. ' +
    'Open-loop control sends a fixed command and hopes for the best. ' +
    'Closed-loop control continuously measures the error (setpoint − current) and corrects. ' +
    'P responds to the current error; I corrects accumulated drift; D dampens overshoot. ' +
    'F (feedforward) anticipates predictable loads like gravity, independent of error. ' +
    'Tuning is iterative — adjust one gain at a time and observe the response. ' +
    'Outstanding work on the Advanced Programming track!',

  exercises: [

    // ── 1. Robot-Dashboard — Why Feedback? ────────────────────────────────────
    {
      id:    'p21-ex-1',
      title: 'Why Feedback?',
      kind:  'robot-dashboard',
      description:
        'The robot needs to move an arm to exactly 90°. ' +
        'Without feedback, it just runs the motor for a fixed time and hopes it lands on target. ' +
        'With feedback, the robot continuously checks its position and corrects. ' +
        'Click each control mode to see the difference.',
      code:
`// Open-loop: fixed command, no checking
motor.setPower(0.5);
sleep(1000);          // run for 1 second... hope for the best
motor.setPower(0);

// Closed-loop: measure, calculate error, correct
while (Math.abs(error) > TOLERANCE) {
    int current = motor.getCurrentPosition();
    int error   = TARGET - current;
    motor.setPower(Kp * error);
}`,
      robotDashboard: {
        variables: [
          { id: 'mode',    label: 'Control Mode',    value: '— select a mode below' },
          { id: 'target',  label: 'Target angle',    value: '90°'                   },
          { id: 'current', label: 'Arm landed at',   value: '—'                     },
          { id: 'result',  label: 'Outcome',         value: '—'                     },
        ],
        actions: [
          {
            label:   '🔴 Open-Loop: run motor for 1 second',
            updates: {
              mode:    { op: 'set', value: 'OPEN-LOOP (no feedback)'                           },
              current: { op: 'set', value: '65°  (missed target by 25°)'                      },
              result:  { op: 'set', value: '❌  Load varied — arm stopped short of 90°'       },
            },
            explanation:
              'Open-loop control sends a fixed command and stops — it does not check the result. ' +
              'If the arm is heavier on one side, or the battery is lower than expected, ' +
              'the motor runs for 1 second and the arm stops wherever it ends up. ' +
              'There is no correction, and no guarantee it reaches 90°.',
          },
          {
            label:   '🟢 Closed-Loop: feedback control loop',
            updates: {
              mode:    { op: 'set', value: 'CLOSED-LOOP (feedback active)'                     },
              current: { op: 'set', value: '90°  ✅ — target reached'                          },
              result:  { op: 'set', value: '✅  Measured → corrected → reached target!'       },
            },
            explanation:
              'Closed-loop control continuously reads the encoder, calculates the error ' +
              '(target − current), and applies a correction proportional to that error. ' +
              'The loop runs many times per second until the arm reaches 90° within tolerance. ' +
              'Even if load or battery varies, the feedback adapts and corrects.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Click Open-Loop first, then Closed-Loop. ' +
        'Notice that open-loop stops wherever it ends up — feedback always reaches the target.',
      explanation:
        'Open-loop: fixed command, no checking, no guarantee. ' +
        'Closed-loop: continuously measures position, computes error, corrects motor power. ' +
        'Feedback control is essential for precise arm positioning, straight driving, and accurate turning in FTC.',
    },

    // ── 2. Variable-Box — Setpoint, Measurement & Error ───────────────────────
    {
      id:    'p21-ex-2',
      title: 'Setpoint, Measurement & Error',
      kind:  'variable-box',
      description:
        'Every feedback control system tracks three key values: ' +
        'the setpoint (desired), the measurement (current), and the error (the gap between them). ' +
        'Step through a full arm control cycle to see how these values interact.',
      code:
`// Feedback control — core variables:
int setpoint = 90;   // target angle (desired)
int current  = ???;  // encoder reading (actual)
int error    = setpoint - current;   // gap to close

// Correction is proportional to error:
motor.setPower(Kp * error);`,
      variableBox: {
        variables: [
          { id: 'setpoint', name: 'setpoint',   value: '—'  },
          { id: 'current',  name: 'current',    value: '—'  },
          { id: 'error',    name: 'error',       value: '—'  },
          { id: 'power',    name: 'motorPower',  value: '—'  },
        ],
        actions: [
          {
            label:   'Set target position (setpoint = 90°)',
            updates: {
              setpoint: { op: 'set', value: '90°  (desired arm angle)' },
              current:  { op: 'set', value: '(not measured yet)'       },
              error:    { op: 'set', value: '(unknown)'                },
              power:    { op: 'set', value: '(not applied)'            },
            },
            explanation:
              'The setpoint is the desired value — the angle the arm must reach. ' +
              'It is set by the programmer before the loop begins. ' +
              'At this point the motor has not moved and no encoder reading has been taken.',
          },
          {
            label:   'Read encoder (current = 70°)',
            updates: {
              setpoint: { op: 'set', value: '90°'                          },
              current:  { op: 'set', value: '70°  (encoder reading)'       },
              error:    { op: 'set', value: '20°  (90° − 70°)'             },
              power:    { op: 'set', value: 'Kp × 20°  → moderate push'   },
            },
            explanation:
              'The encoder returns the current arm angle: 70°. ' +
              'Error = setpoint − current = 90° − 70° = 20°. ' +
              'A positive error means the arm is below the target. ' +
              'The motor receives power proportional to that 20° gap.',
          },
          {
            label:   'Apply correction — arm moves up',
            updates: {
              setpoint: { op: 'set', value: '90°'                         },
              current:  { op: 'set', value: '82°  (arm rising)'           },
              error:    { op: 'set', value: '8°   (90° − 82°)'            },
              power:    { op: 'set', value: 'Kp × 8°  → lighter push'    },
            },
            explanation:
              'The arm has moved to 82° — error is now only 8°. ' +
              'Because error decreased, the motor receives less power. ' +
              'This is proportional control: as the arm approaches the target, the correction weakens. ' +
              'The loop runs again immediately.',
          },
          {
            label:   'Read encoder again (current = 88°)',
            updates: {
              setpoint: { op: 'set', value: '90°'                             },
              current:  { op: 'set', value: '88°  (nearly there)'             },
              error:    { op: 'set', value: '2°   (90° − 88°)'                },
              power:    { op: 'set', value: 'Kp × 2°  → very gentle push'   },
            },
            explanation:
              'Error is now just 2°. The motor is applying very gentle power. ' +
              'Once the arm crosses the TOLERANCE threshold (e.g. ±2°), the loop exits. ' +
              'This continuous measure-correct-repeat cycle is the core of closed-loop control.',
          },
          {
            label:   'Target reached (error within tolerance)',
            updates: {
              setpoint: { op: 'set', value: '90°'                               },
              current:  { op: 'set', value: '90°  ✅  at target'                },
              error:    { op: 'set', value: '0°   → loop exits'                 },
              power:    { op: 'set', value: '0.0  → motor stops'                },
            },
            explanation:
              'Error is 0° — the arm is exactly at the setpoint. ' +
              'The correction becomes 0, the motor stops, and the feedback loop exits. ' +
              'Because the loop checked continuously, the arm reached 90° regardless of load or battery level.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 400 },
        { kind: 'forward', duration: 300 },
      ],
      hint:
        'Step through all five actions in order. ' +
        'Watch how the error value decreases each time the loop runs.',
      explanation:
        'Setpoint = desired value. Measurement = current encoder reading. Error = setpoint − current. ' +
        'The motor power is proportional to the error — large error = strong push, small error = gentle push. ' +
        'The loop repeats until error is within tolerance. This is closed-loop proportional control.',
    },

    // ── 3. Predict-Value — Proportional Control ───────────────────────────────
    {
      id:    'p21-ex-3',
      title: 'Proportional Control',
      kind:  'predict-value',
      description:
        'With proportional control, the motor correction is directly proportional to the error. ' +
        'Bigger error = stronger correction. Smaller error = gentler correction. ' +
        'Trace the correction values through the loop and predict what happens at the end.',
      code:
`// Proportional control formula:
// correction = Kp × error
//
// Kp = 0.5  (proportional gain)
// Target = 90°
//
// Loop iteration 1:  error = 30°
//    correction = 0.5 × 30 = 15% power
//
// Loop iteration 2:  error = 10°
//    correction = 0.5 × 10 = 5% power
//
// Loop iteration 3:  error = 0°
//    correction = 0.5 × 0  = ???`,
      predictValue: {
        varName: 'motor correction when error = 0°',
        steps: [
          {
            code:        'error = 30°  →  correction = Kp × 30 = 0.5 × 30 = 15% power',
            resultValue: '15% motor power',
          },
          {
            code:        'error = 10°  →  correction = Kp × 10 = 0.5 × 10 = 5% power',
            resultValue: '5% motor power',
          },
          {
            code:        'error = 0°   →  correction = Kp × 0  = 0.5 × 0  = ???',
            resultValue: '0% power — motor stops, arm holds at target',
          },
          {
            code:        'What happens to motor correction when error reaches exactly zero?',
            resultValue: '0% power — motor stops, arm holds at target',
          },
        ],
        options: [
          '0% power — motor stops, arm holds at target',
          'Maximum power — motors keep pushing past the target',
          '50% power — Kp is always applied regardless of error',
          'Kp power — the gain runs the motor even with no error',
        ],
        correct: '0% power — motor stops, arm holds at target',
      },
      robotBehavior: [
        { kind: 'forward', duration: 500 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 300 },
        { kind: 'idle',    duration: 400 },
      ],
      hint:
        'Plug error = 0 into the formula: correction = Kp × error = 0.5 × 0 = ?',
      explanation:
        'correction = Kp × error. When error = 0, correction = 0. ' +
        'The motor stops naturally when the arm reaches the target — no extra stopping code is needed. ' +
        'This is the elegant core of proportional control: ' +
        'the larger the gap, the stronger the push; at the target, the push is zero.',
    },

    // ── 4. Variable-Match — P, I, D Components ────────────────────────────────
    {
      id:    'p21-ex-4',
      title: 'P, I, and D Components',
      kind:  'variable-match',
      description:
        'PID stands for Proportional, Integral, Derivative. ' +
        'Each term responds to a different aspect of the error. ' +
        'Match each PID term to the behavior it is most responsible for.',
      code:
`// Full PID correction:
double correction =
    (Kp * error)              // Proportional
  + (Ki * integral)           // Integral
  + (Kd * derivative);        // Derivative

// Where:
//   error      = setpoint - current
//   integral   = sum of all past errors
//   derivative = rate of change of error`,
      variableMatch: {
        pairs: [
          { varId: 'term-p', varName: 'P — Proportional', valueId: 'desc-p' },
          { varId: 'term-i', varName: 'I — Integral',     valueId: 'desc-i' },
          { varId: 'term-d', varName: 'D — Derivative',   valueId: 'desc-d' },
        ],
        values: [
          { id: 'desc-p', display: '⚡ Responds to the current error — stronger push when further from target' },
          { id: 'desc-i', display: '📈 Corrects small errors that persist over time (accumulated error)'      },
          { id: 'desc-d', display: '🛑 Responds to how fast the error is changing — dampens overshoot'        },
        ],
      },
      robotBehavior: [
        { kind: 'strafe-left',  duration: 300 },
        { kind: 'idle',         duration: 200 },
        { kind: 'strafe-right', duration: 300 },
        { kind: 'idle',         duration: 200 },
      ],
      hint:
        'P is about now, I is about the past, D is about the future (rate of change). ' +
        'Which one corrects a tiny error that just won\'t go away?',
      explanation:
        'P (Proportional): Kp × current error. Acts right now on whatever the error is. ' +
        'I (Integral): Ki × sum of all past errors. Corrects a persistent small error that P alone cannot eliminate — ' +
        'the error accumulates over time until the integral term is large enough to push through friction or gravity. ' +
        'D (Derivative): Kd × rate of change of error. When the error is shrinking quickly, D applies a braking force ' +
        'to prevent the arm from flying past the target (overshoot).',
    },

    // ── 5. Robot-Dashboard — ⭐ PID Simulator & Final Challenge ─────────────
    {
      id:    'p21-ex-5',
      title: '⭐ PID Simulator — Kp Challenge',
      kind:  'robot-dashboard',
      description:
        'This is the main experiment of the lesson. ' +
        'The robot arm must reach exactly 90°. ' +
        'Kp is the only gain being adjusted — Ki and Kd are fixed at small values. ' +
        'Run each preset scenario and observe how different Kp values produce different behaviors.',
      code:
`// Arm PID controller:
// Target = 90°, Ki = 0.001, Kd = 0.005
//
// Scenario A — Kp = 0.1  (too low)
// Scenario B — Kp = 2.0  (too high)
// Scenario C — Kp = 0.5  (stable)
//
// while (error > TOLERANCE) {
//     error      = target - encoder.getAngle();
//     integral  += error;
//     derivative = error - previousError;
//     power      = Kp*error + Ki*integral + Kd*derivative;
//     motor.setPower(power);
// }`,
      robotDashboard: {
        variables: [
          { id: 'kp',      label: 'Kp (gain)',        value: '— run a scenario' },
          { id: 'target',  label: 'Target',           value: '90°'             },
          { id: 'landed',  label: 'Arm position',     value: '—'               },
          { id: 'error',   label: 'Final error',      value: '—'               },
          { id: 'verdict', label: 'Behavior',         value: '—'               },
        ],
        actions: [
          {
            label:   'Scenario A — Kp = 0.1 (Run simulation)',
            updates: {
              kp:      { op: 'set', value: '0.1  (too low)'                                         },
              landed:  { op: 'set', value: '73°  (still rising slowly at loop end)'                 },
              error:   { op: 'set', value: '17°  — far from target'                                 },
              verdict: { op: 'set', value: '🐌  Slow response — never reaches target in time'      },
            },
            explanation:
              'Kp = 0.1 produces very weak corrections. ' +
              'Even with a large error of 17°, the motor receives only 1.7% power — barely enough to move. ' +
              'In a real FTC match the arm would time out before reaching the target. ' +
              'Symptom of low Kp: slow, sluggish response that undershoots.',
          },
          {
            label:   'Scenario B — Kp = 2.0 (Run simulation)',
            updates: {
              kp:      { op: 'set', value: '2.0  (too high)'                                              },
              landed:  { op: 'set', value: '116° → 74° → 104° → ...'                                     },
              error:   { op: 'set', value: 'oscillating — can\'t settle'                                  },
              verdict: { op: 'set', value: '⚡  Overshoot and oscillation — unstable'                    },
            },
            explanation:
              'Kp = 2.0 produces very aggressive corrections. ' +
              'The motor slams the arm past 90° to 116°, then overcorrects back to 74°, and so on. ' +
              'The arm oscillates around the target and may never settle. ' +
              'Symptom of high Kp: fast but oscillating, overshoots target repeatedly.',
          },
          {
            label:   'Scenario C — Kp = 0.5 (Run simulation)',
            updates: {
              kp:      { op: 'set', value: '0.5  (stable)'                                        },
              landed:  { op: 'set', value: '90°  ✅ — smooth approach'                            },
              error:   { op: 'set', value: '0°   — within tolerance'                              },
              verdict: { op: 'set', value: '✅  Stable approach — reaches target cleanly'         },
            },
            explanation:
              'Kp = 0.5 provides a balanced correction: strong enough to move quickly, ' +
              'gentle enough to stop smoothly at the target. ' +
              'The arm approaches 90° without overshooting. ' +
              'Stable Kp: the response is fast enough to be useful but does not overshoot. ' +
              'This is the starting point for tuning — then small adjustments refine performance.',
          },
        ],
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 200 },
        { kind: 'forward', duration: 300 },
        { kind: 'idle',    duration: 200 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Run Scenario A first (too slow), then B (too fast/oscillating), then C (stable). ' +
        'The stable Kp sits between too-low and too-high.',
      explanation:
        'Kp tuning: start low and increase until the response is fast but not oscillating. ' +
        'Too low → slow, undershoots. Too high → overshoots, oscillates. ' +
        'The stable zone is the Kp range where the arm reaches the target smoothly. ' +
        'Real tuning adds Ki to fix steady-state error and Kd to dampen remaining oscillation.',
    },

    // ── 6. Mission-Sequence — Tuning Symptoms ────────────────────────────────
    {
      id:    'p21-ex-6',
      title: 'Reading Tuning Symptoms',
      kind:  'mission-sequence',
      description:
        'Good PID tuning starts with recognizing what the robot is doing wrong. ' +
        'Each symptom points to a specific gain that needs adjustment. ' +
        'For each scenario, choose the best corrective action.',
      missionSequence: {
        introMessage:
          '> PID tuning diagnostic started...\n' +
          '> Observing robot arm behavior on field...\n' +
          '> Identify the symptom and recommend the fix.',
        steps: [
          {
            id:             'tune-slow',
            consoleMessage: '> Observation: arm is very slow, barely moves toward target...',
            question:
              'The arm takes 5 seconds to move 20° and never reaches the setpoint. What should you do?',
            choices: [
              'Increase Kp — the correction is too weak',
              'Decrease Kp — the arm needs less power',
              'Increase Kd — the arm is approaching too fast',
              'Set Ki to zero — the integral is causing the problem',
            ],
            correct:     'Increase Kp — the correction is too weak',
            explanation:
              'A slow, sluggish response that undershoots is the classic sign of Kp being too low. ' +
              'Increasing Kp strengthens the correction at any given error value. ' +
              'The arm will respond more aggressively and reach the target faster.',
          },
          {
            id:             'tune-overshoot',
            consoleMessage: '> Observation: arm flies past target and oscillates back and forth...',
            question:
              'The arm swings past 90° to 120°, then back to 60°, then 105°, repeatedly. What should you do?',
            choices: [
              'Decrease Kp or increase Kd — reduce aggression or add damping',
              'Increase Ki — the integral will stabilize the oscillation',
              'Increase Kp further — the arm is not correcting strongly enough',
              'Set all gains to zero and restart from scratch',
            ],
            correct:     'Decrease Kp or increase Kd — reduce aggression or add damping',
            explanation:
              'Overshoot and oscillation mean the correction is too aggressive. ' +
              'Two fixes: reduce Kp so corrections are gentler, or increase Kd so the derivative term ' +
              'brakes the arm as it approaches the target. ' +
              'D responds to how fast the error is decreasing — when it decreases too fast, D slows it down.',
          },
          {
            id:             'tune-steadystate',
            consoleMessage: '> Observation: arm stops just short of 90°, settled at 87°, will not move further...',
            question:
              'The arm holds at 87° even though the setpoint is 90°. The P term alone cannot overcome static friction. What helps?',
            choices: [
              'Increase Ki — accumulated error will build enough correction to overcome friction',
              'Increase Kp — more proportional gain will push past friction immediately',
              'Decrease Kd — the derivative is preventing the final push',
              'Use open-loop instead — feedback cannot handle friction',
            ],
            correct:     'Increase Ki — accumulated error will build enough correction to overcome friction',
            explanation:
              'A robot that settles short of the target has steady-state error. ' +
              'With only P control, when error is small (3°), the correction is also small — ' +
              'and may not be strong enough to overcome friction. ' +
              'The I term accumulates the small error over time: integral grows each loop until ' +
              'the total correction finally pushes through. This is exactly what I is designed to fix.',
          },
        ],
        successMessage:
          '> ✅ Tuning diagnostics complete!\n' +
          '> Slow response → increase Kp\n' +
          '> Overshoot / oscillation → decrease Kp or increase Kd\n' +
          '> Steady-state error → increase Ki\n' +
          '> Start with Kp, then refine with I and D.',
      },
      robotBehavior: [
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
        { kind: 'forward', duration: 400 },
        { kind: 'idle',    duration: 300 },
      ],
      hint:
        'Read each symptom carefully: slow = Kp too low, oscillating = Kp too high, ' +
        'stops just short = steady-state error → needs Ki.',
      explanation:
        'PID tuning symptom map: ' +
        'Slow / undershoots → Kp too low → increase Kp. ' +
        'Overshoot / oscillates → Kp too high, or D too low → decrease Kp or increase Kd. ' +
        'Settles short of target (steady-state error) → P alone can\'t overcome friction → increase Ki. ' +
        'Tune one gain at a time; observe the result before touching another.',
    },

    // ── 7. Fill-Blanks — PIDF in FTC ─────────────────────────────────────────
    {
      id:    'p21-ex-7',
      title: 'PIDF in FTC Code',
      kind:  'fill-blanks',
      description:
        'FTC motor control supports a fourth term — F (Feedforward). ' +
        'Feedforward anticipates the effort needed before error even accumulates. ' +
        'Complete the PIDF correction formula and identify where feedforward comes in.',
      codeTemplate:
`// Full PID correction (closed-loop):
double correction =
    (Kp * %%BLANK_error%%)       // P — current error
  + (Ki * integral)              // I — accumulated error
  + (Kd * derivative);           // D — rate of change

// Add Feedforward for predictable loads:
double totalOutput =
    correction + %%BLANK_ff%%;

// FTC PIDF configuration:
PIDFCoefficients pid =
    new PIDFCoefficients(P, I, D, F);`,
      blanks: {
        error: {
          options: ['error', 'integral', 'derivative', 'setpoint'],
          correct: 'error',
        },
        ff: {
          options: [
            'Kf (feedforward — anticipates gravity / friction)',
            'Kp * error',
            'Ki * integral',
            'Kd * derivative',
          ],
          correct: 'Kf (feedforward — anticipates gravity / friction)',
        },
      },
      robotBehavior: [
        { kind: 'forward',      duration: 400 },
        { kind: 'idle',         duration: 300 },
        { kind: 'strafe-right', duration: 300 },
        { kind: 'idle',         duration: 300 },
      ],
      hint:
        'The P term multiplies Kp by the ___. ' +
        'The feedforward term anticipates a predictable load — ' +
        'it does not react to error, it runs ahead of it.',
      explanation:
        'P = Kp × error (current error). ' +
        'Feedforward (F) is added on top of the PID correction: it provides a base output to overcome ' +
        'predictable loads like gravity on a hanging arm. ' +
        'Without feedforward, the arm would droop until error is large enough for P to push back up — ' +
        'feedforward prevents that droop before it starts. ' +
        'In FTC, PIDFCoefficients(P, I, D, F) packages all four gains for a motor controller.',
    },

  ],

  quiz: [

    // Q1 — What is a setpoint?
    {
      question: 'In a feedback control system, what is the setpoint?',
      choices: [
        'The desired target value the robot is trying to reach',
        'The current encoder reading from the motor',
        'The difference between the target and the current position',
        'The amount of power sent to the motor',
      ],
      correct:     'The desired target value the robot is trying to reach',
      explanation:
        'The setpoint is the goal — the value you want the robot to reach. ' +
        'For an arm: the setpoint might be 90°. ' +
        'The control loop continuously works to bring the current measurement to the setpoint.',
    },

    // Q2 — How is error calculated?
    {
      question: 'How is error calculated in a closed-loop feedback system?',
      choices: [
        'error = setpoint − current measurement',
        'error = current measurement − setpoint',
        'error = setpoint + current measurement',
        'error = Kp × setpoint',
      ],
      correct:     'error = setpoint − current measurement',
      explanation:
        'Error = setpoint − current measurement. ' +
        'A positive error means the robot is below the target (arm needs to go up). ' +
        'A negative error means it has passed the target (arm has gone too far). ' +
        'The sign of the error tells the motor which direction to correct.',
    },

    // Q3 — Proportional control
    {
      question: 'What does proportional control (P) respond to?',
      choices: [
        'The current error — larger error produces a stronger correction',
        'The accumulated error over time',
        'How quickly the error is changing',
        'The motor current draw',
      ],
      correct:     'The current error — larger error produces a stronger correction',
      explanation:
        'P = Kp × current error. ' +
        'It reacts to the instantaneous gap between target and measurement. ' +
        'When the arm is far from the target, P pushes hard. ' +
        'As the arm nears the target, the error shrinks and P eases off.',
    },

    // Q4 — Integral term
    {
      question: 'What is the purpose of the integral (I) term?',
      choices: [
        'To correct accumulated error that persists over time',
        'To respond to the current error immediately',
        'To slow the robot down as it approaches the target',
        'To measure how fast the arm is moving',
      ],
      correct:     'To correct accumulated error that persists over time',
      explanation:
        'The I term sums (integrates) all past errors. ' +
        'When P alone cannot overcome static friction — leaving the arm a few degrees short — ' +
        'the integral grows each loop cycle until it\'s large enough to push through. ' +
        'I eliminates steady-state error that P cannot fix on its own.',
    },

    // Q5 — Derivative term
    {
      question: 'What is the purpose of the derivative (D) term?',
      choices: [
        'To respond to how quickly the error is changing, dampening overshoot',
        'To respond to the current error immediately',
        'To accumulate past errors for correction',
        'To add a constant base power to the motor',
      ],
      correct:     'To respond to how quickly the error is changing, dampening overshoot',
      explanation:
        'D = Kd × rate of change of error. ' +
        'When the arm is approaching the target quickly (error decreasing fast), ' +
        'D applies a braking force to slow it down before it overshoots. ' +
        'D acts like a shock absorber — it dampens the response and reduces oscillation.',
    },

    // Q6 — High Kp
    {
      question: 'What typically happens when Kp is set too high?',
      choices: [
        'The robot overshoots the target and oscillates back and forth',
        'The robot moves very slowly and never reaches the target',
        'The integral term overflows and resets',
        'The derivative term eliminates the correction',
      ],
      correct:     'The robot overshoots the target and oscillates back and forth',
      explanation:
        'Too-high Kp applies an overly aggressive correction for any error. ' +
        'The arm flies past 90°, the control loop sees a large negative error, corrects aggressively back, ' +
        'overshoots again, and the cycle continues. ' +
        'Symptom: fast but oscillating, arm cannot settle. Fix: decrease Kp or increase Kd.',
    },

    // Q7 — What F stands for
    {
      question: 'What does the F in PIDF represent, and what does it do?',
      choices: [
        'Feedforward — anticipates the control effort needed, independent of error',
        'Frequency — limits how often the PID loop runs',
        'Friction — compensates for backward error only',
        'Final — sets the motor to its final position after the loop ends',
      ],
      correct:     'Feedforward — anticipates the control effort needed, independent of error',
      explanation:
        'Feedforward (F) provides a base output that anticipates a predictable load — ' +
        'for example, the constant effort needed to hold an arm against gravity. ' +
        'Unlike PID (which all react to error), feedforward acts proactively. ' +
        'In FTC: PIDFCoefficients(P, I, D, F) sets all four gains on a motor controller. ' +
        'F is added on top of the PID correction to prevent droop before error even builds up.',
    },

  ],
};
