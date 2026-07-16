// ─── JavaAnatomyWidget ─────────────────────────────────────────────────────────
// Displays a Java statement broken into clickable colour-coded tokens.
// Students click each part to read an explanation. Passes when all parts are clicked.

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CornerCard } from '@/components/CornerCard';
import { CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { JavaAnatomyConfig } from './types';

interface Props extends JavaAnatomyConfig {
  onPass:   (passed: boolean) => void;
  resetKey: number;
}

export function JavaAnatomyWidget({ fullStatement, parts, onPass, resetKey }: Props) {
  const [clicked,  setClicked]  = useState<Set<string>>(new Set());
  const [active,   setActive]   = useState<string | null>(null);

  const allDone = clicked.size >= parts.length;

  useEffect(() => {
    setClicked(new Set());
    setActive(null);
  }, [resetKey]);

  useEffect(() => {
    if (allDone) onPass(true);
  }, [allDone, onPass]);

  function handleClick(id: string) {
    setActive(prev => prev === id ? null : id);
    setClicked(prev => { const s = new Set(prev); s.add(id); return s; });
  }

  const activePart = parts.find(p => p.id === active);

  return (
    <CornerCard className="p-4 flex flex-col gap-5">

      {/* ── Full statement (non-interactive reference) ──────────────────── */}
      <div className="font-mono text-xs text-muted-foreground/40 px-3 py-2 rounded-sm bg-black/30 border border-border/15">
        <span className="text-muted-foreground/25 mr-3 select-none">1</span>
        {fullStatement}
      </div>

      {/* ── Clickable parts ─────────────────────────────────────────────── */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/40 mb-3">
          Click each part to explore it
        </p>
        <div className="flex flex-wrap gap-2 items-center">
          {parts.map(part => {
            const isClicked  = clicked.has(part.id);
            const isActive   = active === part.id;

            return (
              <motion.button
                key={part.id}
                onClick={() => handleClick(part.id)}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  'group flex flex-col items-center gap-1 px-4 py-3 rounded-sm border transition-all duration-200 cursor-pointer',
                  isActive
                    ? `border-current bg-current/10 shadow-[0_0_16px_rgba(0,0,0,0.2)] ${part.colorClass}`
                    : isClicked
                      ? `border-current/40 bg-current/5 ${part.colorClass} opacity-70`
                      : 'border-border/30 bg-background/30 text-muted-foreground/50 hover:border-border/60 hover:text-muted-foreground',
                )}
              >
                {/* Token text */}
                <span className={cn(
                  'font-mono text-base font-bold whitespace-nowrap',
                  (isActive || isClicked) ? part.colorClass : 'text-inherit',
                )}>
                  {part.code}
                </span>
                {/* Label below */}
                <span className={cn(
                  'font-mono text-[9px] uppercase tracking-widest',
                  (isActive || isClicked) ? 'opacity-70' : 'opacity-40',
                )}>
                  {part.label}
                </span>
                {/* Tick when visited */}
                {isClicked && !isActive && (
                  <CheckCircle2 className={cn('h-3 w-3 absolute top-1 right-1', part.colorClass)} />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* ── Explanation panel ───────────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        {activePart && (
          <motion.div
            key={activePart.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className={cn(
              'rounded-sm border px-5 py-4',
              `border-current/25 bg-current/5 ${activePart.colorClass}`,
            )}
          >
            <div className="flex items-start gap-3">
              <span className={cn('font-mono text-xl font-bold shrink-0', activePart.colorClass)}>
                {activePart.code}
              </span>
              <div>
                <p className={cn('font-mono text-[10px] uppercase tracking-widest mb-1', activePart.colorClass, 'opacity-60')}>
                  {activePart.label}
                </p>
                <p className="font-mono text-xs text-muted-foreground/80 leading-relaxed">
                  {activePart.explanation}
                </p>
              </div>
            </div>
          </motion.div>
        )}
        {!activePart && (
          <motion.div
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-16 rounded-sm border border-dashed border-border/20 flex items-center justify-center"
          >
            <p className="font-mono text-[11px] text-muted-foreground/30">
              ← Click a token above to see its explanation
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Progress ────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {parts.map(p => (
            <span
              key={p.id}
              className={cn(
                'w-2 h-2 rounded-full transition-all duration-300',
                clicked.has(p.id)
                  ? `bg-current ${p.colorClass} shadow-[0_0_6px_rgba(0,0,0,0.3)]`
                  : 'bg-border/30',
              )}
            />
          ))}
        </div>
        <AnimatePresence>
          {allDone && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              className="font-mono text-xs text-emerald-400 flex items-center gap-1.5"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              All parts explored!
            </motion.span>
          )}
        </AnimatePresence>
      </div>

    </CornerCard>
  );
}
