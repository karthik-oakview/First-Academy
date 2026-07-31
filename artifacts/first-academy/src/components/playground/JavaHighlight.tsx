import { memo } from 'react';
import type React from 'react';

// ─── Token types ──────────────────────────────────────────────────────────────

type TokenKind =
  | 'comment'
  | 'string'
  | 'annotation'
  | 'keyword'
  | 'type'
  | 'number'
  | 'method'
  | 'plain';

interface Token {
  kind: TokenKind;
  text: string;
}

// ─── Token colours (CSSProperties objects — no Tailwind purge risk) ──────────

const TOKEN_STYLE: Record<TokenKind, React.CSSProperties> = {
  comment:    { color: '#7fa8c0' },
  string:     { color: '#e5b96b' },
  annotation: { color: '#b48eff' },
  keyword:    { color: '#00dcff' },
  type:       { color: '#7dd3c8' },
  number:     { color: '#f4a26b' },
  method:     { color: '#a8d8a8' },
  plain:      { color: '#e2eaf2' },
};

// ─── Tokeniser ────────────────────────────────────────────────────────────────

const KEYWORDS = new Set([
  'public','private','protected','class','interface','enum','abstract','final',
  'static','new','return','if','else','while','for','do','switch','case',
  'break','continue','try','catch','finally','throw','throws',
  'extends','implements','import','package',
  'void','true','false','null','this','super','instanceof',
  'int','double','float','long','short','byte','char','boolean',
]);

// Combined regex — each group captures one token kind
// Order matters: comments and strings first to prevent keyword matching inside them
const TOKEN_RE = new RegExp(
  [
    '(\\/\\/[^\\n]*)',                  // 1 line comment
    '(\\/\\*[\\s\\S]*?\\*\\/)',         // 2 block comment
    '("(?:[^"\\\\]|\\\\.)*")',          // 3 double-quoted string
    "('(?:[^'\\\\]|\\\\.)*')",          // 4 single-quoted string / char
    '(@[A-Za-z_][A-Za-z0-9_]*)',        // 5 annotation
    '([A-Z][a-zA-Z0-9_]*(?=\\s*[({\\s<;,)]))', // 6 type name (PascalCase before ( { space < ; ,)
    '([a-z_][a-zA-Z0-9_]*(?=\\s*\\())', // 7 method call (lowercase + '(')
    '(\\b(?:' + [...KEYWORDS].join('|') + ')\\b)', // 8 keyword
    '(\\b[0-9]+(?:\\.[0-9]+)?[fFdDlL]?\\b)', // 9 number literal
  ].join('|'),
  'g',
);

function tokenise(source: string): Token[] {
  const tokens: Token[] = [];
  let lastIndex = 0;

  for (const match of source.matchAll(TOKEN_RE)) {
    const i = match.index ?? 0;
    // Push any plain text before this match
    if (i > lastIndex) {
      tokens.push({ kind: 'plain', text: source.slice(lastIndex, i) });
    }

    // Determine which group matched
    if (match[1]) tokens.push({ kind: 'comment',    text: match[1] });
    else if (match[2]) tokens.push({ kind: 'comment', text: match[2] });
    else if (match[3]) tokens.push({ kind: 'string',  text: match[3] });
    else if (match[4]) tokens.push({ kind: 'string',  text: match[4] });
    else if (match[5]) tokens.push({ kind: 'annotation', text: match[5] });
    else if (match[6]) tokens.push({ kind: 'type',    text: match[6] });
    else if (match[7]) tokens.push({ kind: 'method',  text: match[7] });
    else if (match[8]) tokens.push({ kind: 'keyword', text: match[8] });
    else if (match[9]) tokens.push({ kind: 'number',  text: match[9] });

    lastIndex = i + match[0].length;
  }

  if (lastIndex < source.length) {
    tokens.push({ kind: 'plain', text: source.slice(lastIndex) });
  }

  return tokens;
}

// ─── Line renderer ────────────────────────────────────────────────────────────

interface LineProps {
  lineNumber: number;
  text: string;
  highlighted?: boolean;
  showNumbers?: boolean;
}

function HighlightedLine({ lineNumber, text, highlighted, showNumbers }: LineProps) {
  const tokens = tokenise(text);

  return (
    <div
      className={`flex group ${highlighted ? 'bg-primary/10 rounded-sm' : ''}`}
    >
      {showNumbers && (
        <span
          className="select-none w-8 shrink-0 text-right pr-3 text-[11px] text-muted-foreground/25 font-mono leading-6"
          aria-hidden="true"
        >
          {lineNumber}
        </span>
      )}
      <span className="flex-1 leading-6 whitespace-pre font-mono text-[13px]">
        {tokens.map((t, i) => (
          <span key={i} style={TOKEN_STYLE[t.kind]}>{t.text}</span>
        ))}
      </span>
    </div>
  );
}

// ─── Public component ─────────────────────────────────────────────────────────

interface JavaHighlightProps {
  code: string;
  highlightLines?: number[];
  showLineNumbers?: boolean;
  className?: string;
}

export const JavaHighlight = memo(function JavaHighlight({
  code,
  highlightLines = [],
  showLineNumbers = true,
  className = '',
}: JavaHighlightProps) {
  const lines = code.split('\n');
  const highlighted = new Set(highlightLines);

  return (
    <div
      className={`overflow-x-auto rounded-sm bg-[#060c18] border border-border/30 px-4 py-3 ${className}`}
      aria-label="Java code"
    >
      {lines.map((line, i) => (
        <HighlightedLine
          key={i}
          lineNumber={i + 1}
          text={line}
          highlighted={highlighted.has(i + 1)}
          showNumbers={showLineNumbers}
        />
      ))}
    </div>
  );
});
