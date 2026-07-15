import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CornerCard } from '@/components/CornerCard';
import { JavaHighlight } from './JavaHighlight';
import { BlockWorkspace } from './BlockWorkspace';
import { FillBlanksEditor } from './FillBlanksEditor';
import { EditableCodePanel } from './EditableCodePanel';
import { RobotPreviewCanvas, type RobotPreviewHandle } from './RobotPreviewCanvas';
import type { Exercise, PlaygroundLesson } from './types';
import {
  Play, RotateCcw, Lightbulb, ChevronRight, CheckCircle2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ─── Exercise content area ────────────────────────────────────────────────────

function ExerciseContent({
  exercise,
  onPass,
  resetKey,
}: {
  exercise:  Exercise;
  onPass:    (p: boolean) => void;
  resetKey:  number;
}) {
  // read-only always passes immediately
  useEffect(() => {
    if (exercise.kind === 'read-only') onPass(true);
  }, [exercise.id, exercise.kind, onPass]);

  switch (exercise.kind) {
    case 'read-only':
      return (
        <JavaHighlight
          code={exercise.code ?? '// no code'}
          highlightLines={exercise.highlightLines}
          showLineNumbers
        />
      );

    case 'drag-blocks':
      return (
        <BlockWorkspace
          blocks={exercise.blocks ?? []}
          solution={exercise.solution ?? []}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'fill-blanks':
      return (
        <FillBlanksEditor
          codeTemplate={exercise.codeTemplate ?? ''}
          blanks={exercise.blanks ?? {}}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'editable':
      return (
        <EditableCodePanel
          code={exercise.code ?? ''}
          editableLines={exercise.editableLines ?? []}
          validatePattern={exercise.validatePattern ?? '.*'}
          highlightLines={exercise.highlightLines}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    default:
      return <p className="text-muted-foreground font-mono text-sm">Unknown exercise type.</p>;
  }
}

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
                : 'w-1.5 bg-border/50',
          )}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.04 }}
        />
      ))}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

interface PlaygroundRunnerProps {
  lesson:     PlaygroundLesson;
  onComplete: () => void;
}

export function PlaygroundRunner({ lesson, onComplete }: PlaygroundRunnerProps) {
  const exercises = lesson.exercises;

  const [exIdx,    setExIdx]    = useState(0);
  const [passed,   setPassed]   = useState<Set<number>>(new Set());
  const [isPassed, setIsPassed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showExpl, setShowExpl] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [robotRunning, setRobotRunning] = useState(false);

  const robotRef = useRef<RobotPreviewHandle>(null);

  const exercise = exercises[exIdx];

  // Reset per-exercise state whenever the exercise index changes
  useEffect(() => {
    setIsPassed(exercise.kind === 'read-only'); // read-only auto-passes
    setShowHint(false);
    setShowExpl(false);
    robotRef.current?.reset();
  }, [exIdx, exercise.kind]);

  const handlePass = useCallback((p: boolean) => {
    setIsPassed(p);
    if (p) {
      setPassed((prev) => new Set([...prev, exIdx]));
      setShowExpl(true);
    } else {
      setShowExpl(false);
    }
  }, [exIdx]);

  function handleNext() {
    if (exIdx < exercises.length - 1) {
      setExIdx((i) => i + 1);
    } else {
      onComplete();
    }
  }

  function handleReset() {
    setResetKey((k) => k + 1);
    setIsPassed(exercise.kind === 'read-only');
    setShowHint(false);
    setShowExpl(false);
    robotRef.current?.reset();
  }

  function handleRun() {
    robotRef.current?.run();
  }

  const isLast = exIdx === exercises.length - 1;

  return (
    <div className="h-full flex flex-col">

      {/* ── Header (pinned) ─────────────────────────────────────── */}
      <CornerCard size="sm" className="px-5 py-4 shrink-0">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-4">
            <ProgressDots
              total={exercises.length}
              current={exIdx}
              passed={passed}
            />
            <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest">
              {exIdx + 1} / {exercises.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/50 border border-border/30 rounded-sm px-2 py-0.5">
              {exercise.kind === 'read-only'   && 'Read'}
              {exercise.kind === 'drag-blocks' && 'Drag & Drop'}
              {exercise.kind === 'fill-blanks' && 'Fill Blanks'}
              {exercise.kind === 'editable'    && 'Edit Code'}
            </span>
            {isPassed && (
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-emerald-400"
                aria-label="Exercise passed"
              >
                <CheckCircle2 className="h-4 w-4" />
              </motion.span>
            )}
          </div>
        </div>

        <h2 className="font-mono text-base font-bold uppercase tracking-wide mt-3 text-foreground">
          {exercise.title}
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed mt-1">
          {exercise.description}
        </p>
      </CornerCard>

      {/* ── Body (scrollable, 2-column) ─────────────────────────── */}
      <div className="flex-1 min-h-0 overflow-y-auto py-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5 items-start">

          {/* ── Left: exercise ────────────────────────────────────── */}
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${exIdx}-${resetKey}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <ExerciseContent
                  exercise={exercise}
                  onPass={handlePass}
                  resetKey={resetKey}
                />
              </motion.div>
            </AnimatePresence>

            {/* Explanation (after passing) */}
            <AnimatePresence>
              {showExpl && exercise.explanation && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-start gap-3 rounded-sm border border-primary/20 bg-primary/5 px-4 py-3">
                    <span className="text-primary text-lg shrink-0" aria-hidden>💡</span>
                    <p className="font-mono text-xs text-primary/80 leading-relaxed">
                      {exercise.explanation}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Hint */}
            <AnimatePresence>
              {showHint && exercise.hint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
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
          </div>

          {/* ── Right: robot preview ──────────────────────────────── */}
          <div className="flex flex-col items-center gap-3 lg:sticky lg:top-4">
            <div className="w-full max-w-[260px]">
              <p className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest mb-2 text-center">
                Robot Preview
              </p>
              <RobotPreviewCanvas
                ref={robotRef}
                moves={exercise.robotBehavior}
                onRunningChange={setRobotRunning}
              />
            </div>

            <Button
              onClick={handleRun}
              disabled={robotRunning || !exercise.robotBehavior?.length}
              className={cn(
                'w-full max-w-[260px] font-mono text-xs uppercase tracking-widest rounded-sm h-9',
                'bg-primary/15 border border-primary/40 text-primary hover:bg-primary/25 hover:border-primary/60',
                'disabled:opacity-30 transition-all',
              )}
              variant="ghost"
            >
              <Play className="h-3.5 w-3.5 mr-2" aria-hidden />
              {robotRunning ? 'Running…' : 'Run'}
            </Button>
          </div>
        </div>
      </div>

      {/* ── Footer controls (always visible) ────────────────────── */}
      <div className="shrink-0 flex items-center gap-3 pt-2 border-t border-border/20">
        {exercise.hint && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowHint((v) => !v)}
            className="font-mono text-xs uppercase tracking-widest rounded-sm text-amber-400/70 hover:text-amber-400 hover:bg-amber-400/5 px-3"
          >
            <Lightbulb className="h-3.5 w-3.5 mr-1.5" aria-hidden />
            {showHint ? 'Hide Hint' : 'Hint'}
          </Button>
        )}

        <Button
          size="sm"
          variant="ghost"
          onClick={handleReset}
          className="font-mono text-xs uppercase tracking-widest rounded-sm text-muted-foreground/60 hover:text-muted-foreground hover:bg-muted/10 px-3"
        >
          <RotateCcw className="h-3.5 w-3.5 mr-1.5" aria-hidden />
          Reset
        </Button>

        <div className="flex-1" />

        <Button
          size="sm"
          onClick={handleNext}
          disabled={!isPassed}
          className={cn(
            'font-mono text-xs uppercase tracking-widest rounded-sm px-5 h-9',
            'bg-primary text-primary-foreground hover:brightness-110',
            'disabled:opacity-25 transition-all',
            isPassed && 'shadow-[0_0_16px_rgba(0,220,255,0.25)]',
          )}
        >
          {isLast ? 'Finish' : 'Next'}
          <ChevronRight className="h-3.5 w-3.5 ml-1.5" aria-hidden />
        </Button>
      </div>

    </div>
  );
}
