// ─── PredictValueWidget ───────────────────────────────────────────────────────
// Students predict the final value of a variable after a sequence of assignments.
// Phase 1: show the code, pick an answer.
// Phase 2 (post-answer): animate step-by-step execution with value updates.
// Passes only when the correct option is selected.

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { PredictValueConfig } from './types';

interface Props extends PredictValueConfig {
  onPass:   (passed: boolean) => void;
  resetKey: number;
}

export function PredictValueWidget({ varName, steps, options, correct, onPass, resetKey }: Props) {
  const [selected,    setSelected]    = useState<string | null>(null);
  const [submitted,   setSubmitted]   = useState(false);
  const [traceStep,   setTraceStep]   = useState(-1);   // -1 = not playing
  const [traceDone,   setTraceDone]   = useState(false);

  // reset
  useEffect(() => {
    setSelected(null);
    setSubmitted(false);
    setTraceStep(-1);
    setTraceDone(false);
    onPass(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  const isCorrect = selected === correct;

  function handleSubmit() {
    if (!selected) return;
    setSubmitted(true);
    onPass(selected === correct);
    // Start trace animation
    setTraceStep(0);
  }

  // Advance trace automatically
  useEffect(() => {
    if (traceStep < 0 || traceStep >= steps.length) return;
    const t = setTimeout(() => {
      if (traceStep + 1 < steps.length) {
        setTraceStep((s) => s + 1);
      } else {
        setTraceDone(true);
      }
    }, 1000);
    return () => clearTimeout(t);
  }, [traceStep, steps.length]);

  const currentTraceValue = traceStep >= 0 && traceStep < steps.length
    ? steps[traceStep].resultValue
    : null;

  return (
    <div className="flex flex-col gap-5">
      {/* Code block */}
      <div className="rounded-lg border border-border/40 bg-card overflow-hidden">
        <div className="px-4 py-2 border-b border-border/30 flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-primary/60" />
          <span className="font-mono text-[11px] text-muted-foreground/60 uppercase tracking-widest">
            Program Trace
          </span>
        </div>
        <div className="p-4 space-y-1">
          {steps.map((step, i) => {
            const isActive  = traceStep === i;
            const isPast    = traceStep > i;

            return (
              <motion.div
                key={i}
                animate={isActive ? { backgroundColor: '#00ffff15' } : { backgroundColor: 'transparent' }}
                className={cn('rounded px-3 py-1.5 flex items-center gap-3 transition-colors')}
              >
                {/* Line number */}
                <span className="font-mono text-xs text-muted-foreground/30 w-4 text-right shrink-0">
                  {i + 1}
                </span>

                {/* Code */}
                <span className={cn(
                  'font-mono text-sm flex-1',
                  isActive ? 'text-primary' : isPast ? 'text-foreground/60' : 'text-foreground/90',
                )}>
                  {step.code}
                </span>

                {/* Live value badge (only after trace reaches this line) */}
                <AnimatePresence>
                  {(isActive || (isPast && traceDone)) && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={cn(
                        'font-mono text-xs px-2 py-0.5 rounded border shrink-0',
                        isActive
                          ? 'border-primary/60 bg-primary/10 text-primary'
                          : 'border-green-500/40 bg-green-500/10 text-green-400',
                      )}
                    >
                      {varName} = {step.resultValue}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Arrow indicator */}
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="font-mono text-xs text-primary shrink-0"
                  >
                    ◀
                  </motion.span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Live variable display (during/after trace) */}
      <AnimatePresence>
        {traceStep >= 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-4"
          >
            <span className="font-mono text-sm text-muted-foreground/60">Current value:</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={String(currentTraceValue ?? steps[steps.length - 1].resultValue)}
                initial={{ opacity: 0, y: -10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10 }}
                className="font-mono text-2xl font-bold text-primary tabular-nums"
              >
                {String(traceDone
                  ? steps[steps.length - 1].resultValue
                  : (currentTraceValue ?? '…'))}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Multiple choice */}
      {!submitted ? (
        <div className="space-y-3">
          <p className="font-mono text-xs text-muted-foreground/60 uppercase tracking-widest text-center">
            What is the final value of <span className="text-primary">{varName}</span>?
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelected(opt)}
                className={cn(
                  'font-mono text-lg font-bold rounded-lg border py-3 transition-all',
                  selected === opt
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border/40 text-muted-foreground/70 hover:border-primary/40 hover:text-foreground',
                )}
              >
                {opt}
              </button>
            ))}
          </div>
          <div className="flex justify-center">
            <button
              disabled={!selected}
              onClick={handleSubmit}
              className={cn(
                'font-mono text-xs uppercase tracking-widest rounded-sm px-6 py-2 transition-all',
                selected
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                  : 'bg-muted/20 text-muted-foreground/30 cursor-not-allowed',
              )}
            >
              Submit Answer
            </button>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            'rounded-lg border px-4 py-3 text-center',
            isCorrect
              ? 'border-green-500/40 bg-green-500/10'
              : 'border-red-500/40 bg-red-500/10',
          )}
        >
          <p className={cn('font-mono text-sm font-bold', isCorrect ? 'text-green-400' : 'text-red-400')}>
            {isCorrect ? '✓ Correct!' : `✗ Not quite — the answer is ${correct}`}
          </p>
          {!isCorrect && (
            <button
              onClick={() => {
                setSelected(null);
                setSubmitted(false);
                setTraceStep(-1);
                setTraceDone(false);
                onPass(false);
              }}
              className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground/60 hover:text-primary transition-colors"
            >
              Try Again
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
}
