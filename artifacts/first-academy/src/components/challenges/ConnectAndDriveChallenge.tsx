import { useState, useRef } from 'react';
import { Link } from 'wouter';
import { useProgress } from '@/hooks/useProgress';
import { FTCInlineIllustration } from '@/components/ftc';
import { shuffleQuestions } from '@/utils/shuffleQuiz';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  CheckCircle2, Zap, Award, ChevronLeft, ArrowRight,
  RotateCcw, Wifi, Radio, GripVertical, X,
  Gamepad2, Monitor, PlayCircle, ChevronRight,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type Screen     = 'lesson' | 'quiz' | 'results' | 'review';
type LessonStep = 1 | 2 | 3 | 4;

interface QuizQuestion {
  id:           string;
  question:     string;
  choices:      string[];
  correctIndex: number;
  explanation:  string;
}

interface SequenceItem {
  id:     string;
  label:  string;
  detail: string;
}

interface HotspotPart {
  id:    string;
  label: string;
  desc:  string;
  icon:  React.ElementType;
  // position on the Driver Hub illustration (percentage-based)
  top:   string;
  left:  string;
}

interface GamepadZone {
  id:    string;
  label: string;
  desc:  string;
  top:   string;
  left:  string;
  w:     string;
  h:     string;
}

// ─── Animation variants ───────────────────────────────────────────────────────

const slideUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 160, damping: 22 } },
  exit:   { opacity: 0, y: -10, transition: { duration: 0.15 } },
};

const fadePop: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show:   { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 22 } },
  exit:   { opacity: 0, scale: 0.94, transition: { duration: 0.12 } },
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const DRIVER_STATION_PARTS: HotspotPart[] = [
  {
    id: 'screen',
    label: 'Touchscreen Display',
    desc: 'The OLED screen shows robot status, OpMode selection, battery level, and match timer. Drivers tap here to choose programs and control the match.',
    icon: Monitor,
    top: '18%', left: '50%',
  },
  {
    id: 'wifi',
    label: 'Wi-Fi Antenna',
    desc: 'Communicates wirelessly with the Control Hub on the robot. The Driver Hub acts as the Wi-Fi hotspot — the robot connects to it automatically.',
    icon: Wifi,
    top: '8%', left: '88%',
  },
  {
    id: 'usb-a',
    label: 'USB-A Ports (×2)',
    desc: 'Plug in up to two gamepads here. Each gamepad is numbered (Gamepad 1, Gamepad 2) and corresponds to a driver role during the match.',
    icon: Zap,
    top: '76%', left: '22%',
  },
  {
    id: 'usb-c',
    label: 'USB-C / Charging Port',
    desc: 'Charges the Driver Hub\'s internal battery. Always top up before a match — a dying Driver Station is a match-ending problem.',
    icon: Zap,
    top: '76%', left: '78%',
  },
  {
    id: 'power',
    label: 'Power Button',
    desc: 'Powers the Driver Hub on and off. Always turn on the Driver Hub AFTER powering on the robot, so the Control Hub is ready to accept connections.',
    icon: Radio,
    top: '8%', left: '12%',
  },
];

const GAMEPAD_ZONES: GamepadZone[] = [
  { id: 'lstick',  label: 'Left Joystick',   desc: 'Controls left drivetrain or strafing in mecanum drives. Also used for linear slide speed.',     top: '38%', left: '26%', w: '80px', h: '80px' },
  { id: 'rstick',  label: 'Right Joystick',  desc: 'Controls right drivetrain or arm rotation. Often mapped to turret or wrist in complex robots.',   top: '54%', left: '60%', w: '80px', h: '80px' },
  { id: 'a',       label: 'A Button',        desc: 'Common action: intake on/off, claw open, or grabber extend. Usually a toggle.',                    top: '52%', left: '75%', w: '32px', h: '32px' },
  { id: 'b',       label: 'B Button',        desc: 'Secondary action: deposit, claw close, or retract. Pairs with A for a grab-and-release cycle.',    top: '40%', left: '82%', w: '32px', h: '32px' },
  { id: 'x',       label: 'X Button',        desc: 'Tertiary action: preset arm position, mechanism mode switch.',                                      top: '40%', left: '68%', w: '32px', h: '32px' },
  { id: 'y',       label: 'Y Button',        desc: 'Fourth action: reset encoders, zero a mechanism, or trigger autonomous routine.',                   top: '28%', left: '75%', w: '32px', h: '32px' },
  { id: 'lt',      label: 'Left Trigger',    desc: 'Analog input (0.0–1.0). Great for fine-speed control — squeeze gently for precision movement.',     top: '12%', left: '18%', w: '60px', h: '32px' },
  { id: 'rt',      label: 'Right Trigger',   desc: 'Analog input (0.0–1.0). Often mapped to high-speed driving or powering a flywheel/launcher.',      top: '12%', left: '68%', w: '60px', h: '32px' },
];

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What device do FTC drivers use to control the robot during a match?',
    choices: ['Laptop', 'Control Hub', 'Battery pack', 'Driver Hub / Driver Station'],
    correctIndex: 3,
    explanation: 'The Driver Hub (also called the Driver Station) is the Android-based device that drivers use. It connects wirelessly to the Control Hub on the robot and lets drivers select OpModes and control the robot.',
  },
  {
    id: 'q2',
    question: 'What button prepares the robot before the match begins?',
    choices: ['PLAY', 'STOP', 'RESET', 'INIT'],
    correctIndex: 3,
    explanation: 'INIT runs the init() method of your OpMode, which sets up all the robot\'s hardware. You must always INIT before you can PLAY. INIT does not move the robot — it just gets everything ready.',
  },
  {
    id: 'q3',
    question: 'Which button actually starts the robot program running?',
    choices: ['CONNECT', 'INIT', 'POWER', 'PLAY'],
    correctIndex: 3,
    explanation: 'PLAY starts the loop() method of your OpMode. This is when the robot becomes active. In TeleOp, PLAY begins accepting gamepad input. In Auto, PLAY kicks off the autonomous routine.',
  },
  {
    id: 'q4',
    question: 'What is an OpMode?',
    choices: [
      'A type of robot battery',
      'A motor controller',
      'A Wi-Fi signal type',
      'A robot program that the robot runs',
    ],
    correctIndex: 3,
    explanation: 'An OpMode is a Java class that extends OpMode or LinearOpMode. It\'s the program your robot executes. You write TeleOp OpModes for driver-control and Autonomous OpModes for the 30-second auto period.',
  },
  {
    id: 'q5',
    question: 'Before pressing PLAY, what should happen first?',
    choices: [
      'Disconnect the robot',
      'Turn off the Driver Station',
      'Remove the battery',
      'Press INIT',
    ],
    correctIndex: 3,
    explanation: 'INIT must always come before PLAY. Pressing PLAY without INITting first will throw an error or behave unpredictably. Think of it as: INIT = "get ready", PLAY = "go!"',
  },
];

const WORKFLOW_STEPS: SequenceItem[] = [
  { id: 's1', label: 'Connect to Robot',        detail: 'Establish Wi-Fi link between Driver Hub and Control Hub' },
  { id: 's2', label: 'Select TeleOp OpMode',    detail: 'Choose your TeleOp program from the dropdown list'      },
  { id: 's3', label: 'Press INIT',              detail: 'Initialize all hardware and run the init() method'       },
  { id: 's4', label: 'Wait for Match Start',    detail: 'Hold until the referee gives the go signal'              },
  { id: 's5', label: 'Press PLAY',              detail: 'Starts the loop() method — the match is live!'           },
  { id: 's6', label: 'Drive Robot',             detail: 'Control with gamepads; the clock is ticking!'            },
];

const CORRECT_ORDER        = ['s1', 's2', 's3', 's4', 's5', 's6'];
const SCRAMBLED_IDS        = ['s3', 's6', 's1', 's5', 's2', 's4'];
const SCRAMBLED_START      = SCRAMBLED_IDS.map((id) => WORKFLOW_STEPS.find((s) => s.id === id)!);

const MISSION_ID   = 'MSN-003';
const MISSION_XP   = 100;
const PASS_SCORE   = 4; // out of 5

// ─── Step 1 — Driver Station Hotspots ────────────────────────────────────────

function DriverStationStep({ onComplete }: { onComplete: () => void }) {
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [active,  setActive]  = useState<HotspotPart | null>(null);

  const allVisited = DRIVER_STATION_PARTS.every((p) => visited.has(p.id));

  function click(part: HotspotPart) {
    setVisited((prev) => new Set([...prev, part.id]));
    setActive(part);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-mono text-lg font-bold uppercase tracking-wider mb-1">Meet the Driver Station</h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          The <span className="text-primary font-semibold">Driver Hub</span> is what your drivers use during every match.
          Click each highlighted part to learn what it does.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">

        {/* Driver Hub illustration */}
        <div className="relative mx-auto w-full max-w-[320px] aspect-[9/16]">
          {/* Hub body */}
          <div className="absolute inset-0 rounded-2xl border-2 border-primary/30 bg-card/50 shadow-[0_0_30px_rgba(0,255,255,0.08)]" />
          {/* Screen area */}
          <div className="absolute top-[14%] left-[8%] right-[8%] h-[56%] rounded-xl border border-border/40 bg-background/60 overflow-hidden flex items-center justify-center">
            <div className="text-center space-y-2 p-4">
              <div className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest">Driver Station v8.2</div>
              <div className="h-px bg-border/30" />
              <div className="font-mono text-xs text-primary/80">MSN-003 TeleOp</div>
              <div className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">OpMode Selected</div>
              <div className="mt-3 flex gap-3 justify-center">
                <div className="rounded-sm border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] text-emerald-400 uppercase">INIT</div>
                <div className="rounded-sm border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[10px] text-primary uppercase">PLAY</div>
              </div>
            </div>
          </div>
          {/* USB row */}
          <div className="absolute bottom-[16%] left-[8%] right-[8%] flex gap-2 justify-between">
            <div className="h-3 w-10 rounded-sm border border-border/40 bg-border/20" />
            <div className="h-3 w-10 rounded-sm border border-border/40 bg-border/20" />
          </div>

          {/* Hotspot buttons */}
          {DRIVER_STATION_PARTS.map((part) => {
            const done = visited.has(part.id);
            return (
              <button
                key={part.id}
                onClick={() => click(part)}
                style={{ top: part.top, left: part.left, transform: 'translate(-50%, -50%)' }}
                aria-label={`Learn about ${part.label}`}
                aria-pressed={done}
                className={`absolute z-10 h-8 w-8 rounded-full border-2 flex items-center justify-center transition-all duration-200 shadow-[0_0_12px_rgba(0,255,255,0.25)]
                  ${done
                    ? 'border-emerald-400/70 bg-emerald-400/15 text-emerald-400 hover:border-emerald-400'
                    : 'border-primary/60 bg-primary/10 text-primary hover:border-primary hover:bg-primary/20 animate-pulse-slow'
                  }`}
              >
                {done
                  ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  : <span className="font-mono text-[10px] font-bold" aria-hidden="true">?</span>
                }
              </button>
            );
          })}
        </div>

        {/* Info panel */}
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="wait">
            {active ? (
              <motion.div key={active.id} variants={fadePop} initial="hidden" animate="show" exit="exit">
                <Card className="rounded-sm border-primary/30 bg-primary/5 p-5 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-px bg-primary/30" aria-hidden="true" />
                  <div className="flex items-center gap-2 mb-3">
                    <active.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">{active.label}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{active.desc}</p>
                </Card>
              </motion.div>
            ) : (
              <motion.div key="prompt" variants={fadePop} initial="hidden" animate="show" exit="exit">
                <Card className="rounded-sm border-border/30 bg-card/30 p-5">
                  <p className="font-mono text-sm text-muted-foreground/60 uppercase tracking-wider">
                    Click a <span className="text-primary">?</span> hotspot on the Driver Hub to learn about that component.
                  </p>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress pills */}
          <div className="flex flex-col gap-1.5" role="list" aria-label="Parts to discover">
            {DRIVER_STATION_PARTS.map((part) => {
              const done = visited.has(part.id);
              return (
                <button
                  key={part.id}
                  role="listitem"
                  onClick={() => click(part)}
                  aria-pressed={done}
                  className={`flex items-center gap-2 rounded-sm border px-3 py-2 text-left transition-colors duration-200 ${
                    done
                      ? 'border-emerald-400/25 bg-emerald-400/5 text-emerald-300/80'
                      : 'border-border/30 bg-card/20 text-muted-foreground hover:border-primary/30 hover:text-foreground'
                  }`}
                >
                  {done
                    ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                    : <span className="h-3.5 w-3.5 rounded-full border border-muted-foreground/30 shrink-0" aria-hidden="true" />
                  }
                  <span className="font-mono text-xs uppercase tracking-wider">{part.label}</span>
                </button>
              );
            })}
          </div>

          <Button
            disabled={!allVisited}
            onClick={onComplete}
            className="w-full rounded-sm font-mono uppercase tracking-widest text-xs h-10 bg-primary text-primary-foreground hover:brightness-110 disabled:opacity-40 transition-all group"
            aria-label={allVisited ? 'Proceed to next step' : 'Discover all parts to continue'}
          >
            Next Step
            <ChevronRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Step 2 — Gamepad Zones ───────────────────────────────────────────────────

function GamepadStep({ onComplete }: { onComplete: () => void }) {
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [active,  setActive]  = useState<GamepadZone | null>(null);

  const allVisited = GAMEPAD_ZONES.every((z) => visited.has(z.id));

  function click(zone: GamepadZone) {
    setVisited((prev) => new Set([...prev, zone.id]));
    setActive(zone);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-mono text-lg font-bold uppercase tracking-wider mb-1">Gamepad Controls</h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Each gamepad input maps to a robot action in your OpMode code. Click every zone to see how they're typically used.
        </p>
        <div className="flex flex-wrap gap-1.5 mt-2">
          <FTCInlineIllustration name="controller" label="Gamepad" size={24} />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">

        {/* Gamepad SVG illustration with clickable zones */}
        <div className="relative mx-auto w-full max-w-[400px]">
          {/* Controller body */}
          <svg viewBox="0 0 400 260" className="w-full" aria-hidden="true">
            {/* Main body */}
            <path
              d="M 80 80 Q 80 40 120 40 L 280 40 Q 320 40 320 80 L 340 200 Q 345 240 300 240 L 260 240 Q 240 220 200 220 Q 160 220 140 240 L 100 240 Q 55 240 60 200 Z"
              fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2"
            />
            {/* Left grip */}
            <ellipse cx="95" cy="210" rx="35" ry="30" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
            {/* Right grip */}
            <ellipse cx="305" cy="210" rx="35" ry="30" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
            {/* Left joystick base */}
            <circle cx="128" cy="148" r="28" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="1.5" />
            <circle cx="128" cy="148" r="16" fill="hsl(var(--background))" stroke="hsl(var(--primary))" strokeOpacity="0.4" strokeWidth="1" />
            {/* Right joystick base */}
            <circle cx="245" cy="165" r="28" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="1.5" />
            <circle cx="245" cy="165" r="16" fill="hsl(var(--background))" stroke="hsl(var(--primary))" strokeOpacity="0.4" strokeWidth="1" />
            {/* ABXY cluster */}
            <circle cx="295" cy="110" r="11" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="1.5" />
            <text x="295" y="114" textAnchor="middle" fontSize="9" fill="hsl(var(--primary))" fontFamily="monospace">A</text>
            <circle cx="314" cy="95"  r="11" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="1.5" />
            <text x="314" y="99"  textAnchor="middle" fontSize="9" fill="hsl(var(--primary))" fontFamily="monospace">B</text>
            <circle cx="276" cy="95"  r="11" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="1.5" />
            <text x="276" y="99"  textAnchor="middle" fontSize="9" fill="hsl(var(--primary))" fontFamily="monospace">X</text>
            <circle cx="295" cy="80"  r="11" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="1.5" />
            <text x="295" y="84"  textAnchor="middle" fontSize="9" fill="hsl(var(--primary))" fontFamily="monospace">Y</text>
            {/* Left trigger */}
            <rect x="65"  y="38" width="65" height="20" rx="6" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="1.5" />
            <text x="97"  y="53" textAnchor="middle" fontSize="8" fill="hsl(var(--muted-foreground))" fontFamily="monospace">LT</text>
            {/* Right trigger */}
            <rect x="270" y="38" width="65" height="20" rx="6" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="1.5" />
            <text x="302" y="53" textAnchor="middle" fontSize="8" fill="hsl(var(--muted-foreground))" fontFamily="monospace">RT</text>
          </svg>

          {/* Clickable zones overlaid */}
          {GAMEPAD_ZONES.map((zone) => {
            const done = visited.has(zone.id);
            return (
              <button
                key={zone.id}
                onClick={() => click(zone)}
                style={{
                  position:  'absolute',
                  top:       zone.top,
                  left:      zone.left,
                  width:     zone.w,
                  height:    zone.h,
                  transform: 'translate(-50%, -50%)',
                }}
                aria-label={`Learn about ${zone.label}`}
                aria-pressed={done}
                className={`rounded-full border-2 transition-all duration-200 ${
                  done
                    ? 'border-emerald-400/70 bg-emerald-400/15 shadow-[0_0_10px_rgba(52,211,153,0.25)]'
                    : 'border-primary/50 bg-primary/5 hover:bg-primary/15 hover:border-primary shadow-[0_0_8px_rgba(0,255,255,0.15)]'
                }`}
              />
            );
          })}
        </div>

        {/* Info panel */}
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="wait">
            {active ? (
              <motion.div key={active.id} variants={fadePop} initial="hidden" animate="show" exit="exit">
                <Card className="rounded-sm border-primary/30 bg-primary/5 p-5 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-px bg-primary/30" aria-hidden="true" />
                  <div className="flex items-center gap-2 mb-3">
                    <Gamepad2 className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">{active.label}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{active.desc}</p>
                </Card>
              </motion.div>
            ) : (
              <motion.div key="prompt" variants={fadePop} initial="hidden" animate="show" exit="exit">
                <Card className="rounded-sm border-border/30 bg-card/30 p-5">
                  <p className="font-mono text-sm text-muted-foreground/60 uppercase tracking-wider">
                    Click a zone on the gamepad to learn its role in an OpMode.
                  </p>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress pills */}
          <div
            className="grid grid-cols-2 gap-1.5"
            role="list"
            aria-label="Gamepad zones to explore"
          >
            {GAMEPAD_ZONES.map((zone) => {
              const done = visited.has(zone.id);
              return (
                <button
                  key={zone.id}
                  role="listitem"
                  onClick={() => click(zone)}
                  aria-pressed={done}
                  className={`flex items-center gap-2 rounded-sm border px-2.5 py-1.5 text-left transition-colors ${
                    done
                      ? 'border-emerald-400/25 bg-emerald-400/5 text-emerald-300/80'
                      : 'border-border/30 bg-card/20 text-muted-foreground hover:border-primary/30 hover:text-foreground'
                  }`}
                >
                  {done
                    ? <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0" aria-hidden="true" />
                    : <span className="h-3 w-3 rounded-full border border-muted-foreground/30 shrink-0" aria-hidden="true" />
                  }
                  <span className="font-mono text-[10px] uppercase tracking-wide">{zone.label}</span>
                </button>
              );
            })}
          </div>

          <Button
            disabled={!allVisited}
            onClick={onComplete}
            className="w-full rounded-sm font-mono uppercase tracking-widest text-xs h-10 bg-primary text-primary-foreground hover:brightness-110 disabled:opacity-40 transition-all group"
            aria-label={allVisited ? 'Proceed to next step' : 'Explore all zones to continue'}
          >
            Next Step
            <ChevronRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Step 3 — Robot Connection ────────────────────────────────────────────────

type ConnStatus = 'disconnected' | 'connecting' | 'connected';

function RobotConnectionStep({ onComplete }: { onComplete: () => void }) {
  const [status, setStatus] = useState<ConnStatus>('disconnected');

  function connect() {
    setStatus('connecting');
    setTimeout(() => setStatus('connected'), 2200);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-mono text-lg font-bold uppercase tracking-wider mb-1">Robot Connection</h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Before any OpMode can run, the Driver Hub must connect wirelessly to the robot's Control Hub.
          Press <span className="text-primary font-semibold">Connect</span> to establish the link.
        </p>
      </div>

      {/* Connection diagram */}
      <div className="relative flex items-center justify-center gap-0 flex-col sm:flex-row">

        {/* Driver Station box */}
        <motion.div
          className="relative"
          animate={status === 'connected' ? { x: 8 } : { x: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        >
          <Card className={`rounded-sm border p-6 flex flex-col items-center gap-3 w-40 transition-colors duration-500 ${
            status === 'connected' ? 'border-emerald-400/50 bg-emerald-400/5' : 'border-border/40 bg-card/30'
          }`}>
            <Monitor className={`h-10 w-10 transition-colors duration-500 ${status === 'connected' ? 'text-emerald-400' : 'text-muted-foreground/50'}`} aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70">Driver Hub</span>
            <div className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${
              status === 'connected' ? 'text-emerald-400' : 'text-muted-foreground/40'
            }`}>
              <span className={`h-2 w-2 rounded-full transition-colors duration-500 ${
                status === 'connected' ? 'bg-emerald-400' : 'bg-muted-foreground/30'
              }`} aria-hidden="true" />
              {status === 'connected' ? 'Online' : 'Standby'}
            </div>
          </Card>
        </motion.div>

        {/* Signal / arrow */}
        <div className="relative flex items-center justify-center w-24 h-16 sm:h-auto sm:w-24 shrink-0" aria-hidden="true">
          {/* Pulsing radio rings when connecting */}
          <AnimatePresence>
            {status === 'connecting' && [0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="absolute inset-0 rounded-full border border-primary/40"
                initial={{ scale: 0.3, opacity: 0.8 }}
                animate={{ scale: 1.8, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: i * 0.35, duration: 1.1, repeat: Infinity, ease: 'easeOut' }}
              />
            ))}
          </AnimatePresence>

          <Wifi className={`h-6 w-6 transition-colors duration-500 ${
            status === 'connected'   ? 'text-emerald-400'
            : status === 'connecting' ? 'text-primary animate-pulse'
            : 'text-muted-foreground/30'
          }`} />
        </div>

        {/* Robot box */}
        <motion.div
          animate={status === 'connected' ? { x: -8 } : { x: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        >
          <Card className={`rounded-sm border p-6 flex flex-col items-center gap-3 w-40 transition-colors duration-500 ${
            status === 'connected' ? 'border-emerald-400/50 bg-emerald-400/5' : 'border-border/40 bg-card/30'
          }`}>
            <Radio className={`h-10 w-10 transition-colors duration-500 ${status === 'connected' ? 'text-emerald-400' : 'text-muted-foreground/50'}`} aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70">Control Hub</span>
            <div className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${
              status === 'connected' ? 'text-emerald-400' : 'text-muted-foreground/40'
            }`}>
              <span className={`h-2 w-2 rounded-full transition-colors duration-500 ${
                status === 'connected' ? 'bg-emerald-400' : 'bg-muted-foreground/30'
              }`} aria-hidden="true" />
              {status === 'connected' ? 'Online' : 'Waiting'}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Status label */}
      <AnimatePresence mode="wait">
        <motion.div
          key={status}
          variants={fadePop} initial="hidden" animate="show" exit="exit"
          className="flex flex-col items-center gap-2"
        >
          <div className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2 font-mono text-sm uppercase tracking-widest transition-colors duration-500 ${
            status === 'connected'
              ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-400'
              : status === 'connecting'
              ? 'border-primary/50 bg-primary/10 text-primary'
              : 'border-red-400/30 bg-red-400/5 text-red-400/80'
          }`}>
            <span aria-hidden="true">
              {status === 'connected' ? '🟢' : status === 'connecting' ? '🟡' : '🔴'}
            </span>
            {status === 'connected'   ? 'Connected'
             : status === 'connecting' ? 'Connecting…'
             : 'Not Connected'}
          </div>

          {status === 'connected' && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-sm text-muted-foreground max-w-sm leading-relaxed"
            >
              The Driver Hub found the Control Hub's Wi-Fi network and established a secure connection.
              You can now select an OpMode and run your robot.
            </motion.p>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Actions */}
      <div className="flex gap-3 justify-center flex-wrap">
        {status === 'disconnected' && (
          <Button
            onClick={connect}
            className="rounded-sm font-mono uppercase tracking-widest text-xs h-10 px-8 bg-primary text-primary-foreground hover:brightness-110 transition-all group"
          >
            <Wifi className="mr-1.5 h-3.5 w-3.5 transition-transform group-hover:scale-110" aria-hidden="true" />
            Connect
          </Button>
        )}
        {status === 'connecting' && (
          <Button disabled className="rounded-sm font-mono uppercase tracking-widest text-xs h-10 px-8 opacity-60">
            Connecting…
          </Button>
        )}
        {status === 'connected' && (
          <Button
            onClick={onComplete}
            className="rounded-sm font-mono uppercase tracking-widest text-xs h-10 px-8 bg-primary text-primary-foreground hover:brightness-110 transition-all group"
          >
            Next Step
            <ChevronRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}

// ─── Step 4 — TeleOp Workflow Sequence ────────────────────────────────────────

function WorkflowSequenceStep({ onComplete }: { onComplete: () => void }) {
  const [items,     setItems]     = useState<SequenceItem[]>(SCRAMBLED_START);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [dragging,  setDragging]  = useState<number | null>(null);
  const [dragOver,  setDragOver]  = useState<number | null>(null);
  const dragItem                  = useRef<number | null>(null);

  function handleDragStart(i: number) { dragItem.current = i; setDragging(i); }
  function handleDragEnter(i: number) { setDragOver(i); }
  function handleDragEnd() {
    if (dragItem.current !== null && dragOver !== null && dragItem.current !== dragOver) {
      const next = [...items];
      const [moved] = next.splice(dragItem.current, 1);
      next.splice(dragOver, 0, moved);
      setItems(next);
    }
    dragItem.current = null;
    setDragging(null);
    setDragOver(null);
  }
  function handleItemKeyDown(e: React.KeyboardEvent, fromIndex: number) {
    if (submitted) return;
    const toIndex = e.key === 'ArrowUp' ? fromIndex - 1 : e.key === 'ArrowDown' ? fromIndex + 1 : null;
    if (toIndex === null || toIndex < 0 || toIndex >= items.length) return;
    e.preventDefault();
    const next = [...items];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    setItems(next);
  }

  function handleSubmit() {
    const correct = items.every((item, i) => item.id === CORRECT_ORDER[i]);
    setSubmitted(true);
    setIsCorrect(correct);
  }
  function handleRetry() { setItems(SCRAMBLED_START); setSubmitted(false); setIsCorrect(false); }

  // Explanations for each correct step shown on right pass
  const STEP_EXPLANATIONS: Record<string, string> = {
    s1: 'Always connect first — no connection means no robot control.',
    s2: 'TeleOp OpModes appear in a list. Select yours before pressing INIT.',
    s3: 'INIT runs init() — hardware is configured but the robot doesn\'t move yet.',
    s4: 'Waiting for the referee ensures you don\'t break rules by moving early.',
    s5: 'PLAY calls loop() repeatedly. The robot is now live!',
    s6: 'Gamepad inputs flow into loop() — full control is yours.',
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-mono text-lg font-bold uppercase tracking-wider mb-1">TeleOp Workflow Challenge</h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Put the 6 steps of a TeleOp match into the correct order.
          Drag to reorder, or use <span className="text-primary font-mono">↑ ↓</span> arrow keys when focused.
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-[0.3em]">
          Drag · or arrow keys when focused
        </span>
        {submitted && !isCorrect && (
          <Button
            variant="ghost" size="sm"
            onClick={handleRetry}
            className="font-mono text-[10px] text-primary/70 uppercase tracking-widest hover:text-primary hover:bg-transparent h-auto py-0 px-0 gap-1"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" /> Try Again
          </Button>
        )}
      </div>

      <div
        className="flex flex-col gap-2"
        role="list"
        aria-label="TeleOp workflow steps — drag or use arrow keys to reorder"
      >
        {items.map((item, i) => {
          const correctAtPos   = submitted && item.id === CORRECT_ORDER[i];
          const wrongAtPos     = submitted && item.id !== CORRECT_ORDER[i];
          const isDraggingThis = dragging === i;
          const isDragTarget   = dragOver === i && dragging !== i;

          return (
            <motion.div
              key={item.id}
              role="listitem"
              layout
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              draggable={!submitted}
              tabIndex={submitted ? -1 : 0}
              aria-label={`Step ${i + 1}: ${item.label}. ${item.detail}.${correctAtPos ? ' Correct position.' : wrongAtPos ? ' Wrong position.' : ' Press Up or Down arrow to move.'}`}
              onDragStart={() => handleDragStart(i)}
              onDragEnter={() => handleDragEnter(i)}
              onDragEnd={handleDragEnd}
              onDragOver={(e) => e.preventDefault()}
              onKeyDown={(e) => handleItemKeyDown(e, i)}
              className={`rounded-sm border px-4 py-3 flex items-start gap-3 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-background ${
                isDraggingThis  ? 'opacity-40 scale-[0.98]'
                : isDragTarget  ? 'border-primary/60 bg-primary/10 shadow-[0_0_12px_rgba(0,255,255,0.15)]'
                : correctAtPos  ? 'border-emerald-400/50 bg-emerald-400/[0.06] cursor-default'
                : wrongAtPos    ? 'border-red-400/50 bg-red-400/[0.06] cursor-default'
                : 'border-border/30 bg-card/30 cursor-grab active:cursor-grabbing hover:border-primary/30'
              }`}
            >
              {!submitted && (
                <GripVertical className="h-4 w-4 text-muted-foreground/30 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <span aria-hidden="true"
                className={`shrink-0 mt-0.5 w-6 h-6 rounded-sm border flex items-center justify-center font-mono text-[10px] font-bold ${
                  correctAtPos ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-400'
                  : wrongAtPos ? 'border-red-400/50 bg-red-400/15 text-red-400'
                  : 'border-border/40 bg-card/30 text-muted-foreground/40'
                }`}
              >
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className={`font-mono text-sm font-semibold ${
                  correctAtPos ? 'text-emerald-300' : wrongAtPos ? 'text-red-300' : 'text-foreground/80'
                }`}>
                  {item.label}
                </p>
                <p className="font-mono text-[10px] text-muted-foreground/50 mt-0.5">{item.detail}</p>
                {correctAtPos && (
                  <p className="font-mono text-[10px] text-emerald-400/70 mt-1 italic">{STEP_EXPLANATIONS[item.id]}</p>
                )}
              </div>
              {correctAtPos && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />}
              {wrongAtPos    && <X           className="h-4 w-4 text-red-400   shrink-0 mt-0.5" aria-hidden="true" />}
            </motion.div>
          );
        })}
      </div>

      {!submitted ? (
        <Button
          onClick={handleSubmit}
          className="rounded-sm font-mono uppercase tracking-widest text-xs h-10 px-8 bg-primary text-primary-foreground hover:brightness-110 transition-all self-start"
        >
          Check Order
        </Button>
      ) : isCorrect ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-4"
        >
          <Card className="rounded-sm border-emerald-400/30 bg-emerald-400/5 p-4">
            <div className="flex items-center gap-2 text-emerald-400 mb-2">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider font-bold">Perfect Order!</span>
            </div>
            <p className="text-sm text-muted-foreground/80 leading-relaxed">
              That's the full TeleOp workflow. CONNECT → SELECT → INIT → WAIT → PLAY → DRIVE. Memorize it — you'll run through it every match.
            </p>
          </Card>
          <Button
            onClick={onComplete}
            className="rounded-sm font-mono uppercase tracking-widest text-xs h-10 px-8 bg-primary text-primary-foreground hover:brightness-110 transition-all self-start group"
          >
            Start Mission Check
            <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Button>
        </motion.div>
      ) : (
        <Card className="rounded-sm border-red-400/25 bg-red-400/5 p-4">
          <div className="flex items-center gap-2 text-red-400 mb-1">
            <X className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-wider font-bold">Not quite right</span>
          </div>
          <p className="text-sm text-muted-foreground/70">Some steps are out of order. Review the highlighted items and try again.</p>
        </Card>
      )}
    </div>
  );
}

// ─── Quiz question card ───────────────────────────────────────────────────────

function QuizCard({
  question, questionNumber, totalQuestions,
  onAnswer,
}: {
  question:        QuizQuestion;
  questionNumber:  number;
  totalQuestions:  number;
  onAnswer:        (correct: boolean, choiceIndex: number) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;

  function choose(i: number) {
    if (answered) return;
    setSelected(i);
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        variants={slideUp} initial="hidden" animate="show" exit="exit"
        className="flex flex-col gap-5"
      >
        {/* Progress + count */}
        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
          <span>Question {questionNumber} / {totalQuestions}</span>
          <div
            className="flex gap-1"
            role="progressbar"
            aria-valuenow={questionNumber - 1}
            aria-valuemin={0}
            aria-valuemax={totalQuestions}
            aria-label={`Question ${questionNumber} of ${totalQuestions}`}
          >
            {Array.from({ length: totalQuestions }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-6 rounded-[2px] transition-colors ${
                  i < questionNumber - 1  ? 'bg-emerald-400/70'
                  : i === questionNumber - 1 ? 'bg-primary'
                  : 'bg-primary/15'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Question */}
        <p className="font-mono text-base font-semibold leading-snug">{question.question}</p>

        {/* Choices */}
        <div className="flex flex-col gap-2.5" role="radiogroup" aria-label={question.question}>
          {question.choices.map((choice, i) => {
            const isSelected = selected === i;
            const isCorrect  = i === question.correctIndex;
            let stateClass = 'border-border/30 bg-card/30 hover:border-primary/40 hover:bg-primary/5';
            if (answered) {
              if (isCorrect)           stateClass = 'border-emerald-400/50 bg-emerald-400/8 text-emerald-300';
              else if (isSelected)     stateClass = 'border-red-400/50 bg-red-400/8 text-red-300';
              else                     stateClass = 'border-border/20 opacity-50';
            } else if (isSelected) {
              stateClass = 'border-primary/60 bg-primary/10';
            }

            return (
              <button
                key={i}
                role="radio"
                aria-checked={isSelected}
                aria-disabled={answered}
                onClick={() => choose(i)}
                disabled={answered}
                className={`rounded-sm border px-4 py-3 text-left flex items-center gap-3 transition-all duration-200 group ${stateClass} disabled:cursor-default`}
              >
                <span aria-hidden="true"
                  className={`shrink-0 h-5 w-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold font-mono transition-colors ${
                    answered && isCorrect  ? 'border-emerald-400 bg-emerald-400/20 text-emerald-400'
                    : answered && isSelected ? 'border-red-400 bg-red-400/20 text-red-400'
                    : isSelected           ? 'border-primary bg-primary/20 text-primary'
                    : 'border-muted-foreground/30 text-muted-foreground/50'
                  }`}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-sm leading-snug">{choice}</span>
                {answered && isCorrect  && <CheckCircle2 className="h-4 w-4 text-emerald-400 ml-auto shrink-0" aria-label="Correct answer" />}
                {answered && isSelected && !isCorrect && <X className="h-4 w-4 text-red-400 ml-auto shrink-0" aria-label="Incorrect answer" />}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        <AnimatePresence>
          {answered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <Card className={`rounded-sm border p-4 ${
                selected === question.correctIndex
                  ? 'border-emerald-400/30 bg-emerald-400/5'
                  : 'border-amber-400/30 bg-amber-400/5'
              }`}>
                <p className="font-mono text-[10px] uppercase tracking-wider mb-2 text-muted-foreground/60">
                  {selected === question.correctIndex ? '✅ Correct!' : '❌ Not quite —'}
                </p>
                <p className="text-sm text-muted-foreground/80 leading-relaxed">{question.explanation}</p>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Advance */}
        <AnimatePresence>
          {answered && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Button
                onClick={() => onAnswer(selected === question.correctIndex, selected!)}
                className="rounded-sm font-mono uppercase tracking-widest text-xs h-10 px-8 bg-primary text-primary-foreground hover:brightness-110 transition-all group"
              >
                {questionNumber < totalQuestions ? 'Next Question' : 'See Results'}
                <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Results screen ───────────────────────────────────────────────────────────

function ResultsScreen({
  score, answers,
  onComplete, onReview, onRetake,
}: {
  score:      number;
  answers:    { choiceIndex: number; correct: boolean }[];
  onComplete: () => void;
  onReview:   () => void;
  onRetake:   () => void;
}) {
  const passed = score >= PASS_SCORE;

  return (
    <motion.div
      variants={slideUp} initial="hidden" animate="show"
      className="flex flex-col items-center gap-6 text-center py-4"
    >
      <div className={`h-20 w-20 rounded-full border-2 flex items-center justify-center text-4xl shadow-[0_0_30px_rgba(0,255,255,0.2)] ${
        passed ? 'border-emerald-400/50 bg-emerald-400/10' : 'border-amber-400/50 bg-amber-400/10'
      }`} aria-hidden="true">
        {passed ? '🎮' : '📋'}
      </div>

      <div>
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2">Mission Check Complete</p>
        <h2 className="font-mono text-3xl font-bold uppercase tracking-wider">
          {score} / {answers.length}
        </h2>
        <p className="font-mono text-sm text-muted-foreground/70 mt-1">
          {passed ? 'Mission passed!' : 'Keep studying and try again.'}
        </p>
      </div>

      {/* Score dots */}
      <div className="flex gap-2" role="list" aria-label="Question results">
        {answers.map((a, i) => (
          <div
            key={i}
            role="listitem"
            aria-label={`Question ${i + 1}: ${a.correct ? 'correct' : 'incorrect'}`}
            className={`h-3 w-3 rounded-full ${a.correct ? 'bg-emerald-400' : 'bg-red-400/70'}`}
          />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
        {passed ? (
          <Button
            onClick={onComplete}
            className="flex-1 rounded-sm font-mono uppercase tracking-widest text-xs h-11 bg-primary text-primary-foreground hover:brightness-110 transition-all"
          >
            <Award className="mr-1.5 h-4 w-4" aria-hidden="true" />
            Claim Reward
          </Button>
        ) : (
          <>
            <Button
              onClick={onRetake}
              variant="outline"
              className="flex-1 rounded-sm font-mono uppercase tracking-widest text-xs h-11 border-border/40 hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <RotateCcw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Retake Quiz
            </Button>
            <Button
              onClick={onReview}
              className="flex-1 rounded-sm font-mono uppercase tracking-widest text-xs h-11 bg-primary text-primary-foreground hover:brightness-110 transition-all"
            >
              Review Answers
            </Button>
          </>
        )}
      </div>
    </motion.div>
  );
}

// ─── Review screen ────────────────────────────────────────────────────────────

function ReviewScreen({
  questions, answers, onRetake,
}: {
  questions: QuizQuestion[];
  answers: { choiceIndex: number; correct: boolean }[];
  onRetake: () => void;
}) {
  return (
    <motion.div variants={slideUp} initial="hidden" animate="show" className="flex flex-col gap-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="font-mono text-lg font-bold uppercase tracking-wider">Review Answers</h2>
        <Button
          variant="outline" size="sm"
          onClick={onRetake}
          className="rounded-sm font-mono text-[10px] uppercase tracking-widest border-border/40 hover:border-primary/50 hover:bg-primary/5 gap-1"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" /> Retake Quiz
        </Button>
      </div>

      {questions.map((q, qi) => {
        const a         = answers[qi];
        const userChoice = q.choices[a?.choiceIndex ?? -1];
        const correct    = a?.correct ?? false;

        return (
          <Card key={q.id} className={`rounded-sm border p-5 ${correct ? 'border-emerald-400/25 bg-emerald-400/[0.04]' : 'border-red-400/25 bg-red-400/[0.04]'}`}>
            <div className="flex items-start gap-3">
              {correct
                ? <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                : <X           className="h-4 w-4 text-red-400   shrink-0 mt-0.5" aria-hidden="true" />}
              <div className="flex flex-col gap-2.5 min-w-0">
                <p className="font-mono text-sm font-semibold">{q.question}</p>
                {!correct && (
                  <p className="font-mono text-xs text-red-400/80">
                    <span className="text-muted-foreground/50">Your answer: </span>{userChoice ?? 'No answer'}
                  </p>
                )}
                <p className="font-mono text-xs text-emerald-400/80">
                  <span className="text-muted-foreground/50">Correct: </span>{q.choices[q.correctIndex]}
                </p>
                <p className="text-xs text-muted-foreground/70 leading-relaxed border-t border-border/20 pt-2 mt-1">
                  {q.explanation}
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </motion.div>
  );
}

// ─── Mission Complete screen ──────────────────────────────────────────────────

function MissionCompleteScreen() {
  return (
    <motion.div
      variants={slideUp} initial="hidden" animate="show"
      className="flex flex-col items-center gap-6 py-8 text-center"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        className="h-24 w-24 rounded-full border-2 border-primary/50 bg-primary/10 flex items-center justify-center text-5xl shadow-[0_0_40px_rgba(0,255,255,0.3)]"
        aria-hidden="true"
      >
        🎮
      </motion.div>

      <div>
        <p className="font-mono text-xs text-primary uppercase tracking-[0.3em] mb-2">Mission Complete</p>
        <h2 className="font-mono text-3xl font-bold uppercase tracking-wider mb-1">Connect &amp; Drive</h2>
        <p className="text-muted-foreground/70">You're ready to take the driver's seat.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
        <div className="flex items-center gap-3 rounded-sm border border-primary/30 bg-primary/5 px-5 py-3">
          <Zap className="h-5 w-5 text-primary" aria-hidden="true" />
          <div className="text-left">
            <p className="font-mono text-xs text-muted-foreground/60 uppercase tracking-wider">XP Earned</p>
            <p className="font-mono text-xl font-bold text-primary">+{MISSION_XP}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-sm border border-amber-400/30 bg-amber-400/5 px-5 py-3">
          <Award className="h-5 w-5 text-amber-400" aria-hidden="true" />
          <div className="text-left">
            <p className="font-mono text-xs text-muted-foreground/60 uppercase tracking-wider">Badge Unlocked</p>
            <p className="font-mono text-sm font-bold text-amber-400">🎮 Driver Ready</p>
          </div>
        </div>
      </div>

      <Link href="/mission-control">
        <Button className="h-12 px-10 rounded-sm font-mono uppercase tracking-widest text-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] transition-all group">
          Return to Mission Control
          <ChevronRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Button>
      </Link>
    </motion.div>
  );
}

// ─── Root challenge component ─────────────────────────────────────────────────

export function ConnectAndDriveChallenge() {
  const { completeMission, isMissionComplete } = useProgress();

  const [screen,      setScreen]     = useState<Screen>('lesson');
  const [lessonStep,  setLessonStep] = useState<LessonStep>(1);
  const [shuffledQ, setShuffledQ]   = useState(() => shuffleQuestions(QUIZ_QUESTIONS));
  const [quizIndex,   setQuizIndex]  = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<{ choiceIndex: number; correct: boolean }[]>([]);
  const [missionDone, setMissionDone] = useState(isMissionComplete(MISSION_ID));

  const TOTAL_LESSON_STEPS = 4;

  function advanceLesson() {
    if (lessonStep < TOTAL_LESSON_STEPS) {
      setLessonStep((prev) => (prev + 1) as LessonStep);
    } else {
      setScreen('quiz');
    }
  }

  function handleQuizAnswer(correct: boolean, choiceIndex: number) {
    const newAnswers = [...quizAnswers, { choiceIndex, correct }];
    setQuizAnswers(newAnswers);
    if (quizIndex + 1 < shuffledQ.length) {
      setQuizIndex((i) => i + 1);
    } else {
      setScreen('results');
    }
  }

  function retakeQuiz() {
    setShuffledQ(shuffleQuestions(QUIZ_QUESTIONS));
    setQuizIndex(0);
    setQuizAnswers([]);
    setScreen('quiz');
  }

  function claimReward() {
    if (!missionDone) {
      completeMission(MISSION_ID, MISSION_XP);
      setMissionDone(true);
    }
    setScreen('lesson'); // show complete screen (missionDone=true)
  }

  const quizScore = quizAnswers.filter((a) => a.correct).length;

  // ── If already completed, show the complete screen ──
  if (missionDone) {
    return (
      <div className="max-w-2xl mx-auto">
        <MissionCompleteScreen />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Back link */}
      <Link
        href="/mission-control"
        className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-widest hover:text-primary transition-colors group mb-6"
      >
        <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
        Mission Control
      </Link>

      {/* Mission header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[10px] text-primary/70 uppercase tracking-widest">MSN-003</span>
            <span className="h-px w-6 bg-primary/30" aria-hidden="true" />
            <span className="font-mono text-[10px] text-muted-foreground/60 uppercase tracking-wider">Connect &amp; Drive</span>
          </div>
          <h1 className="font-mono text-xl font-bold uppercase tracking-wider">
            {screen === 'lesson' ? `Step ${lessonStep} / ${TOTAL_LESSON_STEPS}` : screen === 'quiz' ? `Mission Check — Q${quizIndex + 1}` : 'Results'}
          </h1>
        </div>
        <div className="flex items-center gap-2" aria-hidden="true">
          <Zap className="h-3.5 w-3.5 text-primary" />
          <span className="font-mono text-xs text-primary font-medium">{MISSION_XP} XP</span>
        </div>
      </div>

      {/* Step progress (lesson only) */}
      {screen === 'lesson' && (
        <div
          className="flex gap-1.5 mb-8"
          role="progressbar"
          aria-valuenow={lessonStep}
          aria-valuemin={1}
          aria-valuemax={TOTAL_LESSON_STEPS}
          aria-label={`Lesson progress: step ${lessonStep} of ${TOTAL_LESSON_STEPS}`}
        >
          {Array.from({ length: TOTAL_LESSON_STEPS }).map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                i < lessonStep     ? 'bg-primary shadow-[0_0_6px_rgba(0,255,255,0.4)]'
                : i === lessonStep ? 'bg-primary/40'
                : 'bg-primary/10'
              }`}
            />
          ))}
        </div>
      )}

      {/* Main content */}
      <Card className="rounded-sm border-border/40 bg-card/30 p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/30" aria-hidden="true" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/30" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/30" aria-hidden="true" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/30" aria-hidden="true" />

        <AnimatePresence mode="wait">
          {screen === 'lesson' && lessonStep === 1 && (
            <motion.div key="s1" variants={slideUp} initial="hidden" animate="show" exit="exit">
              <DriverStationStep onComplete={advanceLesson} />
            </motion.div>
          )}
          {screen === 'lesson' && lessonStep === 2 && (
            <motion.div key="s2" variants={slideUp} initial="hidden" animate="show" exit="exit">
              <GamepadStep onComplete={advanceLesson} />
            </motion.div>
          )}
          {screen === 'lesson' && lessonStep === 3 && (
            <motion.div key="s3" variants={slideUp} initial="hidden" animate="show" exit="exit">
              <RobotConnectionStep onComplete={advanceLesson} />
            </motion.div>
          )}
          {screen === 'lesson' && lessonStep === 4 && (
            <motion.div key="s4" variants={slideUp} initial="hidden" animate="show" exit="exit">
              <WorkflowSequenceStep onComplete={advanceLesson} />
            </motion.div>
          )}
          {screen === 'quiz' && (
            <motion.div key={`q-${quizIndex}`} variants={slideUp} initial="hidden" animate="show" exit="exit">
              <QuizCard
                question={shuffledQ[quizIndex]}
                questionNumber={quizIndex + 1}
                totalQuestions={shuffledQ.length}
                onAnswer={handleQuizAnswer}
              />
            </motion.div>
          )}
          {screen === 'results' && (
            <motion.div key="results" variants={slideUp} initial="hidden" animate="show" exit="exit">
              <ResultsScreen
                score={quizScore}
                answers={quizAnswers}
                onComplete={claimReward}
                onReview={() => setScreen('review')}
                onRetake={retakeQuiz}
              />
            </motion.div>
          )}
          {screen === 'review' && (
            <motion.div key="review" variants={slideUp} initial="hidden" animate="show" exit="exit">
              <ReviewScreen questions={shuffledQ} answers={quizAnswers} onRetake={retakeQuiz} />
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}
