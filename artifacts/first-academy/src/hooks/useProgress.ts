import { useState, useEffect } from 'react';

const STORAGE_KEY = 'fa_progress';

export interface Progress {
  completedMissions: string[];
  xp: number;
}

const DEFAULT: Progress = { completedMissions: [], xp: 0 };

function load(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT, ...(JSON.parse(raw) as Partial<Progress>) };
  } catch {
    // storage unavailable or corrupt — fall back to defaults
  }
  return DEFAULT;
}

function persist(p: Progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    // storage unavailable — silently ignore
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(load);

  // Persist to localStorage whenever progress changes
  useEffect(() => {
    persist(progress);
  }, [progress]);

  function completeMission(id: string, xpReward: number) {
    setProgress((prev) => {
      if (prev.completedMissions.includes(id)) return prev; // already recorded
      return {
        completedMissions: [...prev.completedMissions, id],
        xp: prev.xp + xpReward,
      };
    });
  }

  function isMissionComplete(id: string) {
    return progress.completedMissions.includes(id);
  }

  return { ...progress, completeMission, isMissionComplete };
}
