import { motion } from 'framer-motion';

// ─── Types ────────────────────────────────────────────────────────────────────

export type ReliabilityStatus = 'pass' | 'warn' | 'fail' | 'pending';

export interface ReliabilityItem {
  id:     string;
  label:  string;
  status: ReliabilityStatus;
  note?:  string;
}

export interface ReliabilityScoreProps {
  /** Card heading, e.g. "Robot Reliability" */
  title?: string;
  /** Secondary label under the score, e.g. "Competition Ready" */
  statusLabel?: string;
  /** 0–100 */
  score: number;
  /** Line items to render below the bar. Omit to show bar + score only. */
  items?: ReliabilityItem[];
  /** Tailwind colour token used for the filled bar and pass icons. Defaults to cyan primary. */
  accentClass?: string;
  /** Extra class applied to the outer card wrapper */
  className?: string;
  /** Animate the bar + counter when mounted. Default: true */
  animate?: boolean;
}

// ─── Status icons ─────────────────────────────────────────────────────────────

const STATUS_ICON: Record<ReliabilityStatus, string> = {
  pass:    '✔',
  warn:    '⚠',
  fail:    '✘',
  pending: '○',
};

const STATUS_COLOR: Record<ReliabilityStatus, string> = {
  pass:    'text-emerald-400',
  warn:    'text-amber-400',
  fail:    'text-rose-400',
  pending: 'text-muted-foreground/40',
};

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * ReliabilityScore
 *
 * A reusable, stateless scoring card that visualises mechanical health,
 * inspection results, engineering scores, or any 0–100 metric.
 *
 * All lesson-specific text, items, and colours are injected via props so the
 * component itself never needs to change for new lessons.
 */
export function ReliabilityScore({
  title        = 'Reliability Score',
  statusLabel,
  score,
  items,
  accentClass  = 'bg-primary',
  className    = '',
  animate      = true,
}: ReliabilityScoreProps) {
  const clampedScore = Math.min(100, Math.max(0, score));

  const barVariants = animate
    ? { hidden: { width: '0%' }, show: { width: `${clampedScore}%`, transition: { duration: 1, ease: 'easeOut' as const, delay: 0.2 } } }
    : { hidden: { width: `${clampedScore}%` }, show: { width: `${clampedScore}%` } };

  return (
    <div
      className={`rounded-sm border border-border/40 bg-card/60 p-4 flex flex-col gap-3 ${className}`}
      role="region"
      aria-label={title}
    >
      {/* Header */}
      <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
        {title}
      </div>

      {/* Score bar */}
      <div className="flex flex-col gap-1.5">
        <div
          className="h-3 w-full rounded-sm bg-muted/20 border border-border/30 overflow-hidden"
          role="progressbar"
          aria-valuenow={clampedScore}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${clampedScore}%`}
        >
          <motion.div
            className={`h-full ${accentClass} shadow-[0_0_8px_currentColor]`}
            initial="hidden"
            animate="show"
            variants={barVariants}
          />
        </div>

        {/* Score label row */}
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-2xl font-bold tabular-nums">
            {clampedScore}
            <span className="text-sm font-normal text-muted-foreground">%</span>
          </span>
          {statusLabel && (
            <span className={`font-mono text-xs uppercase tracking-widest ${
              clampedScore >= 80 ? 'text-emerald-400'
              : clampedScore >= 50 ? 'text-amber-400'
              : 'text-rose-400'
            }`}>
              {statusLabel}
            </span>
          )}
        </div>
      </div>

      {/* Item checklist */}
      {items && items.length > 0 && (
        <ul className="flex flex-col gap-1" aria-label="Inspection items">
          {items.map((item, i) => (
            <motion.li
              key={item.id}
              className="flex items-start gap-2"
              initial={animate ? { opacity: 0, x: -6 } : false}
              animate={animate ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.06, duration: 0.25 }}
            >
              <span
                className={`font-mono text-xs font-bold shrink-0 mt-0.5 ${STATUS_COLOR[item.status]}`}
                aria-label={item.status}
              >
                {STATUS_ICON[item.status]}
              </span>
              <div className="flex flex-col">
                <span className={`font-mono text-xs ${item.status === 'pending' ? 'text-muted-foreground/40' : 'text-foreground/80'}`}>
                  {item.label}
                </span>
                {item.note && (
                  <span className="font-mono text-[10px] text-muted-foreground/50">{item.note}</span>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}
