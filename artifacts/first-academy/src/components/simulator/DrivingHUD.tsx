import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Package } from 'lucide-react';
import type { FieldConfig, RuntimeState } from './types';

interface DrivingHUDProps {
  config:        FieldConfig;
  runtime:       RuntimeState;
  lessonNumber:  number;
  lessonTitle:   string;
  instruction:   string;
  showCollision: boolean;
}

export function DrivingHUD({
  config, runtime, lessonNumber, lessonTitle, instruction, showCollision,
}: DrivingHUDProps) {
  const total     = config.collectibles.length;
  const collected = runtime.collectedIds.size;
  const mm  = String(Math.floor(runtime.timeElapsed / 60)).padStart(2, '0');
  const ss  = String(Math.floor(runtime.timeElapsed % 60)).padStart(2, '0');

  return (
    <>
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between gap-3 px-3 py-2 bg-background/75 backdrop-blur-sm border-b border-primary/20 z-10">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-[10px] text-primary uppercase tracking-widest shrink-0">L{lessonNumber}</span>
          <span className="h-3 w-px bg-primary/25 shrink-0" aria-hidden />
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider truncate">{lessonTitle}</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-[10px] text-muted-foreground/60 tabular-nums">{mm}:{ss}</span>

          {config.obstacles.length > 0 && (
            <span className={`flex items-center gap-1 font-mono text-[10px] tabular-nums ${runtime.collisions > 0 ? 'text-orange-400' : 'text-muted-foreground/40'}`}>
              <AlertTriangle className="h-3 w-3" aria-hidden />
              {runtime.collisions}
            </span>
          )}

          {total > 0 && (
            <span className={`flex items-center gap-1 font-mono text-[10px] tabular-nums ${collected === total ? 'text-emerald-400' : 'text-primary'}`}>
              <Package className="h-3 w-3" aria-hidden />
              {collected}/{total}
            </span>
          )}
        </div>
      </div>

      {/* Bottom instruction */}
      <div className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-background/75 backdrop-blur-sm border-t border-primary/20 z-10">
        <p className="font-mono text-[10px] text-muted-foreground/60 uppercase tracking-widest text-center">{instruction}</p>
      </div>

      {/* Collision flash */}
      <AnimatePresence>
        {showCollision && (
          <motion.div
            key="col"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="absolute inset-0 pointer-events-none z-20 border-2 border-orange-400/70"
            aria-live="assertive" aria-label="Cone collision"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 bg-orange-400/10 border border-orange-400/40 rounded-sm px-4 py-2">
              <AlertTriangle className="h-4 w-4 text-orange-400" aria-hidden />
              <span className="font-mono text-xs text-orange-400 uppercase tracking-widest font-bold">Cone Hit!</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Event banners */}
      <AnimatePresence>
        {config.objective === 'checkpoint' && runtime.checkpointReached && (
          <motion.div
            key="cp"
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            className="absolute top-14 left-0 right-0 flex justify-center z-20 pointer-events-none"
          >
            <div className="flex items-center gap-2 bg-primary/10 border border-primary/40 rounded-sm px-4 py-2">
              <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden />
              <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">✓ Checkpoint Reached</span>
            </div>
          </motion.div>
        )}

        {config.objective === 'collect-all' && collected === total && total > 0 && (
          <motion.div
            key="all"
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            className="absolute top-14 left-0 right-0 flex justify-center z-20 pointer-events-none"
          >
            <div className="flex items-center gap-2 bg-emerald-400/10 border border-emerald-400/40 rounded-sm px-4 py-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden />
              <span className="font-mono text-xs text-emerald-400 uppercase tracking-widest font-bold">All Collected!</span>
            </div>
          </motion.div>
        )}

        {config.objective === 'park' && runtime.parked && (
          <motion.div
            key="park"
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            className="absolute top-14 left-0 right-0 flex justify-center z-20 pointer-events-none"
          >
            <div className="flex items-center gap-2 bg-emerald-400/10 border border-emerald-400/40 rounded-sm px-4 py-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden />
              <span className="font-mono text-xs text-emerald-400 uppercase tracking-widest font-bold">✓ Parked!</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
