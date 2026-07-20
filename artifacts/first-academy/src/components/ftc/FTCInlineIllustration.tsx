/**
 * FTCInlineIllustration — a compact icon+label chip displayed inline beside
 * a section heading or within a paragraph. Keeps the icon small and
 * unobtrusive so it supports reading without dominating the layout.
 *
 * @example
 * <FTCInlineIllustration name="mecanum-wheel" label="Mecanum Wheel" />
 * <FTCInlineIllustration name="omni-wheel"    label="Omni Wheel" size={28} />
 */

import { FTCIcon, type FTCIconName } from './FTCIcon';
import { cn } from '@/lib/utils';

interface FTCInlineIllustrationProps {
  /** The FTC icon to display. */
  name: FTCIconName;
  /** Short label displayed to the right of the icon. */
  label: string;
  /** Icon size in pixels. Default: 32. */
  size?: number;
  /** Additional classes on the wrapper element. */
  className?: string;
}

export function FTCInlineIllustration({
  name,
  label,
  size = 32,
  className,
}: FTCInlineIllustrationProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5',
        'rounded border border-border/30 bg-muted/20 px-2 py-1',
        className,
      )}
      aria-label={label}
    >
      <FTCIcon name={name} size={size} className="shrink-0" />
      <span className="font-mono text-xs text-foreground/80 leading-none whitespace-nowrap">
        {label}
      </span>
    </span>
  );
}
