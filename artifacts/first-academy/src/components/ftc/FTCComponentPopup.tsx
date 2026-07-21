/**
 * FTCComponentPopup — modal that shows full component details from the
 * FTC Component Database (ftcComponents.ts).
 *
 * Handles missing data gracefully:
 *  • shortDescription  — omitted if empty
 *  • commonUses        — omitted if empty array
 *  • relatedComponents — omitted if empty array
 *
 * Uses the shadcn Dialog so focus-trap, escape-to-close, and ARIA roles
 * are handled automatically.
 */

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { FTCIcon }             from './FTCIcon';
import { getFTCComponent }     from '@/data/ftcComponents';
import type { FTCIconName }    from './FTCIcon';
import { cn }                  from '@/lib/utils';

// ── Category colour pill ───────────────────────────────────────────────────────

const CATEGORY_COLOURS: Record<string, string> = {
  Mechanical: 'border-orange-400/40 text-orange-300 bg-orange-400/10',
  Electrical: 'border-yellow-400/40 text-yellow-300 bg-yellow-400/10',
  CAD:        'border-blue-400/40   text-blue-300   bg-blue-400/10',
  Robot:      'border-primary/40    text-primary    bg-primary/10',
};

// ── Props ──────────────────────────────────────────────────────────────────────

interface FTCComponentPopupProps {
  /** The icon name whose database entry should be displayed. */
  name: FTCIconName;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// ── Component ──────────────────────────────────────────────────────────────────

export function FTCComponentPopup({
  name,
  open,
  onOpenChange,
}: FTCComponentPopupProps) {
  const component = getFTCComponent(name);

  // Should never happen while the database covers all icons,
  // but degrade gracefully rather than crash.
  if (!component) return null;

  const {
    displayName,
    category,
    shortDescription,
    commonUses,
    relatedComponents,
  } = component;

  const hasDescription     = shortDescription.trim().length > 0;
  const hasUses            = commonUses.length > 0;
  const hasRelated         = relatedComponents.length > 0;
  const categoryColour     = CATEGORY_COLOURS[category] ?? '';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          'max-w-sm w-full',
          'border border-border/40 bg-background/95 backdrop-blur-sm',
        )}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{displayName}</DialogTitle>
        </DialogHeader>

        {/* Icon ── centred, large */}
        <div className="flex justify-center pt-2 pb-1">
          <div className="rounded border border-border/30 bg-muted/20 p-4">
            <FTCIcon name={name} size={130} />
          </div>
        </div>

        {/* Name + category */}
        <div className="flex flex-col items-center gap-1.5 text-center">
          <h2 className="font-mono text-base font-semibold text-foreground">
            {displayName}
          </h2>
          <span
            className={cn(
              'inline-block rounded border px-2 py-0.5',
              'font-mono text-[10px] uppercase tracking-widest',
              categoryColour,
            )}
          >
            {category}
          </span>
        </div>

        {/* Divider */}
        <div className="border-t border-border/20" />

        {/* Body — only rendered sections that have content */}
        <div className="flex flex-col gap-3 pb-1">

          {hasDescription && (
            <p className="text-xs text-muted-foreground leading-relaxed text-center">
              {shortDescription}
            </p>
          )}

          {hasUses && (
            <div className="flex flex-col gap-1.5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">
                Common Uses
              </p>
              <ul className="flex flex-col gap-1">
                {commonUses.map((use) => (
                  <li
                    key={use}
                    className="flex items-start gap-2 text-xs text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/50" aria-hidden />
                    {use}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasRelated && (
            <div className="flex flex-col gap-1.5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">
                Related Components
              </p>
              <div className="flex flex-wrap gap-1.5">
                {relatedComponents.map((rel) => (
                  <Badge
                    key={rel}
                    variant="outline"
                    className="font-mono text-[10px] text-muted-foreground border-border/40"
                  >
                    {rel}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Placeholder shown only while all three fields are empty */}
          {!hasDescription && !hasUses && !hasRelated && (
            <p className="text-center font-mono text-[11px] text-muted-foreground/40 italic">
              Component details coming soon.
            </p>
          )}

        </div>
      </DialogContent>
    </Dialog>
  );
}
