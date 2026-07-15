import type {
  RobotState, FieldConfig, RuntimeState,
  Checkpoint, Obstacle, Collectible, ParkingZone,
} from './types';

// ─── Constants ────────────────────────────────────────────────────────────────

export const FIELD_UNITS  = 100;
export const ROBOT_W      = 4.8;   // field units
export const ROBOT_H      = 6.0;
export const ROBOT_RADIUS = 2.8;   // for circular collision

// ─── Scale helpers ────────────────────────────────────────────────────────────

function makeScale(canvasSize: number) {
  const pad   = canvasSize * 0.04;
  const scale = (canvasSize - 2 * pad) / FIELD_UNITS;
  const px    = (u: number) => pad + u * scale;
  return { pad, scale, px };
}

// ─── Drawing primitives ───────────────────────────────────────────────────────

function drawBackground(ctx: CanvasRenderingContext2D, size: number) {
  ctx.fillStyle = '#070b14';
  ctx.fillRect(0, 0, size, size);
}

function drawGrid(ctx: CanvasRenderingContext2D, size: number) {
  const { pad, scale } = makeScale(size);
  ctx.strokeStyle = 'rgba(0,255,255,0.07)';
  ctx.lineWidth   = 0.5;
  for (let i = 0; i <= FIELD_UNITS; i += 10) {
    const v = pad + i * scale;
    ctx.beginPath(); ctx.moveTo(v, pad); ctx.lineTo(v, size - pad); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(pad, v); ctx.lineTo(size - pad, v); ctx.stroke();
  }
}

function drawFieldBorder(ctx: CanvasRenderingContext2D, size: number) {
  const { pad } = makeScale(size);
  const inner   = size - 2 * pad;

  ctx.strokeStyle = 'rgba(0,255,255,0.3)';
  ctx.lineWidth   = 1.5;
  ctx.strokeRect(pad, pad, inner, inner);

  // Corner accents
  const cl = 14;
  ctx.strokeStyle = 'rgba(0,255,255,0.65)';
  ctx.lineWidth   = 2;
  const e = size - pad;
  const segments: [number, number, number, number][] = [
    [pad, pad, pad + cl, pad], [pad, pad, pad, pad + cl],
    [e - cl, pad, e, pad],     [e, pad, e, pad + cl],
    [pad, e - cl, pad, e],     [pad, e, pad + cl, e],
    [e - cl, e, e, e],         [e, e - cl, e, e],
  ];
  for (const [x1, y1, x2, y2] of segments) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
}

function drawParkingZone(
  ctx: CanvasRenderingContext2D,
  size: number,
  zone: ParkingZone,
  parked: boolean,
) {
  const { px, scale } = makeScale(size);
  const zx = px(zone.x), zy = px(zone.y);
  const zw = zone.w * scale, zh = zone.h * scale;

  ctx.save();
  ctx.fillStyle   = parked ? 'rgba(0,255,136,0.22)' : 'rgba(0,255,136,0.08)';
  ctx.strokeStyle = parked ? 'rgba(0,255,136,0.9)'  : 'rgba(0,255,136,0.5)';
  ctx.lineWidth   = 2;
  ctx.setLineDash([6, 4]);
  ctx.fillRect(zx, zy, zw, zh);
  ctx.strokeRect(zx, zy, zw, zh);
  ctx.setLineDash([]);

  ctx.fillStyle    = parked ? 'rgba(0,255,136,1)' : 'rgba(0,255,136,0.65)';
  ctx.font         = `bold ${Math.max(9, scale * 4)}px monospace`;
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(parked ? '✓ PARKED' : 'PARK', zx + zw / 2, zy + zh / 2);
  ctx.restore();
}

function drawCheckpoint(
  ctx: CanvasRenderingContext2D,
  size: number,
  cp: Checkpoint,
  reached: boolean,
  time: number,
) {
  const { px, scale } = makeScale(size);
  const cx = px(cp.x), cy = px(cp.y);

  if (reached) {
    // Faded ghost ring
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, cp.radius * scale * 0.55, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0,255,255,0.2)';
    ctx.lineWidth   = 1;
    ctx.stroke();
    ctx.restore();
    return;
  }

  const pulse = 0.22 * Math.sin(time * 0.004) + 0.88;
  const r     = cp.radius * scale * pulse;

  ctx.save();
  // Outer glow
  ctx.beginPath(); ctx.arc(cx, cy, r * 1.55, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0,255,255,0.15)'; ctx.lineWidth = 2; ctx.stroke();
  // Main ring
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle   = 'rgba(0,255,255,0.12)'; ctx.fill();
  ctx.strokeStyle = 'rgba(0,255,255,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  // Inner fill
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.38, 0, Math.PI * 2);
  ctx.fillStyle   = 'rgba(0,255,255,0.45)'; ctx.fill();
  ctx.restore();
}

function drawObstacle(ctx: CanvasRenderingContext2D, size: number, obs: Obstacle) {
  const { px, scale } = makeScale(size);
  const cx = px(obs.x), cy = px(obs.y);
  const r  = obs.radius * scale;

  ctx.save();
  ctx.translate(cx, cy);
  // Shadow ellipse
  ctx.beginPath();
  ctx.ellipse(0, r * 0.5, r * 0.7, r * 0.22, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
  // Cone triangle
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo( r * 0.82,  r * 0.62);
  ctx.lineTo(-r * 0.82,  r * 0.62);
  ctx.closePath();
  ctx.fillStyle   = '#ff6a00'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,130,0,0.6)'; ctx.lineWidth = 1; ctx.stroke();
  // Stripe
  ctx.beginPath();
  ctx.moveTo(-r * 0.42, r * 0.05); ctx.lineTo(r * 0.42, r * 0.05);
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = r * 0.2; ctx.stroke();
  ctx.restore();
}

function drawCollectible(
  ctx: CanvasRenderingContext2D,
  size: number,
  col: Collectible,
  collected: boolean,
  time: number,
) {
  if (collected) return;
  const { px, scale } = makeScale(size);
  const cx = px(col.x), cy = px(col.y);
  const r  = col.radius * scale;
  const pulse = 1 + 0.18 * Math.sin(time * 0.003 + col.x * 0.4);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 4 + time * 0.0008);
  ctx.shadowColor = '#00ff88';
  ctx.shadowBlur  = r * 2;
  ctx.fillStyle   = '#00ff88';
  const s = r * pulse;
  ctx.fillRect(-s, -s, s * 2, s * 2);
  ctx.shadowBlur  = 0;
  ctx.fillStyle   = 'rgba(0,255,136,0.45)';
  ctx.fillRect(-s * 0.45, -s * 0.45, s * 0.9, s * 0.9);
  ctx.restore();
}

function drawRobot(ctx: CanvasRenderingContext2D, size: number, robot: RobotState) {
  const { px, scale } = makeScale(size);
  const rw = ROBOT_W * scale;
  const rh = ROBOT_H * scale;

  ctx.save();
  ctx.translate(px(robot.x), px(robot.y));
  ctx.rotate(robot.angle * Math.PI / 180);

  // Drop shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(-rw / 2 + 3, -rh / 2 + 3, rw, rh);

  // Body
  ctx.fillStyle   = 'rgba(0,200,225,0.82)';
  ctx.fillRect(-rw / 2, -rh / 2, rw, rh);
  ctx.strokeStyle = '#00ffff';
  ctx.lineWidth   = 1.5;
  ctx.strokeRect(-rw / 2, -rh / 2, rw, rh);

  // Front bar (direction indicator)
  ctx.fillStyle = '#00ffff';
  ctx.fillRect(-rw * 0.32, -rh / 2, rw * 0.64, rh * 0.1);

  // Center dot
  ctx.beginPath();
  ctx.arc(0, 0, rw * 0.15, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,255,255,0.55)';
  ctx.fill();

  ctx.restore();
}

// ─── Master draw ──────────────────────────────────────────────────────────────

export function drawFrame(
  ctx:        CanvasRenderingContext2D,
  canvasSize: number,
  robot:      RobotState,
  config:     FieldConfig,
  runtime:    RuntimeState,
  time:       number,
) {
  drawBackground(ctx, canvasSize);
  drawGrid(ctx, canvasSize);
  drawFieldBorder(ctx, canvasSize);

  if (config.parkingZone) {
    drawParkingZone(ctx, canvasSize, config.parkingZone, runtime.parked);
  }
  for (const cp  of config.checkpoints)  drawCheckpoint(ctx, canvasSize, cp, runtime.checkpointReached, time);
  for (const obs of config.obstacles)    drawObstacle(ctx, canvasSize, obs);
  for (const col of config.collectibles) drawCollectible(ctx, canvasSize, col, runtime.collectedIds.has(col.id), time);

  drawRobot(ctx, canvasSize, robot);
}

// ─── Physics ──────────────────────────────────────────────────────────────────

export function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

export function dist2d(ax: number, ay: number, bx: number, by: number) {
  return Math.hypot(ax - bx, ay - by);
}

interface TouchInput { up: boolean; down: boolean; left: boolean; right: boolean; }

/** Mutates robotState in place. */
export function updateRobotPhysics(
  robot: RobotState,
  keys:  Set<string>,
  touch: TouchInput,
  dt:    number,
) {
  const FORWARD = 24;
  const REVERSE = 13;
  const TURN    = 130;
  // Fast ramp-up (~50 ms to full speed) — feels immediately responsive
  const ACCEL   = Math.min(1, 20 * dt);
  // Slower ramp-down when key released — smooth glide to stop
  const DECEL   = Math.pow(0.80, dt * 60);

  const fwd   = keys.has('ArrowUp')    || keys.has('w') || keys.has('W') || touch.up;
  const back  = keys.has('ArrowDown')  || keys.has('s') || keys.has('S') || touch.down;
  const left  = keys.has('ArrowLeft')  || keys.has('a') || keys.has('A') || touch.left;
  const right = keys.has('ArrowRight') || keys.has('d') || keys.has('D') || touch.right;

  // Forward / reverse
  if (fwd)        robot.vForward += (FORWARD  - robot.vForward) * ACCEL;
  else if (back)  robot.vForward += (-REVERSE - robot.vForward) * ACCEL;
  else            robot.vForward *= DECEL;

  // Turning — only apply angular velocity when moving
  const tAng = right ? TURN : left ? -TURN : 0;
  if (right || left) robot.vAngular += (tAng - robot.vAngular) * ACCEL;
  else               robot.vAngular *= DECEL;

  const rad    = robot.angle * (Math.PI / 180);
  robot.x     += Math.sin(rad) * robot.vForward * dt;
  robot.y     -= Math.cos(rad) * robot.vForward * dt;
  robot.angle  = (robot.angle + robot.vAngular * dt + 360) % 360;

  robot.x = clamp(robot.x, ROBOT_W / 2, FIELD_UNITS - ROBOT_W / 2);
  robot.y = clamp(robot.y, ROBOT_H / 2, FIELD_UNITS - ROBOT_H / 2);
}

/** Checks collisions and objectives. Returns true if a NEW collision happened. */
export function checkGameEvents(
  robot:   RobotState,
  config:  FieldConfig,
  runtime: RuntimeState,
  now:     number,
  dt:      number,
): boolean {
  runtime.timeElapsed += dt;
  let newCollision = false;
  const COOLDOWN = 700;

  if (now - runtime.lastCollisionTs > COOLDOWN) {
    for (const obs of config.obstacles) {
      if (dist2d(robot.x, robot.y, obs.x, obs.y) < ROBOT_RADIUS + obs.radius) {
        runtime.collisions++;
        runtime.lastCollisionTs = now;
        newCollision = true;
        // Slight bounce
        const rad = robot.angle * (Math.PI / 180);
        robot.x -= Math.sin(rad) * 3.5;
        robot.y += Math.cos(rad) * 3.5;
        robot.vForward *= -0.35;
        robot.x = clamp(robot.x, ROBOT_W / 2, FIELD_UNITS - ROBOT_W / 2);
        robot.y = clamp(robot.y, ROBOT_H / 2, FIELD_UNITS - ROBOT_H / 2);
        break;
      }
    }
  }

  if (!runtime.checkpointReached) {
    for (const cp of config.checkpoints) {
      if (dist2d(robot.x, robot.y, cp.x, cp.y) < ROBOT_RADIUS + cp.radius) {
        runtime.checkpointReached = true;
      }
    }
  }

  for (const col of config.collectibles) {
    if (!runtime.collectedIds.has(col.id) &&
        dist2d(robot.x, robot.y, col.x, col.y) < ROBOT_RADIUS + col.radius) {
      runtime.collectedIds.add(col.id);
    }
  }

  if (config.parkingZone && !runtime.parked) {
    const z = config.parkingZone;
    if (robot.x >= z.x && robot.x <= z.x + z.w &&
        robot.y >= z.y && robot.y <= z.y + z.h &&
        Math.abs(robot.vForward) < 1.5) {
      runtime.parked = true;
    }
  }

  if (!runtime.complete) {
    if (config.objective === 'checkpoint' && runtime.checkpointReached) runtime.complete = true;
    if (config.objective === 'collect-all' &&
        runtime.collectedIds.size === config.collectibles.length &&
        config.collectibles.length > 0) runtime.complete = true;
    if (config.objective === 'park' && runtime.parked) runtime.complete = true;
  }

  return newCollision;
}
