// ─── MissionSequenceWidget ────────────────────────────────────────────────────
// Step-by-step mission execution widget. Students pick the correct Java command
// at each step; the console grows line by line as each step succeeds.
// Passes once all steps are completed correctly.

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CornerCard } from '@/components/CornerCard';
import { CheckCircle2, XCircle, Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { MissionSequenceConfig } from './types';

interface Props extends MissionSequenceConfig {
  onPass:   (passed: boolean) => void;
  resetKey: number;
}

export function MissionSequenceWidget({
  introMessage,
  steps,
  successMessage,
  onPass,
  resetKey,
}: Props) {
  const [currentIdx, setCurrentIdx]   = useState(0);
  const [consoleLines, setConsoleLines] = useState<string[]>([introMessage]);
  const [feedback, setFeedback]       = useState<{ msg: string; ok: boolean } | null>(null);
  const [done, setDone]               = useState(false);
  const consoleRef                    = useRef<HTMLDivElement>(null);

  // reset on resetKey change
  useEffect(() => {
    setCurrentIdx(0);
    setConsoleLines([introMessage]);
    setFeedback(null);
    setDone(false);
  }, [resetKey, introMessage]);

  // auto-scroll console
  useEffect(() => {
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [consoleLines]);

  // pass when done
  useEffect(() => {
    if (done) onPass(true);
  }, [done, onPass]);

  const handleChoice = useCallback((choice: string) => {
    if (done) return;
    const step = steps[currentIdx];
    if (choice === step.correct) {
      // success
      setConsoleLines(prev => [...prev, step.consoleMessage]);
      setFeedback(null);
      const next = currentIdx + 1;
      if (next >= steps.length) {
        // all done
        setTimeout(() => {
          setConsoleLines(prev => [...prev, successMessage]);
          setDone(true);
        }, 400);
      } else {
        setTimeout(() => setCurrentIdx(next), 300);
      }
    } else {
      // wrong
      setFeedback({ msg: step.explanation, ok: false });
    }
  }, [currentIdx, done, steps, successMessage]);

  const step = steps[currentIdx] as (typeof steps)[number] | undefined;

  return (
    <CornerCard className="p-4 flex flex-col gap-4">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* ── Left: step prompt & choices ─────────────────────────────── */}
        <div className="flex flex-col gap-3">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/40 pb-1 border-b border-border/15">
            Mission Steps
          </h3>

          {/* Progress dots */}
          <div className="flex gap-1.5 flex-wrap">
            {steps.map((s, i) => (
              <span
                key={s.id}
                className={cn(
                  'w-5 h-5 rounded-sm font-mono text-[9px] flex items-center justify-center transition-colors duration-300',
                  i < currentIdx
                    ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/30'
                    : i === currentIdx && !done
                    ? 'bg-primary/15 text-primary border border-primary/40'
                    : done
                    ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/30'
                    : 'bg-border/10 text-muted-foreground/30 border border-border/15',
                )}
              >
                {i < currentIdx || done ? '✓' : i + 1}
              </span>
            ))}
          </div>

          {/* Current step prompt */}
          <AnimatePresence mode="wait">
            {!done && step ? (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                className="flex flex-col gap-3"
              >
                <p className="font-mono text-xs text-muted-foreground/70 leading-relaxed">
                  {step.question}
                </p>

                {/* Choice buttons */}
                <div className="flex flex-col gap-2">
                  {step.choices.map(choice => (
                    <button
                      key={choice}
                      onClick={() => handleChoice(choice)}
                      className={cn(
                        'text-left font-mono text-[11px] px-3 py-2 rounded-sm border transition-all duration-150',
                        'border-border/20 bg-black/20 text-muted-foreground/70',
                        'hover:border-primary/40 hover:text-primary hover:bg-primary/5',
                        'active:scale-[0.98]',
                      )}
                    >
                      {choice}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 text-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span className="font-mono text-xs">Mission Complete! All steps executed.</span>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Feedback */}
          <AnimatePresence>
            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className={cn(
                  'flex items-start gap-2 p-2.5 rounded-sm border text-xs font-mono leading-relaxed',
                  feedback.ok
                    ? 'border-emerald-400/25 bg-emerald-400/5 text-emerald-300'
                    : 'border-rose-400/25 bg-rose-400/5 text-rose-300',
                )}
              >
                <XCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>{feedback.msg}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Right: live console ──────────────────────────────────────── */}
        <div className="flex flex-col gap-2">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/40 pb-1 border-b border-border/15 flex items-center gap-1.5">
            <Terminal className="h-3 w-3" />
            Robot Console
          </h3>
          <div
            ref={consoleRef}
            className="flex-1 min-h-[160px] max-h-[220px] overflow-y-auto bg-black/40 rounded-sm border border-border/15 p-3 flex flex-col gap-1"
          >
            <AnimatePresence initial={false}>
              {consoleLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={cn(
                    'font-mono text-[11px] leading-relaxed',
                    i === 0
                      ? 'text-muted-foreground/40'
                      : line === successMessage
                      ? 'text-emerald-300 font-bold'
                      : 'text-primary/80',
                  )}
                >
                  {line}
                </motion.div>
              ))}
            </AnimatePresence>
            {/* blinking cursor */}
            {!done && (
              <span className="font-mono text-[11px] text-primary/40 animate-pulse">█</span>
            )}
          </div>
        </div>

      </div>

      {/* ── Footer status ───────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] text-muted-foreground/40">
          {done
            ? 'All mission steps complete — the robot is ready to compete!'
            : `Step ${currentIdx + 1} of ${steps.length} — select the correct command.`}
        </p>
        <AnimatePresence>
          {done && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-emerald-400"
            >
              <CheckCircle2 className="h-4 w-4" />
            </motion.span>
          )}
        </AnimatePresence>
      </div>

    </CornerCard>
  );
}
