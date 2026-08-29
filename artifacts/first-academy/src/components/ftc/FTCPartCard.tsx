/**
 * FTCPartCard — displays a single FTC part or concept with its illustration,
 * title, description, and an optional list of common uses.
 *
 * Uses CornerCard for the shared visual chrome of First Academy.
 *
 * @example
 * <FTCPartCard
 *   icon="servo"
 *   title="Servo Motor"
 *   description="A position-controlled actuator used for precise angular motion."
 *   uses={['Claw open/close', 'Wrist joints', 'Trigger mechanisms']}
 * />
 */

import { useState } from 'react';
import { CornerCard } from '@/components/CornerCard';
import { FTCIcon, type FTCIconName } from './FTCIcon';
import { cn } from '@/lib/utils';

interface FTCPartCardProps {
  /** The FTC icon to display. */
  icon: FTCIconName;
  /** Part or concept name shown as the card heading. */
  title: string;
  /** One-to-three sentence description of the part or concept. */
  description: string;
  /** Optional list of common FTC application examples. */
  uses?: string[];
  /** Icon size in pixels. Default: 56. */
  iconSize?: number;
  /** Additional classes on the outer CornerCard. */
  className?: string;
  /** Optional official manufacturer or FIRST source link. */
  sourceUrl?: string;
  /** Label displayed for the optional source link. */
  sourceLabel?: string;
  /** Optional official product photo. Falls back to the FTC illustration if it fails. */
  imageUrl?: string;
  /** Accessible description for the optional product photo. */
  imageAlt?: string;
  /** Never substitute the local illustration when an official image is unavailable. */
  officialImageOnly?: boolean;
}

export function FTCPartCard({
  icon,
  title,
  description,
  uses,
  iconSize = 56,
  className,
  sourceUrl,
  sourceLabel = 'Official source',
  imageUrl,
  imageAlt,
  officialImageOnly = false,
}: FTCPartCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <CornerCard size="sm" className={cn('flex flex-col gap-3 p-4', className)}>

      {imageUrl && !imageFailed ? (
        <div className="overflow-hidden rounded border border-border/40 bg-white">
          <img
            src={imageUrl}
            alt={imageAlt ?? title}
            className="h-40 w-full object-contain"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        </div>
      ) : officialImageOnly ? (
        <div className="flex h-40 items-center justify-center rounded border border-dashed border-border/50 bg-muted/20 px-4 text-center font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Image unavailable
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <div className="shrink-0 rounded border border-border/40 bg-muted/30 p-2 flex items-center justify-center">
            <FTCIcon name={icon} size={iconSize} />
          </div>
        </div>
      )}

      <h3 className="font-mono text-sm font-semibold leading-tight text-foreground">
        {title}
      </h3>

      {/* Description */}
      <p className="text-xs text-muted-foreground leading-relaxed">
        {description}
      </p>

      {/* Common uses */}
      {uses && uses.length > 0 && (
        <div className="pt-1 border-t border-border/30">
          <p className="font-mono text-[10px] uppercase tracking-wider text-primary/70 mb-1.5">
            Common Uses
          </p>
          <ul className="space-y-0.5">
            {uses.map((use) => (
              <li key={use} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary/50" aria-hidden />
                {use}
              </li>
            ))}
          </ul>
        </div>
      )}

      {sourceUrl && (
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 pt-1 font-mono text-[10px] uppercase tracking-wider text-primary/80 hover:text-primary transition-colors"
        >
          {sourceLabel}
          <span aria-hidden>→</span>
        </a>
      )}

    </CornerCard>
  );
}
