import { useState, useRef, useEffect } from 'react';
import { Link } from 'wouter';
import { useProgress } from '@/hooks/useProgress';
import { FTCInlineIllustration } from '@/components/ftc';
import { shuffleQuestions } from '@/utils/shuffleQuiz';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  CheckCircle2, Zap, Award, ChevronLeft, ArrowRight,
  Lock, X, RotateCcw, BookOpen, AlertTriangle, GripVertical,
  Power, Radio, ShieldAlert,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type AppScreen = 'lesson' | 'quiz' | 'results' | 'review';
type LessonStep = 1 | 2 | 3 | 4;

interface QuizQuestion {
  id: string;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

interface SequenceItem {
  id: string;
  label: string;
  detail: string;
}

// ─── Animation variants ───────────────────────────────────────────────────────

const slideUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 160, damping: 22 } },
  exit:   { opacity: 0, y: -10, transition: { duration: 0.15 } },
};

// ─── Quiz Data ────────────────────────────────────────────────────────────────

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What voltage does the standard FTC robot battery supply?',
    choices: ['5V', '9V', '12V', '24V'],
    correctIndex: 2,
    explanation: 'The REV Slim Battery (and equivalent) supplies 12V DC to all robot electronics.',
  },
  {
    id: 'q2',
    question: 'What does a GREEN LED on the Control Hub indicate?',
    choices: ['Error detected', 'Charging in progress', 'Robot is ready', 'No Driver Station connected'],
    correctIndex: 2,
    explanation: 'Green means the Control Hub is powered and ready — all systems nominal.',
  },
  {
    id: 'q3',
    question: 'What is the FIRST step in the correct FTC startup sequence?',
    choices: ['Press PLAY', 'Turn on Driver Station', 'Select OpMode', 'Turn on Robot'],
    correctIndex: 3,
    explanation: 'Always power the robot first. This allows the Control Hub to boot before the Driver Station tries to connect.',
  },
  {
    id: 'q4',
    question: 'What does a RED LED on the Control Hub indicate?',
    choices: ['Connected to Wi-Fi', 'Robot is ready', 'Fault or error', 'Battery fully charged'],
    correctIndex: 2,
    explanation: 'Red indicates a fault — check your connections, battery level, and restart if needed.',
  },
  {
    id: 'q5',
    question: 'Why should you fully charge the battery before each match?',
    choices: [
      'It makes the robot lighter',
      'Voltage sag under load causes inconsistent performance',
      'A full battery runs cooler',
      'The rules require it',
    ],
    correctIndex: 1,
    explanation: 'A partially discharged battery sags under high current draw, causing motors to run slower and autonomous routines to behave inconsistently.',
  },
];

// ─── Startup sequence data ────────────────────────────────────────────────────

const STARTUP_STEPS: SequenceItem[] = [
  { id: 's1', label: 'Turn on Robot',          detail: 'Press the power button on the Control Hub' },
  { id: 's2', label: 'Turn on Driver Station',  detail: 'Power on the Driver Station tablet' },
  { id: 's3', label: 'Select OpMode',           detail: 'Choose your program from the list' },
  { id: 's4', label: 'Press INIT',              detail: 'Initialize all robot hardware' },
  { id: 's5', label: 'Press PLAY',              detail: 'Start running the program' },
];

const CORRECT_ORDER = ['s1', 's2', 's3', 's4', 's5'];

// Fixed initial scrambled order for consistency
const SCRAMBLED_IDS = ['s5', 's2', 's4', 's1', 's3'];
const SCRAMBLED_START = SCRAMBLED_IDS.map((id) => STARTUP_STEPS.find((s) => s.id === id)!);

// ─── Step Objectives Sidebar ──────────────────────────────────────────────────

const LESSON_STEPS = [
  { label: 'Battery Basics' },
  { label: 'Power It On' },
  { label: 'LED Indicators' },
  { label: 'Startup Sequence' },
];

function StepObjectives({ currentStep, completedSteps }: { currentStep: LessonStep; completedSteps: Set<LessonStep> }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em] mb-1">
        Lesson Steps
      </p>
      {LESSON_STEPS.map((step, i) => {
        const stepNum = (i + 1) as LessonStep;
        const done   = completedSteps.has(stepNum);
        const active = stepNum === currentStep && !done;
        const locked = stepNum > currentStep && !done;
        return (
          <div
            key={i}
            className={`relative rounded-sm border px-3 py-2.5 flex items-center gap-2.5 transition-colors duration-300 overflow-hidden ${
              active  ? 'border-primary/35 bg-primary/5'
              : done  ? 'border-border/25 bg-card/20'
              : 'border-border/15 bg-card/5 opacity-35'
            }`}
          >
            {active && (
              <motion.div
                className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary"
                style={{ boxShadow: '0 0 6px rgba(0,255,255,0.6)' }}
                layoutId="stepAccent"
              />
            )}
            <div className="shrink-0 w-4 flex items-center justify-center">
              {done ? (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                </motion.div>
              ) : active ? (
                <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.3, repeat: Infinity }}>
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </motion.div>
              ) : (
                <Lock className="h-3 w-3 text-muted-foreground/25" />
              )}
            </div>
            <span className={`font-mono text-[11px] uppercase tracking-wider transition-colors ${
              done ? 'text-muted-foreground/40 line-through' : active ? 'text-foreground' : 'text-muted-foreground/20'
            }`}>
              {step.label}
            </span>
            <span className="ml-auto font-mono text-[9px] text-muted-foreground/25 tabular-nums">
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Step 1: Battery Intro ────────────────────────────────────────────────────

function BatteryVisual() {
  const [level, setLevel] = useState(0); // 0-4

  useEffect(() => {
    const t = setInterval(() => setLevel((l) => (l + 1) % 5), 700);
    return () => clearInterval(t);
  }, []);

  const bars = [0, 1, 2, 3];

  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 select-none">
      {/* Battery body */}
      <div className="relative">
        {/* Glow halo */}
        <motion.div
          className="absolute inset-0 rounded-lg blur-2xl"
          style={{ background: 'rgba(56,130,246,0.15)' }}
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <svg width="140" height="220" viewBox="0 0 140 220" className="relative z-10">
          {/* Terminal (top cap) */}
          <rect x="45" y="4" width="50" height="16" rx="4"
            fill="rgba(30,35,55,0.9)" stroke="rgba(56,130,246,0.4)" strokeWidth="1.5" />
          <rect x="57" y="0" width="26" height="8" rx="3"
            fill="rgba(56,130,246,0.3)" stroke="rgba(56,130,246,0.6)" strokeWidth="1" />

          {/* Battery casing */}
          <rect x="10" y="18" width="120" height="196" rx="8"
            fill="rgba(18,22,38,0.95)" stroke="rgba(56,130,246,0.35)" strokeWidth="1.5" />

          {/* "12V" label */}
          <text x="70" y="48" textAnchor="middle"
            fill="rgba(56,130,246,0.5)" fontSize="11" fontFamily="ui-monospace,monospace"
            fontWeight="800" letterSpacing="0.08em">12V</text>

          {/* Cell bars */}
          {bars.map((i) => {
            const filled = i < level;
            const barY = 58 + i * 42;
            return (
              <g key={i}>
                <rect x="20" y={barY} width="100" height="30" rx="4"
                  fill={filled ? 'rgba(56,130,246,0.12)' : 'rgba(20,24,40,0.8)'}
                  stroke={filled ? 'rgba(56,130,246,0.5)' : 'rgba(38,44,68,0.6)'}
                  strokeWidth="1" />
                {filled && (
                  <motion.rect
                    x="22" y={barY + 2} width="96" height="26" rx="3"
                    fill="rgba(56,130,246,0.25)"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    style={{ originX: '0%' }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  />
                )}
                {/* Cell label */}
                <text x="70" y={barY + 19} textAnchor="middle"
                  fill={filled ? 'rgba(56,130,246,0.8)' : 'rgba(48,55,80,0.5)'}
                  fontSize="8" fontFamily="ui-monospace,monospace" fontWeight="700">
                  CELL {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Charge label */}
      <div className="font-mono text-xs text-blue-400/70 uppercase tracking-widest tabular-nums">
        {['EMPTY', '25%', '50%', '75%', 'FULL'][level]} CHARGE
      </div>
    </div>
  );
}

// ─── Step 2: Power Button ─────────────────────────────────────────────────────

function PowerButtonVisual({ powered, onPower }: { powered: boolean; onPower: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 select-none">
      {/* Power button */}
      <div className="relative flex items-center justify-center">
        {/* Outer ring glow */}
        <motion.div
          className="absolute w-40 h-40 rounded-full"
          animate={powered
            ? { boxShadow: ['0 0 20px rgba(0,255,255,0.5)', '0 0 50px rgba(0,255,255,0.8)', '0 0 30px rgba(0,255,255,0.5)'] }
            : { boxShadow: ['0 0 8px rgba(0,255,255,0.1)', '0 0 16px rgba(0,255,255,0.2)', '0 0 8px rgba(0,255,255,0.1)'] }
          }
          transition={{ duration: powered ? 0.8 : 2, repeat: Infinity }}
        />
        {/* Button circle */}
        <motion.button
          onClick={onPower}
          disabled={powered}
          aria-label={powered ? 'Robot powered on' : 'Click to power on robot'}
          aria-pressed={powered}
          whileHover={!powered ? { scale: 1.05 } : {}}
          whileTap={!powered ? { scale: 0.95 } : {}}
          animate={powered
            ? { backgroundColor: 'rgba(0,255,255,0.12)', borderColor: 'rgba(0,255,255,0.7)' }
            : { backgroundColor: 'rgba(18,22,38,0.95)', borderColor: 'rgba(0,255,255,0.3)' }
          }
          transition={{ duration: 0.4 }}
          className="relative w-36 h-36 rounded-full border-2 flex items-center justify-center cursor-pointer z-10"
          style={{ background: 'rgba(18,22,38,0.95)' }}
        >
          <motion.div
            animate={powered ? { color: 'rgb(0,255,255)', scale: 1.15 } : { color: 'rgba(0,255,255,0.4)', scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Power className="h-14 w-14" />
          </motion.div>
        </motion.button>
      </div>

      {/* Boot status */}
      <AnimatePresence mode="wait">
        {powered ? (
          <motion.div key="on" variants={slideUp} initial="hidden" animate="show"
            className="flex flex-col items-center gap-2"
          >
            <div className="flex gap-2">
              {['green', 'blue'].map((c, i) => (
                <motion.div key={c}
                  className={`h-3 w-3 rounded-full ${c === 'green' ? 'bg-emerald-400' : 'bg-blue-400'}`}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.3 }}
                  style={{ boxShadow: c === 'green' ? '0 0 10px #34d399' : '0 0 10px #60a5fa' }}
                />
              ))}
            </div>
            <span className="font-mono text-xs text-primary uppercase tracking-[0.2em]">
              System Online
            </span>
          </motion.div>
        ) : (
          <motion.div key="off" variants={slideUp} initial="hidden" animate="show"
            className="font-mono text-xs text-muted-foreground/50 uppercase tracking-widest"
          >
            Click to power on
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Step 3: LED Colors ───────────────────────────────────────────────────────

const LED_STATES = [
  { color: 'emerald', hex: '#34d399', label: 'Green — Ready', detail: 'Robot is powered and waiting for commands' },
  { color: 'blue',    hex: '#60a5fa', label: 'Blue — Connected', detail: 'Driver Station is connected and linked' },
  { color: 'red',     hex: '#f87171', label: 'Red — Error', detail: 'Fault detected — check connections or restart' },
];

function LEDVisual() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveIdx((i) => (i + 1) % LED_STATES.length), 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 select-none">
      {/* Control Hub outline */}
      <div className="relative rounded-lg border border-border/30 bg-[rgba(14,18,32,0.95)] p-6 w-48 flex flex-col items-center gap-4">
        <div className="font-mono text-[9px] text-muted-foreground/40 uppercase tracking-widest">Control Hub</div>

        {/* LED row */}
        <div className="flex gap-4">
          {LED_STATES.map((led, i) => {
            const active = i === activeIdx;
            return (
              <div key={i} className="flex flex-col items-center gap-2">
                <motion.div
                  className="h-5 w-5 rounded-full"
                  animate={active
                    ? { backgroundColor: led.hex, boxShadow: [`0 0 8px ${led.hex}`, `0 0 20px ${led.hex}`, `0 0 8px ${led.hex}`] }
                    : { backgroundColor: 'rgba(28,32,50,0.9)', boxShadow: '0 0 0px transparent' }
                  }
                  transition={{ duration: 0.8, repeat: active ? Infinity : 0 }}
                />
                <span className="font-mono text-[8px] text-muted-foreground/40 uppercase tracking-wide">
                  {led.color === 'emerald' ? 'GRN' : led.color === 'blue' ? 'BLU' : 'RED'}
                </span>
              </div>
            );
          })}
        </div>

        {/* Port labels decoration */}
        <div className="flex gap-1 flex-wrap justify-center">
          {[0,1,2,3].map((i) => (
            <div key={i} className="h-3 w-6 rounded-[2px] border border-border/20 bg-[rgba(20,24,38,0.8)]" />
          ))}
        </div>
        <div className="font-mono text-[8px] text-muted-foreground/20 uppercase tracking-wider">Motor Ports</div>
      </div>

      {/* Active label */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIdx}
          variants={slideUp} initial="hidden" animate="show" exit="exit"
          className="text-center"
        >
          <p className="font-mono text-xs font-bold uppercase tracking-wider mb-1"
            style={{ color: LED_STATES[activeIdx].hex }}>
            {LED_STATES[activeIdx].label}
          </p>
          <p className="font-mono text-[10px] text-muted-foreground/60 max-w-[180px]">
            {LED_STATES[activeIdx].detail}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ─── Step 4: Startup Sequence Drag-and-Drop ───────────────────────────────────

function SequenceBoard({ onComplete }: { onComplete: () => void }) {
  const [items, setItems]             = useState<SequenceItem[]>(SCRAMBLED_START);
  const [submitted, setSubmitted]     = useState(false);
  const [isCorrect, setIsCorrect]     = useState(false);
  const [dragging, setDragging]       = useState<number | null>(null);
  const [dragOver, setDragOver]       = useState<number | null>(null);
  const dragItem                      = useRef<number | null>(null);

  function handleDragStart(index: number) {
    dragItem.current = index;
    setDragging(index);
  }

  function handleDragEnter(index: number) {
    setDragOver(index);
  }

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

  /** Keyboard alternative to drag-and-drop: ↑/↓ arrows move the focused item */
  function handleItemKeyDown(e: React.KeyboardEvent, fromIndex: number) {
    if (submitted) return;
    const toIndex =
      e.key === 'ArrowUp'   ? fromIndex - 1 :
      e.key === 'ArrowDown' ? fromIndex + 1 : null;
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

  function handleRetry() {
    setItems(SCRAMBLED_START);
    setSubmitted(false);
    setIsCorrect(false);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em]">
          Drag to reorder · or use ↑↓ keys when focused
        </p>
        {submitted && !isCorrect && (
          <Button
            variant="ghost" size="sm"
            onClick={handleRetry}
            className="font-mono text-[10px] text-primary/70 uppercase tracking-widest hover:text-primary hover:bg-transparent transition-colors h-auto py-0 px-0 gap-1"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" /> Try Again
          </Button>
        )}
      </div>

      <div
        className="flex flex-col gap-2"
        role="list"
        aria-label="Startup sequence steps — drag or use arrow keys to reorder"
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
              aria-label={`Step ${i + 1}: ${item.label}. ${item.detail}${correctAtPos ? ' — correct position' : wrongAtPos ? ' — wrong position' : '. Press Up or Down arrow to move.'}`}
              onDragStart={() => handleDragStart(i)}
              onDragEnter={() => handleDragEnter(i)}
              onDragEnd={handleDragEnd}
              onDragOver={(e) => e.preventDefault()}
              onKeyDown={(e) => handleItemKeyDown(e, i)}
              className={`rounded-sm border px-4 py-3 flex items-center gap-3 transition-all duration-200 ${
                isDraggingThis  ? 'opacity-40 scale-[0.98]'
                : isDragTarget  ? 'border-primary/60 bg-primary/10 shadow-[0_0_12px_rgba(0,255,255,0.15)]'
                : correctAtPos  ? 'border-emerald-400/50 bg-emerald-400/8 cursor-default'
                : wrongAtPos    ? 'border-red-400/50 bg-red-400/8 cursor-default'
                : 'border-border/30 bg-card/30 cursor-grab active:cursor-grabbing hover:border-primary/30'
              }`}
            >
              {/* Drag handle */}
              {!submitted && (
                <GripVertical className="h-4 w-4 text-muted-foreground/30 shrink-0" aria-hidden="true" />
              )}

              {/* Step number badge */}
              <span
                aria-hidden="true"
                className={`shrink-0 w-6 h-6 rounded-sm border flex items-center justify-center font-mono text-[10px] font-bold ${
                  correctAtPos ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-400'
                  : wrongAtPos ? 'border-red-400/50 bg-red-400/15 text-red-400'
                  : 'border-border/40 bg-card/30 text-muted-foreground/40'
                }`}
              >
                {i + 1}
              </span>

              {/* Labels */}
              <div className="flex-1">
                <p className={`font-mono text-sm font-semibold ${
                  correctAtPos ? 'text-emerald-300'
                  : wrongAtPos ? 'text-red-300'
                  : 'text-foreground/80'
                }`}>
                  {item.label}
                </p>
                <p className="font-mono text-[10px] text-muted-foreground/50 mt-0.5">{item.detail}</p>
              </div>

              {/* Status icon */}
              {correctAtPos && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />}
              {wrongAtPos    && <X           className="h-4 w-4 text-red-400   shrink-0" aria-hidden="true" />}
            </motion.div>
          );
        })}
      </div>

      {/* Feedback / CTA */}
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div key="submit" variants={slideUp} initial="hidden" animate="show" exit="exit">
            <Button onClick={handleSubmit}
              className="w-full h-10 font-mono uppercase tracking-widest text-xs rounded-sm bg-primary/20 border border-primary/40 text-primary hover:bg-primary/30 transition-all duration-200">
              Submit Order
            </Button>
          </motion.div>
        ) : isCorrect ? (
          <motion.div key="correct" variants={slideUp} initial="hidden" animate="show" exit="exit"
            className="flex flex-col gap-3"
          >
            <div className="rounded-sm border border-emerald-400/30 bg-emerald-400/5 px-4 py-3 flex items-center gap-3">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <div>
                <p className="font-mono text-xs font-semibold text-emerald-400 uppercase tracking-wider">Perfect Order!</p>
                <p className="text-xs text-muted-foreground/70 mt-0.5">You've nailed the FTC startup sequence. Ready for the Mission Check?</p>
              </div>
            </div>
            <Button onClick={onComplete}
              className="w-full h-10 font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_18px_rgba(0,255,255,0.35)] transition-all duration-300 group">
              Begin Mission Check
              <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </motion.div>
        ) : (
          <motion.div key="wrong" variants={slideUp} initial="hidden" animate="show" exit="exit"
            className="rounded-sm border border-amber-400/30 bg-amber-400/5 px-4 py-3 flex items-start gap-3"
          >
            <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-mono text-xs font-semibold text-amber-400 uppercase tracking-wider">Not quite right</p>
              <p className="text-xs text-muted-foreground/70 mt-0.5">Some steps are out of order. Red items need to move. Try again!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Quiz ─────────────────────────────────────────────────────────────────────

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
    <motion.div key={qIndex} variants={slideUp} initial="hidden" animate="show" exit="exit"
      className="flex flex-col gap-5 w-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em] mb-0.5">Mission Check // MSN-002</p>
          <h2 className="font-mono text-xl font-bold uppercase tracking-wider">Knowledge Check</h2>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-muted-foreground/60 uppercase tracking-wider tabular-nums">
            {qIndex + 1}/{questions.length}
          </span>
          <div className="flex gap-1">
            {questions.map((_, i) => (
              <div key={i} className={`h-1.5 w-5 rounded-[2px] transition-all duration-500 ${
                i < qIndex        ? 'bg-primary shadow-[0_0_6px_rgba(0,255,255,0.5)]'
                : i === qIndex    ? 'bg-primary/60'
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
            <p className="font-mono text-base font-semibold text-foreground leading-snug">{q.question}</p>
          </div>

          <div className="flex flex-col gap-2">
            {q.choices.map((choice, i) => {
              const isSel  = selected === i;
              const isCorr = i === q.correctIndex;
              type State = 'default' | 'correct' | 'wrong' | 'reveal';
              let state: State = 'default';
              if (answered) {
                if (isSel && correct) state = 'correct';
                else if (isSel)       state = 'wrong';
                else if (isCorr)      state = 'reveal';
              }
              return (
                <button key={i} onClick={() => handleSelect(i)} disabled={answered}
                  className={`w-full text-left rounded-sm border px-4 py-3 flex items-center gap-3 transition-all duration-200 font-mono text-sm ${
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
              <motion.div variants={slideUp} initial="hidden" animate="show" exit="exit"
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

          <AnimatePresence>
            {answered && (
              <motion.div variants={slideUp} initial="hidden" animate="show" exit="exit"
                className="flex justify-end pt-1"
              >
                <Button size="sm" onClick={handleNext}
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
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      className="flex flex-col gap-5 w-full"
    >
      <div>
        <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em] mb-0.5">Mission Check // MSN-002</p>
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
            <span className="text-4xl select-none" role="img" aria-label="battery">🔋</span>
            <div>
              <p className="font-mono text-[10px] text-primary uppercase tracking-[0.35em] mb-1">&gt;_ Power Systems Mastered</p>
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
          <motion.div className="flex flex-col gap-3" initial="hidden" animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
          >
            {([
              { icon: Zap,        color: 'primary', label: 'XP Earned',       value: '+100 XP'      },
              { icon: Award,      color: 'amber',   label: 'Badge Earned',     value: '🔋 Power Expert' },
              { icon: ShieldAlert, color: 'green',  label: 'Mission Unlocked', value: 'Mission 3'    },
            ] as const).map(({ icon: Icon, color, label, value }) => (
              <motion.div key={label}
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

          {lowScore && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              className="rounded-sm border border-amber-400/25 bg-amber-400/5 px-4 py-3 flex items-start gap-3"
            >
              <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground/80 leading-relaxed">
                <span className="text-amber-400 font-semibold font-mono text-xs uppercase tracking-wider">Good effort! </span>
                Review the explanations below before moving on — understanding power systems is key for future missions.
              </p>
            </motion.div>
          )}

          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, type: 'spring', stiffness: 120 }}
            className="flex flex-col gap-3 pt-1"
          >
            {lowScore && (
              <Button size="lg" variant="outline" onClick={onReview}
                className="w-full h-11 font-mono uppercase tracking-widest text-sm rounded-sm border-amber-400/40 text-amber-400 hover:bg-amber-400/10 transition-all duration-300"
              >
                <BookOpen className="mr-2 h-4 w-4" />
                Review Answers
              </Button>
            )}
            <Link href="/mission-control">
              <Button size="lg"
                className="w-full h-11 font-mono uppercase tracking-widest text-sm rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_24px_rgba(0,255,255,0.4)] transition-all duration-300 group"
              >
                <ChevronLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                Return to Mission Control
              </Button>
            </Link>
            {!lowScore && (
              <button onClick={onReview}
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
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 110, damping: 20 }}
      className="flex flex-col gap-5 w-full"
    >
      <div>
        <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em] mb-0.5">Mission Check // MSN-002</p>
        <h2 className="font-mono text-xl font-bold uppercase tracking-wider">Answer Review</h2>
      </div>

      <div className="flex flex-col gap-4">
        {questions.map((q, qi) => {
          const studentAnswer = answers[qi];
          const wasCorrect    = studentAnswer === q.correctIndex;
          return (
            <motion.div key={q.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: qi * 0.07, type: 'spring', stiffness: 120 }}
            >
              <Card className={`relative rounded-sm overflow-hidden border ${wasCorrect ? 'border-emerald-400/25 bg-card/40' : 'border-red-400/25 bg-card/40'}`}>
                <div className={`absolute left-0 top-0 bottom-0 w-0.5 ${wasCorrect ? 'bg-emerald-400' : 'bg-red-400'}`}
                  style={{ boxShadow: wasCorrect ? '0 0 6px rgba(52,211,153,0.5)' : '0 0 6px rgba(248,113,113,0.5)' }} />
                <div className="px-5 py-4 flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    {wasCorrect ? <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" /> : <X className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />}
                    <div className="flex-1">
                      <p className="font-mono text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-1">Question {qi + 1}</p>
                      <p className="font-mono text-sm font-semibold text-foreground leading-snug">{q.question}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 pl-7">
                    {q.choices.map((choice, ci) => {
                      const isStudent  = ci === studentAnswer;
                      const isCorrectC = ci === q.correctIndex;
                      return (
                        <div key={ci} className={`rounded-sm border px-3 py-2 flex items-center gap-2 font-mono text-xs ${
                          isCorrectC ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300'
                          : isStudent ? 'border-red-400/50 bg-red-400/10 text-red-300'
                          : 'border-border/15 bg-transparent text-muted-foreground/30'
                        }`}>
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

      <div className="flex flex-col gap-3 pt-1">
        <Button size="lg" variant="outline" onClick={onRetake}
          className="w-full h-11 font-mono uppercase tracking-widest text-sm rounded-sm border-primary/30 text-primary hover:bg-primary/10 transition-all duration-300"
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Retake Quiz
        </Button>
        <Link href="/mission-control">
          <Button size="lg"
            className="w-full h-11 font-mono uppercase tracking-widest text-sm rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_24px_rgba(0,255,255,0.4)] transition-all duration-300 group"
          >
            <ChevronLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Return to Mission Control
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function PowerYourRobotChallenge() {
  const [shuffledQ, setShuffledQ]       = useState(() => shuffleQuestions(QUIZ_QUESTIONS));
  const [screen, setScreen]             = useState<AppScreen>('lesson');
  const [lessonStep, setLessonStep]     = useState<LessonStep>(1);
  const [completedSteps, setCompleted]  = useState<Set<LessonStep>>(new Set());
  const [quizAnswers, setQuizAnswers]   = useState<number[] | null>(null);
  const [powered, setPowered]           = useState(false);
  const { completeMission }             = useProgress();

  function advanceStep() {
    setCompleted((prev) => new Set([...prev, lessonStep]));
    if (lessonStep < 4) {
      setLessonStep((s) => (s + 1) as LessonStep);
      setPowered(false); // reset power button for step 2 re-entry
    }
  }

  function handleQuizFinish(answers: number[]) {
    setQuizAnswers(answers);
    setScreen('results');
    completeMission('MSN-002', 100);
  }

  // ── Screen routing ──────────────────────────────────────────────────────────
  if (screen === 'quiz') {
    return <AnimatePresence mode="wait"><MissionCheckQuiz key="quiz" questions={shuffledQ} onFinish={handleQuizFinish} /></AnimatePresence>;
  }
  if (screen === 'results' && quizAnswers) {
    return <AnimatePresence mode="wait"><QuizResults key="results" questions={shuffledQ} answers={quizAnswers} onReview={() => setScreen('review')} /></AnimatePresence>;
  }
  if (screen === 'review' && quizAnswers) {
    return <AnimatePresence mode="wait"><ReviewAnswers key="review" questions={shuffledQ} answers={quizAnswers} onRetake={() => { setShuffledQ(shuffleQuestions(QUIZ_QUESTIONS)); setScreen('quiz'); }} /></AnimatePresence>;
  }

  // ── Step content config ─────────────────────────────────────────────────────
  const stepConfig: Record<LessonStep, { title: string; description: string; facts: string[]; canAdvance?: boolean }> = {
    1: {
      title: 'The Robot Battery',
      description: 'The battery is the heart of your FTC robot — it supplies 12V DC to every motor, servo, and sensor on board.',
      facts: [
        '⚡  Powers all motors, servos, and electronics',
        '🛡️  Never puncture, drop, or short the terminals',
        '🏆  Fully charge before every match for peak voltage',
      ],
      canAdvance: true,
    },
    2: {
      title: 'Power It On',
      description: 'Locate the power button on the Control Hub — it\'s the small button near the USB port. A single press boots the system.',
      facts: [
        '💡  LEDs activate during startup',
        '🎵  You\'ll hear a startup chime when ready',
        '⏳  Give it ~15 seconds to fully boot',
      ],
    },
    3: {
      title: 'LED Status Colors',
      description: 'The Control Hub\'s LED tells you the robot\'s status at a glance. Learn to read it before touching anything else.',
      facts: [
        '🟢  Green — Ready and waiting',
        '🔵  Blue — Connected to Driver Station',
        '🔴  Red — Error — check and restart',
      ],
      canAdvance: true,
    },
    4: {
      title: 'Startup Sequence',
      description: 'Order matters. Powering things up in the wrong sequence can cause connection failures or unsafe behavior.',
      facts: [],
    },
  };

  const config = stepConfig[lessonStep];
  const isStep2 = lessonStep === 2;
  const isStep4 = lessonStep === 4;
  const canNext = config.canAdvance || (isStep2 && powered);

  return (
    <div className="flex flex-col gap-3 w-full">

      {/* ── Header ── */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.3em] mb-0.5">
            Power Systems // MSN-002
          </p>
          <h2 className="font-mono text-lg font-bold uppercase tracking-wider">Power Your Robot</h2>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-muted-foreground/60 uppercase tracking-wider tabular-nums">
            {completedSteps.size}/{LESSON_STEPS.length}
          </span>
          <div className="flex gap-1">
            {LESSON_STEPS.map((_, i) => (
              <div key={i} className={`h-1.5 w-5 rounded-[2px] transition-all duration-500 ${
                i < completedSteps.size
                  ? 'bg-primary shadow-[0_0_6px_rgba(0,255,255,0.5)]'
                  : 'bg-primary/10 border border-primary/15'
              }`} />
            ))}
          </div>
        </div>
      </div>

      {/* ── Step 4: Full-width drag-and-drop ── */}
      {isStep4 ? (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 items-start">
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="wait">
              <motion.div key="step4" variants={slideUp} initial="hidden" animate="show" exit="exit">
                <Card className="rounded-sm border-border/40 bg-card/50">
                  <div className="px-5 py-4">
                    <p className="font-mono text-[9px] text-muted-foreground/50 uppercase tracking-[0.25em] mb-1">Step 4</p>
                    <h3 className="font-mono text-sm font-bold uppercase tracking-wider mb-2">{config.title}</h3>
                    <p className="text-xs text-muted-foreground/80 leading-relaxed mb-4">{config.description}</p>
                    <SequenceBoard onComplete={() => setScreen('quiz')} />
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
          <StepObjectives currentStep={lessonStep} completedSteps={completedSteps} />
        </div>
      ) : (
        /* ── Steps 1-3: Two-column layout ── */
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 items-start">

          {/* Left: visual + text */}
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="wait">
              <motion.div key={lessonStep} variants={slideUp} initial="hidden" animate="show" exit="exit"
                className="flex flex-col gap-4"
              >
                {/* Visual area */}
                <div className="relative w-full rounded-sm border border-border/40 bg-[rgba(12,14,22,0.95)] overflow-hidden"
                  style={{ minHeight: '260px' }}
                >
                  <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-primary/25 z-10" />
                  <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-primary/25 z-10" />
                  <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-primary/25 z-10" />
                  <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-primary/25 z-10" />
                  <div className="absolute top-3 left-4 font-mono text-[9px] text-muted-foreground/35 uppercase tracking-[0.25em] z-10 select-none">
                    {lessonStep === 1 ? 'Battery // REV Slim' : lessonStep === 2 ? 'Control Hub // Power' : 'Control Hub // LEDs'}
                  </div>

                  <div className="h-full p-4">
                    {lessonStep === 1 && <BatteryVisual />}
                    {lessonStep === 2 && <PowerButtonVisual powered={powered} onPower={() => setPowered(true)} />}
                    {lessonStep === 3 && <LEDVisual />}
                  </div>
                </div>

                {/* Info card */}
                <Card className="rounded-sm border-border/40 bg-card/50">
                  <div className="px-4 py-4 flex flex-col gap-3">
                    <div>
                      <p className="font-mono text-[9px] text-primary/70 uppercase tracking-[0.28em] mb-1">Step {lessonStep}</p>
                      <h3 className="font-mono text-sm font-bold uppercase tracking-wider mb-1">{config.title}</h3>
                      <p className="text-xs text-muted-foreground/80 leading-relaxed">{config.description}</p>
                    </div>
                    {config.facts.length > 0 && (
                      <ul className="flex flex-col gap-1.5 border-t border-border/25 pt-3">
                        {config.facts.map((fact, i) => (
                          <li key={i} className="font-mono text-xs text-muted-foreground/70 leading-snug">{fact}</li>
                        ))}
                      </ul>
                    )}
                    {lessonStep === 1 && (
                      <div className="flex flex-wrap gap-1.5 border-t border-border/25 pt-3">
                        <FTCInlineIllustration name="battery" label="Battery" size={24} />
                      </div>
                    )}
                    {isStep2 && !powered && (
                      <p className="font-mono text-[10px] text-primary/60 uppercase tracking-widest animate-pulse">
                        ↑ Click the power button above to continue
                      </p>
                    )}
                    <div className="flex justify-end pt-1">
                      <Button size="sm" onClick={advanceStep} disabled={!canNext}
                        className="h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_18px_rgba(0,255,255,0.35)] transition-all duration-300 group disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:brightness-100 disabled:hover:shadow-none"
                      >
                        {lessonStep === 3 ? 'Next Step' : 'Next Step'}
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: step objectives */}
          <StepObjectives currentStep={lessonStep} completedSteps={completedSteps} />
        </div>
      )}

    </div>
  );
}
