export type MissionStatus = 'locked' | 'available' | 'in-progress' | 'completed';

export interface Mission {
  id: string;
  title: string;
  description: string;
  xp: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  status: MissionStatus;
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
  },
  {
    id: 'MSN-005',
    title: 'Engineering Notebook 101',
    description:
      'Learn what judges look for in a winning Engineering Notebook. Document your team\'s design process, iterations, and reflections to score big at judging.',
    xp: 150,
    difficulty: 'Beginner',
    estimatedTime: '40 min',
    status: 'locked',
  },
];
