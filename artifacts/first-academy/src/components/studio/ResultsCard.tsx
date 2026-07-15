// ─── ResultsCard ─────────────────────────────────────────────────────────────
// Displays the Mission Check score, a per-question breakdown, and action
// buttons (Review Answers / Retake / Complete Mission).

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CornerCard } from '@/components/CornerCard';
import { Trophy, RotateCcw, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ResultsCardProps {
  score:         number;
  total:         number;
  passThreshold: number;
  answers:       boolean[];
  xp:            number;
  badgeEmoji?:   string;
  badgeLabel?:   string;
  onReview:      () => void;
  onRetake:      () => void;
  onComplete:    () => void;
}

export function ResultsCard({
  score,
  total,
  passThreshold,
  answers,
  xp,
  badgeEmoji,
  badgeLabel,
  onReview,
  onRetake,
  onComplete,
}: ResultsCardProps) {
  const passed = score >= passThreshold;

  return (
    <CornerCard accent={passed ? 'primary' : 'muted'}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 md:p-8 flex flex-col items-center gap-6 text-center"
      >

        {/* Icon */}
        <motion.div
          initial={{ scale: 0.6 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, delay: 0.1 }}
          className={cn(
            'h-16 w-16 rounded-full border-2 flex items-center justify-center text-3xl',
            passed
              ? 'border-emerald-400/50 bg-emerald-400/10'
              : 'border-muted-foreground/20 bg-muted/10',
          )}
        >
          {passed ? (badgeEmoji ?? '🏅') : '🔁'}
        </motion.div>

        {/* Headline */}
        <div>
          <h3 className="font-mono text-2xl font-bold uppercase tracking-wider">
            {passed ? 'Mission Check Passed!' : 'Almost There'}
          </h3>
          <p className="text-muted-foreground mt-2 max-w-sm text-sm leading-relaxed">
            {passed
              ? `Great work! You scored ${score}/${total}. Complete the mission to earn your badge.`
              : `You scored ${score}/${total}. A score of ${passThreshold} or higher is required. Review the explanations and try again.`}
          </p>
        </div>

        {/* Score */}
        <div className="flex items-end gap-2 font-mono font-bold">
          <span className={cn('text-5xl tabular-nums', passed ? 'text-emerald-400' : 'text-muted-foreground/60')}>
            {score}
          </span>
          <span className="text-2xl text-muted-foreground/30 mb-1">/</span>
          <span className="text-2xl text-muted-foreground/40 mb-1">{total}</span>
        </div>

        {/* Per-question dots */}
        <div className="flex gap-2 flex-wrap justify-center">
          {answers.map((correct, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 * i }}
              className={cn(
                'h-9 w-9 rounded-sm border flex items-center justify-center font-mono text-xs font-bold',
                correct
                  ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-400'
                  : 'border-destructive/30 bg-destructive/10 text-destructive',
              )}
              aria-label={`Q${i + 1}: ${correct ? 'correct' : 'wrong'}`}
            >
              {i + 1}
            </motion.div>
          ))}
        </div>

        {/* Reward preview (only on pass) */}
        {passed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            {badgeLabel && (
              <div className="flex flex-col items-center gap-1.5 rounded-sm border border-primary/20 bg-primary/5 px-5 py-3">
                <span className="text-2xl">{badgeEmoji ?? '🏅'}</span>
                <span className="font-mono text-xs text-primary/80 uppercase tracking-wider">{badgeLabel}</span>
              </div>
            )}
            <div className="flex flex-col items-center gap-1.5 rounded-sm border border-border/30 bg-muted/5 px-5 py-3">
              <span className="font-mono text-2xl font-bold text-primary">+{xp}</span>
              <span className="font-mono text-xs text-muted-foreground/60 uppercase tracking-wider">XP Earned</span>
            </div>
          </motion.div>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 justify-center">
          <Button
            variant="outline"
            onClick={onReview}
            className="font-mono uppercase tracking-widest text-xs rounded-sm border-border/40 gap-2"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Review Answers
          </Button>

          {passed ? (
            <Button
              onClick={onComplete}
              className="font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 gap-2 shadow-[0_0_20px_rgba(0,220,255,0.2)]"
            >
              <Trophy className="h-3.5 w-3.5" />
              Complete Mission
            </Button>
          ) : (
            <Button
              onClick={onRetake}
              className="font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 gap-2"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake Quiz
            </Button>
          )}
        </div>

      </motion.div>
    </CornerCard>
  );
}
