// ─── Quiz shuffle utility ──────────────────────────────────────────────────────
// Fisher-Yates shuffle applied per question.
// Generic so it works with both the shared QuizQuestion type (playground/types)
// and the structurally identical local types defined in bespoke challenge files.

interface ShuffleableQuestion {
  choices:      string[];
  correctIndex: number;
}

/** In-place-free Fisher-Yates shuffle — returns a new array. */
function fisherYates<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Returns a new question object whose choices are shuffled into a random order.
 * `correctIndex` is updated to point to the new position of the correct answer.
 * The original question object is never mutated.
 */
export function shuffleQuestion<T extends ShuffleableQuestion>(q: T): T {
  const correctText   = q.choices[q.correctIndex];
  const shuffledChoices = fisherYates(q.choices);
  return {
    ...q,
    choices:      shuffledChoices,
    correctIndex: shuffledChoices.indexOf(correctText),
  };
}

/**
 * Shuffles each question independently.
 * Returns a new array; original questions are not mutated.
 */
export function shuffleQuestions<T extends ShuffleableQuestion>(questions: T[]): T[] {
  return questions.map(shuffleQuestion);
}
