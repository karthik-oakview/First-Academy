import { useState, useEffect, useRef } from 'react';
import type { CodeBlock } from './types';
import { cn } from '@/lib/utils';
import { GripVertical, X } from 'lucide-react';

// ─── Colour palette for blocks ────────────────────────────────────────────────

const BLOCK_COLORS = [
  { border: 'border-l-cyan-400/70',   bg: 'bg-cyan-950/40',   label: 'text-cyan-400/80' },
  { border: 'border-l-violet-400/70', bg: 'bg-violet-950/40', label: 'text-violet-400/80' },
  { border: 'border-l-amber-400/70',  bg: 'bg-amber-950/40',  label: 'text-amber-400/80' },
  { border: 'border-l-emerald-400/70',bg: 'bg-emerald-950/40',label: 'text-emerald-400/80' },
  { border: 'border-l-rose-400/70',   bg: 'bg-rose-950/40',   label: 'text-rose-400/80' },
  { border: 'border-l-sky-400/70',    bg: 'bg-sky-950/40',    label: 'text-sky-400/80' },
];

function blockColor(blockId: string, allIds: string[]) {
  const idx = allIds.indexOf(blockId);
  return BLOCK_COLORS[Math.abs(idx) % BLOCK_COLORS.length];
}

// ─── Draggable block ──────────────────────────────────────────────────────────

function DraggableBlock({
  block,
  colorStyle,
  onDragStart,
}: {
  block: CodeBlock;
  colorStyle: typeof BLOCK_COLORS[0];
  onDragStart: (e: React.DragEvent, blockId: string) => void;
}) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, block.id)}
      className={cn(
        'border border-border/40 border-l-2 rounded-sm px-2.5 py-0.5 cursor-grab active:cursor-grabbing',
        'hover:border-primary/40 hover:bg-primary/5 transition-colors duration-150 select-none',
        colorStyle.border,
        colorStyle.bg,
      )}
    >
      <div className="flex items-center gap-1.5">
        <GripVertical className="h-3 w-3 shrink-0 text-muted-foreground/30" aria-hidden />
        <div className="flex-1 min-w-0 flex items-baseline gap-2">
          <pre className="font-mono text-[10.5px] leading-4 text-slate-200 whitespace-pre-wrap break-words">
            {block.code}
          </pre>
          <span className={cn('font-mono text-[9px] uppercase tracking-wider shrink-0', colorStyle.label)}>
            {block.label}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Drop slot ────────────────────────────────────────────────────────────────

function DropSlot({
  index,
  blockId,
  block,
  colorStyle,
  allIds,
  isOver,
  onDragOver,
  onDrop,
  onDragLeave,
  onRemove,
}: {
  index: number;
  blockId: string | null;
  block:   CodeBlock | undefined;
  colorStyle: typeof BLOCK_COLORS[0] | null;
  allIds: string[];
  isOver: boolean;
  onDragOver:  (e: React.DragEvent, idx: number) => void;
  onDrop:      (e: React.DragEvent, idx: number) => void;
  onDragLeave: () => void;
  onRemove:    (idx: number) => void;
}) {
  return (
    <div
      onDragOver={(e)  => onDragOver(e, index)}
      onDrop={(e)      => onDrop(e, index)}
      onDragLeave={onDragLeave}
      className={cn(
        'border rounded-sm min-h-[28px] transition-all duration-150 relative',
        blockId
          ? cn('border-border/40 border-l-2', colorStyle?.border, colorStyle?.bg)
          : isOver
            ? 'border-primary/60 bg-primary/8 border-dashed'
            : 'border-border/30 border-dashed bg-muted/5 hover:border-primary/30',
      )}
    >
      {/* Slot number badge */}
      <span className="absolute -left-6 top-1/2 -translate-y-1/2 font-mono text-[10px] text-muted-foreground/40 w-5 text-right select-none">
        {index + 1}
      </span>

      {blockId && block ? (
        <div className="px-2.5 py-0.5 flex items-center gap-1.5 group">
          <div className="flex-1 min-w-0 flex items-baseline gap-2">
            <pre className="font-mono text-[10.5px] leading-4 text-slate-200 whitespace-pre-wrap break-words">
              {block.code}
            </pre>
            <span className={cn('font-mono text-[9px] uppercase tracking-wider shrink-0', colorStyle?.label ?? '')}>
              {block.label}
            </span>
          </div>
          <button
            onClick={() => onRemove(index)}
            className="opacity-0 group-hover:opacity-100 shrink-0 text-muted-foreground/40 hover:text-destructive transition-all"
            aria-label="Remove block"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-center h-[28px]">
          <span className="font-mono text-[11px] text-muted-foreground/25 uppercase tracking-widest">
            {isOver ? 'Drop here' : 'Empty'}
          </span>
        </div>
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

interface BlockWorkspaceProps {
  blocks:   CodeBlock[];   // all blocks including decoys
  solution: string[];      // correct order (block IDs)
  onPass:   (passed: boolean) => void;
  resetKey: number;
}

export function BlockWorkspace({ blocks, solution, onPass, resetKey }: BlockWorkspaceProps) {
  const allIds = blocks.map((b) => b.id);
  const blockMap = Object.fromEntries(blocks.map((b) => [b.id, b]));

  // Shuffle tray on mount / reset
  function makeTray() {
    const ids = [...allIds];
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    return ids;
  }

  const [tray,    setTray]    = useState<string[]>(makeTray);
  const [slots,   setSlots]   = useState<(string | null)[]>(() => Array(solution.length).fill(null));
  const [overSlot, setOverSlot] = useState<number | null>(null);
  const [overTray, setOverTray] = useState(false);

  // Re-shuffle when resetKey changes
  useEffect(() => {
    setTray(makeTray());
    setSlots(Array(solution.length).fill(null));
    setOverSlot(null);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Validate whenever slots change
  useEffect(() => {
    const filled = slots.every((s) => s !== null);
    if (!filled) { onPass(false); return; }
    const correct = slots.every((s, i) => s !== null && blockMap[s].code === blockMap[solution[i]].code);
    onPass(correct);
  }, [slots, solution, onPass]);

  // ── Drag-and-drop handlers ─────────────────────────────────────────────────

  const dragSrc = useRef<{ kind: 'tray'; blockId: string } | { kind: 'slot'; index: number; blockId: string } | null>(null);

  function handleBlockDragStart(e: React.DragEvent, blockId: string) {
    dragSrc.current = { kind: 'tray', blockId };
    e.dataTransfer.effectAllowed = 'move';
  }

  function handleSlotDragStart(e: React.DragEvent, index: number, blockId: string) {
    dragSrc.current = { kind: 'slot', index, blockId };
    e.dataTransfer.effectAllowed = 'move';
  }

  function handleSlotDragOver(e: React.DragEvent, index: number) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setOverSlot(index);
    setOverTray(false);
  }

  function handleTrayDragOver(e: React.DragEvent) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setOverTray(true);
    setOverSlot(null);
  }

  function handleDragLeave() {
    setOverSlot(null);
    setOverTray(false);
  }

  function handleDropOnSlot(_e: React.DragEvent, targetIdx: number) {
    setOverSlot(null);
    const src = dragSrc.current;
    if (!src) return;

    setSlots((prev) => {
      const next = [...prev];
      const displaced = next[targetIdx]; // might be null or another block

      if (src.kind === 'tray') {
        // Remove from tray, place in slot; displaced → tray
        setTray((t) => {
          const filtered = t.filter((id) => id !== src.blockId);
          return displaced ? [...filtered, displaced] : filtered;
        });
        next[targetIdx] = src.blockId;
      } else {
        // Slot → slot: swap
        next[src.index]  = displaced;      // displaced (or null) goes to source slot
        next[targetIdx]  = src.blockId;
        if (displaced && src.kind === 'slot') {
          // the displaced block moved to source slot — it's no longer in tray
        }
      }

      return next;
    });

    dragSrc.current = null;
  }

  function handleDropOnTray(_e: React.DragEvent) {
    setOverTray(false);
    const src = dragSrc.current;
    if (!src || src.kind === 'tray') return;

    // Move slot → tray
    setSlots((prev) => {
      const next = [...prev];
      next[src.index] = null;
      return next;
    });
    setTray((t) => [...t, src.blockId]);
    dragSrc.current = null;
  }

  function removeFromSlot(index: number) {
    const blockId = slots[index];
    if (!blockId) return;
    setSlots((prev) => { const n = [...prev]; n[index] = null; return n; });
    setTray((t) => [...t, blockId]);
  }

  // ── Validation feedback ────────────────────────────────────────────────────

  const allFilled = slots.every(Boolean);
  const slotStatus = allFilled
    ? slots.map((s, i) => (s === solution[i] ? 'correct' : 'wrong'))
    : slots.map(() => 'empty');

  return (
    <div className="flex flex-col gap-5">
      {/* ── Tray ──────────────────────────────────────────────────── */}
      <div>
        <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-2">
          Code Blocks — drag into the slots below
        </p>
        <div
          onDragOver={handleTrayDragOver}
          onDrop={handleDropOnTray}
          onDragLeave={handleDragLeave}
          className={cn(
            'grid gap-1.5 p-2 rounded-sm border border-dashed min-h-[48px] transition-colors duration-150',
            overTray ? 'border-primary/40 bg-primary/5' : 'border-border/30 bg-muted/5',
            tray.length === 0 && 'items-center justify-center',
          )}
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}
        >
          {tray.length === 0 ? (
            <span className="font-mono text-[11px] text-muted-foreground/25 text-center col-span-full py-2">
              All blocks placed
            </span>
          ) : (
            tray.map((id) => (
              <DraggableBlock
                key={id}
                block={blockMap[id]}
                colorStyle={blockColor(id, allIds)}
                onDragStart={handleBlockDragStart}
              />
            ))
          )}
        </div>
      </div>

      {/* ── Slots ──────────────────────────────────────────────────── */}
      <div>
        <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-3">
          Execution Order
        </p>
        <div className="flex flex-col gap-1.5 pl-7">
          {slots.map((blockId, i) => {
            const status = slotStatus[i] as 'empty' | 'correct' | 'wrong';
            return (
              <div key={i} className="relative">
                <DropSlot
                  index={i}
                  blockId={blockId}
                  block={blockId ? blockMap[blockId] : undefined}
                  colorStyle={blockId ? blockColor(blockId, allIds) : null}
                  allIds={allIds}
                  isOver={overSlot === i}
                  onDragOver={handleSlotDragOver}
                  onDrop={handleDropOnSlot}
                  onDragLeave={handleDragLeave}
                  onRemove={removeFromSlot}
                />
                {/* Status indicator */}
                {allFilled && (
                  <span
                    className={cn(
                      'absolute -right-6 top-1/2 -translate-y-1/2 text-[14px]',
                      status === 'correct' ? 'opacity-100' : 'opacity-100',
                    )}
                    aria-label={status === 'correct' ? 'Correct' : 'Incorrect'}
                  >
                    {status === 'correct' ? '✓' : '✗'}
                  </span>
                )}
                {/* Drag handle on filled slot */}
                {blockId && (
                  <div
                    draggable
                    onDragStart={(e) => handleSlotDragStart(e, i, blockId)}
                    className="absolute left-0 top-0 bottom-0 w-3 cursor-grab active:cursor-grabbing"
                    aria-hidden
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Result banner ──────────────────────────────────────────── */}
      {allFilled && (
        <div
          className={cn(
            'rounded-sm border px-4 py-3 font-mono text-sm',
            slotStatus.every((s) => s === 'correct')
              ? 'border-emerald-400/30 bg-emerald-400/5 text-emerald-400'
              : 'border-amber-400/30 bg-amber-400/5 text-amber-400',
          )}
        >
          {slotStatus.every((s) => s === 'correct')
            ? '✓ Perfect order! Hit Run to see your code in action.'
            : `${slotStatus.filter((s) => s === 'wrong').length} block(s) out of place — rearrange and try again.`}
        </div>
      )}
    </div>
  );
}
