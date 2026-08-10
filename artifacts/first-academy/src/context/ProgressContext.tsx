// @refresh reset
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';
import { missions } from '@/data/missions';

// ─── Storage ──────────────────────────────────────────────────────────────────

const STORAGE_KEY = 'fa_progress_v2';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Badge {
  id: string;
  label: string;
  icon: string; // emoji
  earnedAt?: number; // Unix timestamp (ms) — set when the badge is awarded
}

export interface ProgressState {
  xp: number;
  completedMissions: string[];
  unlockedMissions: string[];
  badges: Badge[];
}

// ─── Static mission data ──────────────────────────────────────────────────────

export const BADGE_CATALOG: Record<string, Badge> = {
  'robot-explorer':  { id: 'robot-explorer',  label: 'Robot Explorer',  icon: '🤖' },
  'power-expert':    { id: 'power-expert',    label: 'Power Expert',    icon: '🔋' },
  'driver-ready':    { id: 'driver-ready',    label: 'Driver Ready',    icon: '🎮' },
  'driver-operator': { id: 'driver-operator', label: 'Driver Operator', icon: '🏎' },
  'team-player':     { id: 'team-player',     label: 'Team Player',     icon: '🤝' },
  'rookie-graduate': { id: 'rookie-graduate', label: 'FTC Rookie Graduate', icon: '🎉' },
  'code-cadet':         { id: 'code-cadet',         label: 'Code Cadet',         icon: '💻' },
  'algorithm-explorer': { id: 'algorithm-explorer', label: 'Algorithm Explorer', icon: '🧠' },
  'command-builder':    { id: 'command-builder',    label: 'Command Builder',    icon: '🔧' },
  'variable-master':   { id: 'variable-master',    label: 'Variable Master',    icon: '📦' },
  'logic-builder':     { id: 'logic-builder',      label: 'Logic Builder',      icon: '🎯' },
  'loop-master':       { id: 'loop-master',        label: 'Loop Master',        icon: '🔁' },
  'java-explorer':     { id: 'java-explorer',      label: 'Java Explorer',      icon: '☕' },
  'data-keeper':       { id: 'data-keeper',        label: 'Data Keeper',        icon: '🗄️' },
  'method-master':      { id: 'method-master',      label: 'Method Master',      icon: '⚙️' },
  'object-architect':   { id: 'object-architect',   label: 'Object Architect',   icon: '🏗️' },
  'opmode-explorer':    { id: 'opmode-explorer',    label: 'OpMode Explorer',    icon: '📡' },
  'motor-commander':    { id: 'motor-commander',    label: 'Motor Commander',    icon: '🏎️' },
  'servo-specialist':        { id: 'servo-specialist',        label: 'Servo Specialist',        icon: '🦾' },
  'driver-control-expert':   { id: 'driver-control-expert',   label: 'Driver Control Expert',   icon: '🎮' },
  'sensor-specialist':       { id: 'sensor-specialist',       label: 'Sensor Specialist',       icon: '🔬' },
  'teleop-programmer':       { id: 'teleop-programmer',       label: 'TeleOp Programmer',       icon: '🤖' },
  'autonomous-engineer':     { id: 'autonomous-engineer',     label: 'Autonomous Engineer',     icon: '🚀' },
  'arrays-expert':          { id: 'arrays-expert',          label: 'Arrays Expert',          icon: '📦' },
  'state-machine-pro':      { id: 'state-machine-pro',      label: 'State Machine Pro',      icon: '🔄' },
  'imu-navigator':          { id: 'imu-navigator',          label: 'IMU Navigator',          icon: '🧭' },
  'vision-pilot':           { id: 'vision-pilot',           label: 'Vision Pilot',           icon: '👁️' },
  'pid-control-expert':     { id: 'pid-control-expert',     label: 'PID Control Expert',     icon: '🎛️' },
  'autonomous-integrator':  { id: 'autonomous-integrator',  label: 'Autonomous Integrator',  icon: '🤖' },
  'master-ftc-programmer':  { id: 'master-ftc-programmer',  label: 'Master FTC Programmer',  icon: '🏆' },
  'chassis-builder':        { id: 'chassis-builder',        label: 'Chassis Builder',        icon: '🔩' },
  'hardware-hero':          { id: 'hardware-hero',          label: 'Hardware Hero',          icon: '🛠️' },
  'drive-specialist':       { id: 'drive-specialist',       label: 'Drive Specialist',       icon: '🛞' },
  'gear-master':            { id: 'gear-master',            label: 'Gear Master',            icon: '⚙️' },
  'power-transfer-expert':  { id: 'power-transfer-expert',  label: 'Power Transfer Expert',  icon: '🔗' },
  'mechanism-builder':      { id: 'mechanism-builder',      label: 'Mechanism Builder',      icon: '🦾' },
  'game-piece-handler':     { id: 'game-piece-handler',     label: 'Game Piece Handler',     icon: '🤝' },
  'pit-crew-expert':        { id: 'pit-crew-expert',        label: 'Pit Crew Expert',        icon: '🔧' },
  'robot-designer':              { id: 'robot-designer',              label: 'Robot Designer',              icon: '🏗️' },
  'alignment-expert':            { id: 'alignment-expert',            label: 'Alignment Expert',            icon: '🔩' },
  'torque-master':               { id: 'torque-master',               label: 'Torque Master',               icon: '⚙️' },
  'master-mechanical-engineer':  { id: 'master-mechanical-engineer',  label: 'Master Mechanical Engineer',  icon: '🏆' },
  'power-safety-specialist':     { id: 'power-safety-specialist',     label: 'Power Safety Specialist',     icon: '⚡' },
  'control-system-specialist':   { id: 'control-system-specialist',   label: 'Control System Specialist',   icon: '🧠' },
  'motion-control-specialist':   { id: 'motion-control-specialist',   label: 'Motion Control Specialist',   icon: '⚙️' },
  'e4-sensor-specialist':        { id: 'e4-sensor-specialist',        label: 'Sensor Specialist',            icon: '🔬' },
  'e5-wiring-expert':            { id: 'e5-wiring-expert',            label: 'Wiring Expert',                icon: '🔌' },
  'e6-power-systems-specialist': { id: 'e6-power-systems-specialist', label: 'Power Systems Specialist',       icon: '⚡' },
  'e7-electrical-troubleshooter':{ id: 'e7-electrical-troubleshooter', label: 'Electrical Troubleshooter',      icon: '🔍' },
  'e8-electrical-inspector':     { id: 'e8-electrical-inspector',     label: 'Electrical Inspector',           icon: '🔎' },
  'e9-electrical-systems-designer': { id: 'e9-electrical-systems-designer', label: 'Electrical Systems Designer', icon: '⚡' },
  'e10-circuit-analyst':            { id: 'e10-circuit-analyst',            label: 'Circuit Analyst',             icon: '⚡' },
  'e11-multimeter-technician':      { id: 'e11-multimeter-technician',      label: 'Multimeter Technician',       icon: '🔌' },
  'master-electrical-engineer':     { id: 'master-electrical-engineer',     label: 'Master Electrical Engineer',  icon: '🏆' },
  'cad-explorer':   { id: 'cad-explorer',   label: 'CAD Explorer',   icon: '📐' },
  'sketch-master':  { id: 'sketch-master',  label: 'Sketch Master',  icon: '✏️' },
  'part-designer':    { id: 'part-designer',    label: 'Part Designer',    icon: '🧱' },
  'assembly-builder':  { id: 'assembly-builder',  label: 'Assembly Builder',  icon: '⚙️' },
  'parts-specialist':      { id: 'parts-specialist',      label: 'Parts Specialist',      icon: '🗂️' },
  'manufacturing-thinker': { id: 'manufacturing-thinker', label: 'Manufacturing Thinker', icon: '🔧' },
  'mechanism-designer':    { id: 'mechanism-designer',    label: 'Mechanism Designer',    icon: '🦾' },
  'system-integrator':    { id: 'system-integrator',     label: 'System Integrator',     icon: '🔧' },
  'design-reviewer':      { id: 'design-reviewer',       label: 'Design Reviewer',        icon: '🔍' },
  'certified-cad-designer': { id: 'certified-cad-designer', label: 'Certified FTC CAD Designer', icon: '🏆' },
};

/** Badges awarded when a mission is completed */
export const MISSION_BADGES: Record<string, string[]> = {
  'MSN-001': ['robot-explorer'],
  'MSN-002': ['power-expert'],
  'MSN-003': ['driver-ready'],
  'MSN-004': ['driver-operator'],
  'MSN-044': ['team-player'],
  'MSN-045': ['rookie-graduate'],
  'MSN-006': ['code-cadet'],
  'MSN-007': ['algorithm-explorer'],
  'MSN-008': ['command-builder'],
  'MSN-009': ['variable-master'],
  'MSN-010': ['logic-builder'],
  'MSN-011': ['loop-master'],
  'MSN-012': ['java-explorer'],
  'MSN-013': ['data-keeper'],
  'MSN-014': ['method-master'],
  'MSN-015': ['object-architect'],
  'MSN-016': ['opmode-explorer'],
  'MSN-017': ['motor-commander'],
  'MSN-018': ['servo-specialist'],
  'MSN-019': ['driver-control-expert'],
  'MSN-020': ['sensor-specialist'],
  'MSN-021': ['teleop-programmer'],
  'MSN-022': ['autonomous-engineer'],
  'MSN-056': ['arrays-expert'],
  'MSN-057': ['state-machine-pro'],
  'MSN-058': ['imu-navigator'],
  'MSN-059': ['vision-pilot'],
  'MSN-060': ['pid-control-expert'],
  'MSN-061': ['autonomous-integrator'],
  'MSN-023': ['master-ftc-programmer'],
  'MSN-024': ['chassis-builder'],
  'MSN-025': ['hardware-hero'],
  'MSN-026': ['drive-specialist'],
  'MSN-027': ['gear-master'],
  'MSN-028': ['power-transfer-expert'],
  'MSN-029': ['mechanism-builder'],
  'MSN-030': ['game-piece-handler'],
  'MSN-031': ['pit-crew-expert'],
  'MSN-032': ['robot-designer'],
  'MSN-062': ['alignment-expert'],
  'MSN-063': ['torque-master'],
  'MSN-033': ['master-mechanical-engineer'],
  'MSN-034': ['power-safety-specialist'],
  'MSN-035': ['control-system-specialist'],
  'MSN-036': ['motion-control-specialist'],
  'MSN-037': ['e4-sensor-specialist'],
  'MSN-038': ['e5-wiring-expert'],
  'MSN-039': ['e6-power-systems-specialist'],
  'MSN-040': ['e7-electrical-troubleshooter'],
  'MSN-041': ['e8-electrical-inspector'],
  'MSN-042': ['e9-electrical-systems-designer'],
  'MSN-064': ['e10-circuit-analyst'],
  'MSN-065': ['e11-multimeter-technician'],
  'MSN-043': ['master-electrical-engineer'],
  'MSN-046': ['cad-explorer'],
  'MSN-047': ['sketch-master'],
  'MSN-048': ['part-designer'],
  'MSN-049': ['assembly-builder'],
  'MSN-050': ['parts-specialist'],
  'MSN-051': ['manufacturing-thinker'],
  'MSN-052': ['mechanism-designer'],
  'MSN-053': ['system-integrator'],
  'MSN-054': ['design-reviewer'],
  'MSN-055': ['certified-cad-designer'],
};

/** Which mission each mission unlocks on completion */
const MISSION_UNLOCKS: Record<string, string> = {
  'MSN-001': 'MSN-002',
  'MSN-002': 'MSN-003',
  'MSN-003': 'MSN-004',
  'MSN-004': 'MSN-044',
  'MSN-044': 'MSN-045',
  'MSN-045': 'MSN-007',
  'MSN-007': 'MSN-008',
  'MSN-008': 'MSN-009',
  'MSN-009': 'MSN-010',
  'MSN-010': 'MSN-011',
  'MSN-011': 'MSN-012',
  'MSN-012': 'MSN-013',
  'MSN-013': 'MSN-014',
  'MSN-014': 'MSN-015',
  'MSN-015': 'MSN-016',
  'MSN-016': 'MSN-017',
  'MSN-017': 'MSN-018',
  'MSN-018': 'MSN-019',
  'MSN-019': 'MSN-020',
  'MSN-020': 'MSN-021',
  'MSN-021': 'MSN-022',
  'MSN-022': 'MSN-023',
  'MSN-023': 'MSN-056',
  'MSN-056': 'MSN-057',
  'MSN-057': 'MSN-058',
  'MSN-058': 'MSN-059',
  'MSN-059': 'MSN-060',
  'MSN-060': 'MSN-061',
  'MSN-061': 'MSN-005',
  // Electrical track — standalone academy; each lesson unlocks the next
  'MSN-034': 'MSN-035',
  'MSN-035': 'MSN-036',
  'MSN-036': 'MSN-037',
  'MSN-037': 'MSN-038',
  'MSN-038': 'MSN-039',
  'MSN-039': 'MSN-040',
  'MSN-040': 'MSN-041',
  'MSN-041': 'MSN-042',
  'MSN-042': 'MSN-064',
  'MSN-064': 'MSN-065',
  'MSN-065': 'MSN-043',
  // CAD track — standalone academy; each lesson unlocks the next
  'MSN-046': 'MSN-047',
  'MSN-047': 'MSN-048',
  'MSN-048': 'MSN-049',
  'MSN-049': 'MSN-050',
  'MSN-050': 'MSN-051',
  'MSN-051': 'MSN-052',
  'MSN-052': 'MSN-053',
  'MSN-053': 'MSN-054',
  'MSN-054': 'MSN-055',
  // MSN-055 is the CAD Academy final — no further unlock
  // Mechanical track — standalone academy; each lesson unlocks the next
  'MSN-024': 'MSN-025',
  'MSN-025': 'MSN-026',
  'MSN-026': 'MSN-027',
  'MSN-027': 'MSN-028',
  'MSN-028': 'MSN-029',
  'MSN-029': 'MSN-030',
  'MSN-030': 'MSN-031',
  'MSN-031': 'MSN-032',
  'MSN-032': 'MSN-062',
  'MSN-062': 'MSN-063',
  'MSN-063': 'MSN-033',
};

// ─── Default / persistence helpers ───────────────────────────────────────────

// Missions that are always unlocked regardless of progression
// (standalone academy starting points)
// MSN-006 = Programming hub, MSN-007 = Programming P1 (first lesson)
const ALWAYS_UNLOCKED = ['MSN-001', 'MSN-006', 'MSN-007', 'MSN-024', 'MSN-034', 'MSN-046'] as const;

const DEFAULT_STATE: ProgressState = {
  xp: 0,
  completedMissions: [],
  unlockedMissions: [...ALWAYS_UNLOCKED],
  badges: [],
};

/**
 * Validates that a parsed value matches the expected ProgressState shape.
 * Returns true only when all required fields have the correct types.
 */
function isValidProgressState(v: unknown): v is ProgressState {
  if (!v || typeof v !== 'object') return false;
  const p = v as Record<string, unknown>;
  return (
    typeof p.xp === 'number' &&
    Array.isArray(p.completedMissions) &&
    Array.isArray(p.unlockedMissions) &&
    Array.isArray(p.badges)
  );
}

interface LoadResult {
  state: ProgressState;
  /** True when data was found but failed schema validation (i.e. corrupted) */
  corrupted: boolean;
}

function load(): LoadResult {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { state: { ...DEFAULT_STATE }, corrupted: false };

    const parsed: unknown = JSON.parse(raw);

    if (isValidProgressState(parsed)) {
      // Merge with defaults so any new fields added later are populated
      return {
        state: {
          ...DEFAULT_STATE,
          xp: parsed.xp,
          completedMissions: parsed.completedMissions.filter((v) => typeof v === 'string'),
          // Always include standalone academy starting points for existing users.
          // Also re-derive unlocks from completed missions so that users who
          // finished a lesson before the next one existed get it unlocked.
          unlockedMissions:  [...new Set([
            ...parsed.unlockedMissions.filter((v) => typeof v === 'string'),
            ...ALWAYS_UNLOCKED,
            ...parsed.completedMissions
              .filter((v): v is string => typeof v === 'string')
              .flatMap((id) => {
                const next = MISSION_UNLOCKS[id];
                return next ? [next] : [];
              }),
          ])],
          badges:            parsed.badges.filter(
            (b) => b && typeof (b as Badge).id === 'string'
          ) as Badge[],
        },
        corrupted: false,
      };
    }

    // Data exists but doesn't match the schema — treat as corrupted
    return { state: { ...DEFAULT_STATE }, corrupted: true };
  } catch {
    // JSON.parse threw → data is corrupted
    const hadData = (() => {
      try { return localStorage.getItem(STORAGE_KEY) !== null; } catch { return false; }
    })();
    return { state: { ...DEFAULT_STATE }, corrupted: hadData };
  }
}

function persist(state: ProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota exceeded or storage unavailable — silently ignore
  }
}

// ─── Context shape ────────────────────────────────────────────────────────────

export interface ProgressContextValue extends ProgressState {
  completeMission:  (id: string, xpReward: number) => void;
  isMissionComplete: (id: string) => boolean;
  isMissionUnlocked: (id: string) => boolean;
  getMissionStatus: (id: string) => 'locked' | 'available' | 'in-progress' | 'completed';
  currentObjective: string;
  resetProgress:    () => void;
  /** True when localStorage data was found but failed schema validation */
  storageError:     boolean;
  /** Dismiss the storage-error banner */
  dismissStorageError: () => void;
  /** True after the first render cycle — use to show skeleton loaders */
  hydrated: boolean;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { state: initialState, corrupted } = load();

  const [state, setState]               = useState<ProgressState>(initialState);
  const [storageError, setStorageError] = useState(corrupted);
  const [hydrated, setHydrated]         = useState(false);

  // Flip hydrated after first render so consumers can show skeleton loaders
  useEffect(() => {
    setHydrated(true);
  }, []);

  // Persist every time state changes
  useEffect(() => {
    persist(state);
  }, [state]);

  function completeMission(id: string, xpReward: number) {
    setState((prev) => {
      if (prev.completedMissions.includes(id)) return prev; // idempotent

      // Unlock the next mission in the chain
      const nextId = MISSION_UNLOCKS[id];
      const newUnlocked =
        nextId && !prev.unlockedMissions.includes(nextId)
          ? [...prev.unlockedMissions, nextId]
          : prev.unlockedMissions;

      // Award any badges tied to this mission
      const awardIds    = MISSION_BADGES[id] ?? [];
      const existingIds = new Set(prev.badges.map((b) => b.id));
      const now         = Date.now();
      const newBadgeItems: Badge[] = awardIds
        .filter((bid) => !existingIds.has(bid) && BADGE_CATALOG[bid] != null)
        .map((bid) => ({ ...BADGE_CATALOG[bid]!, earnedAt: now }));
      const newBadges = [...prev.badges, ...newBadgeItems];

      return {
        xp: prev.xp + xpReward,
        completedMissions: [...prev.completedMissions, id],
        unlockedMissions:  newUnlocked,
        badges:            newBadges,
      };
    });
  }

  function isMissionComplete(id: string) {
    return state.completedMissions.includes(id);
  }

  function isMissionUnlocked(id: string) {
    return state.unlockedMissions.includes(id);
  }

  /**
   * Derives a mission's display status from live progress:
   *   completed → 'completed'
   *   first unlocked+incomplete → 'in-progress'
   *   other unlocked+incomplete → 'available'
   *   not unlocked → 'locked'
   */
  function getMissionStatus(id: string): 'locked' | 'available' | 'in-progress' | 'completed' {
    if (state.completedMissions.includes(id)) return 'completed';
    if (!state.unlockedMissions.includes(id)) return 'locked';
    const activeId = missions.find(
      (m) => state.unlockedMissions.includes(m.id) && !state.completedMissions.includes(m.id),
    )?.id;
    return id === activeId ? 'in-progress' : 'available';
  }

  // Current objective: first uncompleted unlocked mission
  const currentObjective = (() => {
    const next = missions.find(
      (m) => state.unlockedMissions.includes(m.id) && !state.completedMissions.includes(m.id),
    );
    return next ? `Complete ${next.title}` : 'All missions complete! 🏆';
  })();

  function resetProgress() {
    const fresh = { ...DEFAULT_STATE };
    setState(fresh);
    persist(fresh);
  }

  function dismissStorageError() {
    setStorageError(false);
  }

  return (
    <ProgressContext.Provider
      value={{
        ...state,
        completeMission,
        isMissionComplete,
        isMissionUnlocked,
        getMissionStatus,
        currentObjective,
        resetProgress,
        storageError,
        dismissStorageError,
        hydrated,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

// ─── Consumer hook ────────────────────────────────────────────────────────────

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>');
  return ctx;
}
