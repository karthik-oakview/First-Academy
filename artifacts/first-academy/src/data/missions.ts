export type MissionStatus = 'locked' | 'available' | 'in-progress' | 'completed';

export interface MissionObjective {
  id: number;
  label: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  xp: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  status: MissionStatus;
  category: string;
  objectives: MissionObjective[];
}

export const missions: Mission[] = [
  {
    id: 'MSN-001',
    title: 'Meet Your FTC Robot',
    description:
      'Get acquainted with the FIRST Tech Challenge robot kit. Learn the key components, understand their functions, and take your first steps as an FTC engineer.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '30 min',
    status: 'in-progress',
    category: 'Rookie Training',
    objectives: [
      { id: 1, label: 'Identify the Control Hub and Expansion Hub' },
      { id: 2, label: 'Locate and name all four drive motors' },
      { id: 3, label: 'Connect a servo and test its range of motion' },
      { id: 4, label: 'Complete the robot component checklist' },
    ],
  },
  {
    id: 'MSN-002',
    title: 'Power Your Robot',
    description:
      'Learn how to safely power your FTC robot. Master the battery system, read Control Hub LED indicators, and practice the correct startup and shutdown sequences.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '30 min',
    status: 'available',
    category: 'Rookie Training',
    objectives: [
      { id: 1, label: 'Understand the robot battery system' },
      { id: 2, label: 'Power on the robot correctly' },
      { id: 3, label: 'Read Control Hub LED status indicators' },
      { id: 4, label: 'Complete the startup sequence challenge' },
    ],
  },
  {
    id: 'MSN-003',
    title: 'Connect & Drive',
    description:
      'Learn how to connect the Driver Station to your robot, master the gamepad controls, and understand the complete TeleOp workflow — from power-on to driving the robot on the field.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '30 min',
    status: 'locked',
    category: 'Rookie Training',
    objectives: [
      { id: 1, label: 'Identify the parts of the Driver Hub / Driver Station' },
      { id: 2, label: 'Map gamepad controls to robot actions in an OpMode' },
      { id: 3, label: 'Connect the Driver Station to the robot wirelessly' },
      { id: 4, label: 'Complete the TeleOp workflow sequence challenge' },
      { id: 5, label: 'Pass the Mission Check quiz with 4/5 or better' },
    ],
  },
  {
    id: 'MSN-004',
    title: 'Driving Academy',
    description:
      "Step into the driver's seat! Master forward, reverse, turning, and precision navigation in this interactive FTC robot driving simulator. Complete four driving challenges and prove you're match-ready.",
    xp: 150,
    difficulty: 'Beginner',
    estimatedTime: '45 min',
    status: 'locked',
    category: 'Rookie Training',
    objectives: [
      { id: 1, label: 'Drive forward and backward to a checkpoint' },
      { id: 2, label: 'Navigate a slalom course without hitting cones' },
      { id: 3, label: 'Collect all 5 game elements on the field' },
      { id: 4, label: 'Park the robot accurately in the parking zone' },
      { id: 5, label: 'Pass the Driving Academy Mission Check quiz' },
    ],
  },
  {
    id: 'MSN-044',
    title: 'FTC Team Roles & The Engineering Process',
    description:
      'Learn how FTC teams work together and how engineering projects move from idea to competition robot. ' +
      'Discover each team role, master the engineering design cycle, and practice collaboration under match-day pressure.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Rookie Training',
    objectives: [
      { id: 1, label: 'Identify the responsibilities of five key FTC team roles' },
      { id: 2, label: 'Match five FTC tasks to the correct team member' },
      { id: 3, label: 'Arrange the seven-step engineering design process in order' },
      { id: 4, label: 'Choose the right team members to solve three competition-day problems' },
      { id: 5, label: 'Pass the five-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-045',
    title: 'Your First FTC Competition',
    description:
      'Prove you\'re competition-ready. Master the competition day timeline, pit crew checklist, ' +
      'match-day decisions, and team communication — then pass the Rookie Academy certification exam.',
    xp: 500,
    difficulty: 'Intermediate',
    estimatedTime: '30-40 min',
    status: 'locked',
    category: 'Rookie Training',
    objectives: [
      { id: 1, label: 'Arrange the eight events of a competition day in correct order' },
      { id: 2, label: 'Complete the five-item pre-match pit crew checklist' },
      { id: 3, label: 'Choose the best response to four realistic match-day situations' },
      { id: 4, label: 'Review competition day priorities and readiness scoring' },
      { id: 5, label: 'Pass the 15-question certification exam with 80% or higher' },
    ],
  },
  {
    id: 'MSN-007',
    title: 'Think Like a Programmer',
    description:
      'Before writing code, learn to think like a programmer. Master algorithms, ' +
      'understand why order matters, debug broken sequences, and fill in missing steps — ' +
      'the mental skills every great programmer starts with.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Understand what an algorithm is' },
      { id: 2, label: 'Arrange a sandwich-making algorithm in correct order' },
      { id: 3, label: 'Build a robot pickup sequence step by step' },
      { id: 4, label: 'Identify the bug in a broken algorithm' },
      { id: 5, label: 'Identify the missing step in an incomplete sequence' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-008',
    title: 'Commands & Sequences',
    description:
      'Learn that a program is a sequence of commands executed in order. ' +
      'Predict output, arrange commands to reach a target, debug broken sequences, ' +
      'and discover why changing one command changes everything.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Understand sequential execution (top to bottom, one command at a time)' },
      { id: 2, label: 'Predict the direction a robot faces after a command sequence' },
      { id: 3, label: 'Arrange commands to navigate a robot to a charging station' },
      { id: 4, label: 'Identify the incorrect command in a broken program' },
      { id: 5, label: 'Reorder a scrambled command sequence' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-009',
    title: 'Variables: Storing Information',
    description:
      'Learn what variables are and why every program needs them. ' +
      'Interact with live variable boxes, predict how values change step by step, ' +
      'match values to types, and explore a real FTC robot dashboard.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain what a variable is and why programs need them' },
      { id: 2, label: 'Interact with live variable boxes to see values change' },
      { id: 3, label: 'Predict the final value of a variable after several assignments' },
      { id: 4, label: 'Match values to the correct variable type (int, String, double, boolean)' },
      { id: 5, label: 'Explore a live FTC robot dashboard and update variables in real time' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-010',
    title: 'Decisions: Teaching Robots to Make Choices',
    description:
      'Learn how programs make decisions using if and else statements. ' +
      'Predict which branch runs, build your own conditions, and connect ' +
      'real FTC sensors to live robot behavior.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain what an if statement does' },
      { id: 2, label: 'Understand true vs. false conditions' },
      { id: 3, label: 'Predict which code branch will execute' },
      { id: 4, label: 'Build simple decision logic with dropdowns' },
      { id: 5, label: 'Connect FTC sensors to robot behavior using if/else' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-006',
    title: 'Programming Academy',
    description:
      'Write your first real FTC Java code! Learn how OpModes work, use the gamepad API, ' +
      'build an autonomous sequence, and tune motor power — all through interactive coding exercises.',
    xp: 200,
    difficulty: 'Intermediate',
    estimatedTime: '50 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Understand the structure of a LinearOpMode' },
      { id: 2, label: 'Use annotations to register TeleOp and Autonomous programs' },
      { id: 3, label: 'Drive motors using hardwareMap and setPower()' },
      { id: 4, label: 'Read gamepad input for tank drive control' },
      { id: 5, label: 'Build a timed autonomous sequence' },
      { id: 6, label: 'Pass the Programming Mission Check quiz' },
    ],
  },
  {
    id: 'MSN-012',
    title: 'Java Basics: Writing Your First FTC Program',
    description:
      'Bridge the gap from concepts to code. Learn Java statement anatomy, ' +
      'why semicolons matter, how to match FTC code to robot actions, ' +
      'and how to spot common syntax mistakes.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Understand that FTC programs are written in Java' },
      { id: 2, label: 'Identify the parts of a Java statement (object, method, argument, semicolon)' },
      { id: 3, label: 'Match Java code to the correct robot action' },
      { id: 4, label: 'Assemble a valid Java statement from tokens' },
      { id: 5, label: 'Identify common Java syntax errors' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-011',
    title: 'Loops: Making Robots Repeat Actions',
    description:
      'Learn how for loops and while loops let robots repeat actions automatically. ' +
      'Trace loop execution step by step, assemble sensor loops from blocks, ' +
      'and write timed autonomous drive sequences.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain what a loop does and why robots need them' },
      { id: 2, label: 'Trace a for loop to predict the final variable value' },
      { id: 3, label: 'Complete a for loop by filling in the correct parts' },
      { id: 4, label: 'Assemble a while loop from code blocks' },
      { id: 5, label: 'Write a timed autonomous drive using a while loop' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-013',
    title: 'Java Variables and Data Types',
    description:
      'Learn how Java stores information using int, double, boolean, and String. ' +
      'Declare variables, match types to values, predict how variables change, ' +
      'and interact with a live FTC robot dashboard.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Identify the four main Java data types used in FTC' },
      { id: 2, label: 'Declare a Java variable with the correct type' },
      { id: 3, label: 'Match variables to their correct data type' },
      { id: 4, label: 'Predict how variable values change through assignments' },
      { id: 5, label: 'Spot common Java type errors' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-014',
    title: 'Methods: Reusable Robot Actions',
    description:
      'Learn what methods are and why every FTC program depends on them. ' +
      'Define a driveForward() method, call it from an autonomous routine, ' +
      'spot repeated code and collapse it into reusable method calls.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain what a method is and why programs need them' },
      { id: 2, label: 'Identify the four parts of a Java method definition' },
      { id: 3, label: 'Match FTC method names to the robot actions they perform' },
      { id: 4, label: 'Assemble a complete driveForward() method from code blocks' },
      { id: 5, label: 'Replace repeated code with a single method call' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-015',
    title: 'Classes & Objects: Your Robot in Code',
    description:
      'Discover how Java uses classes and objects to represent every part of your FTC robot. ' +
      'Learn to read object declarations, match hardware components to code, ' +
      'and call methods on objects to control motors, servos, and sensors.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain the difference between a class and an object' },
      { id: 2, label: 'Read a Java hardware object declaration' },
      { id: 3, label: 'Match FTC hardware components to their Java objects' },
      { id: 4, label: 'Identify which methods belong to which object types' },
      { id: 5, label: 'Assemble a complete FTC hardware map in Java' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-016',
    title: 'FTC SDK & OpModes',
    description:
      'Discover the FTC Software Development Kit and learn how OpModes structure every robot program. ' +
      'Understand the difference between TeleOp and Autonomous, read a real FTC program, ' +
      'and recognise the five phases every competitive OpMode follows.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain what the FTC SDK is and why it is needed' },
      { id: 2, label: 'Define OpMode, TeleOp, and Autonomous' },
      { id: 3, label: 'Identify the five parts of an FTC OpMode structure' },
      { id: 4, label: 'Order the phases of a TeleOp program correctly' },
      { id: 5, label: 'Classify robot tasks as TeleOp or Autonomous' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-017',
    title: 'Controlling Motors – Making the Robot Move',
    description:
      'Learn how DcMotor objects represent physical motors in Java, ' +
      'how hardwareMap links your code to Control Hub ports, ' +
      'and how setPower() controls speed and direction with values from -1.0 to 1.0.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain what a DcMotor object is' },
      { id: 2, label: 'Describe how motors are mapped with hardwareMap' },
      { id: 3, label: 'Use setPower() to control motor speed and direction' },
      { id: 4, label: 'State the valid motor power range (-1.0 to 1.0)' },
      { id: 5, label: 'Predict robot movement from two-motor setPower() code' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-018',
    title: 'Controlling Servos – Opening and Closing Robot Mechanisms',
    description:
      'Learn what a servo is, how it differs from a DcMotor, ' +
      'and how setPosition() moves a servo to any angle between 0.0 and 1.0. ' +
      'Explore common FTC servo uses: claws, wrists, and intake gates.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain what a Servo is and how it differs from a DcMotor' },
      { id: 2, label: 'Describe how servos are mapped with hardwareMap' },
      { id: 3, label: 'Use setPosition() to move a servo to a specific position' },
      { id: 4, label: 'State the valid servo position range (0.0 to 1.0)' },
      { id: 5, label: 'Identify common FTC servo mechanisms (claw, wrist, gate)' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-019',
    title: 'Gamepads & Driver Controls – Driving Your FTC Robot',
    description:
      'Learn what gamepad1 and gamepad2 are, how to read joysticks, buttons, triggers, and bumpers, ' +
      'and how driver input controls motors and servos in a TeleOp OpMode.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain what gamepad1 and gamepad2 are' },
      { id: 2, label: 'Read joystick, button, and trigger inputs from the gamepad' },
      { id: 3, label: 'Connect driver input to motor and servo control' },
      { id: 4, label: 'Explain the difference between Driver 1 and Driver 2 responsibilities' },
      { id: 5, label: 'Predict what happens when buttons or joysticks are used' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-020',
    title: 'Sensors – Helping the Robot Make Decisions',
    description:
      'Learn what sensors do, the difference between robot inputs (sensors) and outputs (motors/servos), ' +
      'and how Touch, Color, Distance, and IMU sensors drive if-statement decisions in FTC code.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Identify the major FTC sensor types and their purposes' },
      { id: 2, label: 'Explain the difference between robot inputs and outputs' },
      { id: 3, label: 'Read simple FTC sensor code using if-statements' },
      { id: 4, label: 'Predict how a robot responds to sensor input' },
      { id: 5, label: 'Choose the correct sensor for a given FTC task' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-021',
    title: 'Build Your First TeleOp Robot',
    description:
      'Combine motors, servos, gamepads, and sensors into one complete TeleOp OpMode. ' +
      'Drive using joysticks, open and close the claw, lift the arm, and stop safely — ' +
      'all inside a single driver-controlled program.',
    xp: 150,
    difficulty: 'Intermediate',
    estimatedTime: '25-30 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Understand the structure of a TeleOp OpMode' },
      { id: 2, label: 'Read and trace a complete TeleOp program' },
      { id: 3, label: 'Connect gamepad controls to motors and servos' },
      { id: 4, label: 'Use sensor input to make the robot react safely' },
      { id: 5, label: 'Complete an interactive Drive and Score mission challenge' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-022',
    title: 'Build Your First Autonomous Program',
    description:
      'Learn how autonomous programs differ from TeleOp. ' +
      'Read, arrange, and build a complete FTC autonomous routine that drives, scores, and parks — ' +
      'all without any driver input.',
    xp: 200,
    difficulty: 'Intermediate',
    estimatedTime: '25-30 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain the difference between TeleOp and Autonomous' },
      { id: 2, label: 'Read and trace a basic autonomous OpMode' },
      { id: 3, label: 'Understand @Autonomous, waitForStart(), and sleep()' },
      { id: 4, label: 'Arrange a full autonomous routine in correct order' },
      { id: 5, label: 'Complete the Score and Park mission challenge' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-023',
    title: 'Programming Academy Final Challenge',
    description:
      'The ultimate programming test. Prove you can identify hardware, find and fix bugs, ' +
      'build a TeleOp, program an Autonomous routine, and pass a 10-question certification exam ' +
      'with 80% or higher. Complete this to earn the Master FTC Programmer badge and your ' +
      'Programming Academy Certificate.',
    xp: 500,
    difficulty: 'Advanced',
    estimatedTime: '35-45 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Identify and match FTC hardware types (DcMotor, Servo, Sensor, Gamepad)' },
      { id: 2, label: 'Find and fix 5 bugs in FTC Java code' },
      { id: 3, label: 'Build a complete TeleOp program using drag-and-drop blocks' },
      { id: 4, label: 'Sequence a full Autonomous routine step-by-step' },
      { id: 5, label: 'Debug 5 additional FTC code snippets' },
      { id: 6, label: 'Score 8/10 or higher on the Final Certification Exam' },
    ],
  },
  {
    id: 'MSN-056',
    title: 'Arrays & ArrayLists',
    description:
      'Learn how to store and work with multiple related values using Java arrays and ArrayLists. ' +
      'Master zero-based indexing, loop through motor powers, build a four-wheel drive array, ' +
      'and understand when to use an array versus an ArrayList in FTC code.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain what a Java array is and why it beats separate variables' },
      { id: 2, label: 'Access array elements using zero-based indexes' },
      { id: 3, label: 'Use a for loop with .length to process every array element' },
      { id: 4, label: 'Apply arrays to a real FTC four-wheel drive scenario' },
      { id: 5, label: 'Create and modify an ArrayList using .add(), .get(), .set(), .remove(), .size()' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-057',
    title: 'State Machines',
    description:
      'Structure complex FTC autonomous behavior using states and transitions. ' +
      'Learn how Java enums define robot states, how a switch(state) block maps each state to a behavior, ' +
      'and step through a full DRIVE → INTAKE → SCORE → PARK routine in an interactive simulator.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain what a state and a transition are' },
      { id: 2, label: 'Identify states and transitions in an FTC autonomous task' },
      { id: 3, label: 'Explain why state machines are better than nested if-else code' },
      { id: 4, label: 'Use a Java enum to define robot states' },
      { id: 5, label: 'Step through a full state machine simulator' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-058',
    title: 'IMU & Advanced Sensors',
    description:
      'Learn how an IMU gives your robot a sense of orientation. ' +
      'Understand heading, pitch, and roll, compare open-loop vs closed-loop sensor control, ' +
      'and use IMU feedback to stop a turn at exactly the right heading.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain what an IMU measures (heading, pitch, roll)' },
      { id: 2, label: 'Read and interpret robot heading on a compass' },
      { id: 3, label: 'Step through an IMU-controlled turn simulation' },
      { id: 4, label: 'Explain open-loop vs closed-loop sensor control' },
      { id: 5, label: 'Identify noise, drift, and calibration error' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-059',
    title: 'Computer Vision & AprilTags',
    description:
      'Teach your robot to see. Learn how a camera and vision library detect AprilTag markers, ' +
      'what detection data looks like (ID, position, distance), and how tag IDs drive autonomous decisions.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Explain the FTC vision pipeline (Camera → Decision)' },
      { id: 2, label: 'Explain what an AprilTag is and what makes each one unique' },
      { id: 3, label: 'Read and interpret AprilTag detection data (ID, X, distance)' },
      { id: 4, label: 'Step through a full vision detection simulation' },
      { id: 5, label: 'Match tag IDs to robot actions in an autonomous routine' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-060',
    title: 'PID/PIDF & Feedback Control',
    description:
      'Learn how feedback control allows a robot to correct its behavior and reach a target accurately. ' +
      'Explore setpoint, error, and correction; understand the P, I, and D terms; run a PID simulator; ' +
      'and see how PIDF appears in FTC motor control.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Compare open-loop and closed-loop control' },
      { id: 2, label: 'Define setpoint, measurement, and error' },
      { id: 3, label: 'Explain proportional control (correction = Kp × error)' },
      { id: 4, label: 'Describe the role of P, I, and D terms' },
      { id: 5, label: 'Tune Kp by reading overshoot and slow-response symptoms' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-061',
    title: 'Advanced Autonomous Integration',
    description:
      'Combine state machines, IMU/sensors, AprilTag vision, and PID/feedback control ' +
      'into one complete FTC autonomous routine. Learn how each technology contributes, ' +
      'how to handle sensor failures with recovery states, and how to sequence a full match.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Describe the role of each technology in an autonomous system' },
      { id: 2, label: 'Step through a complete state machine: DRIVE → ALIGN → DETECT → SCORE → PARK' },
      { id: 3, label: 'Match each sensing need to the correct technology' },
      { id: 4, label: 'Run the full Autonomous Simulator end-to-end' },
      { id: 5, label: 'Identify and apply recovery states for sensor failures' },
      { id: 6, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-024',
    title: 'Robot Structure & Chassis',
    description:
      'Learn the five structural components of an FTC robot chassis. ' +
      'Explore frame rails, cross members, brackets, and mounting plates. ' +
      'Discover why rigidity matters and how weight distribution affects robot performance.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Mechanical',
    objectives: [
      { id: 1, label: 'Identify the five structural components of an FTC chassis' },
      { id: 2, label: 'Assemble a chassis in the correct build order' },
      { id: 3, label: 'Spot structural design flaws in a weak chassis' },
      { id: 4, label: 'Apply weight distribution principles for robot stability' },
      { id: 5, label: 'Reinforce a flexible chassis using the engineering design cycle' },
    ],
  },
  {
    id: 'MSN-025',
    title: 'Fasteners & Hardware',
    description:
      'Master the nine essential FTC hardware components: screws, nuts, washers, ' +
      'spacers, bearings, collars, and standoffs. Learn how to assemble strong, ' +
      'reliable mechanisms and avoid the most common hardware mistakes.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Mechanical',
    objectives: [
      { id: 1, label: 'Identify the nine essential FTC hardware components' },
      { id: 2, label: 'Match each hardware item to its primary purpose' },
      { id: 3, label: 'Assemble a mechanism in the correct order' },
      { id: 4, label: 'Spot common hardware mistakes before they cause failures' },
      { id: 5, label: 'Choose the correct hardware for a wheel support assembly' },
    ],
  },
  {
    id: 'MSN-026',
    title: 'Drivetrains – How FTC Robots Move',
    description:
      'Explore the four main FTC drivetrain types: Tank, Mecanum, Omni, and Traction. ' +
      'Learn how each one moves, its advantages and disadvantages, and when to choose ' +
      'one over another. Diagnose common drivetrain problems.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '25-30 min',
    status: 'locked',
    category: 'Mechanical',
    objectives: [
      { id: 1, label: 'Identify the four common FTC drivetrain types' },
      { id: 2, label: 'Explain how Tank, Mecanum, Omni, and Traction drives move' },
      { id: 3, label: 'Choose the best drivetrain for different game strategies' },
      { id: 4, label: 'Understand why Mecanum wheels allow strafing' },
      { id: 5, label: 'Diagnose common drivetrain mechanical issues' },
    ],
  },
  {
    id: 'MSN-027',
    title: 'Gears & Gear Ratios',
    description:
      'Learn what gears do and how gear ratios work. Understand the speed-torque ' +
      'trade-off, the difference between driver and driven gears, and how to choose ' +
      'the right ratio for drivetrains, arms, lifts, and intake rollers.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '25-30 min',
    status: 'locked',
    category: 'Mechanical',
    objectives: [
      { id: 1, label: 'Identify four common FTC gear types and their uses' },
      { id: 2, label: 'Calculate and interpret simple gear ratios' },
      { id: 3, label: 'Choose the correct gear ratio for five FTC mechanisms' },
      { id: 4, label: 'Diagnose common gearing problems on FTC robots' },
      { id: 5, label: 'Explain the fundamental speed-torque trade-off' },
    ],
  },
  {
    id: 'MSN-028',
    title: 'Power Transmission',
    description:
      'Master the three FTC power transmission systems: spur gears, timing belts, and ' +
      'chain & sprockets. Learn when to choose each, how to maintain them, and how to ' +
      'diagnose common failures before they cost you a match.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '25-30 min',
    status: 'locked',
    category: 'Mechanical',
    objectives: [
      { id: 1, label: 'Identify the three main FTC power transmission systems' },
      { id: 2, label: 'Compare gears, belts, and chains across key design attributes' },
      { id: 3, label: 'Select the correct system for six realistic FTC scenarios' },
      { id: 4, label: 'Diagnose five common power transmission failures' },
      { id: 5, label: 'Perform a pre-match reliability inspection' },
    ],
  },
  {
    id: 'MSN-029',
    title: 'Arms & Lifts',
    description:
      'Explore the four main FTC lifting mechanisms: pivot arms, linear slide lifts, ' +
      'four-bar linkages, and cascade lifts. Learn how to choose the right mechanism, ' +
      'maintain robot stability, and diagnose common lifting failures.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '25-30 min',
    status: 'locked',
    category: 'Mechanical',
    objectives: [
      { id: 1, label: 'Identify four common FTC lifting mechanisms and their motion profiles' },
      { id: 2, label: 'Choose the correct mechanism for five FTC game scenarios' },
      { id: 3, label: 'Understand center of gravity and stability trade-offs' },
      { id: 4, label: 'Diagnose five common arm and lift failures' },
      { id: 5, label: 'Configure a complete scoring sequence in the correct order' },
    ],
  },
  {
    id: 'MSN-030',
    title: 'End Effectors',
    description:
      'Learn what end effectors are and how FTC robots manipulate game pieces. ' +
      'Compare five manipulator designs — claws, roller intakes, passive intakes, ' +
      'funnel guides, and multi-jaw claws — and choose the right one for each game piece shape.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '25-30 min',
    status: 'locked',
    category: 'Mechanical',
    objectives: [
      { id: 1, label: 'Explain what an end effector is and identify five common types' },
      { id: 2, label: 'Match each end effector to the correct game piece shape' },
      { id: 3, label: 'Assemble a two-finger claw in the correct order' },
      { id: 4, label: 'Diagnose five common end effector failures' },
      { id: 5, label: 'Configure a complete scoring sequence using the correct manipulator' },
    ],
  },
  {
    id: 'MSN-031',
    title: 'Robot Reliability & Maintenance',
    description:
      'Build a robot that finishes every match. Learn preventive maintenance, ' +
      'systematic pre-match inspection, how to diagnose common mechanical failures, ' +
      'and the pit crew workflow that keeps your robot competition-ready all day.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Mechanical',
    objectives: [
      { id: 1, label: 'Perform a complete pre-match mechanical inspection' },
      { id: 2, label: 'Identify the five most common competition failure modes' },
      { id: 3, label: 'Order a pre-match checklist in the correct sequence' },
      { id: 4, label: 'Make smart repair decisions under match-day pressure' },
      { id: 5, label: 'Apply the five reliability principles of FTC engineering' },
    ],
  },
  {
    id: 'MSN-032',
    title: 'Robot Design Strategy – Think Like an FTC Engineer',
    description:
      'Learn how to design an FTC robot by analyzing game objectives, selecting the right ' +
      'mechanisms, balancing competing trade-offs, and evaluating robot designs. ' +
      'Great FTC robots are built around smart decisions, not perfect solutions.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Mechanical',
    objectives: [
      { id: 1, label: 'Analyze a fictional FTC game and identify required robot capabilities' },
      { id: 2, label: 'Select drivetrain, lift, end effector, and design priority for the game' },
      { id: 3, label: 'Identify the correct trade-off consequence for five design changes' },
      { id: 4, label: 'Evaluate four robot designs for strengths, weaknesses, and improvements' },
      { id: 5, label: 'Order the eight-step FTC robot design process correctly' },
    ],
  },
  {
    id: 'MSN-062',
    title: 'Bearings, Shafts & Mechanical Alignment',
    description:
      'Learn how bearings support rotating shafts, how spacers, collars, and hubs work together, ' +
      'why misalignment causes friction, wobble, and binding, and how to diagnose and correct ' +
      'alignment problems using the hand-spin test.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Mechanical',
    objectives: [
      { id: 1, label: 'Explain what a bearing does and when to use one' },
      { id: 2, label: 'Identify the role of shafts, spacers, collars, and hubs in an assembly' },
      { id: 3, label: 'Compare aligned vs misaligned shaft behavior' },
      { id: 4, label: 'Diagnose three mechanical symptoms to their root cause' },
      { id: 5, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-063',
    title: 'Torque & Mechanical Advantage',
    description:
      'Learn what torque is (force × lever arm), how mechanical advantage lets you trade speed for torque, ' +
      'why arms and lifts need high gear reduction, and how to choose gearing based on your mechanism\'s load.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Mechanical',
    objectives: [
      { id: 1, label: 'Define torque and explain how load and lever-arm length affect it' },
      { id: 2, label: 'Predict required torque for four arm scenarios' },
      { id: 3, label: 'Decide whether a mechanism needs more torque, speed, or a balance' },
      { id: 4, label: 'Calculate gear reduction output torque and speed' },
      { id: 5, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-033',
    title: 'Mechanical Academy Final Challenge',
    description:
      'The Mechanical Academy certification assessment. Demonstrate everything you learned in M1–M9: ' +
      'inspect a competition robot, diagnose mechanical failures, improve a robot design, ' +
      'prepare for a match, and pass the 15-question final exam.',
    xp: 500,
    difficulty: 'Intermediate',
    estimatedTime: '30-40 min',
    status: 'locked',
    category: 'Mechanical',
    objectives: [
      { id: 1, label: 'Identify 8 mechanical problems on a competition robot' },
      { id: 2, label: 'Diagnose 5 FTC robot failure modes from symptoms' },
      { id: 3, label: 'Make 5 engineering design decisions for the Apex Challenge' },
      { id: 4, label: 'Order the 7-step match readiness checklist correctly' },
      { id: 5, label: 'Pass the 15-question certification exam with 80% or higher' },
    ],
  },
  // ── Electrical Academy ──────────────────────────────────────────────────────
  {
    id: 'MSN-034',
    title: 'Electrical Safety & Robot Power',
    description:
      'Learn how electrical power flows through an FTC robot, identify the main electrical components, ' +
      'and practice safe battery and wiring habits that keep your robot competition-ready.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'available',
    category: 'Electrical',
    objectives: [
      { id: 1, label: 'Trace the FTC robot power path from battery to motor' },
      { id: 2, label: 'Identify five electrical safety situations as Safe or Unsafe' },
      { id: 3, label: 'Match seven FTC electrical components to their functions' },
      { id: 4, label: 'Sequence the five-step power path in correct order' },
      { id: 5, label: 'Pass the five-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-035',
    title: 'FTC Control System – The Robot\'s Brain',
    description:
      'Understand how the Control Hub, Driver Hub, motors, servos, and sensors work together. ' +
      'Learn which devices go in which ports and how to diagnose the most common control system failures.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'available',
    category: 'Electrical',
    objectives: [
      { id: 1, label: 'Identify the purpose of each major FTC control system component' },
      { id: 2, label: 'Arrange the Driver Hub → Wi-Fi → Control Hub → Devices communication chain' },
      { id: 3, label: 'Match six devices to their correct Control Hub port types' },
      { id: 4, label: 'Diagnose five common control system communication failures' },
      { id: 5, label: 'Pass the five-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-036',
    title: 'Motors & Servos – Bringing Robots to Life',
    description:
      'Learn the difference between DC motors and servos, when to use each for FTC mechanisms, ' +
      'how they connect to the Control Hub, and how to diagnose common motion system failures.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'available',
    category: 'Electrical',
    objectives: [
      { id: 1, label: 'Explain the purpose, uses, and limitations of DC motors and servos' },
      { id: 2, label: 'Select the correct device for five FTC mechanism scenarios' },
      { id: 3, label: 'Match motors, servos, and cables to the correct Control Hub ports' },
      { id: 4, label: 'Diagnose five common motor and servo failures' },
      { id: 5, label: 'Pass the five-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-037',
    title: 'Sensors – Giving Robots Awareness',
    description:
      'Learn how FTC sensors work, where they connect, what data they provide, and how to choose the right sensor. ' +
      'Covers Touch, Color, Distance, IMU, and Motor Encoder — and how to diagnose common sensor failures.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'available',
    category: 'Electrical',
    objectives: [
      { id: 1, label: 'Identify what each of the five main FTC sensors measures and which port it uses' },
      { id: 2, label: 'Select the correct sensor for five FTC autonomous scenarios' },
      { id: 3, label: 'Match each sensor to the correct Control Hub port type' },
      { id: 4, label: 'Diagnose five common sensor connection and configuration problems' },
      { id: 5, label: 'Pass the five-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-038',
    title: 'Wiring & Cable Management – Building Reliable Electrical Systems',
    description:
      'Learn how to build clean, organized, and reliable wiring systems for FTC robots. ' +
      'Covers cable routing, connector management, strain relief, and the wiring mistakes that cause match failures.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'available',
    category: 'Electrical',
    objectives: [
      { id: 1, label: 'Identify good vs bad wiring practices across five robot areas' },
      { id: 2, label: 'Match each cable and connector type to the correct device' },
      { id: 3, label: 'Diagnose five common wiring problems and choose the best fix' },
      { id: 4, label: 'Apply correct routing, slack, strain relief, and securing decisions' },
      { id: 5, label: 'Pass the five-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-039',
    title: 'Power Distribution & Battery Management',
    description:
      'Discover how electrical power flows through an FTC robot from battery to motors and sensors. ' +
      'Learn to evaluate battery health, understand how voltage affects performance, and run a pre-match power system inspection.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'available',
    category: 'Electrical',
    objectives: [
      { id: 1, label: 'Trace the power flow from battery through the Control Hub to motors and sensors' },
      { id: 2, label: 'Evaluate five battery conditions as Ready, Needs Attention, or Unsafe' },
      { id: 3, label: 'Identify whether battery problems could explain three field performance issues' },
      { id: 4, label: 'Determine which robot components require electrical power' },
      { id: 5, label: 'Pass the five-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-040',
    title: 'Electrical Troubleshooting – Think Like a Pit Technician',
    description:
      'Learn to diagnose common FTC electrical failures using a systematic troubleshooting process. ' +
      'Covers power problems, loose connections, motor and servo faults, sensor errors, and Driver Hub issues.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'available',
    category: 'Electrical',
    objectives: [
      { id: 1, label: 'Identify the most likely cause for five common electrical symptoms' },
      { id: 2, label: 'Apply the six-step systematic troubleshooting sequence in the correct order' },
      { id: 3, label: 'Match each robot symptom to its electrical cause' },
      { id: 4, label: 'Choose the correct immediate repair for five pit-crew triage scenarios' },
      { id: 5, label: 'Pass the five-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-041',
    title: 'Electrical Reliability & Inspection',
    description:
      'Learn how to inspect an FTC robot\'s electrical system before a match and identify reliability issues ' +
      'that could lead to failures during competition. Covers pass/fail inspection criteria, hidden problem detection, ' +
      'pre-match checklists, and match-day reliability decisions.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'available',
    category: 'Electrical',
    objectives: [
      { id: 1, label: 'Decide pass or fail for five common pre-match electrical setups' },
      { id: 2, label: 'Match five hidden electrical problems to their correct explanations' },
      { id: 3, label: 'Arrange the eight-step pre-match inspection checklist in the correct order' },
      { id: 4, label: 'Make the correct reliability decision in four match-day scenarios' },
      { id: 5, label: 'Pass the five-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-064',
    title: 'Electrical Fundamentals',
    description:
      'Learn voltage, current, resistance, and Ohm\'s Law through FTC robot examples. ' +
      'Understand why motors draw more current under load, how loose connections cause voltage drop, ' +
      'and how series and parallel circuits behave differently.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Electrical',
    objectives: [
      { id: 1, label: 'Define voltage, current, and resistance in FTC robot terms' },
      { id: 2, label: 'Apply Ohm\'s Law (V = I × R) across four circuit scenarios' },
      { id: 3, label: 'Calculate electrical power using P = V × I' },
      { id: 4, label: 'Diagnose four FTC electrical symptoms to their root cause' },
      { id: 5, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-065',
    title: 'Multimeter & Electrical Testing',
    description:
      'Learn to use a multimeter to find faults in your FTC robot. ' +
      'Measure voltage, test continuity, and measure resistance to diagnose dead motors, ' +
      'intermittent sensors, and high-resistance connections.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'Electrical',
    objectives: [
      { id: 1, label: 'Identify the three multimeter modes and when to use each' },
      { id: 2, label: 'Use the simulated multimeter to find two faults in a circuit' },
      { id: 3, label: 'Interpret five different multimeter readings correctly' },
      { id: 4, label: 'Choose the best first test for three FTC fault scenarios' },
      { id: 5, label: 'Pass the Knowledge Check and Mission Quiz' },
    ],
  },
  {
    id: 'MSN-043',
    title: 'Electrical Academy Final Challenge',
    description:
      'The Electrical Academy certification assessment. Demonstrate everything you learned in E1–E9: ' +
      'inspect a competition robot, troubleshoot electrical failures, improve an electrical design, ' +
      'complete a match readiness check, and pass the 15-question final exam.',
    xp: 500,
    difficulty: 'Intermediate',
    estimatedTime: '30-40 min',
    status: 'locked',
    category: 'Electrical',
    objectives: [
      { id: 1, label: 'Identify 8 electrical problems on a competition robot' },
      { id: 2, label: 'Diagnose 5 FTC electrical failure modes from symptoms' },
      { id: 3, label: 'Make 5 electrical design decisions for the championship rebuild' },
      { id: 4, label: 'Complete the elimination match electrical readiness check' },
      { id: 5, label: 'Pass the 15-question certification exam with 80% or higher' },
    ],
  },
  {
    id: 'MSN-042',
    title: 'Electrical System Design – Engineer for Reliability',
    description:
      'Learn how to design a reliable FTC electrical system by making smart engineering decisions about ' +
      'component placement, wiring, accessibility, and maintenance. ' +
      'Covers design trade-offs, layout improvement, and building a system that stays running through an entire competition.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'available',
    category: 'Electrical',
    objectives: [
      { id: 1, label: 'Choose the best placement for six key electrical components' },
      { id: 2, label: 'Make the correct engineering decision for four design trade-offs' },
      { id: 3, label: 'Match five layout weaknesses to their correct improvements' },
      { id: 4, label: 'Build the best electrical system design across five final decisions' },
      { id: 5, label: 'Pass the five-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-055',
    title: 'CAD Engineering Certification Challenge',
    description:
      'Apply everything from CAD Academy C1–C9 to evaluate, improve, and approve a complete FTC robot design. ' +
      'Pass the 15-question final exam at 80% or higher to earn the Certified FTC CAD Designer badge ' +
      'and the CAD Academy Certificate.',
    xp: 500,
    difficulty: 'Beginner',
    estimatedTime: '30-40 min',
    status: 'locked',
    category: 'CAD',
    objectives: [
      { id: 1, label: 'Interpret 6 robot design parameters and classify each as pass, fail, or risk' },
      { id: 2, label: 'Classify 6 design issues by severity (HIGH/MEDIUM/PASS) with correct engineering reasoning' },
      { id: 3, label: 'Apply 4 targeted optimizations: redundancy, cable clips, mass, expandability' },
      { id: 4, label: 'Approve or reject 3 designs — Kestrel (approve), Merlin (reject), Osprey (reject)' },
      { id: 5, label: 'Pass the 15-question certification exam with 80% or higher (12/15)' },
    ],
  },
  {
    id: 'MSN-054',
    title: 'Engineering Design Review',
    description:
      'Serve as the Engineering Review Committee for the complete FTC robot design — ' +
      'evaluate structural integrity, accessibility, weight distribution, wiring, and mechanism placement, ' +
      'then make the most important engineering decision: approve for manufacturing or require redesign.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'CAD',
    objectives: [
      { id: 1, label: 'Match 5 review categories to their specific design audit findings' },
      { id: 2, label: 'Classify all 5 design risks in Robot B as HIGH severity with correct reasoning' },
      { id: 3, label: 'Review the 6-improvement priority ranking ordered by competition impact' },
      { id: 4, label: 'Approve or reject 4 robot designs based on engineering criteria — one failure = hold' },
      { id: 5, label: 'Pass the 5-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-053',
    title: 'Complete Robot Integration',
    description:
      'Integrate the semester-long FTC arm into a complete robot by evaluating component placement, ' +
      'center of gravity, wiring routes, accessibility, and expandability — ' +
      'engineering the robot as a system, not a collection of individual mechanisms.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'CAD',
    objectives: [
      { id: 1, label: 'Match 4 robot layout concepts to their key engineering trade-off' },
      { id: 2, label: 'Place battery, Control Hub, motors, and wiring for optimal performance' },
      { id: 3, label: 'Review 5 integration problems — CG, wiring, access, hub orientation, arm interference' },
      { id: 4, label: 'Apply 4 optimizations: balance, service access, wiring length, expandability' },
      { id: 5, label: 'Pass the 5-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-052',
    title: 'Designing an FTC Mechanism',
    description:
      'Distinguish structural components from robot mechanisms, evaluate three arm design concepts ' +
      'using engineering trade-offs, identify five mechanism problems, and optimize the complete ' +
      'FTC arm for competition — 30 matches of reliable performance.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'CAD',
    objectives: [
      { id: 1, label: 'Classify 6 robot components as structure or mechanism and explain each' },
      { id: 2, label: 'Evaluate 3 arm concepts (heavy/strong, lightweight/flexible, balanced) and select the best' },
      { id: 3, label: 'Review 5 mechanism design problems — CG, weak midspan, range, access, motor overload' },
      { id: 4, label: 'Apply 4 targeted optimizations: weight, redundancy, cable access, CG balance' },
      { id: 5, label: 'Pass the 5-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-051',
    title: 'Design for Manufacturing (DFM)',
    description:
      'Evaluate CAD designs for manufacturability, identify structural weaknesses, ' +
      'apply reliability improvements, and learn why serviceability wins competitions — ' +
      'before a single part is machined or printed.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'CAD',
    objectives: [
      { id: 1, label: 'Classify 4 bracket designs as easy or difficult to manufacture and explain why' },
      { id: 2, label: 'Identify and resolve 5 design problems (fillets, edge distance, cutouts, fasteners, bearing support)' },
      { id: 3, label: 'Review reliability improvements across 3 common FTC failure scenarios' },
      { id: 4, label: 'Compare Robot A vs Robot B serviceability and determine which survives competition' },
      { id: 5, label: 'Pass the 5-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-050',
    title: 'FTC Parts Library – Designing with Real Robot Components',
    description:
      'Identify every major FTC hardware category, select the right component for each ' +
      'mechanism task, and learn why standard parts outperform custom-machined alternatives ' +
      'when it matters most — on competition day.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'CAD',
    objectives: [
      { id: 1, label: 'Match 6 FTC components (Bearing, Hub, Shaft, Spacer, Standoff, Sprocket) to their functions' },
      { id: 2, label: 'Select the best standard component for 6 mechanism design tasks' },
      { id: 3, label: 'Review the complete arm subsystem parts manifest with 100% scores' },
      { id: 4, label: 'Compare over-engineered vs standard-component designs and explain why simpler wins' },
      { id: 5, label: 'Pass the 5-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-049',
    title: 'Assemblies & Mates – Building Mechanisms',
    description:
      'Bring individual parts together into a working FTC arm mechanism. ' +
      'Learn the difference between parts and assemblies, identify every component ' +
      'in a typical arm mechanism, choose the correct mate for each assembly situation, ' +
      'and recognize common assembly mistakes before they reach competition.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'CAD',
    objectives: [
      { id: 1, label: 'Classify motor bracket, gearbox, wheel, and robot arm as part or assembly' },
      { id: 2, label: 'Match Motor, Bracket, Shaft, Bearing, Hub, and Fasteners to their roles' },
      { id: 3, label: 'Select the correct mate for four FTC assembly situations' },
      { id: 4, label: 'Review the completed arm assembly build sequence with 100% scores' },
      { id: 5, label: 'Pass the 5-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-048',
    title: 'Parts & Features – From Sketch to 3D Model',
    description:
      'Transform the fully constrained arm bracket sketch into a finished 3D part. ' +
      'Learn the six core CAD features, choose the right feature for each design task, ' +
      'and build the bracket in the correct feature sequence.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'CAD',
    objectives: [
      { id: 1, label: 'Explain how a sketch becomes a 3D solid through Extrude' },
      { id: 2, label: 'Match all six CAD features (Extrude, Cut, Hole, Fillet, Chamfer, Mirror) to their purpose' },
      { id: 3, label: 'Select the correct CAD feature for five FTC bracket design tasks' },
      { id: 4, label: 'Arrange the bracket feature sequence (Sketch → Extrude → Hole → Fillet) in the correct order' },
      { id: 5, label: 'Pass the 5-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-047',
    title: 'Sketches & Constraints – The Foundation of Every CAD Model',
    description:
      'Learn why every FTC part starts as a properly constrained 2D sketch. ' +
      'Master the six essential sketch constraints, understand fully vs under-constrained sketches, ' +
      'and complete the arm mounting bracket sketch for your team\'s robot.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'locked',
    category: 'CAD',
    objectives: [
      { id: 1, label: 'Identify the properties of a proper engineering sketch' },
      { id: 2, label: 'Match all six sketch constraints to what they enforce' },
      { id: 3, label: 'Determine whether a sketch is fully constrained, under-constrained, or over-constrained' },
      { id: 4, label: 'Review the completed FTC arm bracket sketch with a 100% quality score' },
      { id: 5, label: 'Pass the 5-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-046',
    title: 'Introduction to CAD & Design Thinking',
    description:
      'Discover why FTC champions design before they build. Learn what CAD is, master the ' +
      'Engineering Design Process, navigate real engineering trade-offs, and conduct your first ' +
      'design review — all before touching a single piece of metal.',
    xp: 100,
    difficulty: 'Beginner',
    estimatedTime: '20-25 min',
    status: 'available',
    category: 'CAD',
    objectives: [
      { id: 1, label: 'Identify the advantages of designing in CAD before building' },
      { id: 2, label: 'Arrange the 7 steps of the Engineering Design Process in order' },
      { id: 3, label: 'Make the correct engineering trade-off decision across 4 FTC scenarios' },
      { id: 4, label: 'Evaluate a robot concept in a structured design review' },
      { id: 5, label: 'Pass the 5-question knowledge check with 80% or higher' },
    ],
  },
  {
    id: 'MSN-005',
    title: 'Engineering Notebook 101',
    description:
      "Learn what judges look for in a winning Engineering Notebook. Document your team's design process, iterations, and reflections to score big at judging.",
    xp: 150,
    difficulty: 'Beginner',
    estimatedTime: '40 min',
    status: 'locked',
    category: 'Strategy',
    objectives: [
      { id: 1, label: 'Understand Engineering Notebook judging criteria' },
      { id: 2, label: 'Document a design decision with sketches' },
      { id: 3, label: 'Write a team reflection entry' },
      { id: 4, label: 'Review and score a sample notebook entry' },
    ],
  },
];
