import { useState, useEffect } from 'react';
import type { BlankDef } from './types';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle } from 'lucide-react';

// ─── Template parser (unchanged) ─────────────────────────────────────────────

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

// ─── Inline blank button ──────────────────────────────────────────────────────
// No popup logic — clicking just makes this blank the active target.

function BlankButton({
  blankId,
  def,
  selected,
  isActive,
  onClick,
}: {
  blankId:  string;
  def:      BlankDef;
  selected: string | null;
  isActive: boolean;
  onClick:  (id: string) => void;
}) {
  const status = selected === null
    ? 'empty'
    : selected === def.correct
      ? 'correct'
      : 'wrong';

  return (
    <button
      onClick={() => onClick(blankId)}
      aria-label={`Blank ${blankId}${selected ? `: ${selected}` : ' — empty'}`}
      className={cn(
        'inline-flex items-center gap-1 font-mono text-[12px] rounded px-2 py-0.5 border transition-all duration-150',
        // Active + empty
        isActive && status === 'empty' &&
          'border-primary bg-primary/15 text-primary shadow-[0_0_10px_rgba(0,255,255,0.25)] scale-[1.04]',
        // Active + correct
        isActive && status === 'correct' &&
          'border-emerald-400 bg-emerald-400/15 text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.25)] scale-[1.04]',
        // Active + wrong
        isActive && status === 'wrong' &&
          'border-rose-400 bg-rose-400/15 text-rose-300 shadow-[0_0_10px_rgba(244,63,94,0.25)] scale-[1.04]',
        // Inactive + empty
        !isActive && status === 'empty' &&
          'border-dashed border-primary/40 bg-primary/5 text-primary/60 hover:border-primary/70 hover:text-primary',
        // Inactive + correct
        !isActive && status === 'correct' &&
          'border-emerald-400/50 bg-emerald-400/10 text-emerald-300',
        // Inactive + wrong
        !isActive && status === 'wrong' &&
          'border-rose-400/50 bg-rose-400/10 text-rose-300',
      )}
    >
      {status === 'empty'   && <span className="tracking-widest opacity-60">___</span>}
      {status !== 'empty'   && <span>{selected}</span>}
      {status === 'correct' && <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden />}
      {status === 'wrong'   && <XCircle      className="h-3 w-3 shrink-0" aria-hidden />}
    </button>
  );
}

// ─── Word-bank chip tray ──────────────────────────────────────────────────────
// Renders all options for the active blank as full-width-capable chips.
// "Used elsewhere" chips are dimmed but still clickable.

function ChipTray({
  options,
  activeSelected,
  usedValues,
  onPick,
}: {
  options:        string[];
  activeSelected: string | null;
  usedValues:     Set<string>;
  onPick:         (val: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 px-4 pb-3">
      {options.map((opt) => {
        const isChosen       = opt === activeSelected;
        const isUsedElsewhere = usedValues.has(opt) && !isChosen;

        return (
          <button
            key={opt}
            onClick={() => onPick(opt)}
            className={cn(
              'font-mono text-[12px] px-3 py-2 rounded-sm border transition-all duration-150 text-left',
              isChosen
                ? 'border-primary bg-primary/15 text-primary shadow-[0_0_12px_rgba(0,255,255,0.2)] scale-[1.02]'
                : isUsedElsewhere
                  ? 'border-border/20 bg-border/5 text-muted-foreground/35 hover:border-primary/30 hover:text-muted-foreground/70'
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

// ─── Token-aware line renderer (unchanged) ────────────────────────────────────

// Simple Java colouring without imports (we duplicate just a few rules here
// to avoid a circular dependency with JavaHighlight)
const KW_RE  = /\b(public|private|class|extends|implements|void|new|return|if|else|while|for|import|static|final|abstract|int|double|boolean|String|true|false|null|this|super)\b/g;
const ANN_RE = /(@[A-Za-z_][A-Za-z0-9_]*)/g;
const STR_RE = /("(?:[^"\\]|\\.)*")/g;
const CMT_RE = /(\/\/[^\n]*)/g;
const NUM_RE = /(\b[0-9]+(?:\.[0-9]+)?\b)/g;

function colourText(text: string): React.ReactNode {
  // We'll just return the plain text with a single pass via split-by-regex
  // Priority: comment > string > annotation > keyword > number > plain
  type Tok = { style: string; text: string };
  const tokens: Tok[] = [];

  const ALL = /(\/\/[^\n]*)|((?:"(?:[^"\\]|\\.)*"))|(@[A-Za-z_][A-Za-z0-9_]*)|(\b(?:public|private|protected|class|extends|implements|void|new|return|if|else|while|for|import|package|static|final|abstract|int|double|boolean|String|true|false|null|this|super)\b)|(\b[0-9]+(?:\.[0-9]+)?\b)/g;
  let last = 0;
  for (const m of text.matchAll(ALL)) {
    const i = m.index ?? 0;
    if (i > last) tokens.push({ style: 'color:#cdd9e5', text: text.slice(last, i) });
    if      (m[1]) tokens.push({ style: 'color:#4a6070', text: m[1] });
    else if (m[2]) tokens.push({ style: 'color:#e5b96b', text: m[2] });
    else if (m[3]) tokens.push({ style: 'color:#b48eff', text: m[3] });
    else if (m[4]) tokens.push({ style: 'color:#00dcff', text: m[4] });
    else if (m[5]) tokens.push({ style: 'color:#f4a26b', text: m[5] });
    last = i + m[0].length;
  }
  if (last < text.length) tokens.push({ style: 'color:#cdd9e5', text: text.slice(last) });
  return tokens.map((t, i) => <span key={i} style={{ color: t.style.slice(6) }}>{t.text}</span>);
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
  // All existing scoring/validation state — unchanged
  const [selected, setSelected] = useState<Record<string, string>>({});

  // Which blank is the current target for chip selection
  const [activeBlank, setActiveBlank] = useState<string | null>(
    () => Object.keys(blanks)[0] ?? null,
  );

  // Reset when resetKey changes (same logic as before + re-focus first blank)
  useEffect(() => {
    setSelected({});
    setActiveBlank(Object.keys(blanks)[0] ?? null);
  }, [resetKey, blanks]);

  // Validate on every change — identical to original
  useEffect(() => {
    const ids        = Object.keys(blanks);
    const allFilled  = ids.every((id) => selected[id] !== undefined);
    const allCorrect = ids.every((id) => selected[id] === blanks[id].correct);
    onPass(allFilled && allCorrect);
  }, [selected, blanks, onPass]);

  // Clicking a blank in the code makes it the active target
  function handleBlankClick(blankId: string) {
    setActiveBlank(blankId);
  }

  // Clicking a chip fills the active blank and auto-advances to the next empty one
  function handleChipPick(value: string) {
    if (!activeBlank) return;

    const newSelected = { ...selected, [activeBlank]: value };
    setSelected(newSelected);

    // Auto-advance: find the next unfilled blank after the current one
    const ids        = Object.keys(blanks);
    const curIdx     = ids.indexOf(activeBlank);
    const nextEmpty  = ids.find((id, i) => i > curIdx && newSelected[id] === undefined);
    const firstEmpty = ids.find((id) => id !== activeBlank && newSelected[id] === undefined);

    if (nextEmpty)       setActiveBlank(nextEmpty);
    else if (firstEmpty) setActiveBlank(firstEmpty);
    // else all filled — keep active blank so student can still swap answers
  }

  // Values that are currently used in any blank (for "used elsewhere" dimming)
  const usedValues = new Set(Object.values(selected));

  // Active blank's option set and current selection
  const activeOptions  = activeBlank ? (blanks[activeBlank]?.options ?? []) : [];
  const activeSelected = activeBlank ? (selected[activeBlank] ?? null)       : null;

  const lines    = codeTemplate.split('\n');
  const blankIds = Object.keys(blanks);

  return (
    <div className="rounded-sm border border-border/30 bg-[#060c18]">

      {/* ── Header bar ───────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 px-3 py-1.5 border-b border-border/20 bg-muted/5">
        <span className="h-2 w-2 rounded-full bg-rose-500/60"    aria-hidden />
        <span className="h-2 w-2 rounded-full bg-amber-500/60"   aria-hidden />
        <span className="h-2 w-2 rounded-full bg-emerald-500/60" aria-hidden />
        <span className="ml-2 font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
          OpMode.java
        </span>
      </div>

      {/* ── Code block — horizontal scroll only here, not around the tray ── */}
      <div className="px-4 py-3 overflow-x-auto">
        {lines.map((line, li) => {
          const segs = parseTemplate(line);
          return (
            <div key={li} className="flex items-baseline leading-7">
              {/* Line number */}
              <span className="select-none w-7 shrink-0 text-right pr-3 font-mono text-[11px] text-muted-foreground/25">
                {li + 1}
              </span>
              {/* Line content */}
              <span className="font-mono text-[13px] whitespace-pre-wrap">
                {segs.map((seg, si) =>
                  seg.kind === 'text' ? (
                    <span key={si}>{colourText(seg.text)}</span>
                  ) : (
                    <BlankButton
                      key={si}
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

      {/* ── Answer tray — sticky to the bottom of the scroll container ──── */}
      {/*    When content fits in the viewport it sits flush below the      */}
      {/*    code block. When the page is taller than the viewport it pins  */}
      {/*    at the bottom edge so blanks and choices stay visible together.*/}
      <div className="sticky bottom-0 z-10 bg-[#060c18] border-t border-border/30 rounded-b-sm shadow-[0_-10px_28px_rgba(0,0,0,0.75)]">

        {/* Tray prompt */}
        <div className="px-4 pt-3 pb-2">
          <p className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest">
            {activeBlank
              ? <><span className="text-primary/60">Blank {blankIds.indexOf(activeBlank) + 1} of {blankIds.length}</span> — pick an answer below</>
              : 'Click a blank above to select an answer'}
          </p>
        </div>

        {/* Word-bank chips */}
        {activeBlank && (
          <ChipTray
            options={activeOptions}
            activeSelected={activeSelected}
            usedValues={usedValues}
            onPick={handleChipPick}
          />
        )}

        {/* Legend */}
        <div className="px-4 pb-3 pt-1 flex flex-wrap gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground/30 uppercase tracking-widest">
            <CheckCircle2 className="h-2.5 w-2.5 text-emerald-500/50" aria-hidden />
            Correct
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground/30 uppercase tracking-widest">
            <XCircle className="h-2.5 w-2.5 text-rose-500/50" aria-hidden />
            Try again
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground/30 uppercase tracking-widest">
            <span className="inline-block h-2 w-2 rounded-sm border border-border/30 bg-border/5" aria-hidden />
            Used elsewhere
          </span>
        </div>

      </div>

    </div>
  );
}
