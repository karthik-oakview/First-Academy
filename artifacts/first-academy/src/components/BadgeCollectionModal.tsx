import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { missions } from '@/data/missions';
import { useProgress, BADGE_CATALOG, MISSION_BADGES, type Badge } from '@/context/ProgressContext';

// ── Badge groups by academy ──────────────────────────────────────────────────

interface BadgeEntry {
  missionId: string;
  badgeId: string;
}

const BADGE_GROUPS: { label: string; entries: BadgeEntry[] }[] = [
  {
    label: 'Main Track',
    entries: [
      { missionId: 'MSN-001', badgeId: 'robot-explorer' },
      { missionId: 'MSN-002', badgeId: 'power-expert' },
      { missionId: 'MSN-003', badgeId: 'driver-ready' },
      { missionId: 'MSN-004', badgeId: 'driver-operator' },
      { missionId: 'MSN-006', badgeId: 'code-cadet' },
    ],
  },
  {
    label: 'Programming Academy',
    entries: [
      { missionId: 'MSN-007', badgeId: 'algorithm-explorer' },
      { missionId: 'MSN-008', badgeId: 'command-builder' },
      { missionId: 'MSN-009', badgeId: 'variable-master' },
      { missionId: 'MSN-010', badgeId: 'logic-builder' },
      { missionId: 'MSN-011', badgeId: 'loop-master' },
      { missionId: 'MSN-012', badgeId: 'java-explorer' },
      { missionId: 'MSN-013', badgeId: 'data-keeper' },
    ],
  },
];

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(ts?: number): string {
  if (!ts) return 'Earned';
  const diff = Date.now() - ts;
  const day = 86_400_000;
  if (diff < day)       return 'Today';
  if (diff < 2 * day)   return 'Yesterday';
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// ── Component ────────────────────────────────────────────────────────────────

interface Props {
  open: boolean;
  onClose: () => void;
}

export function BadgeCollectionModal({ open, onClose }: Props) {
  const { badges } = useProgress();

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Prevent body scroll while open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const earnedMap = new Map<string, Badge>(badges.map((b) => [b.id, b]));
  const totalEarned = badges.length;
  const totalBadges = Object.keys(BADGE_CATALOG).length;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            key="overlay"
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Badge Collection"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          >
            <div
              className="pointer-events-auto relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-sm border border-primary/30 bg-[#070b14] shadow-[0_0_60px_rgba(0,255,255,0.08)] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" aria-hidden />

              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-border/40 shrink-0">
                <div className="flex items-center gap-3">
                  <Award className="h-4 w-4 text-amber-400" aria-hidden />
                  <div>
                    <h2 className="font-mono text-sm font-bold uppercase tracking-widest text-foreground">
                      Badge Collection
                    </h2>
                    <p className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider mt-0.5">
                      {totalEarned} / {totalBadges} earned
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  aria-label="Close badge collection"
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-sm"
                >
                  <X className="h-4 w-4" aria-hidden />
                </Button>
              </div>

              {/* Progress bar */}
              <div className="px-6 py-3 border-b border-border/20 shrink-0 bg-primary/[0.02]">
                <div className="flex justify-between font-mono text-[9px] text-muted-foreground/50 uppercase tracking-widest mb-1.5">
                  <span>Collection progress</span>
                  <span>{totalBadges > 0 ? Math.round((totalEarned / totalBadges) * 100) : 0}%</span>
                </div>
                <div className="h-1 w-full rounded-full bg-primary/10 border border-primary/20 overflow-hidden">
                  <motion.div
                    className="h-full bg-amber-400/70 rounded-full shadow-[0_0_6px_rgba(251,191,36,0.4)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${totalBadges > 0 ? (totalEarned / totalBadges) * 100 : 0}%` }}
                    transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
                  />
                </div>
              </div>

              {/* Scrollable badge groups */}
              <div className="overflow-y-auto flex-1 px-6 py-5 space-y-7" role="list" aria-label="All badges">
                {BADGE_GROUPS.map((group) => (
                  <div key={group.label} role="listitem">
                    {/* Group header */}
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-mono text-[10px] text-muted-foreground/60 uppercase tracking-[0.2em]">
                        {group.label}
                      </span>
                      <span className="h-px flex-1 bg-border/30" aria-hidden />
                      <span className="font-mono text-[9px] text-muted-foreground/30 uppercase tracking-wider tabular-nums">
                        {group.entries.filter(e => earnedMap.has(e.badgeId)).length}/{group.entries.length}
                      </span>
                    </div>

                    {/* Badge grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {group.entries.map(({ missionId, badgeId }) => {
                        const catalogBadge = BADGE_CATALOG[badgeId];
                        if (!catalogBadge) return null;
                        const earned = earnedMap.get(badgeId);
                        const missionTitle = missions.find(m => m.id === missionId)?.title ?? missionId;
                        const isEarned = Boolean(earned);

                        return (
                          <motion.div
                            key={badgeId}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                            className={`relative rounded-sm border p-3.5 flex flex-col gap-2 transition-colors ${
                              isEarned
                                ? 'border-amber-400/25 bg-amber-400/5'
                                : 'border-border/20 bg-background/40 opacity-50'
                            }`}
                            aria-label={`${catalogBadge.label} — ${isEarned ? `Earned ${formatDate(earned?.earnedAt)}` : `Locked — Complete ${missionTitle}`}`}
                          >
                            {/* Earned glow */}
                            {isEarned && (
                              <div className="absolute inset-0 rounded-sm bg-amber-400/[0.03] pointer-events-none" aria-hidden />
                            )}

                            {/* Icon */}
                            <div className="flex items-center justify-between">
                              <span
                                className={`text-2xl leading-none ${isEarned ? 'opacity-100' : 'opacity-30 grayscale'}`}
                                aria-hidden
                              >
                                {catalogBadge.icon}
                              </span>
                              {isEarned ? (
                                <span className="font-mono text-[8px] text-amber-400/60 uppercase tracking-widest bg-amber-400/10 border border-amber-400/20 rounded-sm px-1.5 py-0.5">
                                  Earned
                                </span>
                              ) : (
                                <Lock className="h-3 w-3 text-muted-foreground/30" aria-hidden />
                              )}
                            </div>

                            {/* Label */}
                            <div>
                              <p className={`font-mono text-xs font-semibold uppercase tracking-wider leading-tight ${isEarned ? 'text-amber-400/90' : 'text-muted-foreground/40'}`}>
                                {catalogBadge.label}
                              </p>
                              <p className="font-mono text-[9px] text-muted-foreground/40 mt-1 leading-snug uppercase tracking-wider">
                                {isEarned
                                  ? formatDate(earned?.earnedAt)
                                  : missionTitle}
                              </p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="border-t border-border/30 px-6 py-3 shrink-0 flex items-center justify-between bg-primary/[0.02]">
                <span className="font-mono text-[9px] text-muted-foreground/30 uppercase tracking-widest">
                  First Academy · Badge Registry
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onClose}
                  className="h-7 px-4 font-mono text-[10px] uppercase tracking-widest rounded-sm border-border/30 text-muted-foreground/50 hover:border-primary/40 hover:text-primary/70 hover:bg-primary/5"
                >
                  Close
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
