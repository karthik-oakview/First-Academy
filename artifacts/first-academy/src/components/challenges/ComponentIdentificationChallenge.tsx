import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { useProgress } from '@/hooks/useProgress';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  CheckCircle2,
  Circle,
  Cpu,
  Zap,
  Settings,
  Eye,
  Award,
  ChevronLeft,
  ArrowRight,
  Crosshair,
  Lock,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type Phase = 'seeking' | 'explaining';

interface RobotComponent {
  id: string;
  label: string;
  shortLabel: string;
  directive: string; // instruction shown to student
  icon: React.ElementType;
  badgeColor: string; // Tailwind classes for the badge
  glowMain: string;   // rgba string for hotspot center glow
  glowRing: string;   // rgba string for pulse rings
  completedRing: string; // rgba for the completed state dot
  explanation: string;
  hotspot: { cx: number; cy: number; r: number };
  // which SVG element(s) to highlight (stroke override colour)
  highlightStroke: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const COMPONENTS: RobotComponent[] = [
  {
    id: 'control-hub',
    label: 'Control Hub',
    shortLabel: 'CTL-HUB',
    directive: 'Locate the Control Hub — the rectangular box at the center of the chassis.',
    icon: Cpu,
    badgeColor: 'text-primary border-primary/40 bg-primary/10',
    glowMain: 'rgba(0,255,255,0.85)',
    glowRing: 'rgba(0,255,255,0.45)',
    completedRing: 'rgba(0,255,255,0.6)',
    highlightStroke: 'rgba(0,255,255,0.9)',
    explanation:
      'The Control Hub is the brain of your FTC robot. It runs your Java OpMode, communicates with all connected motors and sensors, and houses a built-in IMU for orientation tracking. Everything on the robot ultimately reports to or is commanded by this single board.',
    hotspot: { cx: 100, cy: 105, r: 16 },
  },
  {
    id: 'drive-motor',
    label: 'Drive Motor',
    shortLabel: 'DRIVE-MTR',
    directive: 'Identify a Drive Motor — find one of the four corner wheel assemblies.',
    icon: Settings,
    badgeColor: 'text-amber-400 border-amber-400/40 bg-amber-400/10',
    glowMain: 'rgba(251,191,36,0.85)',
    glowRing: 'rgba(251,191,36,0.45)',
    completedRing: 'rgba(251,191,36,0.6)',
    highlightStroke: 'rgba(251,191,36,0.9)',
    explanation:
      'Drive motors convert electrical energy into rotational motion. FTC robots typically use four motors — one per wheel — wired into the Control Hub motor ports. Encoder cables alongside each motor allow precise speed and position feedback to your OpMode.',
    hotspot: { cx: 60, cy: 68, r: 14 },
  },
  {
    id: 'servo',
    label: 'Servo',
    shortLabel: 'SERVO',
    directive: 'Find the Servo — the actuator arm extending from the right side of the chassis.',
    icon: Zap,
    badgeColor: 'text-violet-400 border-violet-400/40 bg-violet-400/10',
    glowMain: 'rgba(167,139,250,0.85)',
    glowRing: 'rgba(167,139,250,0.45)',
    completedRing: 'rgba(167,139,250,0.6)',
    highlightStroke: 'rgba(167,139,250,0.9)',
    explanation:
      'Servos provide precise angular positioning — perfect for claws, arms, and intake mechanisms. Standard FTC servos rotate 0°–270° and respond to PWM signals from the Control Hub servo ports. Unlike motors, servos hold their target angle without continuous correction code.',
    hotspot: { cx: 156, cy: 111, r: 13 },
  },
  {
    id: 'color-sensor',
    label: 'Color Sensor',
    shortLabel: 'CLR-SNS',
    directive: 'Locate the Color Sensor — mounted at the front-bottom of the chassis.',
    icon: Eye,
    badgeColor: 'text-emerald-400 border-emerald-400/40 bg-emerald-400/10',
    glowMain: 'rgba(52,211,153,0.85)',
    glowRing: 'rgba(52,211,153,0.45)',
    completedRing: 'rgba(52,211,153,0.6)',
    highlightStroke: 'rgba(52,211,153,0.9)',
    explanation:
      'Color sensors detect the hue and brightness of surfaces directly in front of them. In FTC competitions, teams use them to identify game elements, follow floor tape lines, and trigger autonomous decisions without any human input during a match.',
    hotspot: { cx: 100, cy: 155, r: 13 },
  },
];

// ─── Animations ───────────────────────────────────────────────────────────────

const slideUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 110, damping: 20 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

const checkmarkVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: { type: 'spring', stiffness: 260, damping: 18 },
  },
};

// ─── Pulse Rings (SVG overlay) ────────────────────────────────────────────────

function PulseRings({
  cx, cy, r, color,
}: {
  cx: number; cy: number; r: number; color: string;
}) {
  return (
    <>
      {[0, 0.55, 1.1].map((delay, i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r={r + 3}
          fill="none"
          stroke={color}
          strokeWidth="1.2"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          initial={{ scale: 1, opacity: 0.7 }}
          animate={{ scale: 2.6, opacity: 0 }}
          transition={{ duration: 1.7, repeat: Infinity, ease: 'easeOut', delay }}
        />
      ))}
    </>
  );
}

// ─── Robot Illustration ───────────────────────────────────────────────────────

function RobotIllustration({
  activeIndex,
  completedIds,
  phase,
  onCorrectClick,
  onWrongClick,
}: {
  activeIndex: number;
  completedIds: Set<string>;
  phase: Phase;
  onCorrectClick: () => void;
  onWrongClick: (x: number, y: number) => void;
}) {
  const active = COMPONENTS[activeIndex];
  const [wrongPos, setWrongPos] = useState<{ x: number; y: number } | null>(null);

  function handleSvgClick(e: React.MouseEvent<SVGSVGElement>) {
    if (phase !== 'seeking') return;
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    // Map click to SVG coordinate space (viewBox 0 0 200 200)
    const svgX = ((e.clientX - rect.left) / rect.width) * 200;
    const svgY = ((e.clientY - rect.top) / rect.height) * 200;
    const { cx, cy, r } = active.hotspot;
    const dist = Math.sqrt((svgX - cx) ** 2 + (svgY - cy) ** 2);
    if (dist <= r + 12) {
      onCorrectClick();
    } else {
      setWrongPos({ x: svgX, y: svgY });
      onWrongClick(svgX, svgY);
      setTimeout(() => setWrongPos(null), 600);
    }
  }

  // Tooltip position: above hotspot if cy > 100, below if cy <= 100
  const tooltipAbove = active.hotspot.cy > 100;
  const tooltipCy = tooltipAbove
    ? active.hotspot.cy - active.hotspot.r - 22
    : active.hotspot.cy + active.hotspot.r + 22;
  const tooltipTextCy = tooltipAbove
    ? active.hotspot.cy - active.hotspot.r - 12
    : active.hotspot.cy + active.hotspot.r + 12;

  // Clamp tooltip x so it doesn't clip the viewBox
  const tooltipWidth = active.shortLabel.length * 6 + 16;
  const tooltipX = Math.max(4, Math.min(196 - tooltipWidth, active.hotspot.cx - tooltipWidth / 2));

  return (
    <div className="relative w-full aspect-[4/3] rounded-sm border border-border/40 bg-card/60 overflow-hidden">
      {/* Cyber grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-primary/30" />
      <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-primary/30" />
      <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-primary/30" />
      <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-primary/30" />

      {/* Label */}
      <div className="absolute top-3 left-4 font-mono text-[9px] text-muted-foreground/40 uppercase tracking-[0.25em] select-none">
        Robot Schematic // MSN-001
      </div>

      {/* Interactive SVG */}
      <svg
        viewBox="0 0 200 200"
        className={`absolute inset-0 w-full h-full ${phase === 'seeking' ? 'cursor-crosshair' : 'cursor-default'}`}
        fill="none"
        onClick={handleSvgClick}
      >
        {/* ── Robot schematic (base layer, muted) ── */}
        <g stroke="rgba(255,255,255,0.12)" strokeWidth="1.2">
          {/* Chassis */}
          <rect x="48" y="56" width="104" height="92" rx="3" />
          {/* Control Hub */}
          <rect x="68" y="84" width="64" height="42" rx="2" />
          {/* Hub grid lines */}
          <line x1="79" y1="93" x2="79" y2="117" />
          <line x1="91" y1="93" x2="91" y2="117" />
          <line x1="103" y1="93" x2="103" y2="117" />
          <line x1="115" y1="93" x2="115" y2="117" />
          {/* Hub top row ports */}
          <rect x="74" y="87" width="6" height="4" rx="1" />
          <rect x="86" y="87" width="6" height="4" rx="1" />
          <rect x="98" y="87" width="6" height="4" rx="1" />
          <rect x="110" y="87" width="6" height="4" rx="1" />
          {/* Wheels – 4 corners */}
          <ellipse cx="60" cy="68" rx="13" ry="9" />
          <ellipse cx="140" cy="68" rx="13" ry="9" />
          <ellipse cx="60" cy="136" rx="13" ry="9" />
          <ellipse cx="140" cy="136" rx="13" ry="9" />
          {/* Wheel spokes */}
          <line x1="60" y1="59" x2="60" y2="77" />
          <line x1="52" y1="68" x2="68" y2="68" />
          <line x1="140" y1="59" x2="140" y2="77" />
          <line x1="132" y1="68" x2="148" y2="68" />
          <line x1="60" y1="127" x2="60" y2="145" />
          <line x1="52" y1="136" x2="68" y2="136" />
          <line x1="140" y1="127" x2="140" y2="145" />
          <line x1="132" y1="136" x2="148" y2="136" />
          {/* Servo housing */}
          <rect x="152" y="100" width="18" height="24" rx="2" />
          {/* Servo arm */}
          <line x1="161" y1="100" x2="172" y2="84" />
          <circle cx="172" cy="84" r="3" />
          {/* Wiring: hub to servo */}
          <path d="M132 105 Q145 105 152 112" strokeDasharray="2 2" />
          {/* Color sensor */}
          <rect x="83" y="146" width="34" height="16" rx="2" />
          <circle cx="100" cy="154" r="4" />
          <circle cx="100" cy="154" r="2" />
          {/* Wiring: hub to sensor */}
          <line x1="100" y1="126" x2="100" y2="146" strokeDasharray="2 2" />
        </g>

        {/* ── Completed component markers ── */}
        {COMPONENTS.map((comp) => {
          if (!completedIds.has(comp.id)) return null;
          const { cx, cy, r } = comp.hotspot;
          return (
            <g key={comp.id}>
              {/* Faint filled circle */}
              <circle cx={cx} cy={cy} r={r + 2} fill={comp.glowMain.replace('0.85', '0.08')} stroke={comp.completedRing} strokeWidth="1" />
              {/* Mini checkmark */}
              <motion.path
                d={`M ${cx - 5} ${cy} L ${cx - 1.5} ${cy + 4} L ${cx + 6} ${cy - 5}`}
                stroke={comp.completedRing}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
              />
            </g>
          );
        })}

        {/* ── Active hotspot (seeking phase) ── */}
        <AnimatePresence mode="wait">
          {phase === 'seeking' && (
            <motion.g
              key={active.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Pulse rings */}
              <PulseRings
                cx={active.hotspot.cx}
                cy={active.hotspot.cy}
                r={active.hotspot.r}
                color={active.glowRing}
              />

              {/* Filled glow circle */}
              <circle
                cx={active.hotspot.cx}
                cy={active.hotspot.cy}
                r={active.hotspot.r}
                fill={active.glowMain.replace('0.85', '0.15')}
                stroke={active.glowMain}
                strokeWidth="1.5"
              />

              {/* Cross-hair lines */}
              <line
                x1={active.hotspot.cx - active.hotspot.r - 6}
                y1={active.hotspot.cy}
                x2={active.hotspot.cx - active.hotspot.r + 2}
                y2={active.hotspot.cy}
                stroke={active.glowMain}
                strokeWidth="1"
              />
              <line
                x1={active.hotspot.cx + active.hotspot.r - 2}
                y1={active.hotspot.cy}
                x2={active.hotspot.cx + active.hotspot.r + 6}
                y2={active.hotspot.cy}
                stroke={active.glowMain}
                strokeWidth="1"
              />
              <line
                x1={active.hotspot.cx}
                y1={active.hotspot.cy - active.hotspot.r - 6}
                x2={active.hotspot.cx}
                y2={active.hotspot.cy - active.hotspot.r + 2}
                stroke={active.glowMain}
                strokeWidth="1"
              />
              <line
                x1={active.hotspot.cx}
                y1={active.hotspot.cy + active.hotspot.r - 2}
                x2={active.hotspot.cx}
                y2={active.hotspot.cy + active.hotspot.r + 6}
                stroke={active.glowMain}
                strokeWidth="1"
              />

              {/* Tooltip pill */}
              <rect
                x={tooltipX}
                y={tooltipCy - 9}
                width={tooltipWidth}
                height={14}
                rx="2"
                fill={active.glowMain.replace('0.85', '0.18')}
                stroke={active.glowRing}
                strokeWidth="0.75"
              />
              <text
                x={tooltipX + tooltipWidth / 2}
                y={tooltipTextCy}
                textAnchor="middle"
                fill={active.glowMain}
                fontSize="6.5"
                fontFamily="ui-monospace, monospace"
                fontWeight="600"
                letterSpacing="0.08em"
              >
                {active.shortLabel}
              </text>

              {/* Invisible large click zone */}
              <circle
                cx={active.hotspot.cx}
                cy={active.hotspot.cy}
                r={active.hotspot.r + 12}
                fill="transparent"
              />
            </motion.g>
          )}
        </AnimatePresence>

        {/* ── Wrong-click flash ── */}
        <AnimatePresence>
          {wrongPos && (
            <motion.g
              key="wrong"
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <circle cx={wrongPos.x} cy={wrongPos.y} r={10} fill="rgba(248,113,113,0.2)" stroke="rgba(248,113,113,0.7)" strokeWidth="1" />
              <line x1={wrongPos.x - 4} y1={wrongPos.y - 4} x2={wrongPos.x + 4} y2={wrongPos.y + 4} stroke="rgba(248,113,113,0.9)" strokeWidth="1.5" strokeLinecap="round" />
              <line x1={wrongPos.x + 4} y1={wrongPos.y - 4} x2={wrongPos.x - 4} y2={wrongPos.y + 4} stroke="rgba(248,113,113,0.9)" strokeWidth="1.5" strokeLinecap="round" />
            </motion.g>
          )}
        </AnimatePresence>
      </svg>

      {/* Phase: explaining — dim overlay so illustration recedes */}
      <AnimatePresence>
        {phase === 'explaining' && (
          <motion.div
            className="absolute inset-0 bg-background/40 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Objectives Panel ─────────────────────────────────────────────────────────

function ObjectivesPanel({
  activeIndex,
  completedIds,
}: {
  activeIndex: number;
  completedIds: Set<string>;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em] mb-1">
        Mission Objectives
      </p>
      {COMPONENTS.map((comp, i) => {
        const isCompleted = completedIds.has(comp.id);
        const isActive = i === activeIndex && !isCompleted;
        const isUpcoming = i > activeIndex && !isCompleted;
        const Icon = comp.icon;

        return (
          <div
            key={comp.id}
            className={`relative rounded-sm border px-4 py-3 flex items-center gap-3 transition-colors duration-300 overflow-hidden ${
              isActive
                ? 'border-primary/40 bg-primary/5'
                : isCompleted
                ? 'border-border/30 bg-card/20'
                : 'border-border/20 bg-card/10 opacity-40'
            }`}
          >
            {/* Active left-edge accent */}
            {isActive && (
              <motion.div
                className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary"
                style={{ boxShadow: '0 0 6px rgba(0,255,255,0.6)' }}
                layoutId="activeAccent"
              />
            )}

            {/* Status icon */}
            <div className="shrink-0 w-5 flex items-center justify-center">
              {isCompleted ? (
                <motion.div variants={checkmarkVariants} initial="hidden" animate="show">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                </motion.div>
              ) : isActive ? (
                <motion.div
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Crosshair className="h-4 w-4 text-primary" />
                </motion.div>
              ) : (
                <Lock className="h-3.5 w-3.5 text-muted-foreground/30" />
              )}
            </div>

            {/* Component badge + label */}
            <span
              className={`inline-flex items-center justify-center rounded-sm border w-6 h-6 shrink-0 transition-colors duration-300 ${
                isCompleted || isActive ? comp.badgeColor : 'text-muted-foreground/20 border-border/20 bg-transparent'
              }`}
            >
              <Icon className="h-3 w-3" />
            </span>

            <span
              className={`font-mono text-xs uppercase tracking-widest transition-colors duration-300 ${
                isCompleted
                  ? 'text-muted-foreground/40 line-through'
                  : isActive
                  ? 'text-foreground'
                  : 'text-muted-foreground/25'
              }`}
            >
              {comp.label}
            </span>

            {/* Step counter */}
            <span className="ml-auto font-mono text-[9px] text-muted-foreground/30 shrink-0">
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
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [phase, setPhase] = useState<Phase>('seeking');
  const { completeMission } = useProgress();

  const isLast = currentIndex === COMPONENTS.length - 1;
  const allDone = completedIds.size === COMPONENTS.length;
  const activeComponent = COMPONENTS[currentIndex];
  const completedCount = completedIds.size;
  const total = COMPONENTS.length;

  useEffect(() => {
    if (allDone) completeMission('MSN-001', 100);
  }, [allDone]); // eslint-disable-line react-hooks/exhaustive-deps

  function handleCorrectClick() {
    setCompletedIds((prev) => new Set([...prev, COMPONENTS[currentIndex].id]));
    setPhase('explaining');
  }

  function handleNext() {
    if (isLast) {
      // allDone will trigger via useEffect
      return;
    }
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

        {/* Progress bar */}
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-muted-foreground/60 uppercase tracking-wider tabular-nums">
            {completedCount}/{total}
          </span>
          <div className="flex gap-1">
            {COMPONENTS.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 w-6 rounded-[2px] transition-all duration-500 ${
                  i < completedCount
                    ? 'bg-primary shadow-[0_0_6px_rgba(0,255,255,0.5)]'
                    : 'bg-primary/10 border border-primary/15'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Directive bar ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeComponent.id + '-' + phase}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.2 }}
          className={`flex items-start gap-3 rounded-sm border px-4 py-3 ${
            phase === 'seeking'
              ? 'border-primary/25 bg-primary/5'
              : 'border-border/30 bg-card/20'
          }`}
        >
          {phase === 'seeking' ? (
            <>
              <motion.div
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="shrink-0 mt-px"
              >
                <Crosshair className="h-3.5 w-3.5 text-primary" />
              </motion.div>
              <p className="font-mono text-xs text-muted-foreground/80 leading-relaxed">
                <span className="text-primary font-semibold">▶ LOCATE: </span>
                {activeComponent.directive}
              </p>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-px" />
              <p className="font-mono text-xs text-muted-foreground/70 leading-relaxed">
                <span className="text-primary font-semibold">✓ IDENTIFIED: </span>
                {activeComponent.label} — read the briefing below before advancing.
              </p>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ── Two-column layout ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left: illustration */}
        <RobotIllustration
          activeIndex={currentIndex}
          completedIds={completedIds}
          phase={phase}
          onCorrectClick={handleCorrectClick}
          onWrongClick={() => {}}
        />

        {/* Right: objectives */}
        <ObjectivesPanel activeIndex={currentIndex} completedIds={completedIds} />
      </div>

      {/* ── Explanation panel (slides in after correct click) ── */}
      <AnimatePresence mode="wait">
        {phase === 'explaining' && (
          <motion.div
            key={activeComponent.id + '-explanation'}
            variants={slideUp}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <Card className="relative rounded-sm border-border/40 bg-card/50 overflow-hidden">
              {/* Accent left bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-0.5"
                style={{
                  background: activeComponent.glowMain,
                  boxShadow: `0 0 8px ${activeComponent.glowRing}`,
                }}
              />

              <div className="px-5 py-5 flex flex-col gap-4">
                {/* Component header */}
                <div className="flex items-center gap-3">
                  <div className={`shrink-0 inline-flex items-center justify-center rounded-sm border w-9 h-9 ${activeComponent.badgeColor}`}>
                    <activeComponent.icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p
                      className="font-mono text-[9px] uppercase tracking-[0.3em]"
                      style={{ color: activeComponent.glowMain }}
                    >
                      Component Briefing
                    </p>
                    <p className="font-mono text-sm font-bold uppercase tracking-wider text-foreground">
                      {activeComponent.label}
                    </p>
                  </div>
                </div>

                {/* Explanation */}
                <p className="text-sm text-muted-foreground leading-relaxed border-t border-border/30 pt-4">
                  {activeComponent.explanation}
                </p>

                {/* Next / Finish */}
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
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
                    <span className="text-5xl select-none" role="img" aria-label="Party popper">🎉</span>
                    <div>
                      <p className="font-mono text-[10px] text-primary uppercase tracking-[0.35em] mb-1">
                        &gt;_ Objective Complete
                      </p>
                      <h2 className="font-mono text-3xl font-bold uppercase tracking-wider text-foreground">
                        Mission Complete
                      </h2>
                    </div>
                  </motion.div>

                  <div className="flex items-center gap-3 w-full">
                    <span className="h-px flex-1 bg-border/40" />
                    <span className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">Rewards</span>
                    <span className="h-px flex-1 bg-border/40" />
                  </div>

                  <motion.div
                    className="flex flex-col gap-3 w-full"
                    initial="hidden"
                    animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } } }}
                  >
                    <motion.div
                      variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 120 } } }}
                      className="flex items-center gap-3 rounded-sm border border-primary/20 bg-primary/5 px-4 py-3"
                    >
                      <div className="h-8 w-8 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center shrink-0">
                        <Zap className="h-4 w-4 text-primary" />
                      </div>
                      <div className="text-left">
                        <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">XP Earned</p>
                        <p className="font-mono text-lg font-bold text-primary leading-tight">+100 XP</p>
                      </div>
                    </motion.div>

                    <motion.div
                      variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 120 } } }}
                      className="flex items-center gap-3 rounded-sm border border-amber-400/20 bg-amber-400/5 px-4 py-3"
                    >
                      <div className="h-8 w-8 rounded-sm border border-amber-400/30 bg-amber-400/10 flex items-center justify-center shrink-0">
                        <Award className="h-4 w-4 text-amber-400" />
                      </div>
                      <div className="text-left">
                        <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Badge Unlocked</p>
                        <p className="font-mono text-sm font-bold text-amber-400 leading-tight">Robot Explorer</p>
                      </div>
                    </motion.div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, type: 'spring', stiffness: 120 }}
                    className="w-full flex flex-col gap-3 pt-1"
                  >
                    <Link href="/mission-control">
                      <Button
                        size="lg"
                        className="w-full h-12 font-mono uppercase tracking-widest text-sm rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_24px_rgba(0,255,255,0.4)] transition-all duration-300 group"
                      >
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
