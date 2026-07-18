// ─── CompletionScreen ─────────────────────────────────────────────────────────
// Mission complete celebration. Shows badge, XP earned, and a link back to
// Mission Control. Rendered once completeMission() has been called.

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { CornerCard } from '@/components/CornerCard';
import { cn } from '@/lib/utils';

export interface CompletionCelebration {
  /** Final quiz score for the certification exam */
  finalScore:       number;
  totalQuestions:   number;
  /** Number of programming lessons now completed */
  lessonsCompleted: number;
  /** Total badges earned across the entire academy */
  totalBadges:      number;
  onViewCertificate: () => void;
}

export interface CompletionScreenProps {
  title:              string;
  xp:                 number;
  badgeEmoji?:        string;
  badgeLabel?:        string;
  completionMessage?: string;
  /** Provide this to show the Final Challenge celebration overlay */
  celebration?:       CompletionCelebration;
}

// Animated XP counter that counts up from 0 to target
function XPCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame: number;
    const start     = performance.now();
    const duration  = 1200; // ms

    function tick(now: number) {
      const elapsed = Math.min(now - start, duration);
      const progress = 1 - Math.pow(1 - elapsed / duration, 3); // ease-out cubic
      setCount(Math.round(progress * target));
      if (elapsed < duration) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return <span>{count}</span>;
}

export function CompletionScreen({
  title,
  xp,
  badgeEmoji,
  badgeLabel,
  completionMessage,
  celebration,
}: CompletionScreenProps) {
  return (
    <CornerCard accent="primary">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="p-6 md:p-10 flex flex-col items-center gap-8 text-center"
      >

        {/* Glowing badge orb */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.15 }}
          className={cn(
            'h-28 w-28 rounded-full border-2 border-primary/60 bg-primary/10',
            'flex items-center justify-center text-6xl',
            'shadow-[0_0_60px_rgba(0,220,255,0.25),0_0_120px_rgba(0,220,255,0.10)]',
          )}
        >
          {badgeEmoji ?? '🏅'}
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="font-mono text-[10px] text-primary/50 uppercase tracking-widest mb-2">
            Mission Complete
          </p>
          <h2 className="font-mono text-3xl font-bold uppercase tracking-wider text-primary">
            {title}
          </h2>
          {completionMessage && (
            <p className="text-muted-foreground mt-3 max-w-md leading-relaxed text-sm">
              {completionMessage}
            </p>
          )}
        </motion.div>

        {/* Rewards row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          {badgeLabel && (
            <div className="flex flex-col items-center gap-2 rounded-sm border border-primary/25 bg-primary/5 px-7 py-4">
              <span className="text-3xl">{badgeEmoji ?? '🏅'}</span>
              <span className="font-mono text-xs text-primary/80 uppercase tracking-wider">
                {badgeLabel}
              </span>
              <span className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
                Badge Earned
              </span>
            </div>
          )}

          <div className="flex flex-col items-center gap-2 rounded-sm border border-border/30 bg-muted/5 px-7 py-4">
            <span className="font-mono text-3xl font-bold text-primary">
              +<XPCounter target={xp} />
            </span>
            <span className="font-mono text-xs text-muted-foreground/60 uppercase tracking-wider">
              XP Earned
            </span>
            <span className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
              Total Progress
            </span>
          </div>
        </motion.div>

        {/* Final Challenge celebration stats (MSN-023 only) */}
        {celebration && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="w-full max-w-sm flex flex-wrap gap-3 justify-center"
          >
            <div className="flex flex-col items-center gap-1 px-4 py-3 rounded-sm border border-emerald-400/25 bg-emerald-400/5">
              <span className="font-mono text-lg font-bold text-emerald-400">
                {celebration.finalScore}/{celebration.totalQuestions}
              </span>
              <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider">Final Exam</span>
            </div>
            <div className="flex flex-col items-center gap-1 px-4 py-3 rounded-sm border border-primary/25 bg-primary/5">
              <span className="font-mono text-lg font-bold text-primary">{celebration.lessonsCompleted}</span>
              <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider">Lessons Done</span>
            </div>
            <div className="flex flex-col items-center gap-1 px-4 py-3 rounded-sm border border-border/25 bg-muted/5">
              <span className="font-mono text-lg font-bold text-foreground/80">{celebration.totalBadges}</span>
              <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider">Badges Earned</span>
            </div>
          </motion.div>
        )}

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          {celebration && (
            <Button
              onClick={celebration.onViewCertificate}
              className="font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 shadow-[0_0_20px_rgba(0,220,255,0.2)] gap-2"
            >
              🏆 View Certificate
            </Button>
          )}
          <Link href="/mission-control">
            <Button
              variant={celebration ? 'outline' : 'default'}
              className={cn(
                'font-mono uppercase tracking-widest text-xs rounded-sm',
                celebration
                  ? 'border-border/40 text-muted-foreground hover:text-foreground'
                  : 'bg-primary text-primary-foreground hover:brightness-110 shadow-[0_0_20px_rgba(0,220,255,0.2)]',
              )}
            >
              Mission Control
            </Button>
          </Link>
        </motion.div>

      </motion.div>
    </CornerCard>
  );
}
