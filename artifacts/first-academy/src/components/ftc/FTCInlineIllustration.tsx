/**
 * FTCInlineIllustration — a compact, clickable icon+label chip.
 *
 * Clicking opens FTCComponentPopup, which pulls full component details
 * from the centralized FTC Component Database (src/data/ftcComponents.ts).
 * No component data lives here — only the icon name is passed in.
 *
 * @example
 * <FTCInlineIllustration name="mecanum-wheel" label="Mecanum Wheel" />
 * <FTCInlineIllustration name="omni-wheel"    label="Omni Wheel" size={28} />
 */

import { useState }              from 'react';
import { FTCIcon, type FTCIconName } from './FTCIcon';
import { FTCComponentPopup }     from './FTCComponentPopup';
import { cn }                    from '@/lib/utils';

interface FTCInlineIllustrationProps {
  /** The FTC icon to display. Must be a key in FTC_ICON_MAP. */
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
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${label} — tap for details`}
        className={cn(
          'inline-flex items-center gap-1.5',
          'rounded border border-border/30 bg-muted/20 px-2 py-1',
          'cursor-pointer transition-colors duration-150',
          'hover:border-primary/40 hover:bg-primary/5',
          'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/50',
          className,
        )}
      >
        <FTCIcon name={name} size={size} className="shrink-0" />
        <span className="font-mono text-xs text-foreground/80 leading-none whitespace-nowrap">
          {label}
        </span>
      </button>

      <FTCComponentPopup name={name} open={open} onOpenChange={setOpen} />
    </>
  );
}
