// ─── VariableBoxWidget ────────────────────────────────────────────────────────
// Interactive variable explorer: students click action buttons to mutate
// labelled variable boxes and observe animated value changes.
// Passes once every action button has been clicked at least once.

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { VariableBoxConfig } from './types';

interface Props extends VariableBoxConfig {
  onPass:   (passed: boolean) => void;
  resetKey: number;
}

function inferType(v: string | number): 'number' | 'string' | 'decimal' {
  if (typeof v === 'number') return Number.isInteger(v) ? 'number' : 'decimal';
  return 'string';
}

function typeLabel(v: string | number) {
  const t = inferType(v);
  if (t === 'string')  return { label: 'String',  color: 'text-amber-400'   };
  if (t === 'decimal') return { label: 'double',  color: 'text-cyan-400'    };
  return                      { label: 'int',     color: 'text-violet-400'  };
}

export function VariableBoxWidget({ variables, actions, onPass, resetKey }: Props) {
  const [vals, setVals]       = useState<Record<string, string | number>>(() =>
    Object.fromEntries(variables.map((v) => [v.id, v.value])),
  );
  const [flashing, setFlash]  = useState<Set<string>>(new Set());
  const [used, setUsed]       = useState<Set<number>>(new Set());
  const [note, setNote]       = useState<string>('');
  const flashTimer             = useRef<ReturnType<typeof setTimeout>[]>([]);

  // reset on resetKey
  useEffect(() => {
    flashTimer.current.forEach(clearTimeout);
    setVals(Object.fromEntries(variables.map((v) => [v.id, v.value])));
    setFlash(new Set());
    setUsed(new Set());
    setNote('');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  useEffect(() => {
    onPass(used.size === actions.length);
  }, [used, actions.length, onPass]);

  function handleAction(idx: number) {
    const action = actions[idx];
    const changed = new Set<string>();

    setVals((prev) => {
      const next = { ...prev };
      for (const [id, upd] of Object.entries(action.updates)) {
        if (upd.op === 'set') {
          next[id] = upd.value!;
        } else if (upd.op === 'add') {
          next[id] = (Number(prev[id]) + Number(upd.value)).toFixed(
            Number.isInteger(upd.value) ? 0 : 2,
          );
          if (typeof next[id] === 'string' && !next[id].includes('.')) {
            next[id] = Number(next[id]);
          }
        } else if (upd.op === 'cycle') {
          const opts = upd.options ?? [];
          const cur  = opts.findIndex((o) => String(o) === String(prev[id]));
          next[id]   = opts[(cur + 1) % opts.length];
        }
        changed.add(id);
      }
      return next;
    });

    // flash changed variables
    setFlash(changed);
    const t = setTimeout(() => setFlash(new Set()), 800);
    flashTimer.current.push(t);

    setNote(action.explanation);
    setUsed((prev) => new Set([...prev, idx]));
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Variable cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {variables.map((v) => {
          const cur   = vals[v.id];
          const { label, color } = typeLabel(cur);
          const isFlashing = flashing.has(v.id);

          return (
            <div key={v.id} className="flex flex-col items-center gap-2">
              {/* Variable name label */}
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground/70">
                {v.name}
              </span>

              {/* Value box */}
              <motion.div
                animate={isFlashing
                  ? { scale: [1, 1.06, 1], backgroundColor: ['#00ffff18', '#00ffff40', '#00ffff18'] }
                  : { scale: 1,            backgroundColor: 'transparent' }
                }
                transition={{ duration: 0.4 }}
                className={cn(
                  'w-full rounded-lg border px-4 py-3 text-center font-mono font-bold text-lg',
                  isFlashing
                    ? 'border-primary/60 text-primary'
                    : 'border-border/50 text-foreground',
                )}
              >
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={String(cur)}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="block"
                  >
                    {typeof cur === 'string' ? `"${cur}"` : cur}
                  </motion.span>
                </AnimatePresence>
              </motion.div>

              {/* Type badge */}
              <span className={cn('font-mono text-[10px] uppercase tracking-wider', color)}>
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2 justify-center">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={() => handleAction(idx)}
            className={cn(
              'font-mono text-xs uppercase tracking-widest rounded-sm px-4 py-2 border transition-all',
              used.has(idx)
                ? 'border-green-500/40 bg-green-500/10 text-green-400'
                : 'border-primary/40 bg-primary/5 text-primary hover:bg-primary/10 hover:border-primary/60',
            )}
          >
            {used.has(idx) && '✓ '}{action.label}
          </button>
        ))}
      </div>

      {/* Explanation note */}
      <AnimatePresence>
        {note && (
          <motion.div
            key={note}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3"
          >
            <p className="font-mono text-xs text-primary/80 leading-relaxed">{note}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress hint */}
      {used.size < actions.length && (
        <p className="text-center font-mono text-[11px] text-muted-foreground/40 uppercase tracking-widest">
          Try all {actions.length} actions to continue
          ({used.size}/{actions.length} done)
        </p>
      )}
    </div>
  );
}
