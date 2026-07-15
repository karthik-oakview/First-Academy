import { useRef, useEffect, useCallback, useState, forwardRef, useImperativeHandle } from 'react';
import type { RobotMove } from './types';

// ─── Canvas / field constants ─────────────────────────────────────────────────

const SIZE    = 260;   // canvas pixels (square)
const MARGIN  = 14;   // field margin
const FIELD   = SIZE - MARGIN * 2;
const ROBOT_W = 20;
const ROBOT_H = 28;

// Animation speeds
const LIN_SPEED  = 0.068; // px/ms  → ~68px/s
const TURN_SPEED = 0.088; // deg/ms → ~88°/s

// ─── Types ────────────────────────────────────────────────────────────────────

interface RobotPos { x: number; y: number; angle: number }

interface PathPoint { pos: RobotPos; t: number }

// ─── Helpers ──────────────────────────────────────────────────────────────────

function clamp(v: number, lo: number, hi: number) { return Math.max(lo, Math.min(hi, v)); }

const INITIAL_POS: RobotPos = {
  x: SIZE / 2,
  y: MARGIN + FIELD - ROBOT_H,  // start near bottom-centre
  angle: 0,
};

function buildPath(start: RobotPos, moves: RobotMove[]): PathPoint[] {
  const path: PathPoint[] = [{ pos: { ...start }, t: 0 }];
  let t = 0;

  for (const move of moves) {
    const prev = path[path.length - 1].pos;
    t += move.duration;

    if (move.kind === 'idle') {
      path.push({ pos: { ...prev }, t });
      continue;
    }

    if (move.kind === 'turn-left') {
      path.push({ pos: { ...prev, angle: prev.angle - TURN_SPEED * move.duration }, t });
      continue;
    }

    if (move.kind === 'turn-right') {
      path.push({ pos: { ...prev, angle: prev.angle + TURN_SPEED * move.duration }, t });
      continue;
    }

    const dist = LIN_SPEED * move.duration;
    const rad  = prev.angle * (Math.PI / 180);
    let dx = 0, dy = 0;

    switch (move.kind) {
      case 'forward':       dx =  Math.sin(rad) * dist; dy = -Math.cos(rad) * dist; break;
      case 'backward':      dx = -Math.sin(rad) * dist; dy =  Math.cos(rad) * dist; break;
      case 'strafe-right':  dx =  Math.cos(rad) * dist; dy =  Math.sin(rad) * dist; break;
      case 'strafe-left':   dx = -Math.cos(rad) * dist; dy = -Math.sin(rad) * dist; break;
    }

    const hw = ROBOT_W / 2 + 2;
    const hh = ROBOT_H / 2 + 2;
    path.push({
      pos: {
        x:     clamp(prev.x + dx, MARGIN + hw, MARGIN + FIELD - hw),
        y:     clamp(prev.y + dy, MARGIN + hh, MARGIN + FIELD - hh),
        angle: prev.angle,
      },
      t,
    });
  }

  return path;
}

function interpolatePath(path: PathPoint[], elapsed: number): RobotPos {
  if (elapsed <= 0 || path.length === 0) return path[0]?.pos ?? INITIAL_POS;

  for (let i = 1; i < path.length; i++) {
    if (elapsed <= path[i].t) {
      const seg = path[i].t - path[i - 1].t;
      const t   = seg === 0 ? 1 : (elapsed - path[i - 1].t) / seg;
      const a   = path[i - 1].pos;
      const b   = path[i].pos;
      // Shortest-arc lerp for angle
      const da  = ((b.angle - a.angle + 540) % 360) - 180;
      return {
        x:     a.x + (b.x - a.x) * t,
        y:     a.y + (b.y - a.y) * t,
        angle: a.angle + da * t,
      };
    }
  }

  return path[path.length - 1].pos;
}

// ─── Drawing ──────────────────────────────────────────────────────────────────

function drawScene(
  ctx:      CanvasRenderingContext2D,
  pos:      RobotPos,
  isMoving: boolean,
  pulse:    number,  // 0..1 idle pulse for glow
) {
  const s = ctx.canvas.width;

  // Background
  ctx.clearRect(0, 0, s, s);
  ctx.fillStyle = '#060c1a';
  ctx.fillRect(0, 0, s, s);

  // Grid lines
  ctx.strokeStyle = 'rgba(0,200,255,0.04)';
  ctx.lineWidth = 1;
  const step = 26;
  for (let x = MARGIN; x <= MARGIN + FIELD; x += step) {
    ctx.beginPath(); ctx.moveTo(x, MARGIN); ctx.lineTo(x, MARGIN + FIELD); ctx.stroke();
  }
  for (let y = MARGIN; y <= MARGIN + FIELD; y += step) {
    ctx.beginPath(); ctx.moveTo(MARGIN, y); ctx.lineTo(MARGIN + FIELD, y); ctx.stroke();
  }

  // Field border — glows when running
  const borderAlpha = isMoving ? 0.35 + pulse * 0.15 : 0.14;
  ctx.strokeStyle = `rgba(0,200,255,${borderAlpha})`;
  ctx.lineWidth = isMoving ? 1.5 : 1;
  if (isMoving) { ctx.shadowColor = '#00dcff'; ctx.shadowBlur = 6; }
  ctx.strokeRect(MARGIN + 0.5, MARGIN + 0.5, FIELD - 1, FIELD - 1);
  ctx.shadowBlur = 0;

  // ── Robot ──────────────────────────────────────────────────────────────────
  ctx.save();
  ctx.translate(pos.x, pos.y);
  ctx.rotate(pos.angle * (Math.PI / 180));

  const glowStr = isMoving ? 0.9 : 0.5 + pulse * 0.2;

  ctx.shadowColor = '#00dcff';
  ctx.shadowBlur  = isMoving ? 16 : 8;

  // Body
  ctx.fillStyle   = '#10192e';
  ctx.strokeStyle = `rgba(0,220,255,${glowStr})`;
  ctx.lineWidth   = 1.5;
  ctx.beginPath();
  (ctx as CanvasRenderingContext2D & { roundRect: Function }).roundRect(
    -ROBOT_W / 2, -ROBOT_H / 2, ROBOT_W, ROBOT_H, 3,
  );
  ctx.fill();
  ctx.stroke();

  // Front bar
  ctx.shadowBlur  = 0;
  ctx.fillStyle   = `rgba(0,220,255,${glowStr})`;
  ctx.beginPath();
  ctx.roundRect?.(-5, -ROBOT_H / 2 + 3, 10, 5, 1);
  ctx.fill();

  // Centre dot
  ctx.beginPath();
  ctx.arc(0, 2, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Wheel outlines
  ctx.strokeStyle = `rgba(0,180,255,${glowStr * 0.5})`;
  ctx.lineWidth = 1;
  ctx.strokeRect(-ROBOT_W / 2 - 2, -10, 3, 8);  // left wheel
  ctx.strokeRect(ROBOT_W / 2 - 1,  -10, 3, 8);  // right wheel

  ctx.restore();
}

// ─── Public API (ref) ─────────────────────────────────────────────────────────

export interface RobotPreviewHandle {
  run:   () => void;
  reset: () => void;
}

interface RobotPreviewProps {
  moves?: RobotMove[];
  onRunningChange?: (running: boolean) => void;
  className?: string;
}

export const RobotPreviewCanvas = forwardRef<RobotPreviewHandle, RobotPreviewProps>(
  function RobotPreviewCanvas({ moves, onRunningChange, className = '' }, ref) {
    const canvasRef  = useRef<HTMLCanvasElement>(null);
    const posRef     = useRef<RobotPos>({ ...INITIAL_POS });
    const rafRef     = useRef<number>(0);
    const pulseRef   = useRef<number>(0);
    const runningRef = useRef(false);
    const [isRunning, setIsRunning] = useState(false);

    // ── Draw helper ──────────────────────────────────────────────────────────

    const draw = useCallback((moving: boolean) => {
      const ctx = canvasRef.current?.getContext('2d');
      if (!ctx) return;
      drawScene(ctx, posRef.current, moving, pulseRef.current);
    }, []);

    // ── Idle pulse loop ──────────────────────────────────────────────────────

    useEffect(() => {
      let id: number;
      let t = 0;
      function tick(now: number) {
        if (!runningRef.current) {
          t = now;
          pulseRef.current = 0.5 + 0.5 * Math.sin(now * 0.002);
          draw(false);
        }
        id = requestAnimationFrame(tick);
      }
      id = requestAnimationFrame(tick);
      draw(false);
      return () => cancelAnimationFrame(id);
    }, [draw]);

    // ── Run animation ────────────────────────────────────────────────────────

    const runAnimation = useCallback(() => {
      if (!moves?.length) return;

      cancelAnimationFrame(rafRef.current);

      const path     = buildPath(posRef.current, moves);
      const totalMs  = moves.reduce((s, m) => s + m.duration, 0);
      let   startTs: number | null = null;

      runningRef.current = true;
      setIsRunning(true);
      onRunningChange?.(true);

      function tick(now: number) {
        if (!startTs) startTs = now;
        const elapsed = now - startTs;
        posRef.current = interpolatePath(path, elapsed);
        draw(true);

        if (elapsed < totalMs) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          posRef.current     = path[path.length - 1].pos;
          runningRef.current = false;
          setIsRunning(false);
          onRunningChange?.(false);
          draw(false);
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    }, [moves, draw, onRunningChange]);

    // ── Reset ────────────────────────────────────────────────────────────────

    const resetRobot = useCallback(() => {
      cancelAnimationFrame(rafRef.current);
      posRef.current     = { ...INITIAL_POS };
      runningRef.current = false;
      setIsRunning(false);
      onRunningChange?.(false);
      draw(false);
    }, [draw, onRunningChange]);

    // ── Expose handle ────────────────────────────────────────────────────────

    useImperativeHandle(ref, () => ({
      run:   runAnimation,
      reset: resetRobot,
    }));

    return (
      <canvas
        ref={canvasRef}
        width={SIZE}
        height={SIZE}
        className={`rounded-sm border border-border/30 ${className}`}
        style={{ imageRendering: 'pixelated', width: SIZE, height: SIZE }}
        aria-label="Robot preview"
      />
    );
  },
);
