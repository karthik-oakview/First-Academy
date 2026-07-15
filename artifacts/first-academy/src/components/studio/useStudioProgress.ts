// @refresh reset
import { useState, useEffect, useCallback } from 'react';
import type { StudioPhase, StudioSavedProgress } from './types';

// ─── localStorage helpers ─────────────────────────────────────────────────────

const STORAGE_PREFIX = 'fa_studio_';

function storageKey(missionId: string) {
  return `${STORAGE_PREFIX}${missionId}`;
}

function loadSaved(missionId: string): StudioSavedProgress | null {
  try {
    const raw = localStorage.getItem(storageKey(missionId));
    return raw ? (JSON.parse(raw) as StudioSavedProgress) : null;
  } catch {
    return null;
  }
}

function persist(missionId: string, data: StudioSavedProgress) {
  try {
    localStorage.setItem(storageKey(missionId), JSON.stringify(data));
  } catch {
    // storage full or unavailable — silently ignore
  }
}

function clearSaved(missionId: string) {
  try {
    localStorage.removeItem(storageKey(missionId));
  } catch {
    // ignore
  }
}

// ─── Public types ─────────────────────────────────────────────────────────────

export interface StudioProgressState {
  phase:     StudioPhase;
  exIdx:     number;
  passedSet: Set<number>;
  answers:   boolean[];
}

export interface StudioProgressActions {
  setPhase:    (p: StudioPhase) => void;
  setExIdx:    (i: number | ((prev: number) => number)) => void;
  addPassed:   (i: number) => void;
  setAnswers:  (a: boolean[]) => void;
  /** Clears localStorage and resets all state to the start of the lesson. */
  resetLesson: () => void;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * Manages per-lesson progress with localStorage persistence.
 *
 * - Boots from localStorage on mount so students resume mid-lesson.
 * - Saves on every relevant state change.
 * - Clears the save when the lesson reaches 'complete' (mission completion is
 *   separately tracked by ProgressContext under fa_progress_v2).
 * - If isAlreadyComplete is true, boots straight into 'complete' phase.
 */
export function useStudioProgress(
  missionId: string,
  isAlreadyComplete: boolean,
): StudioProgressState & StudioProgressActions {

  const [phase, setPhaseRaw] = useState<StudioPhase>(() => {
    if (isAlreadyComplete) return 'complete';
    return loadSaved(missionId)?.phase ?? 'exercises';
  });

  const [exIdx, setExIdxRaw] = useState<number>(() => {
    if (isAlreadyComplete) return 0;
    return loadSaved(missionId)?.exIdx ?? 0;
  });

  const [passedSet, setPassedSet] = useState<Set<number>>(() => {
    if (isAlreadyComplete) return new Set();
    const saved = loadSaved(missionId);
    return new Set<number>(saved?.passedSet ?? []);
  });

  const [answers, setAnswersRaw] = useState<boolean[]>(() => {
    if (isAlreadyComplete) return [];
    return loadSaved(missionId)?.answers ?? [];
  });

  // ── Persist on every change ─────────────────────────────────────────────────
  useEffect(() => {
    if (phase === 'complete') {
      // ProgressContext owns the mission-complete record; studio save is no longer needed.
      clearSaved(missionId);
      return;
    }
    persist(missionId, {
      phase,
      exIdx,
      passedSet: Array.from(passedSet),
      answers,
      savedAt: Date.now(),
    });
  }, [missionId, phase, exIdx, passedSet, answers]);

  // ── Actions ─────────────────────────────────────────────────────────────────
  const setPhase   = useCallback((p: StudioPhase) => setPhaseRaw(p), []);
  const setExIdx   = useCallback((i: number | ((prev: number) => number)) => setExIdxRaw(i), []);
  const addPassed  = useCallback((i: number) => setPassedSet(prev => new Set([...prev, i])), []);
  const setAnswers = useCallback((a: boolean[]) => setAnswersRaw(a), []);

  const resetLesson = useCallback(() => {
    clearSaved(missionId);
    setPhaseRaw('exercises');
    setExIdxRaw(0);
    setPassedSet(new Set());
    setAnswersRaw([]);
  }, [missionId]);

  return {
    phase, exIdx, passedSet, answers,
    setPhase, setExIdx, addPassed, setAnswers, resetLesson,
  };
}
