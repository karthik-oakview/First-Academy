// ─── Programming Playground — shared types ────────────────────────────────────
// All exercise configuration is expressed as plain data (no JSX).
// New programming lessons are built by adding data files, not new simulator code.

// ── Exercise kinds ────────────────────────────────────────────────────────────

export type ExerciseKind = 'read-only' | 'drag-blocks' | 'fill-blanks' | 'editable';

// ── Code blocks (drag-and-drop) ───────────────────────────────────────────────

export interface CodeBlock {
  id: string;
  /** Short human-readable label shown below the code */
  label: string;
  /** Actual Java code displayed on the block face */
  code: string;
}

// ── Fill-blanks ───────────────────────────────────────────────────────────────

export interface BlankDef {
  options: string[];
  correct: string;
}

// ── Robot preview animation ───────────────────────────────────────────────────

export type RobotMoveKind =
  | 'idle'
  | 'forward'
  | 'backward'
  | 'turn-left'
  | 'turn-right'
  | 'strafe-left'
  | 'strafe-right';

export interface RobotMove {
  kind: RobotMoveKind;
  /** Duration in milliseconds */
  duration: number;
}

// ── Exercise ──────────────────────────────────────────────────────────────────

export interface Exercise {
  id: string;
  title: string;
  /** Plain text description / instruction shown above the exercise */
  description: string;
  kind: ExerciseKind;

  // ── read-only + editable ────────────────────────────────────────
  /** Java source shown in the code panel */
  code?: string;
  /** 1-based line numbers to visually highlight */
  highlightLines?: number[];

  // ── drag-blocks ─────────────────────────────────────────────────
  /** All blocks shown in the tray (solution blocks + decoys) */
  blocks?: CodeBlock[];
  /** Correct block IDs in order */
  solution?: string[];

  // ── fill-blanks ─────────────────────────────────────────────────
  /** Java code template — use %%BLANK_id%% as placeholder markers */
  codeTemplate?: string;
  /** Map from blank id → options & correct answer */
  blanks?: Record<string, BlankDef>;

  // ── editable ────────────────────────────────────────────────────
  /** 1-based line numbers the user may edit */
  editableLines?: number[];
  /** JS regex string; the reconstructed code must match to pass */
  validatePattern?: string;

  // ── robot animation ─────────────────────────────────────────────
  /** Sequence played when the Run button is pressed */
  robotBehavior?: RobotMove[];

  // ── assistance ──────────────────────────────────────────────────
  hint?: string;
  /** Short explanation shown after the exercise is passed */
  explanation?: string;
}

// ── Lesson ────────────────────────────────────────────────────────────────────

export interface PlaygroundLesson {
  id: string;
  title: string;
  subtitle: string;
  exercises: Exercise[];
}

// ── Quiz ──────────────────────────────────────────────────────────────────────

export interface QuizQuestion {
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}
