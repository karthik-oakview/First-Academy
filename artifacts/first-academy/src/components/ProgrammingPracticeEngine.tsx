import { useMemo, useState } from 'react';
import { CheckCircle, ChevronRight, RotateCcw, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CornerCard } from '@/components/CornerCard';
import type { ProgrammingPracticeExercise } from '@/data/programmingPractice';

interface ProgrammingPracticeEngineProps {
  exercises: ProgrammingPracticeExercise[];
  completedIds: Set<string>;
  onComplete: (exerciseId: string) => void;
  onChooseAnotherCategory: () => void;
}

function normalizeAnswer(value: string) {
  return value.trim().replace(/\s+/g, '').toLowerCase();
}

export function ProgrammingPracticeEngine({
  exercises,
  completedIds,
  onComplete,
  onChooseAnotherCategory,
}: ProgrammingPracticeEngineProps) {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [sessionCorrect, setSessionCorrect] = useState<Set<string>>(new Set());
  const [finished, setFinished] = useState(false);

  const exercise = exercises[index];
  const accuracy = exercises.length === 0 ? 0 : Math.round((sessionCorrect.size / exercises.length) * 100);
  const difficultyClass = exercise?.difficulty === 'Advanced'
    ? 'border-rose-400/30 bg-rose-400/10 text-rose-400'
    : exercise?.difficulty === 'Intermediate'
      ? 'border-amber-400/30 bg-amber-400/10 text-amber-400'
      : 'border-primary/30 bg-primary/10 text-primary';

  const answerIsCorrect = useMemo(() => {
    if (!exercise) return false;
    const normalized = normalizeAnswer(answer);
    return exercise.correctAnswers.some((candidate) => normalizeAnswer(candidate) === normalized);
  }, [answer, exercise]);

  function checkAnswer() {
    if (!answer) return;
    setChecked(true);
    setCorrect(answerIsCorrect);
    if (answerIsCorrect) {
      setSessionCorrect((current) => new Set(current).add(exercise.id));
      onComplete(exercise.id);
    }
  }

  function nextExercise() {
    if (index === exercises.length - 1) {
      setFinished(true);
      return;
    }
    setIndex((current) => current + 1);
    setAnswer('');
    setChecked(false);
    setCorrect(false);
  }

  function practiceAgain() {
    setIndex(0);
    setAnswer('');
    setChecked(false);
    setCorrect(false);
    setSessionCorrect(new Set());
    setFinished(false);
  }

  if (finished) {
    return (
      <CornerCard>
        <div className="p-6 md:p-8 text-center">
          <CheckCircle className="mx-auto h-10 w-10 text-primary mb-4" aria-hidden />
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-2">Session Results</p>
          <h2 className="font-mono text-2xl font-bold uppercase tracking-wider mb-6">Practice Complete</h2>
          <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto mb-7">
            <div className="rounded-sm border border-border/40 bg-muted/20 p-4">
              <p className="font-mono text-2xl font-bold text-foreground">{sessionCorrect.size} / {exercises.length}</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mt-1">Correct</p>
            </div>
            <div className="rounded-sm border border-border/40 bg-muted/20 p-4">
              <p className="font-mono text-2xl font-bold text-foreground">{accuracy}%</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mt-1">Accuracy</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={practiceAgain} className="font-mono uppercase tracking-widest text-xs">
              <RotateCcw className="h-3.5 w-3.5 mr-2" aria-hidden /> Practice Again
            </Button>
            <Button variant="outline" onClick={onChooseAnotherCategory} className="font-mono uppercase tracking-widest text-xs">
              Choose Another Category
            </Button>
          </div>
        </div>
      </CornerCard>
    );
  }

  return (
    <CornerCard>
      <div className="p-5 md:p-7">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-sm border border-primary/30 bg-primary/10 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
              {exercise.type}
            </span>
            <span className={`rounded-sm border px-2 py-1 font-mono text-[10px] uppercase tracking-wider ${difficultyClass}`}>
              {exercise.difficulty}
            </span>
          </div>
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
            {index + 1} / {exercises.length}
          </span>
        </div>

        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">{exercise.category}</p>
        <h2 className="font-mono text-xl md:text-2xl font-bold uppercase tracking-wider mb-3">{exercise.title}</h2>
        <p className="text-foreground/80 leading-relaxed mb-5">{exercise.question}</p>

        {exercise.code && (
          <div className="rounded-sm border border-border/40 bg-[#070b14] p-4 mb-5 overflow-x-auto">
            <pre className="font-mono text-sm leading-6 text-slate-200 whitespace-pre-wrap"><code>{exercise.code}</code></pre>
          </div>
        )}

        {exercise.answerType === 'choice' ? (
          <div className="grid gap-2 mb-5">
            {exercise.choices?.map((choice) => (
              <button
                type="button"
                key={choice}
                onClick={() => {
                  setAnswer(choice);
                  setChecked(false);
                }}
                className={`rounded-sm border px-4 py-3 text-left text-sm transition-colors ${
                  answer === choice
                    ? 'border-primary/60 bg-primary/10 text-primary'
                    : 'border-border/40 bg-muted/10 text-foreground/80 hover:border-primary/40'
                }`}
              >
                {choice}
              </button>
            ))}
          </div>
        ) : (
          <input
            type="text"
            value={answer}
            onChange={(event) => {
              setAnswer(event.target.value);
              setChecked(false);
            }}
            placeholder="Type your answer"
            className="mb-5 h-11 w-full rounded-sm border border-border/50 bg-muted/20 px-4 font-mono text-sm text-foreground outline-none focus:border-primary/60"
          />
        )}

        {checked && (
          <div className={`mb-5 flex items-start gap-3 rounded-sm border p-4 ${
            correct ? 'border-emerald-400/30 bg-emerald-400/5' : 'border-rose-400/30 bg-rose-400/5'
          }`}>
            {correct
              ? <CheckCircle className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden />
              : <XCircle className="h-5 w-5 shrink-0 text-rose-400" aria-hidden />}
            <div>
              <p className={`font-mono text-sm font-bold uppercase tracking-wider ${correct ? 'text-emerald-400' : 'text-rose-400'}`}>
                {correct ? 'Correct' : 'Not quite'}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mt-1">{exercise.explanation}</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {completedIds.has(exercise.id) ? 'Previously completed' : 'New exercise'}
          </span>
          {!checked ? (
            <Button onClick={checkAnswer} disabled={!answer} className="font-mono uppercase tracking-widest text-xs">
              Check Answer
            </Button>
          ) : (
            <Button onClick={nextExercise} className="font-mono uppercase tracking-widest text-xs">
              {index === exercises.length - 1 ? 'View Results' : 'Next Exercise'}
              <ChevronRight className="h-3.5 w-3.5 ml-1.5" aria-hidden />
            </Button>
          )}
        </div>
      </div>
    </CornerCard>
  );
}