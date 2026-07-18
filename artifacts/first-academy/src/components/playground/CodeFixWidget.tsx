// ─── CodeFixWidget ────────────────────────────────────────────────────────────
// Multi-round "find and fix the bug" widget.
// Each round shows a code snippet; the student clicks the buggy line then
// selects the correct replacement from a list of options.

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CornerCard } from '@/components/CornerCard';
import { CheckCircle2, XCircle, Bug } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CodeFixConfig } from './types';

interface Props extends CodeFixConfig {
  onPass:   (passed: boolean) => void;
  resetKey: number;
}

type RoundStatus = 'idle' | 'wrong-line' | 'wrong-fix' | 'correct';

export function CodeFixWidget({ rounds, onPass, resetKey }: Props) {
  const [currentRound, setCurrentRound] = useState(0);
  const [selectedLine, setSelectedLine]   = useState<number | null>(null);
  const [selectedFix,  setSelectedFix]    = useState<string | null>(null);
  const [status,       setStatus]         = useState<RoundStatus>('idle');
  const [done,         setDone]           = useState(false);

  // reset on resetKey
  useEffect(() => {
    setCurrentRound(0);
    setSelectedLine(null);
    setSelectedFix(null);
    setStatus('idle');
    setDone(false);
  }, [resetKey]);

  useEffect(() => {
    if (done) onPass(true);
  }, [done, onPass]);

  const round = rounds[currentRound];
  const codeLines = round.code.split('\n');

  const handleCheck = useCallback(() => {
    if (selectedLine === null || selectedFix === null) return;

    const correctLine = round.bugLineIndex;
    const correctFix  = round.correctFix;

    if (selectedLine !== correctLine) {
      setStatus('wrong-line');
      return;
    }
    if (selectedFix !== correctFix) {
      setStatus('wrong-fix');
      return;
    }
    setStatus('correct');
  }, [selectedLine, selectedFix, round]);

  function handleNext() {
    const next = currentRound + 1;
    if (next >= rounds.length) {
      setDone(true);
    } else {
      setCurrentRound(next);
      setSelectedLine(null);
      setSelectedFix(null);
      setStatus('idle');
    }
  }

  function handleLineClick(idx: number) {
    if (status === 'correct') return;
    setSelectedLine(idx);
    setSelectedFix(null);
    if (status !== 'idle') setStatus('idle');
  }

  return (
    <CornerCard className="p-4 flex flex-col gap-4">

      {/* ── Round progress dots ────────────────────────────────────────── */}
      <div className="flex items-center gap-2">
        <Bug className="h-3.5 w-3.5 text-rose-400/60 shrink-0" />
        <div className="flex gap-1.5">
          {rounds.map((_, i) => (
            <span
              key={i}
              className={cn(
                'w-5 h-5 rounded-sm font-mono text-[9px] flex items-center justify-center transition-colors',
                i < currentRound
                  ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/30'
                  : i === currentRound && !done
                  ? 'bg-rose-400/15 text-rose-300 border border-rose-400/40'
                  : done
                  ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/30'
                  : 'bg-border/10 text-muted-foreground/30 border border-border/15',
              )}
            >
              {i < currentRound || done ? '✓' : i + 1}
            </span>
          ))}
        </div>
        <span className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest ml-auto">
          {done ? 'All bugs fixed!' : `Bug ${currentRound + 1} of ${rounds.length}`}
        </span>
      </div>

      {/* ── All-done state ─────────────────────────────────────────────── */}
      {done && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-3 p-4 rounded-sm border border-emerald-400/30 bg-emerald-400/5 text-emerald-300"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span className="font-mono text-sm">All bugs found and fixed! Your code is ready to compile.</span>
        </motion.div>
      )}

      {/* ── Active round ────────────────────────────────────────────────── */}
      {!done && (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRound}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex flex-col gap-4"
          >
            {/* Round title */}
            <p className="font-mono text-xs text-muted-foreground/60 leading-relaxed">
              {round.title}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* ── Left: code block ─────────────────────────────────── */}
              <div className="flex flex-col gap-2">
                <p className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
                  Click the buggy line
                </p>
                <div className="rounded-sm border border-border/25 bg-black/30 overflow-hidden">
                  {codeLines.map((line, idx) => {
                    const isSelected = selectedLine === idx;
                    const isBug      = status === 'correct' && idx === round.bugLineIndex;
                    const isWrong    = status === 'wrong-line' && isSelected;

                    return (
                      <div
                        key={idx}
                        onClick={() => handleLineClick(idx)}
                        className={cn(
                          'flex items-start gap-0 cursor-pointer transition-all duration-100 group',
                          isSelected && status !== 'correct'
                            ? isWrong
                              ? 'bg-rose-400/10 border-l-2 border-rose-400/60'
                              : 'bg-primary/8 border-l-2 border-primary/50'
                            : isBug
                            ? 'bg-emerald-400/8 border-l-2 border-emerald-400/50'
                            : 'border-l-2 border-transparent hover:bg-white/[0.03] hover:border-primary/20',
                        )}
                      >
                        <span className="font-mono text-[10px] text-muted-foreground/25 w-8 shrink-0 py-1.5 text-right pr-3 select-none">
                          {idx + 1}
                        </span>
                        <pre className="font-mono text-[11px] leading-5 text-slate-200/80 py-1.5 pr-3 whitespace-pre-wrap break-words flex-1 min-w-0">
                          {line || ' '}
                        </pre>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ── Right: fix options + feedback ────────────────────── */}
              <div className="flex flex-col gap-3">
                <p className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
                  {selectedLine === null ? 'Select a line first' : 'Choose the correct replacement'}
                </p>

                <AnimatePresence>
                  {selectedLine !== null && status !== 'correct' && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col gap-1.5"
                    >
                      {round.fixOptions.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setSelectedFix(opt)}
                          className={cn(
                            'text-left font-mono text-[11px] px-3 py-2 rounded-sm border transition-all duration-100',
                            selectedFix === opt
                              ? 'border-primary/60 bg-primary/10 text-primary'
                              : 'border-border/20 bg-black/20 text-muted-foreground/70 hover:border-primary/30 hover:text-primary/80',
                          )}
                        >
                          <pre className="whitespace-pre-wrap break-words">{opt}</pre>
                        </button>
                      ))}

                      <button
                        onClick={handleCheck}
                        disabled={selectedFix === null}
                        className={cn(
                          'mt-1 font-mono text-[11px] uppercase tracking-widest px-4 py-2 rounded-sm transition-all',
                          selectedFix !== null
                            ? 'bg-primary text-primary-foreground hover:brightness-110'
                            : 'bg-border/20 text-muted-foreground/30 cursor-not-allowed',
                        )}
                      >
                        Check Fix
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Feedback */}
                <AnimatePresence>
                  {status === 'wrong-line' && (
                    <motion.div
                      key="wrong-line"
                      initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="flex items-start gap-2 p-3 rounded-sm border border-amber-400/25 bg-amber-400/5 text-amber-300 font-mono text-xs leading-relaxed"
                    >
                      <XCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>That line looks correct. The bug is on a different line — look more carefully.</span>
                    </motion.div>
                  )}
                  {status === 'wrong-fix' && (
                    <motion.div
                      key="wrong-fix"
                      initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="flex items-start gap-2 p-3 rounded-sm border border-rose-400/25 bg-rose-400/5 text-rose-300 font-mono text-xs leading-relaxed"
                    >
                      <XCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>Not quite right. Check the method name and arguments carefully.</span>
                    </motion.div>
                  )}
                  {status === 'correct' && (
                    <motion.div
                      key="correct"
                      initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col gap-3"
                    >
                      <div className="flex items-start gap-2 p-3 rounded-sm border border-emerald-400/25 bg-emerald-400/5 text-emerald-300 font-mono text-xs leading-relaxed">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                        <span>{round.explanation}</span>
                      </div>
                      <button
                        onClick={handleNext}
                        className="font-mono text-[11px] uppercase tracking-widest px-4 py-2 rounded-sm bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/20 transition-all"
                      >
                        {currentRound + 1 >= rounds.length ? 'Finish ✓' : 'Next Bug →'}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>
      )}

    </CornerCard>
  );
}
