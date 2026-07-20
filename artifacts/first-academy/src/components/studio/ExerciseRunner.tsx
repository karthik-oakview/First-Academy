// ─── ExerciseRunner ──────────────────────────────────────────────────────────
// Renders the full interactive exercise sequence for a Studio lesson.
// Owns: hint visibility, explanation visibility, resetKey.
// Owned by parent: exIdx, passedSet (persisted via useStudioProgress).

import { useState, useCallback, useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CornerCard } from '@/components/CornerCard';
import { ExerciseContent } from './ExerciseContent';
import type { Exercise } from '@/components/playground/types';
import {
  RotateCcw, Lightbulb, ChevronRight, CheckCircle2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ─── Progress dots ────────────────────────────────────────────────────────────

function ProgressDots({
  total,
  current,
  passed,
}: {
  total:   number;
  current: number;
  passed:  Set<number>;
}) {
  return (
    <div className="flex items-center gap-1.5" aria-label="Exercise progress">
      {Array.from({ length: total }, (_, i) => (
        <motion.div
          key={i}
          className={cn(
            'h-1.5 rounded-full transition-all duration-300',
            i === current
              ? 'w-5 bg-primary shadow-[0_0_6px_rgba(0,220,255,0.6)]'
              : passed.has(i)
                ? 'w-1.5 bg-primary/60'
                : 'w-1.5 bg-border/40',
          )}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.03 }}
        />
      ))}
    </div>
  );
}

// ─── Kind label ───────────────────────────────────────────────────────────────

const KIND_LABELS: Record<string, string> = {
  'read-only':       'Read',
  'drag-blocks':     'Drag & Drop',
  'fill-blanks':     'Fill Blanks',
  'editable':        'Edit Code',
  'variable-box':    'Interactive',
  'predict-value':   'Predict',
  'variable-match':  'Match',
  'robot-dashboard': 'Dashboard',
  'if-branch':       'Branch',
  'if-simulator':    'Simulator',
  'java-anatomy':    'Explore',
};

// ─── Props ────────────────────────────────────────────────────────────────────

interface ExerciseRunnerProps {
  exercises:     Exercise[];
  exIdx:         number;
  passedSet:     Set<number>;
  onExIdxChange: (i: number | ((prev: number) => number)) => void;
  onPassed:      (i: number) => void;
  onComplete:    () => void;
  /**
   * Optional per-exercise illustration panels, keyed by exercise.id.
   * Rendered between the question card and the exercise widget.
   * No framework-wide impact — only lessons that opt in supply a panelMap.
   */
  panelMap?:     Record<string, ReactNode>;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function ExerciseRunner({
  exercises,
  exIdx,
  passedSet,
  onExIdxChange,
  onPassed,
  onComplete,
  panelMap,
}: ExerciseRunnerProps) {
  const exercise = exercises[exIdx];
  const isLast   = exIdx === exercises.length - 1;

  const [isPassed,  setIsPassed]  = useState(() => passedSet.has(exIdx) || exercise.kind === 'read-only');
  const [showHint,  setShowHint]  = useState(false);
  const [showExpl,  setShowExpl]  = useState(false);
  const [resetKey,  setResetKey]  = useState(0);

  useEffect(() => {
    const alreadyPassed = passedSet.has(exIdx) || exercise.kind === 'read-only';
    setIsPassed(alreadyPassed);
    setShowHint(false);
    setShowExpl(alreadyPassed && !!exercise.explanation);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exIdx]);

  const handlePass = useCallback((p: boolean) => {
    setIsPassed(p);
    if (p) {
      onPassed(exIdx);
      if (exercise.explanation) setShowExpl(true);
    } else {
      setShowExpl(false);
    }
  }, [exIdx, exercise.explanation, onPassed]);

  function handleNext() {
    if (!isLast) {
      onExIdxChange((i) => i + 1);
    } else {
      onComplete();
    }
  }

  function handleReset() {
    setResetKey((k) => k + 1);
    setIsPassed(exercise.kind === 'read-only');
    setShowHint(false);
    setShowExpl(false);
  }

  return (
    <div className="h-full flex flex-col">

      {/* ── Pinned action bar: always visible at top ───────────────────── */}
      <div className="shrink-0 flex items-center justify-between gap-3 pb-3 border-b border-border/20 flex-wrap">
        {/* Left: progress */}
        <div className="flex items-center gap-3">
          <ProgressDots
            total={exercises.length}
            current={exIdx}
            passed={passedSet}
          />
          <span className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
            {exIdx + 1} / {exercises.length}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/50 border border-border/30 rounded-sm px-2 py-0.5">
            {KIND_LABELS[exercise.kind] ?? exercise.kind}
          </span>
          <AnimatePresence>
            {isPassed && (
              <motion.span
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.4 }}
                className="text-emerald-400"
                aria-label="Exercise passed"
              >
                <CheckCircle2 className="h-4 w-4" />
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Hint + Reset + Next */}
        <div className="flex items-center gap-2">
          {exercise.hint && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowHint((v) => !v)}
              className="font-mono text-xs uppercase tracking-widest rounded-sm text-amber-400/70 hover:text-amber-400 hover:bg-amber-400/5 px-3 h-8"
            >
              <Lightbulb className="h-3.5 w-3.5 mr-1.5" aria-hidden />
              {showHint ? 'Hide Hint' : 'Hint'}
            </Button>
          )}
          <Button
            size="sm"
            variant="ghost"
            onClick={handleReset}
            className="font-mono text-xs uppercase tracking-widest rounded-sm text-muted-foreground/50 hover:text-muted-foreground hover:bg-muted/10 px-3 h-8"
          >
            <RotateCcw className="h-3.5 w-3.5 mr-1.5" aria-hidden />
            Reset
          </Button>
          <Button
            size="sm"
            onClick={handleNext}
            disabled={!isPassed}
            className={cn(
              'font-mono text-xs uppercase tracking-widest rounded-sm px-5 h-8',
              'bg-primary text-primary-foreground hover:brightness-110',
              'disabled:opacity-25 transition-all',
              isPassed && 'shadow-[0_0_16px_rgba(0,220,255,0.2)]',
            )}
          >
            {isLast ? 'Finish' : 'Next'}
            <ChevronRight className="h-3.5 w-3.5 ml-1.5" aria-hidden />
          </Button>
        </div>
      </div>

      {/* ── Scrollable body: question + exercise + panels ──────────────── */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="flex flex-col gap-4 pt-4">

          {/* Question card */}
          <CornerCard size="sm" className="px-5 py-4">
            <h2 className="font-mono text-base font-bold uppercase tracking-wide">
              {exercise.title}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mt-1">
              {exercise.description}
            </p>

            {/* Hint panel */}
            <AnimatePresence>
              {showHint && exercise.hint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mt-3"
                >
                  <div className="flex items-start gap-3 rounded-sm border border-amber-400/20 bg-amber-400/5 px-4 py-3">
                    <Lightbulb className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" aria-hidden />
                    <p className="font-mono text-xs text-amber-300/80 leading-relaxed">
                      {exercise.hint}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Explanation panel */}
            <AnimatePresence>
              {showExpl && exercise.explanation && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mt-3"
                >
                  <div className="flex items-start gap-3 rounded-sm border border-primary/20 bg-primary/5 px-4 py-3">
                    <span className="text-primary text-base shrink-0" aria-hidden>💡</span>
                    <p className="font-mono text-xs text-primary/80 leading-relaxed">
                      {exercise.explanation}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CornerCard>

          {/* Illustration panel — optional, per-exercise, supplied by challenge wrapper */}
          {panelMap?.[exercise.id] && (
            <motion.div
              key={`panel-${exercise.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              aria-label="Illustration reference"
            >
              {panelMap[exercise.id]}
            </motion.div>
          )}

          {/* Exercise widget */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${exIdx}-${resetKey}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <ExerciseContent
                exercise={exercise}
                onPass={handlePass}
                resetKey={resetKey}
              />
            </motion.div>
          </AnimatePresence>

        </div>
      </div>

    </div>
  );
}
