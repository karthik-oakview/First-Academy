import { useMemo, useState } from 'react';
import { Link } from 'wouter';
import { ChevronLeft, Terminal, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CornerCard } from '@/components/CornerCard';
import { PageTransition } from '@/components/PageTransition';
import { ProgrammingPracticeEngine } from '@/components/ProgrammingPracticeEngine';
import {
  PRACTICE_CATEGORIES,
  PROGRAMMING_PRACTICE_EXERCISES,
  type PracticeCategory,
  type PracticeDifficulty,
} from '@/data/programmingPractice';

const STORAGE_KEY = 'fa_programming_practice_completed';
type CategoryFilter = 'All Exercises' | PracticeCategory;
type DifficultyFilter = 'All Difficulties' | PracticeDifficulty;

function loadCompleted() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return new Set<string>(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set<string>();
  }
}

export default function ProgrammingPractice() {
  const [completedIds, setCompletedIds] = useState<Set<string>>(loadCompleted);
  const [category, setCategory] = useState<CategoryFilter>('All Exercises');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('All Difficulties');
  const [sessionStarted, setSessionStarted] = useState(false);

  const filteredExercises = useMemo(() => PROGRAMMING_PRACTICE_EXERCISES.filter((exercise) =>
    (category === 'All Exercises' || exercise.category === category)
    && (difficulty === 'All Difficulties' || exercise.difficulty === difficulty)
  ), [category, difficulty]);

  function completeExercise(exerciseId: string) {
    setCompletedIds((current) => {
      const next = new Set(current).add(exerciseId);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // Progress remains available for the current session if storage is unavailable.
      }
      return next;
    });
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
          <div className="container mx-auto flex h-16 items-center justify-between px-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-8 w-8 rounded bg-primary flex items-center justify-center">
                <Wrench className="h-4 w-4 text-primary-foreground" aria-hidden />
              </div>
              <span className="font-mono font-bold text-lg tracking-widest uppercase group-hover:text-primary transition-colors">First Academy</span>
            </Link>
            <span className="font-mono text-xs text-primary uppercase tracking-wider">Programming Practice</span>
          </div>
        </nav>

        <main className="container mx-auto max-w-3xl px-4 sm:px-6 py-12 md:py-16">
          <Link href="/programming-academy" className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-widest hover:text-primary transition-colors mb-8">
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden /> Back to Programming Academy
          </Link>

          <CornerCard className="mb-6">
            <div className="p-6 md:p-8">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <span className="inline-flex rounded-sm border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[10px] text-primary uppercase tracking-widest mb-3">
                    Optional Practice
                  </span>
                  <h1 className="font-mono text-2xl md:text-3xl font-bold uppercase tracking-wider mb-3">Programming Practice</h1>
                  <p className="text-muted-foreground leading-relaxed max-w-xl">
                    Practice Java and FTC programming by solving short interactive challenges.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-primary" aria-hidden />
                  <span className="font-mono text-sm text-muted-foreground">
                    {completedIds.size} / {PROGRAMMING_PRACTICE_EXERCISES.length} exercises completed
                  </span>
                </div>
              </div>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-muted/30">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${(completedIds.size / PROGRAMMING_PRACTICE_EXERCISES.length) * 100}%` }}
                />
              </div>
            </div>
          </CornerCard>

          {!sessionStarted ? (
            <CornerCard>
              <div className="p-5 md:p-7">
                <h2 className="font-mono text-base font-bold uppercase tracking-wider mb-4">Choose Your Practice</h2>
                <label className="block font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-2" htmlFor="practice-category">
                  Category
                </label>
                <select
                  id="practice-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value as CategoryFilter)}
                  className="h-11 w-full rounded-sm border border-border/50 bg-background px-3 font-mono text-sm text-foreground mb-4"
                >
                  <option>All Exercises</option>
                  {PRACTICE_CATEGORIES.map((item) => <option key={item}>{item}</option>)}
                </select>

                <label className="block font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-2" htmlFor="practice-difficulty">
                  Difficulty
                </label>
                <select
                  id="practice-difficulty"
                  value={difficulty}
                  onChange={(event) => setDifficulty(event.target.value as DifficultyFilter)}
                  className="h-11 w-full rounded-sm border border-border/50 bg-background px-3 font-mono text-sm text-foreground mb-5"
                >
                  <option>All Difficulties</option>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>

                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <span className="font-mono text-xs text-muted-foreground">{filteredExercises.length} exercises available</span>
                  <Button
                    onClick={() => setSessionStarted(true)}
                    disabled={filteredExercises.length === 0}
                    className="font-mono uppercase tracking-widest text-xs"
                  >
                    Start Practice
                  </Button>
                </div>
              </div>
            </CornerCard>
          ) : (
            <ProgrammingPracticeEngine
              exercises={filteredExercises}
              completedIds={completedIds}
              onComplete={completeExercise}
              onChooseAnotherCategory={() => setSessionStarted(false)}
            />
          )}
        </main>
      </div>
    </PageTransition>
  );
}