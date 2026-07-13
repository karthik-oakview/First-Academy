import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { useProgress } from '@/hooks/useProgress';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Circle, Cpu, Zap, Settings, Eye, ChevronRight, Award, ChevronLeft } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface RobotComponent {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ElementType;
  color: string;
  explanation: string;
  highlight: { x: string; y: string }; // position hint on the illustration
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const COMPONENTS: RobotComponent[] = [
  {
    id: 'control-hub',
    label: 'Control Hub',
    shortLabel: 'CTL',
    icon: Cpu,
    color: 'text-primary border-primary/40 bg-primary/10',
    explanation:
      'The Control Hub is the brain of your FTC robot. It runs your Java OpMode, communicates with all connected motors and sensors, and houses the built-in IMU for orientation tracking.',
    highlight: { x: '50%', y: '30%' },
  },
  {
    id: 'drive-motor',
    label: 'Drive Motor',
    shortLabel: 'MTR',
    icon: Settings,
    color: 'text-amber-400 border-amber-400/40 bg-amber-400/10',
    explanation:
      'Drive motors convert electrical energy into rotational motion. FTC robots typically use four motors — one per wheel — wired into the Control Hub motor ports to enable movement.',
    highlight: { x: '20%', y: '70%' },
  },
  {
    id: 'servo',
    label: 'Servo',
    shortLabel: 'SRV',
    icon: Zap,
    color: 'text-violet-400 border-violet-400/40 bg-violet-400/10',
    explanation:
      'Servos provide precise angular positioning — perfect for claws, arms, and intake mechanisms. Standard servos rotate 0°–270° and are controlled by PWM signals from the Control Hub.',
    highlight: { x: '75%', y: '55%' },
  },
  {
    id: 'color-sensor',
    label: 'Color Sensor',
    shortLabel: 'SNS',
    icon: Eye,
    color: 'text-emerald-400 border-emerald-400/40 bg-emerald-400/10',
    explanation:
      'Color sensors detect the hue and brightness of surfaces in front of them. In FTC, teams use them to identify game elements, follow lines, and make autonomous decisions without human input.',
    highlight: { x: '50%', y: '80%' },
  },
];

// ─── Animations ───────────────────────────────────────────────────────────────

const listItem: Variants = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { type: 'spring' as const, stiffness: 120, damping: 20 } },
};

const explanationPanel: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 120, damping: 20 } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.15 } },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function RobotIllustration({
  activeId,
  checkedIds,
}: {
  activeId: string | null;
  checkedIds: Set<string>;
}) {
  const active = COMPONENTS.find((c) => c.id === activeId);

  return (
    <div className="relative w-full aspect-[4/3] rounded-sm border border-border/40 bg-card/60 overflow-hidden flex items-center justify-center">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:2rem_2rem]" />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/30" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/30" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/30" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/30" />

      {/* Robot silhouette (SVG schematic) */}
      <svg
        viewBox="0 0 200 200"
        className="w-48 h-48 text-muted-foreground/20 relative z-10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        {/* Chassis */}
        <rect x="50" y="70" width="100" height="80" rx="4" />
        {/* Control Hub box */}
        <rect x="70" y="85" width="60" height="40" rx="2" />
        <line x1="80" y1="95" x2="80" y2="115" />
        <line x1="90" y1="95" x2="90" y2="115" />
        <line x1="100" y1="95" x2="100" y2="115" />
        {/* Wheels */}
        <ellipse cx="60" cy="160" rx="12" ry="8" />
        <ellipse cx="140" cy="160" rx="12" ry="8" />
        <ellipse cx="60" cy="70" rx="12" ry="8" />
        <ellipse cx="140" cy="70" rx="12" ry="8" />
        {/* Servo arm */}
        <rect x="148" y="100" width="14" height="22" rx="2" />
        <line x1="155" y1="100" x2="170" y2="86" />
        {/* Sensor */}
        <rect x="86" y="148" width="28" height="14" rx="2" />
        <circle cx="100" cy="155" r="3" />
      </svg>

      {/* Highlight dots for each checked component */}
      {COMPONENTS.map((comp) => {
        const isChecked = checkedIds.has(comp.id);
        const isActive = comp.id === activeId;
        if (!isChecked && !isActive) return null;
        return (
          <motion.div
            key={comp.id}
            className={`absolute z-20 h-3 w-3 rounded-full border-2 ${
              isActive
                ? 'border-primary bg-primary shadow-[0_0_10px_rgba(0,255,255,0.7)]'
                : 'border-primary/50 bg-primary/30'
            }`}
            style={{ left: comp.highlight.x, top: comp.highlight.y, transform: 'translate(-50%,-50%)' }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          />
        );
      })}

      {/* Label overlay */}
      <div className="absolute top-3 left-3 font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
        Robot Schematic
      </div>
      {active && (
        <motion.div
          key={active.id}
          className="absolute bottom-3 left-3 font-mono text-[10px] text-primary uppercase tracking-widest"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          &gt;_ {active.label} selected
        </motion.div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function ComponentIdentificationChallenge() {
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());
  const [activeId, setActiveId] = useState<string | null>(null);
  const { completeMission } = useProgress();

  const completedCount = checkedIds.size;
  const total = COMPONENTS.length;
  const allDone = completedCount === total;

  // Persist completion the moment all objectives are checked
  useEffect(() => {
    if (allDone) completeMission('MSN-001', 100);
  }, [allDone]); // eslint-disable-line react-hooks/exhaustive-deps

  function toggleComponent(id: string) {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
    setActiveId((prev) => (prev === id ? null : id));
  }

  const activeComponent = COMPONENTS.find((c) => c.id === activeId) ?? null;

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.3em] mb-1">
            Challenge
          </p>
          <h2 className="font-mono text-xl font-bold uppercase tracking-wider">
            Component Identification
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
            {completedCount}/{total}
          </span>
          <div className="flex gap-1">
            {COMPONENTS.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 w-5 rounded-[2px] transition-colors duration-300 ${
                  i < completedCount
                    ? 'bg-primary shadow-[0_0_4px_rgba(0,255,255,0.5)]'
                    : 'bg-primary/10 border border-primary/20'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: illustration */}
        <RobotIllustration activeId={activeId} checkedIds={checkedIds} />

        {/* Right: checklist */}
        <div className="flex flex-col gap-3">
          <p className="font-mono text-xs text-muted-foreground/70 leading-relaxed">
            Select each component below to identify it on the robot schematic and learn what it does.
          </p>

          <motion.ul
            className="flex flex-col gap-2"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          >
            {COMPONENTS.map((comp) => {
              const isChecked = checkedIds.has(comp.id);
              const isActive = activeId === comp.id;
              const Icon = comp.icon;

              return (
                <motion.li key={comp.id} variants={listItem}>
                  <button
                    onClick={() => toggleComponent(comp.id)}
                    className={`w-full text-left rounded-sm border transition-all duration-200 group ${
                      isActive
                        ? 'border-primary/50 bg-primary/5'
                        : isChecked
                        ? 'border-border/50 bg-card/40'
                        : 'border-border/30 bg-card/20 hover:border-border/60 hover:bg-card/40'
                    }`}
                  >
                    <div className="flex items-center gap-3 px-4 py-3">
                      {/* Check icon */}
                      <div className="shrink-0">
                        {isChecked ? (
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                        ) : (
                          <Circle className="h-4 w-4 text-muted-foreground/30 group-hover:text-muted-foreground/60 transition-colors" />
                        )}
                      </div>

                      {/* Component icon + label */}
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <span
                          className={`inline-flex items-center justify-center rounded-sm border w-6 h-6 shrink-0 ${comp.color}`}
                        >
                          <Icon className="h-3 w-3" />
                        </span>
                        <span
                          className={`font-mono text-sm uppercase tracking-widest truncate transition-colors ${
                            isChecked ? 'text-muted-foreground/60 line-through' : 'text-foreground'
                          }`}
                        >
                          {comp.label}
                        </span>
                      </div>

                      {/* Arrow */}
                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 transition-all duration-200 ${
                          isActive
                            ? 'text-primary rotate-90'
                            : 'text-muted-foreground/30 group-hover:text-muted-foreground/60'
                        }`}
                      />
                    </div>
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>

      {/* Explanation panel */}
      <AnimatePresence mode="wait">
        {activeComponent && (
          <motion.div
            key={activeComponent.id}
            variants={explanationPanel}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <Card className="relative rounded-sm border-primary/30 bg-primary/5 overflow-hidden">
              {/* Accent line */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary shadow-[0_0_6px_rgba(0,255,255,0.5)]" />

              <div className="px-5 py-4 flex gap-4 items-start">
                <div
                  className={`shrink-0 inline-flex items-center justify-center rounded-sm border w-8 h-8 ${activeComponent.color}`}
                >
                  <activeComponent.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-xs text-primary uppercase tracking-widest mb-1.5">
                    {activeComponent.label}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {activeComponent.explanation}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen Mission Complete overlay */}
      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md"
          >
            {/* Subtle grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

            {/* Glow orb */}
            <div className="absolute h-[400px] w-[400px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring' as const, stiffness: 120, damping: 20, delay: 0.1 }}
              className="relative w-full max-w-md mx-4"
            >
              <Card className="relative overflow-hidden rounded-sm border-primary/30 bg-card/80">
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-primary/60" />
                <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-primary/60" />
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-primary/60" />
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-primary/60" />

                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary shadow-[0_0_12px_rgba(0,255,255,0.6)]" />

                <div className="px-8 py-10 flex flex-col items-center text-center gap-6">
                  {/* Emoji + title */}
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring' as const, stiffness: 200, damping: 15, delay: 0.25 }}
                    className="flex flex-col items-center gap-3"
                  >
                    <span className="text-5xl select-none" role="img" aria-label="Party popper">
                      🎉
                    </span>
                    <div>
                      <p className="font-mono text-[10px] text-primary uppercase tracking-[0.35em] mb-1">
                        &gt;_ Objective Complete
                      </p>
                      <h2 className="font-mono text-3xl font-bold uppercase tracking-wider text-foreground">
                        Mission Complete
                      </h2>
                    </div>
                  </motion.div>

                  {/* Divider */}
                  <div className="flex items-center gap-3 w-full">
                    <span className="h-px flex-1 bg-border/40" />
                    <span className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">Rewards</span>
                    <span className="h-px flex-1 bg-border/40" />
                  </div>

                  {/* Reward rows */}
                  <motion.div
                    className="flex flex-col gap-3 w-full"
                    initial="hidden"
                    animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } } }}
                  >
                    {/* XP */}
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, x: -12 },
                        show: { opacity: 1, x: 0, transition: { type: 'spring' as const, stiffness: 120 } },
                      }}
                      className="flex items-center gap-3 rounded-sm border border-primary/20 bg-primary/5 px-4 py-3"
                    >
                      <div className="h-8 w-8 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center shrink-0">
                        <Zap className="h-4 w-4 text-primary" />
                      </div>
                      <div className="text-left">
                        <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                          XP Earned
                        </p>
                        <p className="font-mono text-lg font-bold text-primary leading-tight">
                          +100 XP
                        </p>
                      </div>
                    </motion.div>

                    {/* Badge */}
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, x: -12 },
                        show: { opacity: 1, x: 0, transition: { type: 'spring' as const, stiffness: 120 } },
                      }}
                      className="flex items-center gap-3 rounded-sm border border-amber-400/20 bg-amber-400/5 px-4 py-3"
                    >
                      <div className="h-8 w-8 rounded-sm border border-amber-400/30 bg-amber-400/10 flex items-center justify-center shrink-0">
                        <Award className="h-4 w-4 text-amber-400" />
                      </div>
                      <div className="text-left">
                        <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                          Badge Unlocked
                        </p>
                        <p className="font-mono text-sm font-bold text-amber-400 leading-tight">
                          Robot Explorer
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, type: 'spring' as const, stiffness: 120 }}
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
