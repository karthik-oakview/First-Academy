// ─── Programming Studio — public API ─────────────────────────────────────────
// Lesson authors only need these two imports:
//
//   import { StudioRunner }       from '@/components/studio';
//   import type { StudioLesson }  from '@/components/studio';
//
// Everything else is an internal implementation detail.

export { StudioRunner }      from './StudioRunner';
export type { StudioLesson } from './types';

// Lower-level exports — available if a lesson needs to compose them directly
export { ExerciseRunner }    from './ExerciseRunner';
export { QuizModule }        from './QuizModule';
export { ResultsCard }       from './ResultsCard';
export { ReviewPanel }       from './ReviewPanel';
export { CompletionScreen }  from './CompletionScreen';
export { ExerciseContent }   from './ExerciseContent';

// Type exports for advanced use
export type {
  StudioPhase,
  StudioSavedProgress,
  Exercise,
  ExerciseKind,
  CodeBlock,
  BlankDef,
  RobotMove,
  RobotMoveKind,
  QuizQuestion,
} from './types';
