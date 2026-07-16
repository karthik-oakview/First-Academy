// ─── RobotDashboardWidget ─────────────────────────────────────────────────────
// Simulated FTC robot status panel with live-updating variables.
// Students press action buttons that update one or more variables with
// animated value transitions, mirroring how an OpMode mutates state at runtime.
// Passes once every action button has been clicked at least once.

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { RobotDashboardConfig } from './types';

interface Props extends RobotDashboardConfig {
  onPass:   (passed: boolean) => void;
  resetKey: number;
}

export function RobotDashboardWidget({ variables, actions, onPass, resetKey }: Props) {
  const [vals,     setVals]    = useState<Record<string, string | number>>(() =>
    Object.fromEntries(variables.map((v) => [v.id, v.value])),
  );
  const [flashing, setFlash]   = useState<Set<string>>(new Set());
  const [used,     setUsed]    = useState<Set<number>>(new Set());
  const [note,     setNote]    = useState('');
  const timers                  = useRef<ReturnType<typeof setTimeout>[]>([]);

  // reset
  useEffect(() => {
    timers.current.forEach(clearTimeout);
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
    const action  = actions[idx];
    const changed = new Set<string>();

    setVals((prev) => {
      const next = { ...prev };
      for (const [id, upd] of Object.entries(action.updates)) {
        if (upd.op === 'set') {
          next[id] = upd.value!;
        } else if (upd.op === 'add') {
          const raw  = Number(prev[id]) + Number(upd.value);
          const vdef = variables.find((v) => v.id === id);
          const hasUnit = !!(vdef?.unit);
          // keep same decimal precision as initial value
          const initStr = String(vdef?.value ?? '');
          const decimals = initStr.includes('.') ? (initStr.split('.')[1]?.length ?? 1) : 0;
          next[id] = hasUnit
            ? raw.toFixed(decimals)
            : Number.isInteger(upd.value) ? Math.round(raw) : raw.toFixed(decimals);
        } else if (upd.op === 'cycle') {
          const opts = upd.options ?? [];
          const cur  = opts.findIndex((o) => String(o) === String(prev[id]));
          next[id]   = opts[(cur + 1) % opts.length];
        }
        changed.add(id);
      }
      return next;
    });

    setFlash(changed);
    const t = setTimeout(() => setFlash(new Set()), 800);
    timers.current.push(t);
    setNote(action.explanation);
    setUsed((prev) => new Set([...prev, idx]));
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Status panel */}
      <div className="rounded-lg border border-border/50 bg-card overflow-hidden">
        {/* Panel header */}
        <div className="px-4 py-2 border-b border-border/30 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="h-2 w-2 rounded-full bg-green-500/70 animate-pulse" />
            <div className="h-2 w-2 rounded-full bg-primary/70" />
            <div className="h-2 w-2 rounded-full bg-amber-500/70" />
          </div>
          <span className="font-mono text-[11px] text-muted-foreground/60 uppercase tracking-widest">
            FTC Robot Dashboard — Live Variables
          </span>
        </div>

        {/* Variable rows */}
        <div className="divide-y divide-border/20">
          {variables.map((v) => {
            const cur        = vals[v.id];
            const isFlashing = flashing.has(v.id);

            return (
              <div key={v.id} className="flex items-center justify-between px-4 py-3">
                {/* Label */}
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'h-1.5 w-1.5 rounded-full transition-colors',
                    isFlashing ? 'bg-primary animate-pulse' : 'bg-muted-foreground/30',
                  )} />
                  <span className="font-mono text-xs text-muted-foreground/70 uppercase tracking-wider">
                    {v.label}
                  </span>
                </div>

                {/* Value */}
                <motion.div
                  animate={isFlashing
                    ? { scale: [1, 1.1, 1], color: ['#00ffff', '#ffffff'] }
                    : { scale: 1 }
                  }
                  transition={{ duration: 0.4 }}
                  className="flex items-baseline gap-1"
                >
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={String(cur)}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="font-mono text-base font-bold text-foreground tabular-nums"
                    >
                      {typeof cur === 'string' ? cur : cur}
                    </motion.span>
                  </AnimatePresence>
                  {v.unit && (
                    <span className="font-mono text-xs text-muted-foreground/50">{v.unit}</span>
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-2 gap-2">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={() => handleAction(idx)}
            className={cn(
              'font-mono text-xs uppercase tracking-wider rounded-sm px-3 py-2.5 border transition-all text-left',
              used.has(idx)
                ? 'border-green-500/40 bg-green-500/10 text-green-400'
                : 'border-primary/40 bg-primary/5 text-primary hover:bg-primary/10 hover:border-primary/70',
            )}
          >
            <span className="block">{used.has(idx) ? '✓ ' : '▶ '}{action.label}</span>
          </button>
        ))}
      </div>

      {/* Explanation */}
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

      {used.size < actions.length && (
        <p className="text-center font-mono text-[11px] text-muted-foreground/40 uppercase tracking-widest">
          Press all {actions.length} buttons to continue ({used.size}/{actions.length} done)
        </p>
      )}
    </div>
  );
}
