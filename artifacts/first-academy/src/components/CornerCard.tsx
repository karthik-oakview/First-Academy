import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type CornerSize   = 'sm' | 'lg';
type CornerAccent = 'primary' | 'muted';

interface CornerCardProps {
  children:  ReactNode;
  className?: string;
  /** 'sm' = 3 px single-border corners, 'lg' = 4 px double-border corners (default) */
  size?:     CornerSize;
  /** Corner colour intensity (default 'primary') */
  accent?:   CornerAccent;
}

const CORNER_SIZES: Record<CornerSize, { tl: string; tr: string; bl: string; br: string }> = {
  sm: {
    tl: 'w-3 h-3 border-t   border-l',
    tr: 'w-3 h-3 border-t   border-r',
    bl: 'w-3 h-3 border-b   border-l',
    br: 'w-3 h-3 border-b   border-r',
  },
  lg: {
    tl: 'w-4 h-4 border-t-2 border-l-2',
    tr: 'w-4 h-4 border-t-2 border-r-2',
    bl: 'w-4 h-4 border-b-2 border-l-2',
    br: 'w-4 h-4 border-b-2 border-r-2',
  },
};

const CORNER_COLORS: Record<CornerAccent, string> = {
  primary: 'border-primary/40',
  muted:   'border-primary/30',
};

/**
 * A Card with decorative corner-bracket chrome — the shared visual motif
 * used across Mission Control, Mission Player, and challenge screens.
 *
 * @example
 * <CornerCard size="sm" className="p-4">…</CornerCard>
 * <CornerCard>…</CornerCard>           // lg + primary (defaults)
 */
export function CornerCard({ children, className, size = 'lg', accent = 'primary' }: CornerCardProps) {
  const corners = CORNER_SIZES[size];
  const color   = CORNER_COLORS[accent];

  return (
    <Card className={cn('relative overflow-hidden rounded-sm border-border/40 bg-card/40', className)}>
      <div className={cn('absolute top-0    left-0',  corners.tl, color)} />
      <div className={cn('absolute top-0    right-0', corners.tr, color)} />
      <div className={cn('absolute bottom-0 left-0',  corners.bl, color)} />
      <div className={cn('absolute bottom-0 right-0', corners.br, color)} />
      {children}
    </Card>
  );
}
