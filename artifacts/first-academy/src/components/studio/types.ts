// ─── Programming Studio — shared types ───────────────────────────────────────
//
// The Studio is the reusable multi-phase programming-lesson environment.
// A StudioLesson is a fully self-contained config object:
//   exercises + quiz + mission metadata + badge/XP info
//
// To create a new programming lesson:
//   1. Create src/data/studioLesson<N>.ts exporting a StudioLesson.
//   2. Create src/components/challenges/<Name>Challenge.tsx that renders
//      <StudioRunner lesson={YOUR_LESSON} />.
//   3. Add the mission to missions.ts, ProgressContext.tsx, MissionPlayer.tsx.
//   No new framework code required.

// ── Re-export playground primitives so lesson authors import from one place ───

export type {
  Exercise,
  ExerciseKind,
  CodeBlock,
  BlankDef,
  RobotMove,
  RobotMoveKind,
  QuizQuestion,
} from '@/components/playground/types';

// ── Phase state machine ───────────────────────────────────────────────────────

/** The five phases every Studio lesson flows through, in order. */
export type StudioPhase =
  | 'exercises'  // Student works through the interactive exercise sequence
  | 'quiz'       // Mission Check — multiple-choice questions
  | 'results'    // Score screen with pass/fail actions
  | 'review'     // Detailed per-question review with explanations
  | 'complete';  // Mission complete celebration

// ── Lesson config ─────────────────────────────────────────────────────────────

/**
 * Complete configuration for a Programming Studio lesson.
 * One StudioLesson → one mission → one <StudioRunner /> render.
 */
export interface StudioLesson {
  /** Mission ID as registered in missions.ts (e.g. 'MSN-007') */
  missionId: string;

  /** Short display title shown inside the challenge UI, e.g. 'Variables & Types' */
  title: string;

  /** One-line topic subtitle shown under the title */
  subtitle: string;

  /** XP awarded when the mission is completed */
  xp: number;

  /** Badge key from BADGE_CATALOG in ProgressContext (optional) */
  badge?: string;

  /** Emoji shown on the badge tile in the completion screen, e.g. '💻' */
  badgeEmoji?: string;

  /** Text label shown on the badge tile in the completion screen, e.g. 'Code Cadet' */
  badgeLabel?: string;

  /**
   * Minimum number of correct quiz answers required to pass.
   * Must be ≤ quiz.length.
   */
  passThreshold: number;

  /** Ordered sequence of interactive coding exercises */
  exercises: import('@/components/playground/types').Exercise[];

  /** Mission Check quiz questions (typically 5) */
  quiz: import('@/components/playground/types').QuizQuestion[];

  /** Optional flavour text shown on the mission-complete screen */
  completionMessage?: string;
}

// ── Saved progress (localStorage) ────────────────────────────────────────────

/**
 * Shape persisted under localStorage key `fa_studio_<missionId>`.
 * Allows students to resume a partially-completed lesson.
 */
export interface StudioSavedProgress {
  phase: StudioPhase;
  /** Index of the current exercise (0-based) */
  exIdx: number;
  /** Serialisable form of Set<number> — which exercise indices have been passed */
  passedSet: number[];
  /** Per-question quiz results (only populated once quiz has been started) */
  answers: boolean[];
  /** Unix ms timestamp for detecting stale saves */
  savedAt: number;
}
