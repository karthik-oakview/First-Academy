import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { useProgress } from '@/hooks/useProgress';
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
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type Phase = 'seeking' | 'explaining';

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
    return {
      onMouseEnter: () => onGroupEnter(g),
      onMouseLeave: onGroupLeave,
      onClick: () => onGroupClick(g),
      style: { cursor: 'pointer' },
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
            <span className={`font-mono text-[11px] uppercase tracking-wider transition-colors ${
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

// ─── Main Component ───────────────────────────────────────────────────────────

export function ComponentIdentificationChallenge() {
  const [currentIndex, setCurrentIndex]     = useState(0);
  const [completedIds, setCompletedIds]     = useState<Set<string>>(new Set());
  const [phase, setPhase]                   = useState<Phase>('seeking');
  const [hoveredGroup, setHoveredGroup]     = useState<string | null>(null);
  const [wrongFlash, setWrongFlash]         = useState<string | null>(null);
  const { completeMission } = useProgress();

  const activeComp  = COMPONENTS[currentIndex];
  const isLast      = currentIndex === COMPONENTS.length - 1;
  const allDone     = completedIds.size === COMPONENTS.length;
  const completedN  = completedIds.size;

  useEffect(() => {
    if (allDone) completeMission('MSN-001', 100);
  }, [allDone]); // eslint-disable-line react-hooks/exhaustive-deps

  function handleGroupClick(groupId: string) {
    if (phase !== 'seeking') return;
    const clickedCompId = GROUP_TO_COMP[groupId];
    if (clickedCompId === activeComp.id) {
      // ✓ Correct
      setCompletedIds((prev) => new Set([...prev, activeComp.id]));
      setPhase('explaining');
      setHoveredGroup(null);
    } else {
      // ✗ Wrong — brief flash, do nothing else
      setWrongFlash(groupId);
      setTimeout(() => setWrongFlash(null), 600);
    }
  }

  function handleNext() {
    if (isLast) return; // allDone overlay takes over
    setCurrentIndex((i) => i + 1);
    setPhase('seeking');
  }

  return (
    <div className="flex flex-col gap-5 w-full">

      {/* ── Header ── */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em] mb-0.5">
            Training Simulator // MSN-001
          </p>
          <h2 className="font-mono text-xl font-bold uppercase tracking-wider">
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

      {/* ── Hint / Confirmed bar ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeComp.id}-${phase}`}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.2 }}
          className={`flex items-start gap-3 rounded-sm border px-4 py-3 ${
            phase === 'seeking'
              ? 'border-border/30 bg-card/20'
              : 'border-primary/20 bg-primary/5'
          }`}
        >
          {phase === 'seeking' ? (
            <>
              <HelpCircle className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0 mt-0.5" />
              <div>
                <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.25em] mb-1.5">
                  Identify — {String(currentIndex + 1).padStart(2, '0')} of {COMPONENTS.length}
                </p>
                <p className="text-sm text-muted-foreground/80 leading-relaxed">
                  {activeComp.hint}
                </p>
                <p className="font-mono text-[9px] text-muted-foreground/35 uppercase tracking-widest mt-2">
                  Hover to inspect · Click to identify
                </p>
              </div>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
              <p className="font-mono text-xs text-muted-foreground/70 leading-relaxed">
                <span className="text-primary font-semibold">✓ {activeComp.label} identified</span>
                {' '}— read the component briefing below before advancing.
              </p>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ── Two-column layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5">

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

        {/* Right: objectives */}
        <ObjectivesPanel currentIndex={currentIndex} completedIds={completedIds} />
      </div>

      {/* ── Explanation panel ── */}
      <AnimatePresence mode="wait">
        {phase === 'explaining' && (
          <motion.div
            key={`${activeComp.id}-exp`}
            variants={slideUp}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <Card className="relative rounded-sm border-border/40 bg-card/50 overflow-hidden">
              <div
                className="absolute left-0 top-0 bottom-0 w-0.5"
                style={{ background: activeComp.glow, boxShadow: `0 0 8px ${activeComp.glow.replace(/[\d.]+\)$/, '0.4)')}` }}
              />
              <div className="px-5 py-5 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className={`shrink-0 inline-flex items-center justify-center rounded-sm border w-9 h-9 ${activeComp.badgeColor}`}>
                    <activeComp.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.28em]" style={{ color: activeComp.glow }}>
                      Component Briefing
                    </p>
                    <p className="font-mono text-sm font-bold uppercase tracking-wider text-foreground">
                      {activeComp.label}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed border-t border-border/25 pt-4">
                  {activeComp.explanation}
                </p>
                <div className="flex justify-end pt-1">
                  <Button
                    size="sm"
                    className="h-9 px-6 font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_18px_rgba(0,255,255,0.35)] transition-all duration-300 group"
                    onClick={handleNext}
                  >
                    {isLast ? 'Complete Mission' : 'Next Component'}
                    <ArrowRight className="ml-2 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mission Complete overlay ── */}
      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
            <div className="absolute h-[400px] w-[400px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.1 }}
              className="relative w-full max-w-md mx-4"
            >
              <Card className="relative overflow-hidden rounded-sm border-primary/30 bg-card/80">
                <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-primary/60" />
                <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-primary/60" />
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-primary/60" />
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-primary/60" />
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary shadow-[0_0_12px_rgba(0,255,255,0.6)]" />
                <div className="px-8 py-10 flex flex-col items-center text-center gap-6">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.25 }}
                    className="flex flex-col items-center gap-3"
                  >
                    <span className="text-5xl select-none" role="img" aria-label="trophy">🏆</span>
                    <div>
                      <p className="font-mono text-[10px] text-primary uppercase tracking-[0.35em] mb-1">&gt;_ All Systems Identified</p>
                      <h2 className="font-mono text-3xl font-bold uppercase tracking-wider text-foreground">Mission Complete</h2>
                    </div>
                  </motion.div>
                  <div className="flex items-center gap-3 w-full">
                    <span className="h-px flex-1 bg-border/40" />
                    <span className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">Rewards</span>
                    <span className="h-px flex-1 bg-border/40" />
                  </div>
                  <motion.div
                    className="flex flex-col gap-3 w-full"
                    initial="hidden" animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } } }}
                  >
                    {[
                      { icon: Zap, color: 'primary', label: 'XP Earned', value: '+100 XP' },
                      { icon: Award, color: 'amber', label: 'Badge Unlocked', value: 'Robot Explorer' },
                    ].map(({ icon: Icon, color, label, value }) => (
                      <motion.div
                        key={label}
                        variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 120 } } }}
                        className={`flex items-center gap-3 rounded-sm border px-4 py-3 ${
                          color === 'primary'
                            ? 'border-primary/20 bg-primary/5'
                            : 'border-amber-400/20 bg-amber-400/5'
                        }`}
                      >
                        <div className={`h-8 w-8 rounded-sm border flex items-center justify-center shrink-0 ${
                          color === 'primary' ? 'border-primary/30 bg-primary/10' : 'border-amber-400/30 bg-amber-400/10'
                        }`}>
                          <Icon className={`h-4 w-4 ${color === 'primary' ? 'text-primary' : 'text-amber-400'}`} />
                        </div>
                        <div className="text-left">
                          <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
                          <p className={`font-mono font-bold leading-tight ${color === 'primary' ? 'text-lg text-primary' : 'text-sm text-amber-400'}`}>{value}</p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, type: 'spring', stiffness: 120 }}
                    className="w-full pt-1"
                  >
                    <Link href="/mission-control">
                      <Button size="lg" className="w-full h-12 font-mono uppercase tracking-widest text-sm rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_24px_rgba(0,255,255,0.4)] transition-all duration-300 group">
                        <ChevronLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                        Return to Mission Control
                      </Button>
                    </Link>
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
