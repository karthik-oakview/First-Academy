import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { CornerCard } from '@/components/CornerCard';
import { SectionDivider } from '@/components/SectionDivider';
import { PlaygroundRunner } from '@/components/playground/PlaygroundRunner';
import { useProgress } from '@/hooks/useProgress';
import { PROGRAMMING_LESSON_1, PROGRAMMING_QUIZ_1 } from '@/data/programmingLesson1.ts';
import type { QuizQuestion } from '@/components/playground/types';
import {
  CheckCircle2, XCircle, Trophy, RotateCcw, ArrowLeft, Circle,
} from 'lucide-react';

// ─── Constants ────────────────────────────────────────────────────────────────

const MISSION_ID    = 'MSN-006';
const MISSION_XP    = 200;
const PASS_THRESHOLD = 4; // out of 5

// ─── Quiz card ────────────────────────────────────────────────────────────────

function QuizCard({
  question,
  qIndex,
  totalQ,
  onAnswer,
}: {
  question: QuizQuestion;
  qIndex:   number;
  totalQ:   number;
  onAnswer: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const correct = selected === question.correctIndex;

  function pick(i: number) {
    if (selected !== null) return;
    setSelected(i);
    setTimeout(() => onAnswer(i === question.correctIndex), 1100);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="flex flex-col gap-5"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
          Question {qIndex + 1} of {totalQ}
        </span>
        <span className="font-mono text-[10px] text-primary/50 uppercase tracking-widest">
          Mission Check
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-border rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${(qIndex / totalQ) * 100}%` }}
        />
      </div>

      <p className="font-semibold text-base leading-snug">{question.question}</p>

      <div className="grid gap-2">
        {question.choices.map((choice, i) => {
          let extra = '';
          if (selected !== null) {
            if (i === question.correctIndex) extra = 'border-emerald-400 text-emerald-400 bg-emerald-400/10';
            else if (i === selected)         extra = 'border-destructive text-destructive bg-destructive/10';
            else                             extra = 'opacity-40';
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
              : <XCircle      className="h-4 w-4 mt-0.5 shrink-0" aria-hidden />}
            <p className="font-mono text-xs leading-relaxed">{question.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Results screen ───────────────────────────────────────────────────────────

function ResultsScreen({
  score,
  total,
  answers,
  onReview,
  onRetake,
  onComplete,
}: {
  score:      number;
  total:      number;
  answers:    boolean[];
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
      <div className={`h-16 w-16 rounded-full border flex items-center justify-center text-3xl ${
        passed
          ? 'border-emerald-400/40 bg-emerald-400/10'
          : 'border-destructive/40 bg-destructive/10'
      }`}>
        {passed ? '💻' : '🔁'}
      </div>

      <div>
        <h3 className="font-mono text-2xl font-bold uppercase tracking-wider">
          {passed ? 'Mission Check Passed!' : 'Almost There'}
        </h3>
        <p className="text-muted-foreground mt-2 max-w-sm">
          {passed
            ? 'You\'ve mastered the fundamentals of FTC programming. Time to write real code!'
            : `You scored ${score}/${total}. A score of ${PASS_THRESHOLD} or higher is required. Review the material and try again.`}
        </p>
      </div>

      <div className="flex items-center gap-3 text-3xl font-mono font-bold">
        <span className={passed ? 'text-emerald-400' : 'text-muted-foreground'}>{score}</span>
        <span className="text-muted-foreground/30">/</span>
        <span className="text-muted-foreground/50">{total}</span>
      </div>

      {/* Per-question summary */}
      <div className="flex gap-2">
        {answers.map((correct, i) => (
          <div
            key={i}
            className={`h-8 w-8 rounded-sm border flex items-center justify-center font-mono text-xs ${
              correct
                ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-400'
                : 'border-destructive/30 bg-destructive/10 text-destructive'
            }`}
            aria-label={`Question ${i + 1}: ${correct ? 'correct' : 'incorrect'}`}
          >
            {i + 1}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        <Button
          variant="outline"
          onClick={onReview}
          className="font-mono uppercase tracking-widest text-xs rounded-sm border-border/50"
        >
          Review Answers
        </Button>
        {passed ? (
          <Button
            onClick={onComplete}
            className="font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 shadow-[0_0_20px_rgba(0,220,255,0.25)]"
          >
            <Trophy className="h-4 w-4 mr-2" />
            Complete Mission
          </Button>
        ) : (
          <Button
            onClick={onRetake}
            className="font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Retake Quiz
          </Button>
        )}
      </div>
    </motion.div>
  );
}

// ─── Review screen ────────────────────────────────────────────────────────────

function ReviewScreen({
  answers,
  questions,
  onBack,
}: {
  answers:   boolean[];
  questions: QuizQuestion[];
  onBack:    () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-5"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 font-mono text-xs text-muted-foreground/60 uppercase tracking-widest hover:text-primary transition-colors w-fit"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Results
      </button>

      {questions.map((q, qi) => {
        const correct = answers[qi];
        return (
          <CornerCard key={qi} size="sm" accent={correct ? 'primary' : 'muted'}>
            <div className="p-4 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                {correct
                  ? <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                  : <XCircle      className="h-4 w-4 text-destructive    mt-0.5 shrink-0" />}
                <p className="font-mono text-sm leading-snug">{q.question}</p>
              </div>
              <div className="pl-7">
                <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                  ✓ {q.choices[q.correctIndex]}
                </p>
                <p className="font-mono text-xs text-muted-foreground/60 leading-relaxed mt-1">
                  {q.explanation}
                </p>
              </div>
            </div>
          </CornerCard>
        );
      })}
    </motion.div>
  );
}

// ─── Mission-complete screen ───────────────────────────────────────────────────

function MissionCompleteScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center gap-8 py-8 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, delay: 0.15 }}
        className="h-24 w-24 rounded-full border-2 border-primary/60 bg-primary/10 flex items-center justify-center text-5xl shadow-[0_0_40px_rgba(0,220,255,0.3)]"
      >
        💻
      </motion.div>

      <div>
        <h2 className="font-mono text-3xl font-bold uppercase tracking-wider text-primary">
          Mission Complete!
        </h2>
        <p className="text-muted-foreground mt-3 max-w-md">
          You've written your first FTC OpModes, used the gamepad API, and built an
          autonomous sequence. You're officially a programmer!
        </p>
      </div>

      <div className="flex flex-wrap gap-4 justify-center">
        <div className="flex flex-col items-center gap-1.5 rounded-sm border border-primary/20 bg-primary/5 px-6 py-4">
          <span className="text-2xl">🏅</span>
          <span className="font-mono text-xs text-primary uppercase tracking-widest">Code Cadet</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 rounded-sm border border-border/30 bg-muted/5 px-6 py-4">
          <span className="font-mono text-2xl font-bold text-primary">+{MISSION_XP}</span>
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">XP Earned</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        <Link href="/mission-control">
          <Button
            variant="outline"
            className="font-mono uppercase tracking-widest text-xs rounded-sm border-border/50"
          >
            Mission Control
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

// ─── Root component ───────────────────────────────────────────────────────────

type Phase = 'exercises' | 'quiz' | 'results' | 'review' | 'complete';

export function ProgrammingAcademyChallenge() {
  const { completeMission, isMissionComplete } = useProgress();

  const [phase,      setPhase]      = useState<Phase>(isMissionComplete(MISSION_ID) ? 'complete' : 'exercises');
  const [qIndex,     setQIndex]     = useState(0);
  const [answers,    setAnswers]    = useState<boolean[]>([]);
  const [quizKey,    setQuizKey]    = useState(0); // increment to retake

  const questions = PROGRAMMING_QUIZ_1;
  const score     = answers.filter(Boolean).length;

  // ── Exercises complete → start quiz ──────────────────────────────────────

  function handleExercisesComplete() {
    setPhase('quiz');
    setQIndex(0);
    setAnswers([]);
  }

  // ── Quiz answer ───────────────────────────────────────────────────────────

  function handleAnswer(correct: boolean) {
    const next = [...answers, correct];
    setAnswers(next);

    if (next.length < questions.length) {
      setQIndex((i) => i + 1);
    } else {
      setPhase('results');
    }
  }

  // ── Complete mission ──────────────────────────────────────────────────────

  function handleComplete() {
    completeMission(MISSION_ID, MISSION_XP);
    setPhase('complete');
  }

  // ── Retake ────────────────────────────────────────────────────────────────

  function handleRetake() {
    setQIndex(0);
    setAnswers([]);
    setQuizKey((k) => k + 1);
    setPhase('quiz');
  }

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="h-full flex flex-col gap-3">

      {/* Section label (pinned) */}
      <div className="shrink-0">
        <SectionDivider label="Programming Academy — MSN-006" />
      </div>

      {/* Intro banner (pinned, exercises phase only) */}
      {phase === 'exercises' && (
        <CornerCard size="sm" className="shrink-0">
          <div className="px-5 py-4 flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-0">
              <h2 className="font-mono text-lg font-bold uppercase tracking-wide">
                Your First OpMode
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Six interactive coding exercises. Complete them all, then pass the Mission Check quiz to earn the <strong className="text-primary">Code Cadet</strong> badge.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {[
                { icon: '⌨', label: '6 Exercises' },
                { icon: '📋', label: '5-Q Quiz'   },
                { icon: '🏅', label: '200 XP'     },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-0.5 font-mono">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-[10px] text-muted-foreground/60 uppercase tracking-wider">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </CornerCard>
      )}

      {/* Main content (fills remaining height) */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <AnimatePresence mode="wait">
          {phase === 'exercises' && (
            <motion.div key="exercises" className="h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <PlaygroundRunner
                lesson={PROGRAMMING_LESSON_1}
                onComplete={handleExercisesComplete}
              />
            </motion.div>
          )}

          {phase === 'quiz' && (
            <motion.div key={`quiz-${quizKey}`} className="h-full overflow-y-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <CornerCard>
                <div className="p-6 md:p-8 flex flex-col gap-5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">📋</span>
                    <div>
                      <h3 className="font-mono text-lg font-bold uppercase tracking-wide">Mission Check</h3>
                      <p className="text-sm text-muted-foreground">Answer {PASS_THRESHOLD}/{questions.length} correctly to pass.</p>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <QuizCard
                      key={`${quizKey}-${qIndex}`}
                      question={questions[qIndex]}
                      qIndex={qIndex}
                      totalQ={questions.length}
                      onAnswer={handleAnswer}
                    />
                  </AnimatePresence>
                </div>
              </CornerCard>
            </motion.div>
          )}

          {phase === 'results' && (
            <motion.div key="results" className="h-full overflow-y-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <CornerCard>
                <div className="p-6 md:p-8">
                  <ResultsScreen
                    score={score}
                    total={questions.length}
                    answers={answers}
                    onReview={() => setPhase('review')}
                    onRetake={handleRetake}
                    onComplete={handleComplete}
                  />
                </div>
              </CornerCard>
            </motion.div>
          )}

          {phase === 'review' && (
            <motion.div key="review" className="h-full overflow-y-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ReviewScreen
                answers={answers}
                questions={questions}
                onBack={() => setPhase('results')}
              />
            </motion.div>
          )}

          {phase === 'complete' && (
            <motion.div key="complete" className="h-full overflow-y-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <CornerCard>
                <div className="p-6 md:p-8">
                  <MissionCompleteScreen />
                </div>
              </CornerCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
