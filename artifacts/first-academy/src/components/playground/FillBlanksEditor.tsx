import { useState, useEffect } from 'react';
import type { BlankDef } from './types';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle } from 'lucide-react';

// ─── Template parser ──────────────────────────────────────────────────────────

type Segment =
  | { kind: 'text';  text:  string }
  | { kind: 'blank'; id:    string };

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

// ─── Inline blank selector ────────────────────────────────────────────────────

function BlankSelector({
  blankId,
  def,
  selected,
  onSelect,
}: {
  blankId:  string;
  def:      BlankDef;
  selected: string | null;
  onSelect: (id: string, value: string) => void;
}) {
  const [open, setOpen] = useState(false);

  const status = selected === null
    ? 'empty'
    : selected === def.correct
      ? 'correct'
      : 'wrong';

  function pick(val: string) {
    onSelect(blankId, val);
    setOpen(false);
  }

  return (
    <span className="relative inline-block">
      {/* Trigger */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'inline-flex items-center gap-1 font-mono text-[12px] rounded px-2 py-0.5 border transition-all duration-150',
          status === 'empty'
            ? 'border-dashed border-primary/40 bg-primary/5 text-primary/60 hover:border-primary/70 hover:text-primary'
            : status === 'correct'
              ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300'
              : 'border-rose-400/50 bg-rose-400/10 text-rose-300',
        )}
        aria-label={`Fill blank: ${blankId}`}
      >
        {status === 'empty'   && <span className="tracking-widest opacity-60">___</span>}
        {status !== 'empty'   && <span>{selected}</span>}
        {status === 'correct' && <CheckCircle2 className="h-3 w-3" aria-hidden />}
        {status === 'wrong'   && <XCircle      className="h-3 w-3" aria-hidden />}
      </button>

      {/* Dropdown options */}
      {open && (
        <span
          className="absolute left-0 top-full mt-1.5 z-30 flex flex-wrap gap-1 p-2 rounded-sm border border-border/50 bg-[#0d1628] shadow-xl shadow-black/60 min-w-[160px]"
        >
          {def.options.map((opt) => (
            <button
              key={opt}
              onClick={() => pick(opt)}
              className={cn(
                'font-mono text-[12px] px-2 py-1 rounded border transition-colors',
                opt === selected
                  ? 'border-primary/60 bg-primary/15 text-primary'
                  : 'border-border/40 bg-muted/10 text-slate-300 hover:border-primary/40 hover:text-primary',
              )}
            >
              {opt}
            </button>
          ))}
        </span>
      )}
    </span>
  );
}

// ─── Token-aware line renderer ────────────────────────────────────────────────
// Renders a line that may contain blank markers mixed with plain code text.

// Simple Java colouring without imports (we duplicate just a few rules here
// to avoid a circular dependency with JavaHighlight)
const KW_RE = /\b(public|private|class|extends|implements|void|new|return|if|else|while|for|import|static|final|abstract|int|double|boolean|String|true|false|null|this|super)\b/g;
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
    if (m[1]) tokens.push({ style: 'color:#4a6070', text: m[1] });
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
  const [selected, setSelected] = useState<Record<string, string>>({});

  // Reset when resetKey changes
  useEffect(() => {
    setSelected({});
  }, [resetKey]);

  // Validate on every change
  useEffect(() => {
    const ids = Object.keys(blanks);
    const allFilled  = ids.every((id) => selected[id] !== undefined);
    const allCorrect = ids.every((id) => selected[id] === blanks[id].correct);
    onPass(allFilled && allCorrect);
  }, [selected, blanks, onPass]);

  function handleSelect(blankId: string, value: string) {
    setSelected((prev) => ({ ...prev, [blankId]: value }));
  }

  // ── Render the template line-by-line ────────────────────────────────────────
  // Split on newlines first so we can render line numbers
  const lines = codeTemplate.split('\n');

  return (
    <div className="rounded-sm border border-border/30 bg-[#060c18] overflow-x-auto">
      {/* Header bar */}
      <div className="flex items-center gap-2 px-3 py-1.5 border-b border-border/20 bg-muted/5">
        <span className="h-2 w-2 rounded-full bg-rose-500/60"   aria-hidden />
        <span className="h-2 w-2 rounded-full bg-amber-500/60"  aria-hidden />
        <span className="h-2 w-2 rounded-full bg-emerald-500/60"aria-hidden />
        <span className="ml-2 font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
          OpMode.java
        </span>
      </div>

      {/* Code lines */}
      <div className="px-4 py-3">
        {lines.map((line, li) => {
          const segs = parseTemplate(line);
          const hasBlanks = segs.some((s) => s.kind === 'blank');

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
                    <BlankSelector
                      key={si}
                      blankId={seg.id}
                      def={blanks[seg.id]}
                      selected={selected[seg.id] ?? null}
                      onSelect={handleSelect}
                    />
                  ),
                )}
              </span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="px-4 pb-3">
        <p className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
          Click the <span className="text-primary/60 border border-dashed border-primary/40 px-1 rounded">___</span> blanks to choose an answer
        </p>
      </div>
    </div>
  );
}
