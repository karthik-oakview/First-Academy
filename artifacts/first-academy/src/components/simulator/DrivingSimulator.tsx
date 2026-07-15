import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { DrivingHUD } from './DrivingHUD';
import { MobileControls, type TouchState } from './MobileControls';
import { useGameLoop } from './useGameLoop';
import {
  drawFrame,
  updateRobotPhysics,
  checkGameEvents,
} from './fieldDrawing';
import type { FieldConfig, RobotState, RuntimeState, LessonStats } from './types';

// ─── Props ────────────────────────────────────────────────────────────────────

interface DrivingSimulatorProps {
  config:        FieldConfig;
  onComplete:    (stats: LessonStats) => void;
  lessonNumber:  number;
  lessonTitle:   string;
  instruction:   string;
  /** Optional: show a brief tutorial overlay on first mount */
  tutorialLines?: string[];
}

// ─── HUD tick rate ────────────────────────────────────────────────────────────

const HUD_TICK = 8; // update React state every N frames

// ─── Snapshot of runtime state for React renders ─────────────────────────────

interface HudSnapshot {
  collisions:        number;
  collectedCount:    number;
  checkpointReached: boolean;
  parked:            boolean;
  timeElapsed:       number;
  complete:          boolean;
}

function makeSnapshot(r: RuntimeState): HudSnapshot {
  return {
    collisions:        r.collisions,
    collectedCount:    r.collectedIds.size,
    checkpointReached: r.checkpointReached,
    parked:            r.parked,
    timeElapsed:       r.timeElapsed,
    complete:          r.complete,
  };
}

// ─── Component ────────────────────────────────────────────────────────────────

export function DrivingSimulator({
  config,
  onComplete,
  lessonNumber,
  lessonTitle,
  instruction,
  tutorialLines,
}: DrivingSimulatorProps) {
  // Canvas
  const canvasRef      = useRef<HTMLCanvasElement>(null);
  const containerRef   = useRef<HTMLDivElement>(null);
  const canvasSizeRef  = useRef(500);

  // Mutable game state (refs — no React re-render per frame)
  const robotRef = useRef<RobotState>({
    x: config.robotStart.x,
    y: config.robotStart.y,
    angle: config.robotStart.angle,
    vForward: 0,
    vAngular: 0,
  });
  const runtimeRef = useRef<RuntimeState>({
    collisions:        0,
    collectedIds:      new Set(),
    checkpointReached: false,
    parked:            false,
    timeElapsed:       0,
    lastCollisionTs:   0,
    complete:          false,
  });
  const keysRef  = useRef<Set<string>>(new Set());
  const touchRef = useRef<TouchState>({ up: false, down: false, left: false, right: false });
  const frameRef = useRef(0);
  const completedRef = useRef(false);

  // React state (HUD + overlays only)
  const [hud, setHud]                   = useState<HudSnapshot>(makeSnapshot(runtimeRef.current));
  const [showCollision, setShowCollision] = useState(false);
  const [running, setRunning]            = useState(tutorialLines ? false : true);
  const [showTutorial, setShowTutorial]  = useState(!!tutorialLines);

  // ── Canvas sizing ────────────────────────────────────────────────────────

  useEffect(() => {
    function sync() {
      const el = containerRef.current;
      if (!el) return;
      const size = el.clientWidth;
      canvasSizeRef.current = size;
      if (canvasRef.current) {
        canvasRef.current.width  = size;
        canvasRef.current.height = size;
      }
    }
    sync();
    const ro = new ResizeObserver(sync);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  // ── Keyboard input ───────────────────────────────────────────────────────

  useEffect(() => {
    const TRACKED = new Set(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d','W','A','S','D']);
    const onDown = (e: KeyboardEvent) => {
      if (TRACKED.has(e.key)) { e.preventDefault(); keysRef.current.add(e.key); }
    };
    const onUp = (e: KeyboardEvent) => { keysRef.current.delete(e.key); };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup',   onUp);
    return () => { window.removeEventListener('keydown', onDown); window.removeEventListener('keyup', onUp); };
  }, []);

  // ── Notify parent once ───────────────────────────────────────────────────

  const notifyComplete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setRunning(false);
    const r = runtimeRef.current;
    onComplete({ collisions: r.collisions, timeSeconds: r.timeElapsed });
  }, [onComplete]);

  // ── Game loop ────────────────────────────────────────────────────────────

  useGameLoop((dt, now) => {
    const robot   = robotRef.current;
    const runtime = runtimeRef.current;
    const canvas  = canvasRef.current;
    if (!canvas) return;

    updateRobotPhysics(robot, keysRef.current, touchRef.current, dt);
    const collision = checkGameEvents(robot, config, runtime, now, dt);

    // Draw
    const ctx = canvas.getContext('2d');
    if (ctx) drawFrame(ctx, canvasSizeRef.current, robot, config, runtime, now);

    // Collision flash (brief React state update)
    if (collision) {
      setShowCollision(true);
      setTimeout(() => setShowCollision(false), 650);
    }

    // HUD update at reduced rate
    frameRef.current++;
    if (frameRef.current % HUD_TICK === 0) {
      setHud(makeSnapshot(runtime));
    }

    // Completion — delay 400ms so last draw is visible
    if (runtime.complete && !completedRef.current) {
      completedRef.current = true; // guard against double fire
      setTimeout(() => notifyComplete(), 900);
    }
  }, running);

  // ── Tutorial dismiss ─────────────────────────────────────────────────────

  const startDriving = () => { setShowTutorial(false); setRunning(true); };

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      {/* Canvas wrapper */}
      <div
        ref={containerRef}
        className="relative w-full max-w-[520px] aspect-square rounded-sm border border-primary/20 overflow-hidden bg-[#070b14]"
        style={{ touchAction: 'none' }}
        aria-label={`Driving simulator — ${lessonTitle}`}
      >
        <canvas
          ref={canvasRef}
          className="block w-full h-full"
          aria-hidden="true"
        />

        <DrivingHUD
          config={config}
          runtime={{
            collisions:        hud.collisions,
            collectedIds:      runtimeRef.current.collectedIds,
            checkpointReached: hud.checkpointReached,
            parked:            hud.parked,
            timeElapsed:       hud.timeElapsed,
            lastCollisionTs:   0,
            complete:          hud.complete,
          }}
          lessonNumber={lessonNumber}
          lessonTitle={lessonTitle}
          instruction={instruction}
          showCollision={showCollision}
        />

        {/* Tutorial overlay */}
        {showTutorial && tutorialLines && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-background/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="border border-primary/30 bg-background/90 rounded-sm p-6 max-w-xs mx-4 text-center"
            >
              <p className="font-mono text-[10px] text-primary uppercase tracking-widest mb-3">Tutorial</p>
              <ul className="space-y-2 mb-5">
                {tutorialLines.map((line, i) => (
                  <li key={i} className="font-mono text-sm text-muted-foreground">{line}</li>
                ))}
              </ul>
              <Button size="sm" onClick={startDriving} className="font-mono uppercase tracking-widest text-xs">
                Start Driving
              </Button>
            </motion.div>
          </div>
        )}

        {/* Completion overlay */}
        {hud.complete && !showTutorial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-25 flex items-center justify-center bg-background/60 backdrop-blur-sm pointer-events-none"
          >
            <div className="border border-emerald-400/40 bg-background/80 rounded-sm px-6 py-4 text-center">
              <p className="font-mono text-emerald-400 font-bold uppercase tracking-widest text-sm">
                ✓ Lesson Complete!
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Mobile controls */}
      <div className="sm:hidden">
        <MobileControls touchRef={touchRef} />
      </div>

      {/* Desktop controls hint */}
      <p className="hidden sm:block font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
        W A S D  or  ↑ ↓ ← →  to drive
      </p>
    </div>
  );
}
