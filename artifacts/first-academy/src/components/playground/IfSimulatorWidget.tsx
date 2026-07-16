// ─── IfSimulatorWidget ─────────────────────────────────────────────────────────
// FTC sensor dashboard with sliders/toggles. Each sensor feeds live if/else rules
// that visually show which branch is active. Passes once every sensor is interacted with.

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CornerCard } from '@/components/CornerCard';
import { CheckCircle2, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { IfSimulatorConfig, IfSimulatorSensor, IfSimulatorRule } from './types';

interface Props extends IfSimulatorConfig {
  onPass:   (passed: boolean) => void;
  resetKey: number;
}

function evalRule(rule: IfSimulatorRule, val: number | string): boolean {
  const v = Number(val);
  const t = Number(rule.threshold);
  switch (rule.operator) {
    case '<':  return v <  t;
    case '>':  return v >  t;
    case '<=': return v <= t;
    case '>=': return v >= t;
    case '==': return String(val) === String(rule.threshold);
    case '!=': return String(val) !== String(rule.threshold);
    default:   return false;
  }
}

function formatVal(val: number | string, sensor: IfSimulatorSensor): string {
  if (typeof val === 'number') {
    const decimals = (sensor.step ?? 1) < 1 ? 1 : 0;
    return val.toFixed(decimals) + (sensor.unit ? ` ${sensor.unit}` : '');
  }
  return String(val) + (sensor.unit ? ` ${sensor.unit}` : '');
}

export function IfSimulatorWidget({ sensors: initialSensors, rules, onPass, resetKey }: Props) {
  const initValues = useCallback(
    () => Object.fromEntries(initialSensors.map(s => [s.id, s.value])),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [resetKey],
  );

  const [values,    setValues]    = useState<Record<string, number | string>>(initValues);
  const [interacted, setInteracted] = useState<Set<string>>(new Set());

  const totalNeeded = initialSensors.length;
  const done        = interacted.size >= totalNeeded;

  useEffect(() => {
    setValues(initValues());
    setInteracted(new Set());
  }, [resetKey, initValues]);

  useEffect(() => {
    if (done) onPass(true);
  }, [done, onPass]);

  function touch(id: string) {
    setInteracted(prev => { const s = new Set(prev); s.add(id); return s; });
  }

  function handleRange(sensor: IfSimulatorSensor, raw: string) {
    const v = parseFloat(raw);
    setValues(prev => ({ ...prev, [sensor.id]: v }));
    touch(sensor.id);
  }

  function handleCycle(sensor: IfSimulatorSensor) {
    const opts = sensor.options!;
    const cur  = values[sensor.id];
    const idx  = opts.indexOf(cur as any);
    const next = opts[(idx + 1) % opts.length];
    setValues(prev => ({ ...prev, [sensor.id]: next }));
    touch(sensor.id);
  }

  return (
    <CornerCard className="p-4 flex flex-col gap-5">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* ── Sensor inputs ──────────────────────────────────────────── */}
        <div className="flex flex-col gap-3">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/40 pb-1 border-b border-border/15">
            Sensor Inputs
          </h3>
          {initialSensors.map(sensor => {
            const val  = values[sensor.id];
            const done = interacted.has(sensor.id);
            return (
              <div
                key={sensor.id}
                className={cn(
                  'p-3 rounded-sm border transition-colors duration-300',
                  done ? 'border-primary/20 bg-primary/4' : 'border-border/20 bg-black/20',
                )}
              >
                <div className="flex justify-between items-baseline mb-2">
                  <span className="font-mono text-xs text-muted-foreground/70">{sensor.label}</span>
                  <motion.span
                    key={String(val)}
                    initial={{ opacity: 0.4, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-mono text-sm font-bold text-primary"
                  >
                    {formatVal(val, sensor)}
                  </motion.span>
                </div>

                {sensor.options ? (
                  // Toggle / cycle sensor
                  <button
                    onClick={() => handleCycle(sensor)}
                    className="w-full font-mono text-[11px] uppercase tracking-widest px-3 py-1.5 rounded-sm border border-primary/25 bg-primary/5 text-primary/70 hover:border-primary/60 hover:text-primary transition-colors flex items-center justify-between gap-2"
                  >
                    <span>Cycle value</span>
                    <RefreshCw className="h-3 w-3" />
                  </button>
                ) : (
                  // Range slider
                  <input
                    type="range"
                    min={sensor.min}
                    max={sensor.max}
                    step={sensor.step}
                    value={val as number}
                    onChange={e => handleRange(sensor, e.target.value)}
                    className="w-full accent-primary cursor-pointer"
                  />
                )}

                <AnimatePresence>
                  {done && (
                    <motion.span
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="block font-mono text-[10px] text-emerald-400/60 mt-1"
                    >
                      ✓ explored
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* ── Rule cards ────────────────────────────────────────────── */}
        <div className="flex flex-col gap-3">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/40 pb-1 border-b border-border/15">
            Robot Decisions
          </h3>
          {rules.map(rule => {
            const val    = values[rule.sensorId];
            const isTrue = evalRule(rule, val);
            return (
              <motion.div
                key={rule.id}
                animate={{
                  borderColor: isTrue ? 'rgba(52,211,153,0.35)' : 'rgba(255,255,255,0.06)',
                  backgroundColor: isTrue ? 'rgba(52,211,153,0.04)' : 'rgba(0,0,0,0.15)',
                }}
                transition={{ duration: 0.3 }}
                className="p-3 rounded-sm border"
              >
                <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground/35 mb-2.5">
                  {rule.label}
                </span>

                {/* True branch */}
                <div className={cn(
                  'flex items-center gap-2.5 py-1 font-mono text-xs transition-all duration-300',
                  isTrue ? 'text-emerald-300' : 'text-muted-foreground/30',
                )}>
                  <span className={cn(
                    'w-2 h-2 rounded-full shrink-0 transition-all duration-300',
                    isTrue
                      ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]'
                      : 'bg-border/30',
                  )} />
                  <span>IF {rule.condition}</span>
                  <span className="text-muted-foreground/40 mx-0.5">→</span>
                  <span className={cn('font-semibold', isTrue && 'text-emerald-300')}>
                    {rule.trueAction}
                  </span>
                </div>

                {/* False branch */}
                <div className={cn(
                  'flex items-center gap-2.5 py-1 font-mono text-xs transition-all duration-300',
                  !isTrue ? 'text-sky-300' : 'text-muted-foreground/30',
                )}>
                  <span className={cn(
                    'w-2 h-2 rounded-full shrink-0 transition-all duration-300',
                    !isTrue
                      ? 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.7)]'
                      : 'bg-border/30',
                  )} />
                  <span>ELSE</span>
                  <span className="text-muted-foreground/40 mx-0.5">→</span>
                  <span className={cn('font-semibold', !isTrue && 'text-sky-300')}>
                    {rule.falseAction}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* ── Progress / pass indicator ───────────────────────────────── */}
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] text-muted-foreground/40">
          {done
            ? 'All sensors explored — watch the branches switch live!'
            : `Interact with all ${totalNeeded} sensor${totalNeeded !== 1 ? 's' : ''} to continue. (${interacted.size} / ${totalNeeded})`}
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
