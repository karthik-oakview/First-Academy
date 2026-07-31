import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { BlankDef } from './types';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle } from 'lucide-react';
import React from 'react';

// ─── Template parser ──────────────────────────────────────────────────────────

type Segment =
  | { kind: 'text';  text: string }
  | { kind: 'blank'; id:   string };

function parseTemplate(template: string): Segment[] {
  const parts: Segment[] = [];
  const re = /%%BLANK_([^%]+)%%/g;
  let last = 0;
  for (const match of template.matchAll(re)) {
    const i = match.index ?? 0;
    if (i > last) parts.push({ kind: 'text', text: template.slice(last, i) });
    parts.push({ kind: 'blank', id: match[1] });
    last = i + match[0].length;
  }
  if (last < template.length) parts.push({ kind: 'text', text: template.slice(last) });
  return parts;
}

// ─── Syntax colouring ─────────────────────────────────────────────────────────

const KW_RE  = /\b(public|private|class|extends|implements|void|new|return|if|else|while|for|import|static|final|abstract|int|double|boolean|String|true|false|null|this|super)\b/g;
const ANN_RE = /(@[A-Za-z_][A-Za-z0-9_]*)/g;
const STR_RE = /("(?:[^"\\]|\\.)*")/g;
const CMT_RE = /(\/\/[^\n]*)/g;
const NUM_RE = /(\b[0-9]+(?:\.[0-9]+)?\b)/g;

function colourText(text: string): React.ReactNode {
  type Tok = { style: string; text: string };
  const tokens: Tok[] = [];
  const ALL = /(\/\/[^\n]*)|((?:"(?:[^"\\]|\\.)*"))|(@[A-Za-z_][A-Za-z0-9_]*)|(\b(?:public|private|protected|class|extends|implements|void|new|return|if|else|while|for|import|package|static|final|abstract|int|double|boolean|String|true|false|null|this|super)\b)|(\b[0-9]+(?:\.[0-9]+)?\b)/g;
  let last = 0;
  for (const m of text.matchAll(ALL)) {
    const i = m.index ?? 0;
    if (i > last) tokens.push({ style: 'color:#cdd9e5', text: text.slice(last, i) });
    if      (m[1]) tokens.push({ style: 'color:#7fa8c0', text: m[1] });
    else if (m[2]) tokens.push({ style: 'color:#e5b96b', text: m[2] });
    else if (m[3]) tokens.push({ style: 'color:#b48eff', text: m[3] });
    else if (m[4]) tokens.push({ style: 'color:#00dcff', text: m[4] });
    else if (m[5]) tokens.push({ style: 'color:#f4a26b', text: m[5] });
    last = i + m[0].length;
  }
  if (last < text.length) tokens.push({ style: 'color:#cdd9e5', text: text.slice(last) });
  return tokens.map((t, i) => <span key={i} style={{ color: t.style.slice(6) }}>{t.text}</span>);
}

// ─── Progress dots ────────────────────────────────────────────────────────────

function ProgressDots({
  blankIds,
  selected,
  blanks,
  activeBlank,
  onDotClick,
}: {
  blankIds:    string[];
  selected:    Record<string, string>;
  blanks:      Record<string, BlankDef>;
  activeBlank: string | null;
  onDotClick:  (id: string) => void;
}) {
  return (
    <div className="flex items-center gap-2" aria-label="Progress">
      {blankIds.map((id, i) => {
        const val       = selected[id];
        const isActive  = id === activeBlank;
        const isFilled  = val !== undefined;
        const isCorrect = isFilled && val === blanks[id].correct;
        const isWrong   = isFilled && val !== blanks[id].correct;

        return (
          <button
            key={id}
            onClick={() => onDotClick(id)}
            aria-label={`Go to blank ${i + 1}`}
            className={cn(
              'rounded-full transition-all duration-300 focus:outline-none',
              isActive  ? 'h-3 w-3' : 'h-2 w-2',
              isActive && !isFilled && 'bg-primary ring-2 ring-offset-1 ring-offset-[#060c18] ring-primary/50',
              isActive && isCorrect  && 'bg-emerald-400 ring-2 ring-offset-1 ring-offset-[#060c18] ring-emerald-400/50',
              isActive && isWrong    && 'bg-rose-400 ring-2 ring-offset-1 ring-offset-[#060c18] ring-rose-400/50',
              !isActive && isCorrect && 'bg-emerald-400/70',
              !isActive && isWrong   && 'bg-rose-400/60',
              !isActive && !isFilled && 'bg-border/40 hover:bg-border/70',
            )}
          />
        );
      })}
    </div>
  );
}

// ─── Blank button ─────────────────────────────────────────────────────────────
// Clicking changes the active blank. ref is forwarded so the parent can
// scroll this element into view inside the bounded code pane.

interface BlankButtonProps {
  blankId:  string;
  def:      BlankDef;
  selected: string | null;
  isActive: boolean;
  onClick:  (id: string) => void;
}

const BlankButton = React.forwardRef<HTMLButtonElement, BlankButtonProps>(
  ({ blankId, def, selected, isActive, onClick }, ref) => {
    const status = selected === null
      ? 'empty'
      : selected === def.correct ? 'correct' : 'wrong';

    return (
      <button
        ref={ref}
        onClick={() => onClick(blankId)}
        aria-label={`Blank ${blankId}${selected ? `: ${selected}` : ' — empty'}`}
        className={cn(
          'inline-flex items-center gap-1 font-mono text-[12px] rounded px-2 py-0.5 border transition-all duration-200',
          isActive && status === 'empty'   && 'border-primary bg-primary/15 text-primary shadow-[0_0_12px_rgba(0,255,255,0.3)] scale-[1.05]',
          isActive && status === 'correct' && 'border-emerald-400 bg-emerald-400/15 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.3)] scale-[1.05]',
          isActive && status === 'wrong'   && 'border-rose-400 bg-rose-400/15 text-rose-300 shadow-[0_0_12px_rgba(244,63,94,0.3)] scale-[1.05]',
          !isActive && status === 'empty'   && 'border-dashed border-primary/30 bg-primary/5 text-primary/50 hover:border-primary/60 hover:text-primary/80',
          !isActive && status === 'correct' && 'border-emerald-400/40 bg-emerald-400/8 text-emerald-400/80',
          !isActive && status === 'wrong'   && 'border-rose-400/40 bg-rose-400/8 text-rose-400/80',
        )}
      >
        {status === 'empty'   && <span className="tracking-widest opacity-50">___</span>}
        {status !== 'empty'   && <span>{selected}</span>}
        {status === 'correct' && <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden />}
        {status === 'wrong'   && <XCircle      className="h-3 w-3 shrink-0" aria-hidden />}
      </button>
    );
  },
);
BlankButton.displayName = 'BlankButton';

// ─── Chip tray ────────────────────────────────────────────────────────────────
// Shows answer options for the currently active blank only.
// Each blank owns its own option pool — no cross-blank dimming needed.

function ChipTray({
  options,
  activeSelected,
  onPick,
}: {
  options:        string[];
  activeSelected: string | null;
  onPick:         (val: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 px-4 pb-4">
      {options.map((opt) => {
        const isChosen = opt === activeSelected;
        return (
          <button
            key={opt}
            onClick={() => onPick(opt)}
            className={cn(
              'font-mono text-[12px] px-3 py-2 rounded-sm border transition-all duration-150 text-left',
              isChosen
                ? 'border-primary bg-primary/15 text-primary shadow-[0_0_12px_rgba(0,255,255,0.2)] scale-[1.02]'
                : 'border-border/40 bg-[#0d1628] text-slate-300 hover:border-primary/50 hover:text-primary hover:bg-primary/5',
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

// ─── Shuffle helper ───────────────────────────────────────────────────────────

function shuffleArray<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function buildShuffledOptions(blanks: Record<string, BlankDef>): Record<string, string[]> {
  return Object.fromEntries(
    Object.entries(blanks).map(([id, def]) => [id, shuffleArray(def.options ?? [])])
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

interface FillBlanksEditorProps {
  codeTemplate: string;
  blanks:       Record<string, BlankDef>;
  onPass:       (passed: boolean) => void;
  resetKey:     number;
}

export function FillBlanksEditor({
  codeTemplate,
  blanks,
  onPass,
  resetKey,
}: FillBlanksEditorProps) {

  // ── Existing scoring/validation state — untouched ──────────────────────────
  const [selected, setSelected] = useState<Record<string, string>>({});

  // ── Shuffled options — re-randomised on every reset ────────────────────────
  const [shuffledOptions, setShuffledOptions] = useState<Record<string, string[]>>(
    () => buildShuffledOptions(blanks),
  );

  // ── Guided-focus state ─────────────────────────────────────────────────────
  const [activeBlank, setActiveBlank] = useState<string | null>(
    () => Object.keys(blanks)[0] ?? null,
  );

  // Ref map: blankId → the button DOM node (for scroll-into-view)
  const blankRefs     = useRef<Record<string, HTMLButtonElement | null>>({});
  const codeScrollRef = useRef<HTMLDivElement>(null);
  // Ref to the answer tray — scrolled into view when active blank changes
  const trayRef       = useRef<HTMLDivElement>(null);
  // Pending auto-advance timer — cleared on reset
  const advanceTimer  = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Reset ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    setSelected({});
    setActiveBlank(Object.keys(blanks)[0] ?? null);
    setShuffledOptions(buildShuffledOptions(blanks));
  }, [resetKey, blanks]);

  // ── Validation — identical to original ────────────────────────────────────
  useEffect(() => {
    const ids        = Object.keys(blanks);
    const allFilled  = ids.every((id) => selected[id] !== undefined);
    const allCorrect = ids.every((id) => selected[id] === blanks[id].correct);
    onPass(allFilled && allCorrect);
  }, [selected, blanks, onPass]);

  // ── Scroll chip tray into view when active blank changes ──────────────────
  useEffect(() => {
    if (!activeBlank || !trayRef.current) return;
    const raf = requestAnimationFrame(() => {
      trayRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    return () => cancelAnimationFrame(raf);
  }, [activeBlank]);

  // ── Scroll active blank to vertical centre of the code pane ───────────────
  useEffect(() => {
    if (!activeBlank) return;
    // Use rAF so the DOM has settled after a state update
    const raf = requestAnimationFrame(() => {
      const container = codeScrollRef.current;
      const el        = blankRefs.current[activeBlank];
      if (!container || !el) return;
      const containerRect = container.getBoundingClientRect();
      const elRect        = el.getBoundingClientRect();
      const relativeTop   = elRect.top - containerRect.top + container.scrollTop;
      const targetTop     = relativeTop - container.clientHeight / 2 + elRect.height / 2;
      container.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    });
    return () => cancelAnimationFrame(raf);
  }, [activeBlank]);

  // ── Ref registration callback (stable across renders) ─────────────────────
  const registerRef = useCallback(
    (id: string) => (el: HTMLButtonElement | null) => {
      blankRefs.current[id] = el;
    },
    [],
  );

  // ── Blank click: make that blank the active target ─────────────────────────
  function handleBlankClick(blankId: string) {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    setActiveBlank(blankId);
  }

  // ── Chip pick: fill blank → feedback → maybe advance ──────────────────────
  function handleChipPick(value: string) {
    if (!activeBlank) return;

    const newSelected = { ...selected, [activeBlank]: value };
    setSelected(newSelected);

    const isCorrect = value === blanks[activeBlank].correct;

    if (isCorrect) {
      // Find next unfilled blank, then wrap to first unfilled
      const ids        = Object.keys(blanks);
      const curIdx     = ids.indexOf(activeBlank);
      const nextEmpty  = ids.find((id, i) => i > curIdx && newSelected[id] === undefined);
      const firstEmpty = ids.find((id) => id !== activeBlank && newSelected[id] === undefined);
      const next       = nextEmpty ?? firstEmpty ?? null;

      if (next) {
        // 350 ms pause so the student sees the green feedback before we move
        advanceTimer.current = setTimeout(() => setActiveBlank(next), 350);
      }
      // If no next: all blanks filled — keep active for review, onPass fires via effect
    }
    // Wrong answer: stay on the same blank; student can try again
  }

  // ── Derived data ───────────────────────────────────────────────────────────
  const blankIds       = Object.keys(blanks);
  const activeOptions  = activeBlank ? (shuffledOptions[activeBlank] ?? blanks[activeBlank]?.options ?? []) : [];
  const activeSelected = activeBlank ? (selected[activeBlank] ?? null)       : null;
  const allDone        = blankIds.every((id) => selected[id] === blanks[id].correct);

  const lines = codeTemplate.split('\n');

  return (
    <div className="rounded-sm border border-border/30 bg-[#060c18] flex flex-col">

      {/* ── Editor chrome header ─────────────────────────────────────────── */}
      <div className="shrink-0 flex items-center justify-between gap-3 px-3 py-1.5 border-b border-border/20 bg-muted/5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-rose-500/60"    aria-hidden />
          <span className="h-2 w-2 rounded-full bg-amber-500/60"   aria-hidden />
          <span className="h-2 w-2 rounded-full bg-emerald-500/60" aria-hidden />
          <span className="ml-1 font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
            OpMode.java
          </span>
        </div>
        {/* Progress dots — one per blank */}
        <ProgressDots
          blankIds={blankIds}
          selected={selected}
          blanks={blanks}
          activeBlank={activeBlank}
          onDotClick={handleBlankClick}
        />
      </div>

      {/* ── Code pane — bounded height, internal vertical scroll ─────────── */}
      {/*    Mobile ≈ 240 px  │  Tablet ≈ 300 px  │  Desktop ≈ 360 px       */}
      <div
        ref={codeScrollRef}
        className="overflow-y-auto overflow-x-auto max-h-[240px] sm:max-h-[300px] lg:max-h-[360px] px-4 py-3"
      >
        {lines.map((line, li) => {
          const segs = parseTemplate(line);
          return (
            <div key={li} className="flex items-baseline leading-7">
              <span className="select-none w-7 shrink-0 text-right pr-3 font-mono text-[11px] text-muted-foreground/25">
                {li + 1}
              </span>
              <span className="font-mono text-[13px] whitespace-pre-wrap">
                {segs.map((seg, si) =>
                  seg.kind === 'text' ? (
                    <span key={si}>{colourText(seg.text)}</span>
                  ) : (
                    <BlankButton
                      key={si}
                      ref={registerRef(seg.id)}
                      blankId={seg.id}
                      def={blanks[seg.id]}
                      selected={selected[seg.id] ?? null}
                      isActive={activeBlank === seg.id}
                      onClick={handleBlankClick}
                    />
                  ),
                )}
              </span>
            </div>
          );
        })}
      </div>

      {/* ── Answer tray — always visible immediately below code pane ─────── */}
      <div ref={trayRef} className="shrink-0 border-t border-border/25 bg-[#060c18]">

        {/* Tray header */}
        <div className="flex items-center justify-between px-4 pt-3 pb-2">
          <p className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest">
            {allDone
              ? <span className="text-emerald-400/80">All blanks complete</span>
              : activeBlank
                ? <>
                    <span className="text-primary/70">Blank {blankIds.indexOf(activeBlank) + 1} of {blankIds.length}</span>
                    {selected[activeBlank] !== undefined && selected[activeBlank] !== blanks[activeBlank!].correct
                      ? <span className="text-rose-400/70"> — incorrect, try again</span>
                      : <span className="text-muted-foreground/40"> — pick an answer</span>
                    }
                  </>
                : 'Select a blank above'}
          </p>

          {/* Inline legend */}
          <div className="hidden sm:flex items-center gap-3">
            <span className="inline-flex items-center gap-1 font-mono text-[9px] text-muted-foreground/25 uppercase tracking-widest">
              <CheckCircle2 className="h-2.5 w-2.5 text-emerald-500/40" aria-hidden />
              Correct
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[9px] text-muted-foreground/25 uppercase tracking-widest">
              <XCircle className="h-2.5 w-2.5 text-rose-500/40" aria-hidden />
              Try again
            </span>
          </div>
        </div>

        {/* Chips — animate when the active blank changes */}
        <AnimatePresence mode="wait">
          {activeBlank && !allDone && (
            <motion.div
              key={activeBlank}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
            >
              <ChipTray
                options={activeOptions}
                activeSelected={activeSelected}
                onPick={handleChipPick}
              />
            </motion.div>
          )}

          {allDone && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="px-4 pb-4 flex items-center gap-3"
            >
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden />
              <p className="font-mono text-sm text-emerald-300/80">
                All blanks filled correctly. Well done!
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}
