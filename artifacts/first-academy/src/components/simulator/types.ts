// ─── Primitives ───────────────────────────────────────────────────────────────

export interface Vec2 { x: number; y: number; }

// ─── Field elements ───────────────────────────────────────────────────────────

export interface Checkpoint  { id: string; x: number; y: number; radius: number; }
export interface Obstacle    { id: string; x: number; y: number; radius: number; }
export interface Collectible { id: string; x: number; y: number; radius: number; }
export interface ParkingZone { x: number; y: number; w: number; h: number; }

// ─── Objective ────────────────────────────────────────────────────────────────

export type SimObjective = 'checkpoint' | 'collect-all' | 'park';

// ─── Field config ─────────────────────────────────────────────────────────────

export interface FieldConfig {
  robotStart:   Vec2 & { angle: number };   // angle degrees, 0 = facing up
  checkpoints:  Checkpoint[];
  obstacles:    Obstacle[];
  collectibles: Collectible[];
  parkingZone?: ParkingZone;
  objective:    SimObjective;
}

// ─── Robot physics ────────────────────────────────────────────────────────────

export interface RobotState {
  x:        number;   // field units [0..100]
  y:        number;
  angle:    number;   // degrees — 0 = north/up, 90 = east/right
  vForward: number;   // field units / sec
  vAngular: number;   // degrees / sec
}

// ─── Runtime state (mutable refs, not React state) ───────────────────────────

export interface RuntimeState {
  collisions:        number;
  collectedIds:      Set<string>;
  checkpointReached: boolean;
  parked:            boolean;
  timeElapsed:       number;  // seconds
  lastCollisionTs:   number;  // performance.now() — cooldown guard
  complete:          boolean;
}

// ─── Lesson result ────────────────────────────────────────────────────────────

export interface LessonStats {
  collisions:  number;
  timeSeconds: number;
}

// ─── Pre-built lesson configs ─────────────────────────────────────────────────

/** Lesson 1 – Basic Driving: drive straight to a checkpoint */
export const LESSON_1_CONFIG: FieldConfig = {
  robotStart:  { x: 50, y: 82, angle: 0 },
  checkpoints: [{ id: 'cp1', x: 50, y: 18, radius: 6 }],
  obstacles:   [],
  collectibles:[],
  objective:   'checkpoint',
};

/** Lesson 2 – Precision Driving: slalom cones then reach checkpoint */
export const LESSON_2_CONFIG: FieldConfig = {
  robotStart:  { x: 50, y: 85, angle: 0 },
  checkpoints: [{ id: 'cp1', x: 50, y: 12, radius: 6 }],
  obstacles:   [
    { id: 'obs1', x: 36, y: 70, radius: 3.5 },
    { id: 'obs2', x: 64, y: 55, radius: 3.5 },
    { id: 'obs3', x: 36, y: 40, radius: 3.5 },
    { id: 'obs4', x: 64, y: 26, radius: 3.5 },
  ],
  collectibles:[],
  objective:   'checkpoint',
};

/** Lesson 3 – Collect Game Elements: gather all 5 items */
export const LESSON_3_CONFIG: FieldConfig = {
  robotStart:  { x: 50, y: 50, angle: 0 },
  checkpoints: [],
  obstacles:   [],
  collectibles:[
    { id: 'col1', x: 18, y: 18, radius: 3.2 },
    { id: 'col2', x: 82, y: 18, radius: 3.2 },
    { id: 'col3', x: 14, y: 78, radius: 3.2 },
    { id: 'col4', x: 86, y: 78, radius: 3.2 },
    { id: 'col5', x: 50, y: 12, radius: 3.2 },
  ],
  objective: 'collect-all',
};

/** Lesson 4 – Parking Challenge: navigate around obstacles and park */
export const LESSON_4_CONFIG: FieldConfig = {
  robotStart:  { x: 18, y: 78, angle: 0 },
  checkpoints: [],
  obstacles:   [
    { id: 'obs1', x: 44, y: 62, radius: 3.5 },
    { id: 'obs2', x: 56, y: 42, radius: 3.5 },
  ],
  collectibles:[],
  parkingZone: { x: 58, y: 22, w: 24, h: 18 },
  objective:   'park',
};
