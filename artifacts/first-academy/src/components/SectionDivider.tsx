import { cn } from '@/lib/utils';

interface SectionDividerProps {
  /** Text shown in the centre of the divider line, e.g. "Mission Control" */
  label: string;
  className?: string;
}

/**
 * Renders the >_ LABEL horizontal-rule divider used as a page-section header
 * throughout the app.
 *
 * @example
 * <SectionDivider label="Mission Control" />
 */
export function SectionDivider({ label, className }: SectionDividerProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span className="h-px flex-1 bg-border/40" />
      <span className="font-mono text-xs text-primary uppercase tracking-[0.3em]" aria-hidden="true">
        &gt;_ {label}
      </span>
      <span className="h-px flex-1 bg-border/40" />
    </div>
  );
}
