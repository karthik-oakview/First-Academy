// ─── QuizModule ───────────────────────────────────────────────────────────────
// Self-contained Mission Check quiz phase.
// Renders one question at a time with A/B/C/D choices, per-answer feedback,
// and a progress bar. Fires onAnswer(correct) after each question.

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { shuffleQuestion } from '@/utils/shuffleQuiz';
import { CornerCard } from '@/components/CornerCard';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { QuizQuestion } from '@/components/playground/types';
import { cn } from '@/lib/utils';

// ─── Single question card ─────────────────────────────────────────────────────

function QuestionCard({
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
  const [shuffled] = useState(() => shuffleQuestion(question));
  const [selected, setSelected] = useState<number | null>(null);
  const answered  = selected !== null;
  const isCorrect = selected === shuffled.correctIndex;

  function pick(i: number) {
    if (answered) return;
    setSelected(i);
    setTimeout(() => onAnswer(i === shuffled.correctIndex), 1200);
  }

  return (
    <motion.div
      key={qIndex}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-5"
    >
      {/* Progress bar */}
      <div className="flex items-center gap-3">
        <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest shrink-0">
          Question {qIndex + 1} / {totalQ}
        </span>
        <div className="flex-1 h-px bg-border/30 overflow-hidden rounded-full">
          <motion.div
            className="h-full bg-primary/50 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(qIndex / totalQ) * 100}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Question text */}
      <p className="font-semibold text-base leading-snug">{question.question}</p>

      {/* Choices */}
      <div className="grid gap-2">
        {shuffled.choices.map((choice, i) => {
          let stateClass = '';
          if (answered) {
            if (i === shuffled.correctIndex)    stateClass = 'border-emerald-400/70 text-emerald-400 bg-emerald-400/10';
            else if (i === selected)            stateClass = 'border-destructive/70 text-destructive bg-destructive/10';
            else                                stateClass = 'opacity-30';
          }

          return (
            <button
              key={i}
              onClick={() => pick(i)}
              disabled={answered}
              className={cn(
                'w-full text-left px-4 py-3 rounded-sm border font-mono text-sm transition-all duration-150',
                !answered && 'border-border/50 hover:border-primary/50 hover:bg-primary/5 cursor-pointer',
                answered && stateClass,
              )}
            >
              <span className="text-muted-foreground/50 mr-3 text-xs font-bold">
                {String.fromCharCode(65 + i)}.
              </span>
              {choice}
            </button>
          );
        })}
      </div>

      {/* Per-answer feedback */}
      <AnimatePresence>
        {answered && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              'flex items-start gap-3 rounded-sm border px-4 py-3',
              isCorrect
                ? 'border-emerald-400/30 bg-emerald-400/5'
                : 'border-destructive/30 bg-destructive/5',
            )}
          >
            {isCorrect
              ? <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
              : <XCircle      className="h-4 w-4 text-destructive    mt-0.5 shrink-0" />}
            <p className="font-mono text-xs text-foreground/75 leading-relaxed">
              {question.explanation}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── QuizModule ───────────────────────────────────────────────────────────────

export interface QuizModuleProps {
  questions:     QuizQuestion[];
  passThreshold: number;
  /** Current question index — equals answers.length (derived by StudioRunner). */
  qIndex:        number;
  /** Increment to force a fresh mount of QuestionCard when retaking. */
  quizKey:       number;
  onAnswer:      (correct: boolean) => void;
}

export function QuizModule({
  questions,
  passThreshold,
  qIndex,
  quizKey,
  onAnswer,
}: QuizModuleProps) {
  return (
    <CornerCard>
      <div className="p-6 md:p-8 flex flex-col gap-6">

        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center text-xl shrink-0">
            📋
          </div>
          <div>
            <h3 className="font-mono text-base font-bold uppercase tracking-wide">
              Mission Check
            </h3>
            <p className="text-sm text-muted-foreground">
              Answer {passThreshold}/{questions.length} correctly to pass.
            </p>
          </div>
        </div>

        {/* Question (re-mounts on quizKey or qIndex change) */}
        <AnimatePresence mode="wait">
          <QuestionCard
            key={`${quizKey}-${qIndex}`}
            question={questions[qIndex]}
            qIndex={qIndex}
            totalQ={questions.length}
            onAnswer={onAnswer}
          />
        </AnimatePresence>

      </div>
    </CornerCard>
  );
}
