/**
 * FTCComparisonCard — side-by-side comparison of two FTC components or concepts.
 *
 * Each side shows an icon, title, and a list of attribute rows.
 * A "vs" divider separates the two sides.
 * Uses the existing CornerCard chrome for visual consistency.
 *
 * @example
 * <FTCComparisonCard
 *   left={{
 *     icon: 'mecanum-wheel',
 *     title: 'Mecanum Drive',
 *     attributes: [
 *       { label: 'Motion',    value: 'Any direction (holonomic)' },
 *       { label: 'FTC uses',  value: 'Fast cycling, precise alignment' },
 *       { label: 'Advantage', value: 'Strafes without turning' },
 *     ],
 *   }}
 *   right={{
 *     icon: 'wheel',
 *     title: 'Tank Drive',
 *     attributes: [
 *       { label: 'Motion',    value: 'Forward / backward / turn' },
 *       { label: 'FTC uses',  value: 'Defensive play, heavy loads' },
 *       { label: 'Advantage', value: 'Maximum grip and pushing power' },
 *     ],
 *   }}
 * />
 */

import { CornerCard } from '@/components/CornerCard';
import { FTCIcon, type FTCIconName } from './FTCIcon';
import { cn } from '@/lib/utils';

export interface ComparisonSide {
  /** Icon for this side. */
  icon: FTCIconName;
  /** Title label for this side. */
  title: string;
  /** List of attribute rows shown below the title. */
  attributes: Array<{ label: string; value: string }>;
}

interface FTCComparisonCardProps {
  /** Left side of the comparison. */
  left: ComparisonSide;
  /** Right side of the comparison. */
  right: ComparisonSide;
  /** Optional heading shown above the card. */
  heading?: string;
  /** Additional classes on the outer wrapper. */
  className?: string;
}

function ComparisonSidePanel({ side }: { side: ComparisonSide }) {
  return (
    <div className="flex-1 flex flex-col gap-3">
      {/* Icon + title */}
      <div className="flex flex-col items-center gap-2 pb-2 border-b border-border/30">
        <div className="rounded border border-border/40 bg-muted/30 p-2.5 flex items-center justify-center">
          <FTCIcon name={side.icon} size={48} />
        </div>
        <h4 className="font-mono text-xs font-semibold text-center text-foreground leading-tight">
          {side.title}
        </h4>
      </div>

      {/* Attributes */}
      <ul className="flex flex-col gap-2" aria-label={`${side.title} attributes`}>
        {side.attributes.map((attr) => (
          <li key={attr.label} className="flex flex-col gap-0.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-primary/60">
              {attr.label}
            </span>
            <span className="text-xs text-muted-foreground leading-snug">
              {attr.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FTCComparisonCard({
  left,
  right,
  heading,
  className,
}: FTCComparisonCardProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {heading && (
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {heading}
        </p>
      )}

      <CornerCard size="sm" className="p-4">
        <div className="flex items-stretch gap-0">

          {/* Left side */}
          <ComparisonSidePanel side={left} />

          {/* VS divider */}
          <div
            className="flex flex-col items-center justify-center px-3 shrink-0"
            aria-hidden
          >
            <div className="flex-1 w-px bg-border/30" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50 py-2 px-1">
              vs
            </span>
            <div className="flex-1 w-px bg-border/30" />
          </div>

          {/* Right side */}
          <ComparisonSidePanel side={right} />

        </div>
      </CornerCard>
    </div>
  );
}
