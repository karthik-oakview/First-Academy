/**
 * FTCIllustrationGrid — a responsive grid wrapper for displaying multiple
 * FTCPartCards.
 *
 * Defaults to a 2-column layout on mobile, 3 on md, 4 on lg.
 * All column variants are configurable via the `cols` prop.
 *
 * @example
 * // Basic — auto grid
 * <FTCIllustrationGrid>
 *   <FTCPartCard icon="servo" title="Servo" description="…" />
 *   <FTCPartCard icon="dc-motor" title="DC Motor" description="…" />
 * </FTCIllustrationGrid>
 *
 * // Custom columns
 * <FTCIllustrationGrid cols={{ sm: 1, md: 2, lg: 3 }}>
 *   …
 * </FTCIllustrationGrid>
 */

import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type ColCount = 1 | 2 | 3 | 4 | 5 | 6;

interface ColSpec {
  /** Columns on ≥640px (sm). Default: 2. */
  sm?: ColCount;
  /** Columns on ≥768px (md). Default: 3. */
  md?: ColCount;
  /** Columns on ≥1024px (lg). Default: 4. */
  lg?: ColCount;
}

interface FTCIllustrationGridProps {
  children: ReactNode;
  /** Column counts per breakpoint. */
  cols?: ColSpec;
  /** Additional classes on the grid wrapper. */
  className?: string;
  /** Optional section heading rendered above the grid. */
  heading?: string;
}

// Tailwind class maps — classes must be complete strings so the JIT scanner
// can detect them at build time.
const SM_COLS: Record<ColCount, string> = {
  1: 'sm:grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-4',
  5: 'sm:grid-cols-5',
  6: 'sm:grid-cols-6',
};
const MD_COLS: Record<ColCount, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
  5: 'md:grid-cols-5',
  6: 'md:grid-cols-6',
};
const LG_COLS: Record<ColCount, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
  6: 'lg:grid-cols-6',
};

export function FTCIllustrationGrid({
  children,
  cols = {},
  className,
  heading,
}: FTCIllustrationGridProps) {
  const { sm = 2, md = 3, lg = 4 } = cols;

  return (
    <div className="flex flex-col gap-4">
      {heading && (
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {heading}
        </h2>
      )}
      <div
        className={cn(
          'grid grid-cols-1 gap-4',
          SM_COLS[sm],
          MD_COLS[md],
          LG_COLS[lg],
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
