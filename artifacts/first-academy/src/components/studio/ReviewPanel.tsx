// ─── ReviewPanel ─────────────────────────────────────────────────────────────
// Detailed per-question review: shows what the student chose, the correct
// answer, and the explanation for every question.

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CornerCard } from '@/components/CornerCard';
import { CheckCircle2, XCircle, ArrowLeft } from 'lucide-react';
import type { QuizQuestion } from '@/components/playground/types';

export interface ReviewPanelProps {
  questions: QuizQuestion[];
  answers:   boolean[];
  onBack:    () => void;
}

export function ReviewPanel({ questions, answers, onBack }: ReviewPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-5"
    >
      {/* Back button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={onBack}
        className="self-start font-mono text-xs uppercase tracking-widest rounded-sm text-muted-foreground/60 hover:text-primary gap-2 px-0"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Results
      </Button>

      {/* One card per question */}
      {questions.map((q, qi) => {
        const correct = answers[qi];
        return (
          <motion.div
            key={qi}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: qi * 0.06 }}
          >
            <CornerCard size="sm" accent={correct ? 'primary' : 'muted'}>
              <div className="p-4 flex flex-col gap-3">

                {/* Question */}
                <div className="flex items-start gap-3">
                  {correct
                    ? <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    : <XCircle      className="h-4 w-4 text-destructive    mt-0.5 shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest">
                      Q{qi + 1}
                    </span>
                    <p className="font-mono text-sm leading-snug mt-0.5">{q.question}</p>
                  </div>
                </div>

                {/* Correct answer + explanation */}
                <div className="pl-7 flex flex-col gap-1.5">
                  <p className="font-mono text-xs text-emerald-400/90">
                    ✓ {q.choices[q.correctIndex]}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground/60 leading-relaxed">
                    {q.explanation}
                  </p>
                </div>

              </div>
            </CornerCard>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
