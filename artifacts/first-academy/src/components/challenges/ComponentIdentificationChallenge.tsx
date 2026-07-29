import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { useProgress } from '@/hooks/useProgress';
import { FTCInlineIllustration } from '@/components/ftc';
import { shuffleQuestions } from '@/utils/shuffleQuiz';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  CheckCircle2,
  Cpu,
  Zap,
  Settings,
  Eye,
  Award,
  ChevronLeft,
  ArrowRight,
  HelpCircle,
  Lock,
  Camera,
  Circle,
  X,
  RotateCcw,
  BookOpen,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type Phase = 'seeking' | 'explaining';
type AppScreen = 'challenge' | 'quiz' | 'results' | 'review';

interface QuizQuestion {
  id: string;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

// ─── Quiz Data ────────────────────────────────────────────────────────────────

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which component is considered the brain of an FTC robot?',
    choices: ['Battery', 'Drive Motor', 'Servo', 'Control Hub'],
    correctIndex: 3,
    explanation: 'The Control Hub runs your robot program and controls motors and sensors.',
  },
  {
    id: 'q2',
    question: 'Which component provides electrical power to the robot?',
    choices: ['Color Sensor', 'Servo', 'Battery', 'Webcam'],
    correctIndex: 2,
    explanation: 'The battery supplies power to every electronic component.',
  },
  {
    id: 'q3',
    question: 'Which component spins continuously to move wheels and mechanisms?',
    choices: ['Servo', 'Control Hub', 'Drive Motor', 'IMU'],
    correctIndex: 2,
    explanation: 'Drive motors provide continuous rotation for driving and powering mechanisms.',
  },
  {
    id: 'q4',
    question: 'Which component is best used for moving to a specific angle or position?',
    choices: ['Drive Motor', 'Battery', 'Control Hub', 'Servo'],
    correctIndex: 3,
    explanation: 'Servos move to precise positions, making them ideal for claws, arms, and manipulators.',
  },
  {
    id: 'q5',
    question: 'Which sensor detects colors on the FTC field?',
    choices: ['Webcam', 'Distance Sensor', 'Control Hub', 'Color Sensor'],
    correctIndex: 3,
    explanation: 'The Color Sensor detects colors and can also measure reflected light for autonomous programming.',
  },
];

interface ChallengeComponent {
  id: string;
  label: string;
  icon: React.ElementType;
  badgeColor: string;
  /** rgba string used for hover glow and completion ring */
  glow: string;
  /** Descriptive hint — does NOT reveal the name */
  hint: string;
  /** 2–3 sentence briefing shown after correct identification */
  explanation: string;
  /** SVG group IDs that are valid click targets for this challenge step */
  hitGroups: readonly string[];
}

const COMPONENTS: ChallengeComponent[] = [
  {
    id: 'control-hub',
    label: 'REV Control Hub',
    icon: Cpu,
    badgeColor: 'text-emerald-400 border-emerald-400/40 bg-emerald-400/10',
    glow: 'rgba(0,200,80,0.9)',
    hint:
      'Find the flat circuit board mounted near the top of the chassis interior. It has a distinctive green PCB color and a row of numbered port headers along its edges — this is where every motor, servo, and sensor plugs in.',
    explanation:
      'The REV Control Hub is the brain of every FTC robot. Its Android processor runs your Java OpMode, and its built-in ports handle all motor, servo, I2C, and digital I/O connections. It also contains a built-in IMU for measuring orientation without an external sensor.',
    hitGroups: ['ctrl-hub'],
  },
  {
    id: 'battery',
    label: 'Battery Pack',
    icon: Zap,
    badgeColor: 'text-blue-400 border-blue-400/40 bg-blue-400/10',
    glow: 'rgba(56,130,246,0.9)',
    hint:
      'Locate the large, heavy rectangular block in the lower section of the chassis. It is the single heaviest component on the robot and supplies 12 volts to every system — nothing moves without it.',
    explanation:
      'The 12V REV Slim Battery (or equivalent) powers all motors, servos, and electronics on the robot. Battery placement affects the robot\'s center of gravity and tipping behavior, so teams think carefully about where to mount it. Voltage sag under heavy load is a common source of inconsistent autonomous performance.',
    hitGroups: ['battery'],
  },
  {
    id: 'motor',
    label: 'Drive Motor',
    icon: Settings,
    badgeColor: 'text-amber-400 border-amber-400/40 bg-amber-400/10',
    glow: 'rgba(251,191,36,0.9)',
    hint:
      'Find one of the four compact cylindrical actuators located at the wheel-corner junctions of the chassis. Each one has an encoder cable running back to the main board for position feedback.',
    explanation:
      'FTC drive motors are DC gearmotors with built-in quadrature encoders. Each motor connects to a numbered port on the Control Hub, letting your code set power from −1.0 to 1.0 and read encoder ticks for odometry. Encoder feedback enables velocity control, position holds, and autonomous navigation.',
    hitGroups: ['motor-fl', 'motor-fr', 'motor-rl', 'motor-rr'],
  },
  {
    id: 'wheel',
    label: 'Mecanum Wheel',
    icon: Circle,
    badgeColor: 'text-orange-400 border-orange-400/40 bg-orange-400/10',
    glow: 'rgba(251,146,60,0.9)',
    hint:
      'Identify one of the four corner wheel assemblies. Each has angled barrel rollers running diagonally across its face — the feature that makes omnidirectional strafing possible without rotating the chassis.',
    explanation:
      'Mecanum wheels have 45° angled passive rollers that redirect force. By independently controlling each motor\'s direction and speed, the robot can translate in any horizontal direction — forward, sideways, or diagonally — without turning. This holonomic drive is nearly universal in competitive FTC.',
    hitGroups: ['wheel-fl', 'wheel-fr', 'wheel-rl', 'wheel-rr'],
  },
  {
    id: 'webcam',
    label: 'Webcam',
    icon: Camera,
    badgeColor: 'text-violet-400 border-violet-400/40 bg-violet-400/10',
    glow: 'rgba(167,139,250,0.9)',
    hint:
      'Find the small rectangular camera housing mounted at the very front of the robot on a short bracket. It faces forward and connects to the Control Hub by a USB cable.',
    explanation:
      'FTC teams use USB webcams with the SDK\'s built-in Vision library (EOCV + AprilTag) for autonomous positioning. The camera detects AprilTag fiducial markers and colored game elements, giving the robot spatial awareness without driver input. Camera placement and calibration significantly affect detection reliability.',
    hitGroups: ['webcam'],
  },
  {
    id: 'color-sensor',
    label: 'Color Sensor',
    icon: Eye,
    badgeColor: 'text-cyan-400 border-cyan-400/40 bg-cyan-400/10',
    glow: 'rgba(0,210,220,0.9)',
    hint:
      'Locate the small optical sensor positioned at the front-bottom edge of the chassis, close to the floor. It reads the reflected color and brightness of whatever surface is directly beneath or in front of it.',
    explanation:
      'The REV Color Sensor v3 measures RGB color values and reflected light intensity via an I2C interface. Teams mount it low and close to the field surface to detect colored game elements, stop on line tape, or discriminate between field regions — all without vision processing overhead.',
    hitGroups: ['color-sensor'],
  },
];

// Map SVG group ID → challenge component ID
const GROUP_TO_COMP: Record<string, string> = {};
COMPONENTS.forEach((c) => c.hitGroups.forEach((g) => (GROUP_TO_COMP[g] = c.id)));

// ─── Animations ───────────────────────────────────────────────────────────────

const slideUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 110, damping: 20 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

// ─── SVG Robot Illustration ───────────────────────────────────────────────────

/**
 * Top-down overhead view of a simplified FTC robot.
 * Recognizable components: REV Control Hub, Battery, 4× Motors, 4× Mecanum Wheels, Webcam, Color Sensor.
 *
 * Coordinate system (viewBox 0 0 300 270):
 *   Front of robot = top of SVG (low y)
 *   Rear of robot  = bottom of SVG (high y)
 */
function RobotSVG({
  hoveredGroup,
  completedIds,
  wrongFlashGroup,
  onGroupEnter,
  onGroupLeave,
  onGroupClick,
}: {
  hoveredGroup: string | null;
  completedIds: Set<string>;
  wrongFlashGroup: string | null;
  onGroupEnter: (g: string) => void;
  onGroupLeave: () => void;
  onGroupClick: (g: string) => void;
}) {
  function compFor(g: string) {
    return COMPONENTS.find((c) => c.id === GROUP_TO_COMP[g]);
  }
  function isHovered(g: string) { return hoveredGroup === g; }
  function isCompleted(g: string) {
    const comp = compFor(g);
    return comp ? completedIds.has(comp.id) : false;
  }
  function isWrong(g: string) { return wrongFlashGroup === g; }

  function groupFill(g: string, defaultFill: string): string {
    if (isWrong(g)) return 'rgba(248,113,113,0.25)';
    const comp = compFor(g);
    const glow = comp?.glow ?? 'rgba(0,255,255,0.9)';
    const alpha = glow.replace(/[\d.]+\)$/, '');
    if (isHovered(g)) return `${alpha}0.18)`;
    if (isCompleted(g)) return `${alpha}0.10)`;
    return defaultFill;
  }
  function groupStroke(g: string, defaultStroke: string): string {
    if (isWrong(g)) return 'rgba(248,113,113,0.95)';
    const comp = compFor(g);
    const glow = comp?.glow ?? 'rgba(0,255,255,0.9)';
    if (isHovered(g)) return glow;
    if (isCompleted(g)) return glow.replace(/[\d.]+\)$/, '0.55)');
    return defaultStroke;
  }
  function strokeWidth(g: string, base = 1): number {
    return isHovered(g) || isWrong(g) ? 1.8 : isCompleted(g) ? 1.2 : base;
  }

  function gProps(g: string) {
    const comp = compFor(g);
    return {
      onMouseEnter: () => onGroupEnter(g),
      onMouseLeave: onGroupLeave,
      onClick: () => onGroupClick(g),
      onKeyDown: (e: React.KeyboardEvent<SVGGElement>) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onGroupClick(g);
        }
      },
      tabIndex: 0,
      role: 'button' as const,
      'aria-label': comp ? `Identify: ${comp.label}` : 'Click to identify this component',
      // Remove native outline — focus ring provided by global :focus-visible CSS
      style: { cursor: 'pointer', outline: 'none' },
    };
  }

  // Draw a mecanum wheel at a given top-left corner
  function MecanumWheel({
    id, x, y, w = 46, h = 70, flip = false,
  }: { id: string; x: number; y: number; w?: number; h?: number; flip?: boolean }) {
    const fill   = groupFill(id, 'rgba(13,13,20,0.95)');
    const stroke = groupStroke(id, 'rgba(44,46,62,0.85)');
    const sw     = strokeWidth(id, 1.2);
    const cx     = x + w / 2;
    const cy     = y + h / 2;
    // diagonal roller lines
    const rollerColor = isHovered(id)
      ? compFor(id)?.glow.replace(/[\d.]+\)$/, '0.35)') ?? 'rgba(255,255,255,0.12)'
      : isCompleted(id) ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.06)';
    const offsets = [-20, -13, -6, 1, 8, 15, 22];
    const dir = flip ? -1 : 1;

    return (
      <g {...gProps(id)}>
        {/* Tyre */}
        <rect x={x} y={y} width={w} height={h} rx={10}
          fill={fill} stroke={stroke} strokeWidth={sw} />
        {/* Roller lines (diagonal) */}
        {offsets.map((o, i) => {
          const x1 = cx + o * dir - 10; const y1 = y + 2;
          const x2 = cx + o * dir + 10; const y2 = y + h - 2;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={rollerColor} strokeWidth="2" strokeLinecap="round" />;
        })}
        {/* Hub ring */}
        <circle cx={cx} cy={cy} r={9}
          fill={isHovered(id) ? compFor(id)?.glow.replace(/[\d.]+\)$/, '0.20)') ?? 'rgba(30,30,45,0.9)' : 'rgba(22,24,36,0.9)'}
          stroke={stroke} strokeWidth={sw * 0.8} />
        {/* Hub centre bolt */}
        <circle cx={cx} cy={cy} r={3}
          fill={isHovered(id) ? compFor(id)?.glow.replace(/[\d.]+\)$/, '0.70)') ?? 'rgba(80,80,110,0.9)' : 'rgba(55,58,80,0.9)'} />
        {/* Completed checkmark */}
        {isCompleted(id) && (
          <motion.path
            d={`M ${cx - 5} ${cy} L ${cx - 1.5} ${cy + 4} L ${cx + 6} ${cy - 5}`}
            stroke={compFor(id)?.glow ?? 'rgba(0,255,255,0.8)'}
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        )}
      </g>
    );
  }

  // Draw a motor block at a given centre position
  function Motor({ id, cx, cy }: { id: string; cx: number; cy: number }) {
    const fill   = groupFill(id, 'rgba(25,27,42,0.95)');
    const stroke = groupStroke(id, 'rgba(58,62,88,0.8)');
    const sw     = strokeWidth(id, 1.2);
    const r = 13;
    return (
      <g {...gProps(id)}>
        {/* Motor body */}
        <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={sw} />
        {/* Inner ring (end-cap detail) */}
        <circle cx={cx} cy={cy} r={r - 4}
          fill="none"
          stroke={isHovered(id) ? compFor(id)?.glow.replace(/[\d.]+\)$/, '0.35)') ?? 'rgba(80,80,110,0.4)' : 'rgba(60,65,90,0.35)'}
          strokeWidth="1" />
        {/* Shaft centre */}
        <circle cx={cx} cy={cy} r={3.5}
          fill={isHovered(id) ? compFor(id)?.glow.replace(/[\d.]+\)$/, '0.65)') ?? 'rgba(70,75,105,0.9)' : 'rgba(50,54,78,0.9)'} />
        {/* Completed checkmark */}
        {isCompleted(id) && (
          <motion.path
            d={`M ${cx - 4.5} ${cy} L ${cx - 1.5} ${cy + 3.5} L ${cx + 5.5} ${cy - 4.5}`}
            stroke={compFor(id)?.glow ?? 'rgba(0,255,255,0.8)'}
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        )}
      </g>
    );
  }

  return (
    <svg
      viewBox="0 0 300 270"
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: 'auto' }}
    >
      <defs>
        {/* Glow filters */}
        <filter id="glow-green"  x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="glow-blue"   x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="glow-amber"  x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="glow-orange" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="glow-violet" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="glow-cyan"   x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="glow-red"    x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>

      {/* ── Background grid ── */}
      <rect x="0" y="0" width="300" height="270" fill="transparent" />
      {Array.from({ length: 16 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 20} y1={0} x2={i * 20} y2={270} stroke="rgba(255,255,255,0.025)" strokeWidth="0.5" />
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={`h${i}`} x1={0} y1={i * 20} x2={300} y2={i * 20} stroke="rgba(255,255,255,0.025)" strokeWidth="0.5" />
      ))}

      {/* ── Chassis frame (non-interactive) ── */}
      {/* Outer extrusion walls */}
      <rect x="80" y="54" width="140" height="184" rx="5"
        fill="rgba(16,18,28,0.97)" stroke="rgba(48,54,80,0.85)" strokeWidth="2.5" />
      {/* Inner frame recess */}
      <rect x="86" y="60" width="128" height="172" rx="3"
        fill="rgba(18,21,32,0.9)" stroke="rgba(40,45,68,0.5)" strokeWidth="1" />

      {/* ── Frame cross-members (structural detail) ── */}
      <line x1="80" y1="138" x2="220" y2="138" stroke="rgba(42,47,70,0.7)" strokeWidth="1.5" />
      {/* Side rail channels */}
      <rect x="80" y="54" width="8" height="184" rx="0" fill="rgba(24,27,42,0.8)" stroke="none" />
      <rect x="212" y="54" width="8" height="184" rx="0" fill="rgba(24,27,42,0.8)" stroke="none" />

      {/* ── WEBCAM ── */}
      <g
        {...gProps('webcam')}
        filter={isHovered('webcam') ? 'url(#glow-violet)' : isWrong('webcam') ? 'url(#glow-red)' : undefined}
      >
        {/* Mount bracket (thin vertical bar from chassis to camera body) */}
        <rect x="142" y="38" width="16" height="16" rx="1"
          fill="rgba(20,20,30,0.9)" stroke="rgba(52,54,75,0.7)" strokeWidth="1" />
        {/* Camera housing */}
        <rect x="120" y="17" width="60" height="22" rx="5"
          fill={groupFill('webcam', 'rgba(14,14,22,0.97)')}
          stroke={groupStroke('webcam', 'rgba(52,54,75,0.75)')}
          strokeWidth={strokeWidth('webcam', 1.2)} />
        {/* Lens barrel (outer ring) */}
        <circle cx="150" cy="28" r="7"
          fill={isHovered('webcam') ? 'rgba(167,139,250,0.25)' : 'rgba(16,16,26,0.95)'}
          stroke={groupStroke('webcam', 'rgba(60,62,85,0.8)')} strokeWidth="1.2" />
        {/* Lens glass */}
        <circle cx="150" cy="28" r="4"
          fill={isHovered('webcam') ? 'rgba(167,139,250,0.50)' : 'rgba(22,24,40,0.95)'}
          stroke={groupStroke('webcam', 'rgba(70,72,100,0.7)')} strokeWidth="0.8" />
        {/* Lens center dot */}
        <circle cx="150" cy="28" r="1.5"
          fill={isHovered('webcam') ? 'rgba(167,139,250,0.90)' : 'rgba(80,84,120,0.8)'} />
        {/* Cable going down to chassis */}
        <line x1="150" y1="39" x2="150" y2="54"
          stroke={isHovered('webcam') ? 'rgba(167,139,250,0.5)' : 'rgba(40,42,62,0.6)'}
          strokeWidth="2" strokeDasharray="2 2" />
        {/* Status LED */}
        <circle cx="168" cy="28" r="2.5"
          fill={isHovered('webcam') ? 'rgba(167,139,250,0.9)' : 'rgba(35,36,54,0.9)'} />
        {/* Completed check */}
        {isCompleted('webcam') && (
          <motion.path
            d="M 144 28 L 148 32 L 158 21"
            stroke={compFor('webcam')?.glow ?? 'rgba(167,139,250,0.8)'}
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        )}
      </g>

      {/* ── COLOR SENSOR ── */}
      <g
        {...gProps('color-sensor')}
        filter={isHovered('color-sensor') ? 'url(#glow-cyan)' : isWrong('color-sensor') ? 'url(#glow-red)' : undefined}
      >
        <rect x="124" y="54" width="52" height="14" rx="3"
          fill={groupFill('color-sensor', 'rgba(10,28,38,0.97)')}
          stroke={groupStroke('color-sensor', 'rgba(30,72,90,0.75)')}
          strokeWidth={strokeWidth('color-sensor', 1.2)} />
        {/* Sensor emitter + receiver dots */}
        <circle cx="142" cy="61" r="3.5"
          fill={isHovered('color-sensor') ? 'rgba(0,210,220,0.55)' : 'rgba(0,80,90,0.7)'}
          stroke={groupStroke('color-sensor', 'rgba(0,100,110,0.5)')} strokeWidth="0.8" />
        <circle cx="158" cy="61" r="3.5"
          fill={isHovered('color-sensor') ? 'rgba(0,210,220,0.35)' : 'rgba(0,60,70,0.7)'}
          stroke={groupStroke('color-sensor', 'rgba(0,80,90,0.5)')} strokeWidth="0.8" />
        {/* Completed check */}
        {isCompleted('color-sensor') && (
          <motion.path
            d="M 130 61 L 134 65 L 143 55"
            stroke={compFor('color-sensor')?.glow ?? 'rgba(0,210,220,0.8)'}
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        )}
      </g>

      {/* ── WHEELS (render behind motors) ── */}
      <MecanumWheel id="wheel-fl" x={32}  y={58}  flip={false} />
      <MecanumWheel id="wheel-fr" x={222} y={58}  flip={true}  />
      <MecanumWheel id="wheel-rl" x={32}  y={158} flip={true}  />
      <MecanumWheel id="wheel-rr" x={222} y={158} flip={false} />

      {/* Axle stubs (connecting chassis to wheels) */}
      {[
        { x1: 80, y1: 93, x2: 78, y2: 93 },
        { x1: 220, y1: 93, x2: 222, y2: 93 },
        { x1: 80, y1: 193, x2: 78, y2: 193 },
        { x1: 220, y1: 193, x2: 222, y2: 193 },
      ].map((l, i) => (
        <line key={i} {...l} stroke="rgba(50,55,80,0.6)" strokeWidth="5" strokeLinecap="round" />
      ))}

      {/* ── MOTORS ── */}
      <Motor id="motor-fl" cx={93}  cy={93}  />
      <Motor id="motor-fr" cx={207} cy={93}  />
      <Motor id="motor-rl" cx={93}  cy={193} />
      <Motor id="motor-rr" cx={207} cy={193} />

      {/* Motor cables (decorative) */}
      {[
        { x1: 93,  y1: 83,  x2: 100, y2: 76 },
        { x1: 207, y1: 83,  x2: 200, y2: 76 },
        { x1: 93,  y1: 183, x2: 100, y2: 190 },
        { x1: 207, y1: 183, x2: 200, y2: 190 },
      ].map((l, i) => (
        <line key={i} {...l} stroke="rgba(38,42,62,0.7)" strokeWidth="2" strokeDasharray="2 2" />
      ))}

      {/* ── REV CONTROL HUB ── */}
      <g
        {...gProps('ctrl-hub')}
        filter={isHovered('ctrl-hub') ? 'url(#glow-green)' : isWrong('ctrl-hub') ? 'url(#glow-red)' : undefined}
      >
        {/* PCB body */}
        <rect x="100" y="76" width="100" height="56" rx="3"
          fill={groupFill('ctrl-hub', 'rgba(18,20,30,0.97)')}
          stroke={groupStroke('ctrl-hub', 'rgba(48,52,75,0.65)')}
          strokeWidth={strokeWidth('ctrl-hub', 1.3)} />

        {/* Port headers — top edge (motor ports) */}
        {[0, 1, 2, 3].map((i) => (
          <rect key={`mp${i}`} x={104 + i * 14} y={76} width={10} height={5} rx={1}
            fill={isHovered('ctrl-hub') ? 'rgba(0,200,80,0.4)' : 'rgba(30,33,50,0.8)'}
            stroke={isHovered('ctrl-hub') ? 'rgba(0,200,80,0.6)' : 'rgba(48,52,75,0.5)'}
            strokeWidth="0.5" />
        ))}
        {/* Port headers — right edge (servo ports) */}
        {[0, 1, 2, 3].map((i) => (
          <rect key={`sp${i}`} x={196} y={80 + i * 10} width={4} height={7} rx={1}
            fill={isHovered('ctrl-hub') ? 'rgba(0,200,80,0.4)' : 'rgba(30,33,50,0.8)'}
            stroke={isHovered('ctrl-hub') ? 'rgba(0,200,80,0.6)' : 'rgba(48,52,75,0.5)'}
            strokeWidth="0.5" />
        ))}

        {/* USB-C port (bottom edge) */}
        <rect x="130" y="128" width="18" height="4" rx="1"
          fill={isHovered('ctrl-hub') ? 'rgba(0,200,80,0.35)' : 'rgba(25,28,42,0.8)'}
          stroke={isHovered('ctrl-hub') ? 'rgba(0,200,80,0.55)' : 'rgba(42,46,68,0.5)'}
          strokeWidth="0.5" />

        {/* Android processor chip */}
        <rect x="118" y="90" width="28" height="28" rx="2"
          fill={isHovered('ctrl-hub') ? 'rgba(0,130,55,0.35)' : 'rgba(15,17,28,0.85)'}
          stroke={isHovered('ctrl-hub') ? 'rgba(0,200,80,0.5)' : 'rgba(38,42,62,0.5)'}
          strokeWidth="0.8" />
        {/* Chip label */}
        <text x="132" y="107" textAnchor="middle"
          fill={isHovered('ctrl-hub') ? 'rgba(0,200,80,0.85)' : 'rgba(70,75,110,0.6)'}
          fontSize="5.5" fontFamily="ui-monospace,monospace" fontWeight="700" letterSpacing="0.05em">
          REV
        </text>

        {/* Status LEDs row */}
        {[0, 1, 2].map((i) => (
          <circle key={`led${i}`} cx={160 + i * 8} cy={90} r={2.5}
            fill={isHovered('ctrl-hub') ? `rgba(0,${160 + i * 20},${50 + i * 10},0.9)` : 'rgba(28,31,48,0.8)'} />
        ))}

        {/* IMU label */}
        <rect x="155" y="104" width="30" height="14" rx="2"
          fill={isHovered('ctrl-hub') ? 'rgba(0,100,42,0.30)' : 'rgba(20,22,35,0.7)'}
          stroke={isHovered('ctrl-hub') ? 'rgba(0,160,65,0.4)' : 'rgba(40,44,65,0.4)'}
          strokeWidth="0.6" />
        <text x="170" y="113" textAnchor="middle"
          fill={isHovered('ctrl-hub') ? 'rgba(0,180,72,0.80)' : 'rgba(60,65,95,0.55)'}
          fontSize="4.5" fontFamily="ui-monospace,monospace" letterSpacing="0.04em">
          IMU
        </text>

        {/* Completed checkmark */}
        {isCompleted('ctrl-hub') && (
          <motion.path
            d="M 130 99 L 136 107 L 156 87"
            stroke={compFor('ctrl-hub')?.glow ?? 'rgba(0,200,80,0.8)'}
            strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        )}
      </g>

      {/* ── BATTERY PACK ── */}
      <g
        {...gProps('battery')}
        filter={isHovered('battery') ? 'url(#glow-blue)' : isWrong('battery') ? 'url(#glow-red)' : undefined}
      >
        {/* Battery casing */}
        <rect x="100" y="144" width="100" height="54" rx="3"
          fill={groupFill('battery', 'rgba(18,20,30,0.97)')}
          stroke={groupStroke('battery', 'rgba(48,52,75,0.65)')}
          strokeWidth={strokeWidth('battery', 1.3)} />

        {/* Cell bars (visual representation of cells) */}
        {[0, 1, 2, 3].map((i) => (
          <rect key={`cell${i}`} x={105 + i * 22} y={150} width={16} height={34} rx={2}
            fill={isHovered('battery') ? 'rgba(56,130,246,0.20)' : 'rgba(28,31,48,0.8)'}
            stroke={isHovered('battery') ? 'rgba(56,130,246,0.45)' : 'rgba(48,52,75,0.45)'}
            strokeWidth="0.7" />
        ))}

        {/* Connector block (top edge) */}
        <rect x="126" y="140" width="48" height="8" rx="2"
          fill={isHovered('battery') ? 'rgba(56,130,246,0.25)' : 'rgba(22,25,38,0.9)'}
          stroke={isHovered('battery') ? 'rgba(56,130,246,0.55)' : 'rgba(45,50,72,0.55)'}
          strokeWidth="0.8" />
        {/* Connector pins */}
        <rect x="136" y="138" width="6" height="4" rx="1"
          fill={isHovered('battery') ? 'rgba(56,130,246,0.45)' : 'rgba(25,28,44,0.9)'}
          stroke={isHovered('battery') ? 'rgba(56,130,246,0.7)' : 'rgba(45,50,72,0.55)'} strokeWidth="0.6" />
        <rect x="158" y="138" width="6" height="4" rx="1"
          fill={isHovered('battery') ? 'rgba(56,130,246,0.45)' : 'rgba(25,28,44,0.9)'}
          stroke={isHovered('battery') ? 'rgba(56,130,246,0.7)' : 'rgba(45,50,72,0.55)'} strokeWidth="0.6" />

        {/* 12V label */}
        <text x="150" y="175" textAnchor="middle"
          fill={isHovered('battery') ? 'rgba(56,130,246,0.90)' : 'rgba(65,70,100,0.60)'}
          fontSize="9" fontFamily="ui-monospace,monospace" fontWeight="800" letterSpacing="0.04em">
          12V
        </text>

        {/* Completed checkmark */}
        {isCompleted('battery') && (
          <motion.path
            d="M 132 166 L 140 175 L 162 155"
            stroke={compFor('battery')?.glow ?? 'rgba(56,130,246,0.8)'}
            strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        )}
      </g>

      {/* ── Wiring details (decorative, non-interactive) ── */}
      {/* Hub to battery power cable */}
      <path d="M 150 132 Q 150 138 150 143"
        stroke="rgba(36,42,65,0.6)" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Hub USB cable to webcam */}
      <path d="M 145 76 Q 145 65 148 54"
        stroke="rgba(36,42,65,0.5)" strokeWidth="2" fill="none" strokeDasharray="2 2" />
      {/* Sensor I2C cable */}
      <path d="M 140 76 Q 137 68 140 68"
        stroke="rgba(30,55,62,0.5)" strokeWidth="1.5" fill="none" strokeDasharray="2 2" />

      {/* ── Hover label tooltip ── */}
      <AnimatePresence>
        {hoveredGroup && (
          <motion.g
            key={hoveredGroup}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {(() => {
              const comp = compFor(hoveredGroup);
              if (!comp) return null;
              const label = comp.label;
              const tw = label.length * 6 + 16;
              // Position below the SVG top strip
              return (
                <>
                  <rect x={150 - tw / 2} y={250} width={tw} height={14} rx="2"
                    fill={comp.glow.replace(/[\d.]+\)$/, '0.15)')}
                    stroke={comp.glow.replace(/[\d.]+\)$/, '0.5)')} strokeWidth="0.7" />
                  <text x={150} y={260} textAnchor="middle"
                    fill={comp.glow}
                    fontSize="6.5" fontFamily="ui-monospace,monospace" fontWeight="600" letterSpacing="0.07em">
                    {label.toUpperCase()}
                  </text>
                </>
              );
            })()}
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  );
}

// ─── Objectives Panel ─────────────────────────────────────────────────────────

function ObjectivesPanel({
  currentIndex,
  completedIds,
}: {
  currentIndex: number;
  completedIds: Set<string>;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em] mb-1">
        Mission Objectives
      </p>
      {COMPONENTS.map((comp, i) => {
        const done    = completedIds.has(comp.id);
        const active  = i === currentIndex && !done;
        const locked  = i > currentIndex && !done;
        const Icon    = comp.icon;

        return (
          <div
            key={comp.id}
            className={`relative rounded-sm border px-3 py-2.5 flex items-center gap-2.5 transition-colors duration-300 overflow-hidden ${
              active  ? 'border-primary/35 bg-primary/5'
            : done   ? 'border-border/25 bg-card/20'
            : 'border-border/15 bg-card/5 opacity-35'
            }`}
          >
            {active && (
              <motion.div
                className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary"
                style={{ boxShadow: '0 0 6px rgba(0,255,255,0.6)' }}
                layoutId="objAccent"
              />
            )}

            {/* Status */}
            <div className="shrink-0 w-4 flex items-center justify-center">
              {done ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                </motion.div>
              ) : active ? (
                <motion.div
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.3, repeat: Infinity }}
                >
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </motion.div>
              ) : (
                <Lock className="h-3 w-3 text-muted-foreground/25" />
              )}
            </div>

            {/* Badge */}
            <span className={`inline-flex items-center justify-center rounded-sm border w-5 h-5 shrink-0 transition-colors ${
              done || active ? comp.badgeColor : 'text-muted-foreground/20 border-border/15 bg-transparent'
            }`}>
              <Icon className="h-2.5 w-2.5" />
            </span>

            {/* Label */}
            <span className={`font-mono text-sm uppercase tracking-wider transition-colors ${
              done ? 'text-muted-foreground/40 line-through' : active ? 'text-foreground' : 'text-muted-foreground/20'
            }`}>
              {comp.label}
            </span>

            {/* Step index */}
            <span className="ml-auto font-mono text-[9px] text-muted-foreground/25 shrink-0 tabular-nums">
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Mission Check Quiz ───────────────────────────────────────────────────────

function MissionCheckQuiz({ questions, onFinish }: { questions: QuizQuestion[]; onFinish: (answers: number[]) => void }) {
  const [qIndex, setQIndex]     = useState(0);
  const [answers, setAnswers]   = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  const q       = questions[qIndex];
  const isLast  = qIndex === questions.length - 1;
  const correct = answered && selected === q.correctIndex;

  function handleSelect(i: number) {
    if (answered) return;
    const next = [...answers];
    next[qIndex] = i;
    setAnswers(next);
    setSelected(i);
    setAnswered(true);
  }

  function handleNext() {
    if (isLast) { onFinish(answers as number[]); return; }
    setQIndex((qi) => qi + 1);
    setSelected(null);
    setAnswered(false);
  }

  return (
    <motion.div
      key={qIndex}
      variants={slideUp} initial="hidden" animate="show" exit="exit"
      className="flex flex-col gap-5 w-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em] mb-0.5">
            Mission Check // MSN-001
          </p>
          <h2 className="font-mono text-xl font-bold uppercase tracking-wider">Knowledge Check</h2>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-muted-foreground/60 uppercase tracking-wider tabular-nums">
            {qIndex + 1}/{questions.length}
          </span>
          <div className="flex gap-1">
            {questions.map((_, i) => (
              <div key={i} className={`h-1.5 w-5 rounded-[2px] transition-all duration-500 ${
                i < qIndex
                  ? 'bg-primary shadow-[0_0_6px_rgba(0,255,255,0.5)]'
                  : i === qIndex
                  ? 'bg-primary/60'
                  : 'bg-primary/10 border border-primary/15'
              }`} />
            ))}
          </div>
        </div>
      </div>

      {/* Question card */}
      <Card className="rounded-sm border-border/40 bg-card/50">
        <div className="px-5 py-6 flex flex-col gap-5">
          <div>
            <p className="font-mono text-[9px] text-primary/70 uppercase tracking-[0.28em] mb-2">
              Question {qIndex + 1} of {questions.length}
            </p>
            <p className="font-mono text-xl font-semibold text-foreground leading-snug">{q.question}</p>
          </div>

          {/* Choices */}
          <div className="flex flex-col gap-2">
            {q.choices.map((choice, i) => {
              const isSel     = selected === i;
              const isCorr    = i === q.correctIndex;
              type ChoiceState = 'default' | 'correct' | 'wrong' | 'reveal';
              let state: ChoiceState = 'default';
              if (answered) {
                if (isSel && correct)   state = 'correct';
                else if (isSel)         state = 'wrong';
                else if (isCorr)        state = 'reveal';
              }

              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  disabled={answered}
                  className={`w-full text-left rounded-sm border px-4 py-3 flex items-center gap-3 transition-all duration-200 font-mono text-lg ${
                    state === 'correct' ? 'border-emerald-400/60 bg-emerald-400/10 text-emerald-300'
                    : state === 'wrong'  ? 'border-red-400/60 bg-red-400/10 text-red-300'
                    : state === 'reveal' ? 'border-emerald-400/40 bg-emerald-400/5 text-emerald-400/80'
                    : answered           ? 'border-border/15 bg-card/10 text-muted-foreground/30 cursor-default'
                    : 'border-border/30 bg-card/20 text-muted-foreground/80 hover:border-primary/40 hover:bg-primary/5 hover:text-foreground cursor-pointer'
                  }`}
                >
                  <span className={`shrink-0 w-5 h-5 rounded-sm border flex items-center justify-center text-[10px] font-bold ${
                    state === 'correct' ? 'border-emerald-400/60 bg-emerald-400/20 text-emerald-400'
                    : state === 'wrong'  ? 'border-red-400/60 bg-red-400/20 text-red-400'
                    : state === 'reveal' ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-400'
                    : 'border-border/40 bg-card/30 text-muted-foreground/40'
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {choice}
                  {state === 'correct' && <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-400 shrink-0" />}
                  {state === 'wrong'   && <X            className="ml-auto h-4 w-4 text-red-400 shrink-0" />}
                  {state === 'reveal'  && <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-400/70 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          <AnimatePresence>
            {answered && (
              <motion.div
                variants={slideUp} initial="hidden" animate="show" exit="exit"
                className={`rounded-sm border px-4 py-3 flex items-start gap-3 ${
                  correct ? 'border-emerald-400/30 bg-emerald-400/5' : 'border-red-400/30 bg-red-400/5'
                }`}
              >
                {correct
                  ? <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  : <X            className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />}
                <div className="flex flex-col gap-1">
                  <p className={`font-mono text-xs font-semibold uppercase tracking-wider ${correct ? 'text-emerald-400' : 'text-red-400'}`}>
                    {correct ? '✓ Correct!' : `✗ Incorrect — Correct answer: ${q.choices[q.correctIndex]}`}
                  </p>
                  <p className="text-sm text-muted-foreground/80 leading-relaxed">{q.explanation}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Next button */}
          <AnimatePresence>
            {answered && (
              <motion.div
                variants={slideUp} initial="hidden" animate="show" exit="exit"
                className="flex justify-end pt-1"
              >
                <Button
                  size="sm" onClick={handleNext}
                  className="h-9 px-6 font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_18px_rgba(0,255,255,0.35)] transition-all duration-300 group"
                >
                  {isLast ? 'See Results' : 'Next Question'}
                  <ArrowRight className="ml-2 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>
    </motion.div>
  );
}

// ─── Quiz Results ─────────────────────────────────────────────────────────────

function QuizResults({ questions, answers, onReview }: { questions: QuizQuestion[]; answers: number[]; onReview: () => void }) {
  const score    = answers.filter((a, i) => a === questions[i].correctIndex).length;
  const total    = questions.length;
  const lowScore = score <= 3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      className="flex flex-col gap-5 w-full"
    >
      <div>
        <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em] mb-0.5">
          Mission Check // MSN-001
        </p>
        <h2 className="font-mono text-xl font-bold uppercase tracking-wider">Mission Complete</h2>
      </div>

      <Card className="relative rounded-sm border-primary/30 bg-card/60 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary shadow-[0_0_12px_rgba(0,255,255,0.6)]" />
        <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-primary/60" />
        <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-primary/60" />
        <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-primary/60" />
        <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-primary/60" />

        <div className="px-6 py-8 flex flex-col gap-6">
          {/* Score */}
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="text-4xl select-none" role="img" aria-label="trophy">🏆</span>
            <div>
              <p className="font-mono text-[10px] text-primary uppercase tracking-[0.35em] mb-1">&gt;_ All Systems Identified</p>
              <p className="font-mono text-3xl font-bold text-foreground tracking-wider">
                {score}<span className="text-muted-foreground/40">/{total}</span>
              </p>
              <p className="font-mono text-xs text-muted-foreground/50 uppercase tracking-wider mt-1">Quiz Score</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-border/40" />
            <span className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">Rewards</span>
            <span className="h-px flex-1 bg-border/40" />
          </div>

          {/* Rewards */}
          <motion.div
            className="flex flex-col gap-3"
            initial="hidden" animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
          >
            {([
              { icon: Zap,   color: 'primary', label: 'XP Earned',       value: '+100 XP'        },
              { icon: Award, color: 'amber',   label: 'Badge Earned',     value: 'Robot Explorer' },
              { icon: Lock,  color: 'green',   label: 'Mission Unlocked', value: 'Mission 2'      },
            ] as const).map(({ icon: Icon, color, label, value }) => (
              <motion.div
                key={label}
                variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 120 } } }}
                className={`flex items-center gap-3 rounded-sm border px-4 py-3 ${
                  color === 'primary' ? 'border-primary/20 bg-primary/5'
                  : color === 'amber'  ? 'border-amber-400/20 bg-amber-400/5'
                  : 'border-emerald-400/20 bg-emerald-400/5'
                }`}
              >
                <div className={`h-8 w-8 rounded-sm border flex items-center justify-center shrink-0 ${
                  color === 'primary' ? 'border-primary/30 bg-primary/10'
                  : color === 'amber'  ? 'border-amber-400/30 bg-amber-400/10'
                  : 'border-emerald-400/30 bg-emerald-400/10'
                }`}>
                  <Icon className={`h-4 w-4 ${
                    color === 'primary' ? 'text-primary' : color === 'amber' ? 'text-amber-400' : 'text-emerald-400'
                  }`} />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
                  <p className={`font-mono font-bold ${
                    color === 'primary' ? 'text-lg text-primary' : color === 'amber' ? 'text-sm text-amber-400' : 'text-sm text-emerald-400'
                  }`}>{value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Low-score encouragement */}
          {lowScore && (
            <motion.div
              initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="rounded-sm border border-amber-400/25 bg-amber-400/5 px-4 py-3 flex items-start gap-3"
            >
              <HelpCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground/80 leading-relaxed">
                <span className="text-amber-400 font-semibold font-mono text-xs uppercase tracking-wider">Great effort! </span>
                Review the explanations below before moving on. Understanding these robot components will help you in future missions.
              </p>
            </motion.div>
          )}

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, type: 'spring', stiffness: 120 }}
            className="flex flex-col gap-3 pt-1"
          >
            {lowScore && (
              <Button
                size="lg" variant="outline" onClick={onReview}
                className="w-full h-11 font-mono uppercase tracking-widest text-sm rounded-sm border-amber-400/40 text-amber-400 hover:bg-amber-400/10 transition-all duration-300"
              >
                <BookOpen className="mr-2 h-4 w-4" />
                Review Answers
              </Button>
            )}
            <Link href="/mission-control">
              <Button size="lg" className="w-full h-11 font-mono uppercase tracking-widest text-sm rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_24px_rgba(0,255,255,0.4)] transition-all duration-300 group">
                <ChevronLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                Return to Mission Control
              </Button>
            </Link>
            {!lowScore && (
              <button
                onClick={onReview}
                className="w-full h-9 font-mono text-[11px] uppercase tracking-widest text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors"
              >
                Review Answers
              </button>
            )}
          </motion.div>
        </div>
      </Card>
    </motion.div>
  );
}

// ─── Review Answers ───────────────────────────────────────────────────────────

function ReviewAnswers({ questions, answers, onRetake }: { questions: QuizQuestion[]; answers: number[]; onRetake: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 110, damping: 20 }}
      className="flex flex-col gap-5 w-full"
    >
      <div>
        <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em] mb-0.5">
          Mission Check // MSN-001
        </p>
        <h2 className="font-mono text-xl font-bold uppercase tracking-wider">Answer Review</h2>
      </div>

      <div className="flex flex-col gap-4">
        {questions.map((q, qi) => {
          const studentAnswer = answers[qi];
          const wasCorrect    = studentAnswer === q.correctIndex;

          return (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: qi * 0.07, type: 'spring', stiffness: 120 }}
            >
              <Card className={`relative rounded-sm overflow-hidden border ${
                wasCorrect ? 'border-emerald-400/25 bg-card/40' : 'border-red-400/25 bg-card/40'
              }`}>
                <div
                  className={`absolute left-0 top-0 bottom-0 w-0.5 ${wasCorrect ? 'bg-emerald-400' : 'bg-red-400'}`}
                  style={{ boxShadow: wasCorrect ? '0 0 6px rgba(52,211,153,0.5)' : '0 0 6px rgba(248,113,113,0.5)' }}
                />
                <div className="px-5 py-4 flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    {wasCorrect
                      ? <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      : <X            className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />}
                    <div className="flex-1">
                      <p className="font-mono text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-1">
                        Question {qi + 1}
                      </p>
                      <p className="font-mono text-sm font-semibold text-foreground leading-snug">{q.question}</p>
                    </div>
                  </div>

                  {/* Choices */}
                  <div className="flex flex-col gap-1.5 pl-7">
                    {q.choices.map((choice, ci) => {
                      const isStudent  = ci === studentAnswer;
                      const isCorrectC = ci === q.correctIndex;
                      return (
                        <div
                          key={ci}
                          className={`rounded-sm border px-3 py-2 flex items-center gap-2 font-mono text-xs ${
                            isCorrectC
                              ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300'
                              : isStudent
                              ? 'border-red-400/50 bg-red-400/10 text-red-300'
                              : 'border-border/15 bg-transparent text-muted-foreground/30'
                          }`}
                        >
                          <span className={`w-4 h-4 rounded-sm border flex items-center justify-center text-[9px] shrink-0 ${
                            isCorrectC ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-400'
                            : isStudent ? 'border-red-400/50 bg-red-400/15 text-red-400'
                            : 'border-border/30 text-muted-foreground/25'
                          }`}>
                            {String.fromCharCode(65 + ci)}
                          </span>
                          {choice}
                          {isCorrectC && <CheckCircle2 className="ml-auto h-3 w-3 text-emerald-400 shrink-0" />}
                          {isStudent && !isCorrectC && <X className="ml-auto h-3 w-3 text-red-400 shrink-0" />}
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation */}
                  <div className="pl-7 pt-1 border-t border-border/20">
                    <p className="font-mono text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-1">Explanation</p>
                    <p className="text-xs text-muted-foreground/70 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-3 pt-1">
        <Button
          size="lg" variant="outline" onClick={onRetake}
          className="w-full h-11 font-mono uppercase tracking-widest text-sm rounded-sm border-primary/30 text-primary hover:bg-primary/10 transition-all duration-300"
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Retake Quiz
        </Button>
        <Link href="/mission-control">
          <Button size="lg" className="w-full h-11 font-mono uppercase tracking-widest text-sm rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_24px_rgba(0,255,255,0.4)] transition-all duration-300 group">
            <ChevronLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Return to Mission Control
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

// ─── FTC Illustration chip IDs ────────────────────────────────────────────────
// Maps each R1 component ID to its ftcComponents catalogue entry (where one exists).

const FTC_CHIP_ID: Record<string, string> = {
  battery:        'battery',
  motor:          'dc-motor',
  wheel:          'mecanum-wheel',
  'color-sensor': 'color-sensor',
};

// ─── Main Component ───────────────────────────────────────────────────────────

export function ComponentIdentificationChallenge() {
  const [shuffledQ, setShuffledQ]           = useState(() => shuffleQuestions(QUIZ_QUESTIONS));
  const [screen, setScreen]                 = useState<AppScreen>('challenge');
  const [quizAnswers, setQuizAnswers]       = useState<number[] | null>(null);
  const [currentIndex, setCurrentIndex]     = useState(0);
  const [completedIds, setCompletedIds]     = useState<Set<string>>(new Set());
  const [phase, setPhase]                   = useState<Phase>('seeking');
  const [hoveredGroup, setHoveredGroup]     = useState<string | null>(null);
  const [wrongFlash, setWrongFlash]         = useState<string | null>(null);
  const { completeMission } = useProgress();

  const activeComp  = COMPONENTS[currentIndex];
  const isLast      = currentIndex === COMPONENTS.length - 1;
  const completedN  = completedIds.size;

  function handleGroupClick(groupId: string) {
    if (phase !== 'seeking') return;
    const clickedCompId = GROUP_TO_COMP[groupId];
    if (clickedCompId === activeComp.id) {
      setCompletedIds((prev) => new Set([...prev, activeComp.id]));
      setPhase('explaining');
      setHoveredGroup(null);
    } else {
      setWrongFlash(groupId);
      setTimeout(() => setWrongFlash(null), 600);
    }
  }

  function handleNext() {
    if (isLast) {
      setScreen('quiz');
      return;
    }
    setCurrentIndex((i) => i + 1);
    setPhase('seeking');
  }

  function handleQuizFinish(answers: number[]) {
    setQuizAnswers(answers);
    setScreen('results');
    completeMission('MSN-001', 100);
  }

  // ── Screen routing ──────────────────────────────────────────────────────────
  if (screen === 'quiz') {
    return (
      <AnimatePresence mode="wait">
        <MissionCheckQuiz key="quiz" questions={shuffledQ} onFinish={handleQuizFinish} />
      </AnimatePresence>
    );
  }
  if (screen === 'results' && quizAnswers) {
    return (
      <AnimatePresence mode="wait">
        <QuizResults
          key="results"
          questions={shuffledQ}
          answers={quizAnswers}
          onReview={() => setScreen('review')}
        />
      </AnimatePresence>
    );
  }
  if (screen === 'review' && quizAnswers) {
    return (
      <AnimatePresence mode="wait">
        <ReviewAnswers
          key="review"
          questions={shuffledQ}
          answers={quizAnswers}
          onRetake={() => { setShuffledQ(shuffleQuestions(QUIZ_QUESTIONS)); setScreen('quiz'); }}
        />
      </AnimatePresence>
    );
  }

  return (
    <div className="flex flex-col gap-3 w-full">

      {/* ── Header ── */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em] mb-0.5">
            Training Simulator // MSN-001
          </p>
          <h2 className="font-mono text-lg font-bold uppercase tracking-wider">
            Component Identification
          </h2>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-muted-foreground/60 uppercase tracking-wider tabular-nums">
            {completedN}/{COMPONENTS.length}
          </span>
          <div className="flex gap-1">
            {COMPONENTS.map((_, i) => (
              <div key={i} className={`h-1.5 w-5 rounded-[2px] transition-all duration-500 ${
                i < completedN
                  ? 'bg-primary shadow-[0_0_6px_rgba(0,255,255,0.5)]'
                  : 'bg-primary/10 border border-primary/15'
              }`} />
            ))}
          </div>
        </div>
      </div>

      {/* ── Two-column layout: robot left, controls right ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 items-start">

        {/* Left: robot illustration */}
        <div className="relative w-full aspect-[4/3] rounded-sm border border-border/40 bg-[rgba(12,14,22,0.95)] overflow-hidden">
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-primary/25 z-10" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-primary/25 z-10" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-primary/25 z-10" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-primary/25 z-10" />

          {/* Label */}
          <div className="absolute top-3 left-4 font-mono text-[9px] text-muted-foreground/35 uppercase tracking-[0.25em] z-10 select-none">
            FTC Robot // Top View
          </div>
          {/* Direction indicators */}
          <div className="absolute top-3 right-4 font-mono text-[8px] text-muted-foreground/25 uppercase tracking-widest z-10 select-none">
            ▲ Front
          </div>

          {/* Explaining-phase dim overlay */}
          <AnimatePresence>
            {phase === 'explaining' && (
              <motion.div
                className="absolute inset-0 bg-background/50 z-20 pointer-events-none"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </AnimatePresence>

          <RobotSVG
            hoveredGroup={hoveredGroup}
            completedIds={completedIds}
            wrongFlashGroup={wrongFlash}
            onGroupEnter={(g) => { if (phase === 'seeking') setHoveredGroup(g); }}
            onGroupLeave={() => setHoveredGroup(null)}
            onGroupClick={handleGroupClick}
          />
        </div>

        {/* Right: hint + objectives OR explanation (always in the side panel) */}
        <div className="flex flex-col gap-3">
          <AnimatePresence mode="wait">
            {phase === 'seeking' ? (
              <motion.div
                key="seeking-panel"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col gap-3"
              >
                {/* Hint bar */}
                <div className="flex items-start gap-2.5 rounded-sm border border-border/30 bg-card/20 px-3 py-3">
                  <HelpCircle className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.25em] mb-1">
                      Find — {String(currentIndex + 1).padStart(2, '0')} of {COMPONENTS.length}
                    </p>
                    <p className="text-base text-muted-foreground/80 leading-relaxed">
                      {activeComp.hint}
                    </p>
                    <p className="font-mono text-[9px] text-muted-foreground/35 uppercase tracking-widest mt-1.5">
                      Hover to inspect · Click to identify
                    </p>
                  </div>
                </div>

                {/* Objectives */}
                <ObjectivesPanel currentIndex={currentIndex} completedIds={completedIds} />
              </motion.div>
            ) : (
              <motion.div
                key={`${activeComp.id}-exp`}
                variants={slideUp}
                initial="hidden"
                animate="show"
                exit="exit"
              >
                {/* Confirmed bar */}
                <div className="flex items-center gap-2 rounded-sm border border-primary/20 bg-primary/5 px-3 py-2 mb-3">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  <p className="font-mono text-base text-primary font-semibold">
                    ✓ {activeComp.label} identified
                  </p>
                </div>

                {/* Explanation card */}
                <Card className="relative rounded-sm border-border/40 bg-card/50 overflow-hidden">
                  <div
                    className="absolute left-0 top-0 bottom-0 w-0.5"
                    style={{ background: activeComp.glow, boxShadow: `0 0 8px ${activeComp.glow.replace(/[\d.]+\)$/, '0.4)')}` }}
                  />
                  <div className="px-4 py-4 flex flex-col gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`shrink-0 inline-flex items-center justify-center rounded-sm border w-8 h-8 ${activeComp.badgeColor}`}>
                        <activeComp.icon className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.28em]" style={{ color: activeComp.glow }}>
                          Component Briefing
                        </p>
                        <p className="font-mono text-base font-bold uppercase tracking-wider text-foreground">
                          {activeComp.label}
                        </p>
                      </div>
                    </div>
                    <p className="text-base text-muted-foreground leading-relaxed border-t border-border/25 pt-3">
                      {activeComp.explanation}
                    </p>
                    {FTC_CHIP_ID[activeComp.id] && (
                      <div className="flex flex-wrap gap-1.5">
                        <FTCInlineIllustration name={FTC_CHIP_ID[activeComp.id]} label={activeComp.label} size={24} />
                      </div>
                    )}
                    <div className="flex justify-end pt-1">
                      <Button
                        size="sm"
                        className="h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_18px_rgba(0,255,255,0.35)] transition-all duration-300 group"
                        onClick={handleNext}
                      >
                        {isLast ? 'Begin Mission Check' : 'Next Component'}
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* Compact objectives strip */}
                <div className="mt-3">
                  <ObjectivesPanel currentIndex={currentIndex} completedIds={completedIds} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
}
