import { useEffect, useRef } from 'react';

/**
 * Calls `callback(dt, now)` every animation frame while `active` is true.
 * dt  = seconds since last frame, capped at 50 ms to prevent spiral-of-death.
 * now = performance.now() value passed by rAF.
 * Always calls the latest version of the callback (no stale-closure issues).
 */
export function useGameLoop(
  callback: (dt: number, now: number) => void,
  active: boolean,
) {
  const cbRef   = useRef(callback);
  cbRef.current = callback;

  useEffect(() => {
    if (!active) return;

    let rafId:    number;
    let lastTime: number | null = null;

    function loop(now: number) {
      if (lastTime === null) lastTime = now;
      const dt  = Math.min((now - lastTime) / 1000, 0.05);
      lastTime  = now;
      cbRef.current(dt, now);
      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [active]);
}
