import { useState, useCallback } from 'react';
import { shuffleQuestions } from '@/utils/shuffleQuiz';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { CornerCard } from '@/components/CornerCard';
import { SectionDivider } from '@/components/SectionDivider';
import { DrivingSimulator } from '@/components/simulator/DrivingSimulator';
import { useProgress } from '@/hooks/useProgress';
import {
  LESSON_1_CONFIG,
  LESSON_2_CONFIG,
  LESSON_3_CONFIG,
  LESSON_4_CONFIG,
  type LessonStats,
} from '@/components/simulator/types';
import {
  CheckCircle2, Circle, ChevronRight, RotateCcw, Trophy, XCircle, ArrowLeft,
} from 'lucide-react';

// ─── Constants ────────────────────────────────────────────────────────────────

const MISSION_ID  = 'MSN-004';
const MISSION_XP  = 150;
const PASS_THRESHOLD = 4; // out of 5

// ─── Quiz data ────────────────────────────────────────────────────────────────

interface QuizQuestion {
  question:     string;
  choices:      string[];
  correctIndex: number;
  explanation:  string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question:     'Why is smooth driving important during an FTC match?',
    choices:      [
      'It looks cooler',
      'It uses less battery',
      'It improves accuracy and reduces mistakes',
      'It makes the robot faster',
    ],
    correctIndex: 2,
    explanation:  'Smooth driving keeps the robot stable and precise, reducing errors when scoring game elements or parking.',
  },
  {
    question:     'What should you do if you hit an obstacle during a match?',
    choices:      [
      'Continue driving as fast as possible',
      'Quit the match',
      'Turn off the robot',
      'Slow down and carefully recover',
    ],
    correctIndex: 3,
    explanation:  'Slowing down after a hit lets you regain control and continue the match safely without causing more damage.',
  },
  {
    question:     'Which control is most commonly used to drive an FTC robot?',
    choices:      [
      'Keyboard only',
      'Touch screen only',
      'Voice commands',
      'Gamepad joysticks',
    ],
    correctIndex: 3,
    explanation:  'FTC rules require a gamepad connected to the Driver Station phone or Control Hub for TeleOp control.',
  },
  {
    question:     'Why is precision driving important during a match?',
    choices:      [
      'It saves battery',
      'It helps score game elements accurately',
      'It increases Wi-Fi speed',
      'It changes robot programming',
    ],
    correctIndex: 1,
    explanation:  'Precision positioning is key to reliable scoring — a few centimeters can mean the difference between a scored and a missed element.',
  },
  {
    question:     'Before a match begins, drivers should...',
    choices:      [
      'Ignore practice',
      'Only watch other teams',
      'Turn off the Driver Station',
      'Practice controlling the robot smoothly',
    ],
    correctIndex: 3,
    explanation:  'Pre-match practice builds muscle memory, helping drivers react quickly and consistently during the real match.',
  },
];

// ─── Lesson meta ──────────────────────────────────────────────────────────────

interface LessonMeta {
  number:      number;
  title:       string;
  description: string;
  instruction: string;
  tutorial:    string[];
  config:      typeof LESSON_1_CONFIG;
}

const LESSONS: LessonMeta[] = [
  {
    number: 1,
    title: 'Basic Driving',
    description: 'Drive your robot forward to reach the glowing checkpoint.',
    instruction: 'Drive to the glowing checkpoint',
    tutorial: [
      '⌨  W / ↑  — Forward',
      '⌨  S / ↓  — Reverse',
      '⌨  A / ←  — Turn Left',
      '⌨  D / →  — Turn Right',
      '📱  Use on-screen buttons on mobile',
    ],
    config: LESSON_1_CONFIG,
  },
  {
    number: 2,
    title: 'Precision Driving',
    description: 'Navigate a slalom course of orange cones without hitting them. Reach the checkpoint at the far end.',
    instruction: 'Weave through the cones — reach the checkpoint',
    tutorial: [
      '🔶  Orange cones are obstacles',
      '⚠️  Hitting a cone adds a collision',
      '🎯  Reach the checkpoint at the top',
      '🏁  Take it slow and smooth',
    ],
    config: LESSON_2_CONFIG,
  },
  {
    number: 3,
    title: 'Collect Game Elements',
    description: 'Five game elements are scattered across the field. Collect all of them to complete this lesson.',
    instruction: 'Drive over all 5 glowing elements to collect them',
    tutorial: [
      '🟢  5 green diamonds on the field',
      '📦  Drive over each one to collect it',
      '🔢  Counter shown in the top bar',
      '⚡  Get them all to finish!',
    ],
    config: LESSON_3_CONFIG,
  },
  {
    number: 4,
    title: 'Parking Challenge',
    description: 'Navigate around the cones and bring your robot to a full stop inside the highlighted parking zone.',
    instruction: 'Park inside the green zone — stop completely',
    tutorial: [
      '🟩  Green zone = parking target',
      '🔶  Two cones guard the path',
      '🛑  Come to a full stop inside',
      '🎯  Accuracy matters — align carefully',
    ],
    config: LESSON_4_CONFIG,
  },
];

// ─── Phase type ───────────────────────────────────────────────────────────────

type Phase =
  | { kind: 'driving'; lessonIdx: number }
  | { kind: 'lesson-complete'; lessonIdx: number; stats: LessonStats }
  | { kind: 'quiz' }
  | { kind: 'results'; score: number; answers: number[] }
  | { kind: 'review'; score: number; answers: number[] }
  | { kind: 'complete' };

// ─── Sub-components ───────────────────────────────────────────────────────────

function LessonCompleteScreen({
  lesson,
  stats,
  isLast,
  onNext,
}: {
  lesson: LessonMeta;
  stats: LessonStats;
  isLast: boolean;
  onNext: () => void;
}) {
  const mm = String(Math.floor(stats.timeSeconds / 60)).padStart(2, '0');
  const ss = String(Math.floor(stats.timeSeconds % 60)).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center gap-6 py-4"
    >
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full border border-emerald-400/40 bg-emerald-400/10 flex items-center justify-center">
          <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden />
        </div>
        <div>
          <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Lesson {lesson.number} Complete</p>
          <p className="font-bold text-lg">{lesson.title}</p>
        </div>
      </div>

      <div className="flex gap-8">
        <div className="text-center">
          <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Time</p>
          <p className="font-mono text-2xl text-primary tabular-nums">{mm}:{ss}</p>
        </div>
        {stats.collisions > 0 && (
          <div className="text-center">
            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Collisions</p>
            <p className="font-mono text-2xl text-orange-400 tabular-nums">{stats.collisions}</p>
          </div>
        )}
      </div>

      <Button onClick={onNext} className="font-mono uppercase tracking-widest text-xs gap-2">
        {isLast ? 'Mission Check →' : 'Next Lesson'}
        <ChevronRight className="h-4 w-4" aria-hidden />
      </Button>
    </motion.div>
  );
}

function QuizScreen({
  qIndex,
  question,
  totalQ,
  score,
  onAnswer,
}: {
  qIndex:   number;
  question: QuizQuestion;
  totalQ:   number;
  score:    number;
  onAnswer: (idx: number) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);

  function pick(idx: number) {
    if (selected !== null) return;
    setSelected(idx);
    setTimeout(() => onAnswer(idx), 820);
  }

  const correct = selected !== null ? selected === question.correctIndex : null;

  return (
    <motion.div
      key={qIndex}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-5"
    >
      {/* Progress */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
          Question {qIndex + 1} of {totalQ}
        </span>
        <span className="font-mono text-[10px] text-primary tabular-nums">{score}/{qIndex} correct</span>
      </div>
      <div className="h-1 bg-border rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${((qIndex) / totalQ) * 100}%` }}
        />
      </div>

      <p className="font-semibold text-base leading-snug">{question.question}</p>

      <div className="grid gap-2">
        {question.choices.map((choice, i) => {
          let variant: 'outline' | 'default' | 'ghost' = 'outline';
          let extra = '';
          if (selected !== null) {
            if (i === question.correctIndex) extra = 'border-emerald-400 text-emerald-400 bg-emerald-400/10';
            else if (i === selected) extra = 'border-destructive text-destructive bg-destructive/10';
            else extra = 'opacity-40';
          }
          return (
            <button
              key={i}
              onClick={() => pick(i)}
              disabled={selected !== null}
              className={`w-full text-left px-4 py-3 rounded-sm border font-mono text-sm transition-colors duration-150 ${
                selected === null
                  ? 'border-border hover:border-primary/60 hover:bg-primary/5'
                  : extra
              }`}
            >
              <span className="text-muted-foreground mr-3">{String.fromCharCode(65 + i)}.</span>
              {choice}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-start gap-3 rounded-sm border px-4 py-3 ${
              correct
                ? 'border-emerald-400/30 bg-emerald-400/5 text-emerald-400'
                : 'border-destructive/30 bg-destructive/5 text-destructive'
            }`}
          >
            {correct
              ? <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" aria-hidden />
              : <XCircle      className="h-4 w-4 mt-0.5 shrink-0" aria-hidden />
            }
            <p className="font-mono text-xs leading-relaxed">{question.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ResultsScreen({
  score,
  total,
  onReview,
  onRetake,
  onComplete,
}: {
  score:      number;
  total:      number;
  onReview:   () => void;
  onRetake:   () => void;
  onComplete: () => void;
}) {
  const passed = score >= PASS_THRESHOLD;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center gap-6 py-4 text-center"
    >
      <div className={`h-14 w-14 rounded-full border flex items-center justify-center text-2xl ${
        passed
          ? 'border-emerald-400/40 bg-emerald-400/10'
          : 'border-destructive/40 bg-destructive/10'
      }`}>
        {passed ? '🏎' : '🔁'}
      </div>

      <div>
        <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Mission Check</p>
        <p className="font-mono text-4xl font-bold tabular-nums">
          <span className={passed ? 'text-emerald-400' : 'text-destructive'}>{score}</span>
          <span className="text-muted-foreground text-2xl">/{total}</span>
        </p>
        <p className="text-muted-foreground text-sm mt-1">{passed ? 'Excellent driving, rookie!' : 'Review the material and try again.'}</p>
      </div>

      <div className="flex flex-col gap-2 w-full max-w-xs">
        {passed ? (
          <Button onClick={onComplete} className="font-mono uppercase tracking-widest text-xs gap-2">
            <Trophy className="h-4 w-4" aria-hidden /> Claim +{MISSION_XP} XP
          </Button>
        ) : (
          <>
            <Button onClick={onRetake} className="font-mono uppercase tracking-widest text-xs gap-2">
              <RotateCcw className="h-4 w-4" aria-hidden /> Retake Quiz
            </Button>
            <Button variant="outline" onClick={onReview} className="font-mono uppercase tracking-widest text-xs">
              Review Answers
            </Button>
          </>
        )}
        {score < PASS_THRESHOLD && (
          <Button variant="ghost" onClick={onReview} className="font-mono text-xs text-muted-foreground">
            See what I got wrong
          </Button>
        )}
      </div>
    </motion.div>
  );
}

function ReviewScreen({
  questions,
  answers,
  onRetake,
}: {
  questions: QuizQuestion[];
  answers: number[];
  onRetake: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-5"
    >
      <SectionDivider label="Review Answers" />
      {questions.map((q, qi) => {
        const given   = answers[qi];
        const correct = given === q.correctIndex;
        return (
          <CornerCard key={qi} size="sm" accent={correct ? 'primary' : 'muted'}>
            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Q{qi + 1}</p>
            <p className="font-semibold text-sm leading-snug mb-3">{q.question}</p>
            <div className="space-y-1.5">
              {q.choices.map((c, ci) => {
                const isGiven   = ci === given;
                const isCorrect = ci === q.correctIndex;
                return (
                  <div
                    key={ci}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-sm border text-xs font-mono ${
                      isCorrect
                        ? 'border-emerald-400/50 bg-emerald-400/8 text-emerald-400'
                        : isGiven
                          ? 'border-destructive/50 bg-destructive/8 text-destructive'
                          : 'border-transparent text-muted-foreground/50'
                    }`}
                  >
                    {isCorrect
                      ? <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden />
                      : isGiven
                        ? <XCircle className="h-3 w-3 shrink-0" aria-hidden />
                        : <Circle className="h-3 w-3 shrink-0 opacity-30" aria-hidden />
                    }
                    {c}
                    {isCorrect && <span className="ml-auto font-bold">✓ Correct</span>}
                    {isGiven && !isCorrect && <span className="ml-auto">Your answer</span>}
                  </div>
                );
              })}
            </div>
            <p className="font-mono text-[10px] text-muted-foreground/70 mt-2 leading-relaxed">{q.explanation}</p>
          </CornerCard>
        );
      })}
      <Button onClick={onRetake} className="font-mono uppercase tracking-widest text-xs gap-2 self-center">
        <RotateCcw className="h-4 w-4" aria-hidden /> Retake Quiz
      </Button>
    </motion.div>
  );
}

function MissionCompleteScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center gap-6 py-6 text-center"
    >
      <div className="text-5xl">🏎</div>
      <div>
        <p className="font-mono text-[10px] text-primary uppercase tracking-widest mb-1">Mission Complete</p>
        <h2 className="font-bold text-2xl mb-2">Driving Academy</h2>
        <p className="text-muted-foreground text-sm">You've mastered the basics of FTC robot driving.</p>
      </div>
      <div className="flex gap-6">
        <div className="text-center">
          <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Earned</p>
          <p className="font-mono text-2xl text-primary font-bold">+{MISSION_XP} XP</p>
        </div>
        <div className="text-center">
          <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Badge</p>
          <p className="text-2xl">🏎</p>
          <p className="font-mono text-[10px] text-muted-foreground">Driver Operator</p>
        </div>
      </div>
      <Link href="/mission-control">
        <Button className="font-mono uppercase tracking-widest text-xs gap-2">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Return to Mission Control
        </Button>
      </Link>
    </motion.div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export function DrivingAcademyChallenge() {
  const { completeMission, isMissionComplete } = useProgress();

  const [phase, setPhase] = useState<Phase>({ kind: 'driving', lessonIdx: 0 });
  const [shuffledQ, setShuffledQ]   = useState(() => shuffleQuestions(QUIZ_QUESTIONS));
  const [quizIndex, setQuizIndex]   = useState(0);
  const [quizScore, setQuizScore]   = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);

  // Award XP/badge once
  const handleMissionComplete = useCallback(() => {
    if (!isMissionComplete(MISSION_ID)) completeMission(MISSION_ID, MISSION_XP);
    setPhase({ kind: 'complete' });
  }, [completeMission, isMissionComplete]);

  // Lesson complete
  const handleLessonComplete = useCallback((lessonIdx: number, stats: LessonStats) => {
    setPhase({ kind: 'lesson-complete', lessonIdx, stats });
  }, []);

  // Advance from lesson-complete
  const handleNextLesson = useCallback((lessonIdx: number) => {
    if (lessonIdx + 1 < LESSONS.length) {
      setPhase({ kind: 'driving', lessonIdx: lessonIdx + 1 });
    } else {
      setPhase({ kind: 'quiz' });
    }
  }, []);

  // Quiz answer
  const handleAnswer = useCallback((choiceIdx: number) => {
    const correct = shuffledQ[quizIndex].correctIndex === choiceIdx;
    const newScore   = quizScore + (correct ? 1 : 0);
    const newAnswers = [...quizAnswers, choiceIdx];
    if (quizIndex + 1 < shuffledQ.length) {
      setQuizScore(newScore);
      setQuizAnswers(newAnswers);
      setQuizIndex(prev => prev + 1);
    } else {
      setPhase({ kind: 'results', score: newScore, answers: newAnswers });
    }
  }, [quizIndex, quizScore, quizAnswers, shuffledQ]);

  // Retake
  const handleRetake = useCallback(() => {
    setShuffledQ(shuffleQuestions(QUIZ_QUESTIONS));
    setQuizIndex(0);
    setQuizScore(0);
    setQuizAnswers([]);
    setPhase({ kind: 'quiz' });
  }, []);

  // ── Render ──────────────────────────────────────────────────────────────

  if (phase.kind === 'complete') {
    return <MissionCompleteScreen />;
  }

  if (phase.kind === 'driving') {
    const lesson = LESSONS[phase.lessonIdx];
    return (
      <motion.div
        key={`driving-${phase.lessonIdx}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col gap-4"
      >
        <div>
          <SectionDivider label={`Lesson ${lesson.number} — ${lesson.title}`} />
          <p className="text-muted-foreground text-sm mt-2">{lesson.description}</p>
        </div>

        <DrivingSimulator
          key={phase.lessonIdx}
          config={lesson.config}
          onComplete={stats => handleLessonComplete(phase.lessonIdx, stats)}
          lessonNumber={lesson.number}
          lessonTitle={lesson.title}
          instruction={lesson.instruction}
          tutorialLines={lesson.tutorial}
        />
      </motion.div>
    );
  }

  if (phase.kind === 'lesson-complete') {
    const lesson = LESSONS[phase.lessonIdx];
    return (
      <CornerCard>
        <LessonCompleteScreen
          lesson={lesson}
          stats={phase.stats}
          isLast={phase.lessonIdx === LESSONS.length - 1}
          onNext={() => handleNextLesson(phase.lessonIdx)}
        />
      </CornerCard>
    );
  }

  if (phase.kind === 'quiz') {
    return (
      <motion.div
        key={`quiz-${quizIndex}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col gap-4"
      >
        <SectionDivider label="Mission Check" />
        <AnimatePresence mode="wait">
          <QuizScreen
            key={quizIndex}
            qIndex={quizIndex}
            question={shuffledQ[quizIndex]}
            totalQ={shuffledQ.length}
            score={quizScore}
            onAnswer={handleAnswer}
          />
        </AnimatePresence>
      </motion.div>
    );
  }

  if (phase.kind === 'results') {
    return (
      <CornerCard>
        <ResultsScreen
          score={phase.score}
          total={shuffledQ.length}
          onReview={() => setPhase({ kind: 'review', score: phase.score, answers: phase.answers })}
          onRetake={handleRetake}
          onComplete={handleMissionComplete}
        />
      </CornerCard>
    );
  }

  if (phase.kind === 'review') {
    return (
      <ReviewScreen
        questions={shuffledQ}
        answers={phase.answers}
        onRetake={handleRetake}
      />
    );
  }

  return null;
}
