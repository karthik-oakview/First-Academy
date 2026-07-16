// ─── IfBranchWidget ────────────────────────────────────────────────────────────
// Displays an if/else code block, asks "which branch runs?", then animates
// the active branch with a green glow once the student answers correctly.

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CornerCard } from '@/components/CornerCard';
import { CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { IfBranchConfig } from './types';

interface Props extends IfBranchConfig {
  onPass:   (passed: boolean) => void;
  resetKey: number;
}

export function IfBranchWidget({
  code, question, options, correct,
  trueBranchLines, falseBranchLines,
  onPass, resetKey,
}: Props) {
  const [selected, setSelected]   = useState<string | null>(null);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [passed, setPassed]       = useState(false);

  useEffect(() => {
    setSelected(null);
    setWrongFlash(null);
    setPassed(false);
  }, [resetKey]);

  function handleChoice(opt: string) {
    if (passed) return;
    if (opt === correct) {
      setSelected(opt);
      setPassed(true);
      onPass(true);
    } else {
      setWrongFlash(opt);
      setTimeout(() => setWrongFlash(null), 700);
    }
  }

  const lines = code.split('\n');

  return (
    <CornerCard className="p-4 flex flex-col gap-4">

      {/* ── Code panel with branch highlighting ────────────────────────── */}
      <div className="font-mono text-sm rounded-sm bg-black/50 border border-border/20 overflow-x-auto">
        {lines.map((line, i) => {
          const lineNum    = i + 1;
          const isTrue     = trueBranchLines.includes(lineNum);
          const isFalse    = falseBranchLines.includes(lineNum);
          const activeTrue = passed && isTrue;
          const activeFalse = passed && isFalse;

          return (
            <motion.div
              key={i}
              animate={
                activeTrue
                  ? { backgroundColor: 'rgba(52,211,153,0.08)', borderLeftColor: 'rgba(52,211,153,0.7)' }
                  : activeFalse
                    ? { backgroundColor: 'rgba(255,255,255,0.02)', borderLeftColor: 'rgba(255,255,255,0)' }
                    : { backgroundColor: 'rgba(0,0,0,0)', borderLeftColor: 'rgba(0,0,0,0)' }
              }
              transition={{ duration: 0.4 }}
              className={cn(
                'flex items-start gap-3 px-3 py-0.5 border-l-2 transition-opacity duration-300',
                activeFalse && 'opacity-30',
              )}
              style={{ borderLeftColor: 'transparent' }}
            >
              <span className="select-none text-muted-foreground/25 text-xs w-5 shrink-0 pt-0.5 text-right">
                {lineNum}
              </span>
              <span className={cn(
                'whitespace-pre text-muted-foreground/70 leading-relaxed',
                activeTrue && 'text-emerald-300',
              )}>
                {line || '\u00A0'}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* ── Question ────────────────────────────────────────────────────── */}
      <p className="font-mono text-sm text-muted-foreground/80">{question}</p>

      {/* ── MCQ buttons ─────────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isCorrectOpt  = opt === correct;
          const isWrong       = wrongFlash === opt;
          const isChosenRight = passed && isCorrectOpt;

          return (
            <motion.button
              key={opt}
              onClick={() => handleChoice(opt)}
              animate={isWrong ? { x: [0, -5, 5, -4, 4, 0] } : {}}
              transition={{ duration: 0.3 }}
              disabled={passed && !isCorrectOpt}
              className={cn(
                'font-mono text-xs uppercase tracking-widest px-5 py-2 rounded-sm border transition-all duration-200',
                isChosenRight
                  ? 'border-emerald-500/70 bg-emerald-500/10 text-emerald-300 shadow-[0_0_14px_rgba(52,211,153,0.18)] cursor-default'
                  : passed
                    ? 'border-border/15 text-muted-foreground/25 cursor-default'
                    : isWrong
                      ? 'border-red-500/50 bg-red-500/8 text-red-400'
                      : 'border-border/40 bg-background/30 text-muted-foreground/70 hover:border-primary/60 hover:text-primary hover:bg-primary/5 cursor-pointer',
              )}
            >
              {isChosenRight && <CheckCircle2 className="inline h-3 w-3 mr-1.5 mb-0.5" />}
              {opt}
            </motion.button>
          );
        })}
      </div>

      {/* ── Pass feedback ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {passed && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 font-mono text-xs text-emerald-400/80"
          >
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            Correct — the highlighted branch executed.
          </motion.div>
        )}
      </AnimatePresence>

    </CornerCard>
  );
}
