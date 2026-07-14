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
}

export interface ProgressState {
  xp: number;
  completedMissions: string[];
  unlockedMissions: string[];
  badges: Badge[];
}

// ─── Static mission data ──────────────────────────────────────────────────────

const BADGE_CATALOG: Record<string, Badge> = {
  'robot-explorer': { id: 'robot-explorer', label: 'Robot Explorer', icon: '🤖' },
  'power-expert':   { id: 'power-expert',   label: 'Power Expert',   icon: '🔋' },
};

/** Badges awarded when a mission is completed */
const MISSION_BADGES: Record<string, string[]> = {
  'MSN-001': ['robot-explorer'],
  'MSN-002': ['power-expert'],
};

/** Which mission each mission unlocks on completion */
const MISSION_UNLOCKS: Record<string, string> = {
  'MSN-001': 'MSN-002',
  'MSN-002': 'MSN-003',
  'MSN-003': 'MSN-004',
  'MSN-004': 'MSN-005',
};

// ─── Default / persistence helpers ───────────────────────────────────────────

const DEFAULT_STATE: ProgressState = {
  xp: 0,
  completedMissions: [],
  unlockedMissions: ['MSN-001'],
  badges: [],
};

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      return { ...DEFAULT_STATE, ...parsed };
    }
  } catch {
    // storage unavailable or corrupt
  }
  return { ...DEFAULT_STATE };
}

function persist(state: ProgressState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // silently ignore write failures
  }
}

// ─── Context shape ────────────────────────────────────────────────────────────

export interface ProgressContextValue extends ProgressState {
  completeMission: (id: string, xpReward: number) => void;
  isMissionComplete: (id: string) => boolean;
  isMissionUnlocked: (id: string) => boolean;
  getMissionStatus: (id: string) => 'locked' | 'available' | 'in-progress' | 'completed';
  currentObjective: string;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(load);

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
      const awardIds = MISSION_BADGES[id] ?? [];
      const existingIds = new Set(prev.badges.map((b) => b.id));
      const newBadges = [
        ...prev.badges,
        ...awardIds
          .filter((bid) => !existingIds.has(bid))
          .map((bid) => BADGE_CATALOG[bid])
          .filter((b): b is Badge => Boolean(b)),
      ];

      return {
        xp: prev.xp + xpReward,
        completedMissions: [...prev.completedMissions, id],
        unlockedMissions: newUnlocked,
        badges: newBadges,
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
   * completed → 'completed'
   * first unlocked+incomplete → 'in-progress'
   * other unlocked+incomplete → 'available'
   * not unlocked → 'locked'
   */
  function getMissionStatus(id: string): 'locked' | 'available' | 'in-progress' | 'completed' {
    if (state.completedMissions.includes(id)) return 'completed';
    if (!state.unlockedMissions.includes(id)) return 'locked';
    // The earliest unlocked-but-incomplete mission is 'in-progress'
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
    return next ? `Complete ${next.title}` : 'All missions complete!';
  })();

  function resetProgress() {
    const fresh = { ...DEFAULT_STATE };
    setState(fresh);
    persist(fresh);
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
