import { useState, useEffect, useCallback } from 'react';
import { JavaHighlight } from './JavaHighlight';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle } from 'lucide-react';

// ─── Main component ───────────────────────────────────────────────────────────

interface EditableCodePanelProps {
  code:            string;
  editableLines:   number[];    // 1-based line numbers the user can edit
  validatePattern: string;      // JS regex string
  highlightLines?: number[];
  onPass:          (passed: boolean) => void;
  resetKey:        number;
}

export function EditableCodePanel({
  code,
  editableLines,
  validatePattern,
  highlightLines = [],
  onPass,
  resetKey,
}: EditableCodePanelProps) {
  const lines        = code.split('\n');
  const editableSet  = new Set(editableLines);

  // Store overrides keyed by 1-based line number
  const [overrides, setOverrides] = useState<Record<number, string>>({});
  const [status,    setStatus]    = useState<'idle' | 'pass' | 'fail'>('idle');

  // Reset when resetKey changes
  useEffect(() => {
    setOverrides({});
    setStatus('idle');
  }, [resetKey]);

  // Reconstruct full code and validate
  const validate = useCallback(
    (ov: Record<number, string>) => {
      const full = lines
        .map((l, i) => (editableSet.has(i + 1) ? (ov[i + 1] ?? l) : l))
        .join('\n');
      try {
        const re    = new RegExp(validatePattern);
        const match = re.test(full);
        setStatus(match ? 'pass' : 'fail');
        onPass(match);
      } catch {
        setStatus('fail');
        onPass(false);
      }
    },
    [lines, editableSet, validatePattern, onPass],
  );

  function handleChange(lineNum: number, value: string) {
    const next = { ...overrides, [lineNum]: value };
    setOverrides(next);
    validate(next);
  }

  const highlightedSet = new Set(highlightLines);

  return (
    <div className="flex flex-col gap-2">
      <div className="rounded-sm border border-border/30 bg-[#060c18] overflow-x-auto">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-3 py-1.5 border-b border-border/20 bg-muted/5">
          <span className="h-2 w-2 rounded-full bg-rose-500/60"    aria-hidden />
          <span className="h-2 w-2 rounded-full bg-amber-500/60"   aria-hidden />
          <span className="h-2 w-2 rounded-full bg-emerald-500/60" aria-hidden />
          <span className="ml-2 font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
            OpMode.java
          </span>
          <span className="ml-auto font-mono text-[10px] text-amber-400/60 uppercase tracking-widest">
            ✏ editable
          </span>
        </div>

        {/* Lines */}
        <div className="px-4 py-3">
          {lines.map((line, i) => {
            const lineNum  = i + 1;
            const editable = editableSet.has(lineNum);
            const value    = overrides[lineNum] ?? line;
            const highlighted = highlightedSet.has(lineNum);

            return (
              <div
                key={i}
                className={cn(
                  'flex items-center leading-7',
                  highlighted && 'bg-primary/8 rounded-sm',
                  editable    && 'bg-amber-400/4',
                )}
              >
                {/* Line number */}
                <span className="select-none w-7 shrink-0 text-right pr-3 font-mono text-[11px] text-muted-foreground/25">
                  {lineNum}
                </span>

                {editable ? (
                  <div className="flex-1 flex items-center">
                    {/* Indent: count leading spaces */}
                    <span className="font-mono text-[13px] whitespace-pre select-none" aria-hidden>
                      {line.match(/^(\s*)/)?.[1] ?? ''}
                    </span>
                    <input
                      type="text"
                      value={value.trimStart()}
                      onChange={(e) => handleChange(lineNum, (line.match(/^(\s*)/)?.[1] ?? '') + e.target.value)}
                      className={cn(
                        'flex-1 bg-transparent font-mono text-[13px] outline-none border-b border-dashed',
                        'placeholder:text-muted-foreground/30 text-amber-200',
                        status === 'pass' ? 'border-emerald-400/40' : 'border-amber-400/30',
                      )}
                      spellCheck={false}
                      autoComplete="off"
                      aria-label={`Edit line ${lineNum}`}
                    />
                    {/* Pencil indicator */}
                    <span className="ml-2 font-mono text-[10px] text-amber-400/30 uppercase tracking-widest shrink-0">
                      ✏
                    </span>
                  </div>
                ) : (
                  <span className="flex-1 font-mono text-[13px] leading-7">
                    <JavaHighlight
                      code={line}
                      showLineNumbers={false}
                      className="!bg-transparent !border-0 !p-0 !rounded-none"
                    />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Validation feedback */}
      {status !== 'idle' && (
        <div
          className={cn(
            'flex items-start gap-3 rounded-sm border px-4 py-2.5 font-mono text-xs',
            status === 'pass'
              ? 'border-emerald-400/30 bg-emerald-400/5 text-emerald-400'
              : 'border-amber-400/30 bg-amber-400/5 text-amber-400',
          )}
        >
          {status === 'pass'
            ? <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0" aria-hidden />
            : <XCircle      className="h-3.5 w-3.5 mt-0.5 shrink-0" aria-hidden />}
          {status === 'pass'
            ? 'Looks good! Hit Run to simulate the result.'
            : 'Not quite — check the highlighted line and try again.'}
        </div>
      )}
    </div>
  );
}
