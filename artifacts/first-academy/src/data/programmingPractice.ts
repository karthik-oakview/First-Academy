export const PRACTICE_CATEGORIES = [
  'Java Fundamentals',
  'Variables & Operators',
  'Conditionals',
  'Loops',
  'Methods',
  'Classes & Objects',
  'Arrays',
  'Motors & Servos',
  'Sensors',
  'TeleOp',
  'Autonomous',
  'Debugging',
  'Advanced Programming',
] as const;

export type PracticeCategory = typeof PRACTICE_CATEGORIES[number];
export type PracticeDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type PracticeType = 'Predict the Output' | 'Fix the Bug' | 'Complete the Code' | 'FTC Challenge';

export interface ProgrammingPracticeExercise {
  id: string;
  type: PracticeType;
  category: PracticeCategory;
  difficulty: PracticeDifficulty;
  title: string;
  question: string;
  code?: string;
  choices?: string[];
  answerType: 'choice' | 'text';
  correctAnswers: string[];
  explanation: string;
}

export const PROGRAMMING_PRACTICE_EXERCISES: ProgrammingPracticeExercise[] = [
  {
    id: 'predict-loop-power',
    type: 'Predict the Output',
    category: 'Loops',
    difficulty: 'Beginner',
    title: 'Power Loop',
    question: 'What is the value of power after this loop finishes?',
    code: `int power = 2;

for (int i = 0; i < 3; i++) {
    power += 2;
}`,
    choices: ['4', '6', '8', '10'],
    answerType: 'choice',
    correctAnswers: ['8'],
    explanation: 'The loop runs three times. Power changes from 2 → 4 → 6 → 8.',
  },
  {
    id: 'predict-operator-order',
    type: 'Predict the Output',
    category: 'Variables & Operators',
    difficulty: 'Beginner',
    title: 'Operator Order',
    question: 'What value is stored in total?',
    code: `int left = 3;
int right = 5;
int total = left * 2 + right;`,
    choices: ['8', '10', '11', '16'],
    answerType: 'choice',
    correctAnswers: ['11'],
    explanation: 'Multiplication happens first: 3 × 2 is 6, then 6 + 5 is 11.',
  },
  {
    id: 'predict-method-return',
    type: 'Predict the Output',
    category: 'Methods',
    difficulty: 'Intermediate',
    title: 'Method Return Value',
    question: 'What does the program print?',
    code: `int square(int value) {
    return value * value;
}

System.out.println(square(4) - 2);`,
    choices: ['6', '8', '14', '16'],
    answerType: 'choice',
    correctAnswers: ['14'],
    explanation: 'square(4) returns 16, and 16 − 2 equals 14.',
  },
  {
    id: 'predict-array-value',
    type: 'Predict the Output',
    category: 'Arrays',
    difficulty: 'Intermediate',
    title: 'Ports Array',
    question: 'What does this code print?',
    code: `int[] ports = {0, 2, 4};
System.out.println(ports[1] + ports.length);`,
    choices: ['3', '4', '5', '6'],
    answerType: 'choice',
    correctAnswers: ['5'],
    explanation: 'ports[1] is 2 and the array length is 3, so the result is 5.',
  },
  {
    id: 'fix-comparison',
    type: 'Fix the Bug',
    category: 'Conditionals',
    difficulty: 'Beginner',
    title: 'Compare, Don’t Assign',
    question: 'Which change fixes the condition?',
    code: `if (distance = 10) {
    motor.setPower(0);
}`,
    choices: ['Change = to ==', 'Change 10 to "10"', 'Remove the braces', 'Change if to for'],
    answerType: 'choice',
    correctAnswers: ['Change = to =='],
    explanation: 'Java uses == to compare values. A single = assigns a value and cannot be used here as a boolean condition.',
  },
  {
    id: 'fix-motor-range',
    type: 'Fix the Bug',
    category: 'Motors & Servos',
    difficulty: 'Beginner',
    title: 'Motor Power Range',
    question: 'The programmer wants full forward power. Which line is correct?',
    code: `driveMotor.setPower(100);`,
    choices: [
      'driveMotor.setPower(1.0);',
      'driveMotor.setPower(10);',
      'driveMotor.setPower(true);',
      'driveMotor.setPower("full");',
    ],
    answerType: 'choice',
    correctAnswers: ['driveMotor.setPower(1.0);'],
    explanation: 'FTC motor power uses a value from −1.0 to 1.0. Full forward power is 1.0.',
  },
  {
    id: 'fix-hardware-map',
    type: 'Fix the Bug',
    category: 'Classes & Objects',
    difficulty: 'Intermediate',
    title: 'Initialize the Motor',
    question: 'What must happen before setPower() can be called safely?',
    code: `DcMotor armMotor;
armMotor.setPower(0.5);`,
    choices: [
      'Get armMotor from hardwareMap',
      'Rename DcMotor to int',
      'Put setPower() inside a for loop',
      'Set armMotor to false',
    ],
    answerType: 'choice',
    correctAnswers: ['Get armMotor from hardwareMap'],
    explanation: 'The variable exists, but it does not reference a motor object until it is initialized from hardwareMap.',
  },
  {
    id: 'fix-integer-division',
    type: 'Fix the Bug',
    category: 'Debugging',
    difficulty: 'Advanced',
    title: 'Integer Division',
    question: 'ratio becomes 0.0. Which replacement preserves the fraction?',
    code: `double ratio = 1 / 2;`,
    choices: [
      'double ratio = 1.0 / 2.0;',
      'double ratio = 1 % 2;',
      'int ratio = 1 / 2;',
      'double ratio = 1 + 2;',
    ],
    answerType: 'choice',
    correctAnswers: ['double ratio = 1.0 / 2.0;'],
    explanation: 'Using decimal operands makes Java perform floating-point division, producing 0.5 instead of integer 0.',
  },
  {
    id: 'complete-print',
    type: 'Complete the Code',
    category: 'Java Fundamentals',
    difficulty: 'Beginner',
    title: 'Print Telemetry Text',
    question: 'Enter the missing Java method name.',
    code: `System.out.____("Robot ready");`,
    answerType: 'text',
    correctAnswers: ['println'],
    explanation: 'System.out.println prints the message and then moves to a new line.',
  },
  {
    id: 'complete-sensor-stop',
    type: 'Complete the Code',
    category: 'Sensors',
    difficulty: 'Beginner',
    title: 'Stop Near an Object',
    question: 'What value should replace the blank to stop the motor?',
    code: `if (distanceCm < 10) {
    driveMotor.setPower(____);
}`,
    answerType: 'text',
    correctAnswers: ['0', '0.0'],
    explanation: 'Motor power 0 stops the motor when the sensed distance is under 10 cm.',
  },
  {
    id: 'complete-gamepad',
    type: 'Complete the Code',
    category: 'TeleOp',
    difficulty: 'Intermediate',
    title: 'Read the Left Stick',
    question: 'Which expression commonly makes pushing the stick forward produce positive motor power?',
    code: `double drive = ____;
leftMotor.setPower(drive);`,
    choices: [
      '-gamepad1.left_stick_y',
      'gamepad1.a',
      'gamepad1.right_trigger > 1',
      'leftMotor.getPower()',
    ],
    answerType: 'choice',
    correctAnswers: ['-gamepad1.left_stick_y'],
    explanation: 'FTC gamepad Y values are typically negative when pushed forward, so code often negates left_stick_y.',
  },
  {
    id: 'complete-opmode-loop',
    type: 'Complete the Code',
    category: 'Autonomous',
    difficulty: 'Intermediate',
    title: 'Safe Autonomous Loop',
    question: 'Enter the SDK method call that keeps the loop running only while the OpMode is active.',
    code: `while (____) {
    telemetry.update();
}`,
    answerType: 'text',
    correctAnswers: ['opmodeisactive()', 'opModeIsActive()'],
    explanation: 'opModeIsActive() becomes false when the OpMode stops, allowing the loop to exit safely.',
  },
  {
    id: 'ftc-distance-stop',
    type: 'FTC Challenge',
    category: 'Sensors',
    difficulty: 'Beginner',
    title: 'Distance Safety Stop',
    question: 'A distance sensor reports 7 cm. What will this code do?',
    code: `if (distance < 10) {
    motor.setPower(0);
}`,
    choices: ['Run the motor at full power', 'Stop the motor', 'Reverse the motor', 'Reset the sensor'],
    answerType: 'choice',
    correctAnswers: ['Stop the motor'],
    explanation: 'Because 7 is less than 10, the condition is true and setPower(0) stops the motor.',
  },
  {
    id: 'ftc-servo-claw',
    type: 'FTC Challenge',
    category: 'Motors & Servos',
    difficulty: 'Beginner',
    title: 'Close the Claw',
    question: 'What happens while the driver holds the A button?',
    code: `if (gamepad1.a) {
    clawServo.setPosition(1.0);
}`,
    choices: [
      'The claw servo moves to position 1.0',
      'The drive motor reverses',
      'The OpMode stops',
      'The servo position is read but not changed',
    ],
    answerType: 'choice',
    correctAnswers: ['The claw servo moves to position 1.0'],
    explanation: 'When A is true, the command sends the servo to its configured 1.0 endpoint.',
  },
  {
    id: 'ftc-teleop-deadzone',
    type: 'FTC Challenge',
    category: 'TeleOp',
    difficulty: 'Intermediate',
    title: 'Joystick Drift',
    question: 'The robot creeps when the stick is released. Which fix is most appropriate?',
    code: `double drive = -gamepad1.left_stick_y;
motor.setPower(drive);`,
    choices: [
      'Apply a small joystick dead zone',
      'Set motor power to 1.0 at all times',
      'Remove the gamepad input',
      'Reset the encoder every loop',
    ],
    answerType: 'choice',
    correctAnswers: ['Apply a small joystick dead zone'],
    explanation: 'A dead zone treats tiny near-zero stick readings as zero, preventing unwanted motor movement.',
  },
  {
    id: 'ftc-run-to-position',
    type: 'FTC Challenge',
    category: 'Advanced Programming',
    difficulty: 'Advanced',
    title: 'Run to Position',
    question: 'Which sequence correctly prepares a motor to move to an encoder target?',
    choices: [
      'Set target, set RUN_TO_POSITION mode, then apply power',
      'Apply power, unplug the encoder, then set target',
      'Reset the gamepad, then set power only',
      'Set RUN_WITHOUT_ENCODER and never set a target',
    ],
    answerType: 'choice',
    correctAnswers: ['Set target, set RUN_TO_POSITION mode, then apply power'],
    explanation: 'The controller needs a target and RUN_TO_POSITION mode before power drives the motor toward that target.',
  },
];