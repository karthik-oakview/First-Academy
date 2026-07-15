import type { PointerEvent } from 'react';

export interface TouchState {
  up:    boolean;
  down:  boolean;
  left:  boolean;
  right: boolean;
}

interface MobileControlsProps {
  touchRef: React.MutableRefObject<TouchState>;
}

const BTN =
  'select-none touch-none flex items-center justify-center rounded border border-primary/30 bg-primary/10 text-primary text-lg font-bold active:bg-primary/30 active:border-primary/60 transition-colors duration-75 h-12 w-12';

function mkPtr(ref: React.MutableRefObject<TouchState>, key: keyof TouchState) {
  return {
    onPointerDown:  (e: PointerEvent) => { e.preventDefault(); ref.current = { ...ref.current, [key]: true }; },
    onPointerUp:    (e: PointerEvent) => { e.preventDefault(); ref.current = { ...ref.current, [key]: false }; },
    onPointerLeave: (e: PointerEvent) => { e.preventDefault(); ref.current = { ...ref.current, [key]: false }; },
    onContextMenu:  (e: React.MouseEvent) => e.preventDefault(),
  };
}

export function MobileControls({ touchRef }: MobileControlsProps) {
  return (
    <div
      className="grid gap-1.5"
      style={{ gridTemplateColumns: '1fr 1fr 1fr', width: 156 }}
      aria-label="On-screen driving controls"
    >
      <div />
      <button className={BTN} aria-label="Drive forward"  {...mkPtr(touchRef, 'up')}>▲</button>
      <div />
      <button className={BTN} aria-label="Turn left"      {...mkPtr(touchRef, 'left')}>◀</button>
      <button className={BTN} aria-label="Drive backward" {...mkPtr(touchRef, 'down')}>▼</button>
      <button className={BTN} aria-label="Turn right"     {...mkPtr(touchRef, 'right')}>▶</button>
    </div>
  );
}
