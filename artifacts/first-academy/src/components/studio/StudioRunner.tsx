// ─── StudioRunner ─────────────────────────────────────────────────────────────
// Main orchestrator for a Programming Studio lesson.
//
// Usage (in a challenge file):
//   import { StudioRunner } from '@/components/studio';
//   import { MY_LESSON }    from '@/data/studioLesson1';
//
//   export function MyChallenge() {
//     return <StudioRunner lesson={MY_LESSON} />;
//   }
//
// StudioRunner handles the full lesson lifecycle:
//   exercises → quiz → results → review → complete
// Progress is persisted to localStorage so students can resume mid-lesson.

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CornerCard }        from '@/components/CornerCard';
import { useProgress }       from '@/hooks/useProgress';
import { useStudioProgress } from './useStudioProgress';
import { ExerciseRunner }    from './ExerciseRunner';
import { QuizModule }        from './QuizModule';
import { ResultsCard }       from './ResultsCard';
import { ReviewPanel }       from './ReviewPanel';
import { CompletionScreen }  from './CompletionScreen';
import { CertificateModal }  from './CertificateModal';
import type { StudioLesson, StudioPhase } from './types';
import { cn } from '@/lib/utils';

// ─── Phase pipeline ───────────────────────────────────────────────────────────
// Shows a three-node pipeline at the top so students always know where they are.

const PIPELINE_NODES = [
  { key: 'exercises' as const, icon: '⌨', label: 'Exercises' },
  { key: 'quiz'      as const, icon: '📋', label: 'Quiz'      },
  { key: 'complete'  as const, icon: '✓',  label: 'Complete'  },
] as const;

type PipelineKey = typeof PIPELINE_NODES[number]['key'];

function pipelineIndex(phase: StudioPhase): number {
  if (phase === 'exercises')                                   return 0;
  if (phase === 'quiz' || phase === 'results' || phase === 'review') return 1;
  return 2;
}

function PhasePipeline({
  phase,
  exIdx,
  totalEx,
}: {
  phase:   StudioPhase;
  exIdx:   number;
  totalEx: number;
}) {
  const activeIdx = pipelineIndex(phase);

  return (
    <div className="flex items-center gap-0 font-mono text-[10px] uppercase tracking-widest">
      {PIPELINE_NODES.map((node, i) => {
        const isActive  = i === activeIdx;
        const isDone    = i < activeIdx;
        const isLast    = i === PIPELINE_NODES.length - 1;

        return (
          <div key={node.key} className="flex items-center">
            {/* Node */}
            <div
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-sm border transition-colors duration-300',
                isActive && 'border-primary/50 bg-primary/10 text-primary',
                isDone   && 'border-emerald-400/30 bg-emerald-400/5 text-emerald-400/70',
                !isActive && !isDone && 'border-border/20 text-muted-foreground/30',
              )}
            >
              <span aria-hidden>{node.icon}</span>
              <span>
                {node.label}
                {node.key === 'exercises' && isActive && (
                  <span className="text-primary/60 ml-1">{exIdx + 1}/{totalEx}</span>
                )}
              </span>
            </div>

            {/* Connector line */}
            {!isLast && (
              <div
                className={cn(
                  'w-6 h-px mx-0',
                  i < activeIdx ? 'bg-emerald-400/30' : 'bg-border/20',
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Intro banner ─────────────────────────────────────────────────────────────

function IntroBanner({ lesson }: { lesson: StudioLesson }) {
  const stats = [
    { icon: '⌨', label: `${lesson.exercises.length} Exercises` },
    { icon: '📋', label: `${lesson.quiz.length}-Q Quiz`         },
    { icon: '⚡', label: `${lesson.xp} XP`                      },
  ];
  if (lesson.badgeLabel) stats.push({ icon: lesson.badgeEmoji ?? '🏅', label: lesson.badgeLabel });

  return (
    <CornerCard size="sm">
      <div className="px-5 py-4 flex flex-wrap items-center gap-5">
        <div className="flex-1 min-w-0">
          <h2 className="font-mono text-lg font-bold uppercase tracking-wide">
            {lesson.title}
          </h2>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
            {lesson.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-0.5 font-mono text-center">
              <span className="text-xl">{s.icon}</span>
              <span className="text-[10px] text-muted-foreground/55 uppercase tracking-wider whitespace-nowrap">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </CornerCard>
  );
}

// ─── StudioRunner ─────────────────────────────────────────────────────────────

interface StudioRunnerProps {
  lesson: StudioLesson;
  /**
   * Optional per-exercise illustration panels, keyed by exercise.id.
   * Passed through to ExerciseRunner unchanged.
   * Only the challenge wrapper for a specific lesson needs to supply this.
   */
  exercisePanels?: Record<string, React.ReactNode>;
}

export function StudioRunner({ lesson, exercisePanels }: StudioRunnerProps) {
  const { completeMission, completedMissions, badges } = useProgress();

  // Persistent lesson state (backed by localStorage)
  const {
    phase, exIdx, passedSet, answers,
    setPhase, setExIdx, addPassed, setAnswers,
  } = useStudioProgress(lesson.missionId);

  // Quiz state (local — cheap to reset; quizKey forces QuestionCard re-mount on retake)
  const [quizKey, setQuizKey] = useState(0);

  // Certificate modal (MSN-023 only)
  const [showCertificate, setShowCertificate] = useState(false);

  // Captured final score at the moment of completion (for certificate / celebration)
  const [capturedScore, setCapturedScore] = useState<number | null>(null);

  // qIndex is always derived: answers.length tells us which question is next
  const qIndex = answers.length;
  const score  = answers.filter(Boolean).length;

  // ── Exercise phase callbacks ──────────────────────────────────────────────
  function handleExercisesComplete() {
    setPhase('quiz');
  }

  // ── Quiz phase callbacks ──────────────────────────────────────────────────
  function handleAnswer(correct: boolean) {
    const next = [...answers, correct];
    setAnswers(next);
    if (next.length >= lesson.quiz.length) {
      setPhase('results');
    }
    // Otherwise StudioRunner stays in 'quiz'; qIndex auto-advances via answers.length
  }

  // ── Results callbacks ─────────────────────────────────────────────────────
  function handleComplete() {
    setCapturedScore(score);
    completeMission(lesson.missionId, lesson.xp);
    setPhase('complete');
  }

  function handleRetake() {
    setAnswers([]);
    setQuizKey((k) => k + 1);
    setPhase('quiz');
  }

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="h-full flex flex-col gap-3">

      {/* Certificate modal — MSN-023, MSN-033, MSN-043, MSN-045, MSN-055 */}
      {showCertificate && (
        <CertificateModal
          finalScore={capturedScore ?? score}
          totalQuestions={lesson.quiz.length}
          totalXP={lesson.xp}
          onClose={() => setShowCertificate(false)}
          academyTitle={
            lesson.missionId === 'MSN-033' ? 'Mechanical Academy' :
            lesson.missionId === 'MSN-043' ? 'Electrical Academy' :
            lesson.missionId === 'MSN-045' ? 'Rookie Academy' :
            lesson.missionId === 'MSN-055' ? 'CAD Academy' :
            undefined
          }
          academyDescription={
            lesson.missionId === 'MSN-033'
              ? 'has successfully completed the First Academy Mechanical track, demonstrating proficiency in FTC robot design, mechanisms, maintenance, and engineering decision-making.'
            : lesson.missionId === 'MSN-043'
              ? 'has successfully completed the First Academy Electrical track, demonstrating proficiency in FTC robot wiring, power systems, sensor integration, and electrical troubleshooting.'
            : lesson.missionId === 'MSN-045'
              ? 'has successfully completed the First Academy Rookie track, demonstrating foundational knowledge of FTC robotics, competition rules, and engineering fundamentals.'
            : lesson.missionId === 'MSN-055'
              ? 'has successfully completed the First Academy CAD track, demonstrating proficiency in engineering design, 3D modeling, mechanism evaluation, robot integration, and manufacturing review.'
            : undefined
          }
        />
      )}

      {/* Phase pipeline (pinned, hidden once complete) */}
      {phase !== 'complete' && (
        <div className="shrink-0">
          <PhasePipeline
            phase={phase}
            exIdx={exIdx}
            totalEx={lesson.exercises.length}
          />
        </div>
      )}

      {/* ── Main content area (fills remaining height) ───────────────────── */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <AnimatePresence mode="wait">

          {phase === 'exercises' && (
            <motion.div
              key="exercises"
              className="h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ExerciseRunner
                exercises={lesson.exercises}
                exIdx={exIdx}
                passedSet={passedSet}
                onExIdxChange={setExIdx}
                onPassed={addPassed}
                onComplete={handleExercisesComplete}
                panelMap={exercisePanels}
              />
            </motion.div>
          )}

          {phase === 'quiz' && (
            <motion.div
              key={`quiz-${quizKey}`}
              className="h-full overflow-y-auto"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <QuizModule
                questions={lesson.quiz}
                passThreshold={lesson.passThreshold}
                qIndex={qIndex}
                quizKey={quizKey}
                onAnswer={handleAnswer}
              />
            </motion.div>
          )}

          {phase === 'results' && (
            <motion.div
              key="results"
              className="h-full overflow-y-auto"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <ResultsCard
                score={score}
                total={lesson.quiz.length}
                passThreshold={lesson.passThreshold}
                answers={answers}
                xp={lesson.xp}
                badgeEmoji={lesson.badgeEmoji}
                badgeLabel={lesson.badgeLabel}
                onReview={() => setPhase('review')}
                onRetake={handleRetake}
                onComplete={handleComplete}
              />
            </motion.div>
          )}

          {phase === 'review' && (
            <motion.div
              key="review"
              className="h-full overflow-y-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ReviewPanel
                questions={lesson.quiz}
                answers={answers}
                onBack={() => setPhase('results')}
              />
            </motion.div>
          )}

          {phase === 'complete' && (
            <motion.div
              key="complete"
              className="h-full overflow-y-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <CompletionScreen
                title={lesson.title}
                xp={lesson.xp}
                badgeEmoji={lesson.badgeEmoji}
                badgeLabel={lesson.badgeLabel}
                completionMessage={lesson.completionMessage}
                celebration={(lesson.missionId === 'MSN-023' || lesson.missionId === 'MSN-033' || lesson.missionId === 'MSN-043' || lesson.missionId === 'MSN-045' || lesson.missionId === 'MSN-055') ? {
                  finalScore:       capturedScore ?? score,
                  totalQuestions:   lesson.quiz.length,
                  lessonsCompleted: completedMissions.length,
                  totalBadges:      badges.length,
                  onViewCertificate: () => setShowCertificate(true),
                } : undefined}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
