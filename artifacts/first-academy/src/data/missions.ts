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
    title: 'Your First OpMode',
    description:
      'Write your very first Java OpMode. Configure the Control Hub, initialize your motors, and make your robot move under driver control.',
    xp: 200,
    difficulty: 'Beginner',
    estimatedTime: '60 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Set up the FTC SDK development environment' },
      { id: 2, label: 'Write a basic TeleOp OpMode in Java' },
      { id: 3, label: 'Map gamepad inputs to motor outputs' },
      { id: 4, label: 'Deploy and test the OpMode on the robot' },
    ],
  },
  {
    id: 'MSN-004',
    title: 'Sensors & Feedback',
    description:
      'Discover how robots sense the world around them. Wire up a color sensor and an IMU, then use their readings to make smarter autonomous decisions.',
    xp: 250,
    difficulty: 'Intermediate',
    estimatedTime: '75 min',
    status: 'locked',
    category: 'Programming',
    objectives: [
      { id: 1, label: 'Wire and configure a REV Color Sensor' },
      { id: 2, label: 'Read IMU heading and use it in code' },
      { id: 3, label: 'Build a simple sensor-triggered behavior' },
      { id: 4, label: 'Test autonomous routines using sensor feedback' },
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
