// ─── VariableMatchWidget ──────────────────────────────────────────────────────
// Students match data values to the correct variable name.
// Interaction: click a value chip (selects it), then click a variable row to
// assign. Correct matches lock in green; wrong matches flash red and reset.
// Passes when all pairs are correctly matched.

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { VariableMatchConfig } from './types';

interface Props extends VariableMatchConfig {
  onPass:   (passed: boolean) => void;
  resetKey: number;
}

type MatchState = 'correct' | 'wrong' | 'empty';

export function VariableMatchWidget({ pairs, values, onPass, resetKey }: Props) {
  // selected valueId or null
  const [selectedVal, setSelectedVal]   = useState<string | null>(null);
  // map: varId → assigned valueId
  const [assignments,  setAssignments]  = useState<Record<string, string>>({});
  // map: varId → flash state
  const [flash,         setFlash]       = useState<Record<string, 'correct' | 'wrong'>>({});

  // reset
  useEffect(() => {
    setSelectedVal(null);
    setAssignments({});
    setFlash({});
    onPass(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  // check pass whenever assignments change
  useEffect(() => {
    const allCorrect =
      pairs.length > 0 &&
      pairs.every((p) => assignments[p.varId] === p.valueId);
    onPass(allCorrect);
  }, [assignments, pairs, onPass]);

  function varState(varId: string): MatchState {
    if (flash[varId])             return flash[varId];
    if (assignments[varId])       return 'correct';
    return 'empty';
  }

  function handleVarClick(varId: string) {
    if (!selectedVal) return;
    // already locked
    if (assignments[varId]) return;

    const pair   = pairs.find((p) => p.varId === varId)!;
    const correct = pair.valueId === selectedVal;

    if (correct) {
      setAssignments((prev) => ({ ...prev, [varId]: selectedVal }));
      setFlash((prev) => ({ ...prev, [varId]: 'correct' }));
      setTimeout(() => setFlash((prev) => { const n = { ...prev }; delete n[varId]; return n; }), 700);
    } else {
      setFlash((prev) => ({ ...prev, [varId]: 'wrong' }));
      setTimeout(() => setFlash((prev) => { const n = { ...prev }; delete n[varId]; return n; }), 600);
    }
    setSelectedVal(null);
  }

  const assignedValueIds = new Set(Object.values(assignments));

  return (
    <div className="flex flex-col gap-6">
      {/* Instruction */}
      <p className="font-mono text-xs text-muted-foreground/60 text-center uppercase tracking-widest">
        {selectedVal
          ? 'Now click the variable that matches this value →'
          : 'Click a value below, then click the matching variable'}
      </p>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">

        {/* Left: variable slots */}
        <div className="space-y-2">
          <p className="font-mono text-[11px] text-muted-foreground/40 uppercase tracking-widest mb-3">
            Variables
          </p>
          {pairs.map((pair) => {
            const state      = varState(pair.varId);
            const assignedId = assignments[pair.varId];
            const valDisplay = assignedId
              ? values.find((v) => v.id === assignedId)?.display ?? ''
              : null;

            return (
              <motion.button
                key={pair.varId}
                onClick={() => handleVarClick(pair.varId)}
                animate={state === 'wrong'   ? { x: [-4, 4, -3, 3, 0] } : { x: 0 }}
                transition={{ duration: 0.3 }}
                disabled={!!assignedId}
                className={cn(
                  'w-full rounded-lg border px-4 py-3 flex items-center justify-between font-mono text-sm transition-all',
                  state === 'correct'
                    ? 'border-green-500/50 bg-green-500/10 cursor-default'
                    : state === 'wrong'
                    ? 'border-red-500/50 bg-red-500/10'
                    : selectedVal
                    ? 'border-primary/50 bg-primary/5 hover:bg-primary/10 cursor-pointer'
                    : 'border-border/40 bg-card cursor-default',
                )}
              >
                <span className={cn(
                  'font-bold',
                  state === 'correct' ? 'text-green-400' : 'text-foreground',
                )}>
                  {pair.varName}
                </span>
                <span className={cn(
                  'text-xs',
                  state === 'correct' ? 'text-green-400' : 'text-muted-foreground/40',
                )}>
                  {valDisplay ? `= ${valDisplay}` : '= ???'}
                </span>
                {state === 'correct' && (
                  <span className="text-green-400 text-xs ml-2">✓</span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Right: value chips */}
        <div className="space-y-2">
          <p className="font-mono text-[11px] text-muted-foreground/40 uppercase tracking-widest mb-3">
            Values
          </p>
          <div className="flex flex-wrap gap-2">
            {values.map((val) => {
              const isUsed     = assignedValueIds.has(val.id);
              const isSelected = selectedVal === val.id;

              return (
                <AnimatePresence key={val.id}>
                  {!isUsed && (
                    <motion.button
                      initial={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      onClick={() => setSelectedVal(isSelected ? null : val.id)}
                      className={cn(
                        'font-mono text-sm font-bold rounded-lg border px-4 py-2 transition-all',
                        isSelected
                          ? 'border-primary bg-primary/20 text-primary shadow-[0_0_12px_rgba(0,255,255,0.2)]'
                          : 'border-border/40 bg-card text-foreground hover:border-primary/50 hover:text-primary',
                      )}
                    >
                      {val.display}
                    </motion.button>
                  )}
                </AnimatePresence>
              );
            })}
          </div>

          {assignedValueIds.size === values.length && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-mono text-xs text-green-400 text-center mt-4"
            >
              ✓ All matched correctly!
            </motion.p>
          )}
        </div>
      </div>

      {/* Progress */}
      <p className="text-center font-mono text-[11px] text-muted-foreground/40 uppercase tracking-widest">
        {assignedValueIds.size}/{pairs.length} matched
      </p>
    </div>
  );
}
