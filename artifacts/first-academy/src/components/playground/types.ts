// ─── Programming Playground — shared types ────────────────────────────────────
// All exercise configuration is expressed as plain data (no JSX).
// New programming lessons are built by adding data files, not new simulator code.

// ── Exercise kinds ────────────────────────────────────────────────────────────

export type ExerciseKind =
  | 'read-only'
  | 'drag-blocks'
  | 'fill-blanks'
  | 'editable'
  | 'variable-box'
  | 'predict-value'
  | 'variable-match'
  | 'robot-dashboard'
  | 'if-branch'
  | 'if-simulator'
  | 'java-anatomy'
  | 'mission-sequence'
  | 'code-fix';

// ── Variable widget shared types ───────────────────────────────────────────────

export interface VarUpdate {
  op: 'set' | 'add' | 'cycle';
  /** set/add → scalar value; cycle → not used (use options) */
  value?: string | number;
  /** cycle → array of values to cycle through */
  options?: (string | number)[];
}

export interface VarAction {
  label:       string;
  /** key = variable id, value = how to update it */
  updates:     Record<string, VarUpdate>;
  explanation: string;
}

// ── variable-box config ────────────────────────────────────────────────────────

export interface VariableBoxConfig {
  variables: Array<{ id: string; name: string; value: string | number }>;
  actions:   VarAction[];
}

// ── predict-value config ───────────────────────────────────────────────────────

export interface PredictValueConfig {
  varName:      string;
  steps:        Array<{ code: string; resultValue: number | string }>;
  options:      string[];
  correct:      string;
}

// ── variable-match config ──────────────────────────────────────────────────────

export interface VariableMatchConfig {
  /** Each pair: the variable name and which valueId is correct */
  pairs:  Array<{ varId: string; varName: string; valueId: string }>;
  values: Array<{ id: string; display: string }>;
}

// ── robot-dashboard config ─────────────────────────────────────────────────────

export interface RobotDashboardConfig {
  variables: Array<{ id: string; label: string; value: string | number; unit?: string }>;
  actions:   VarAction[];
}

// ── if-branch config ──────────────────────────────────────────────────────────

export interface IfBranchConfig {
  /** Full Java code to display in the code panel */
  code: string;
  /** Question shown below the code */
  question: string;
  /** MCQ choices shown as buttons */
  options: string[];
  /** Must match one of options exactly */
  correct: string;
  /** 1-based line numbers that form the TRUE branch */
  trueBranchLines: number[];
  /** 1-based line numbers that form the FALSE branch */
  falseBranchLines: number[];
}

// ── if-simulator config ────────────────────────────────────────────────────────

export interface IfSimulatorSensor {
  id:    string;
  label: string;
  /** Initial value */
  value: number | string;
  // Range sensor
  min?:  number;
  max?:  number;
  step?: number;
  unit?: string;
  /** Cycle sensor: list of values to step through */
  options?: (string | number)[];
}

export interface IfSimulatorRule {
  id:          string;
  label:       string;
  sensorId:    string;
  /** Human-readable condition shown in the card, e.g. "battery < 12" */
  condition:   string;
  operator:    '<' | '>' | '<=' | '>=' | '==' | '!=';
  threshold:   number | string;
  trueAction:  string;
  falseAction: string;
}

export interface IfSimulatorConfig {
  sensors: IfSimulatorSensor[];
  rules:   IfSimulatorRule[];
}

// ── mission-sequence config ───────────────────────────────────────────────────

export interface MissionSequenceStep {
  id:             string;
  /** Text printed to the console on success, e.g. "> Driving Forward..." */
  consoleMessage: string;
  /** Prompt shown to the student */
  question:       string;
  /** Command choices shown as buttons */
  choices:        string[];
  /** Must match one of choices exactly */
  correct:        string;
  /** Shown when the student picks a wrong answer */
  explanation:    string;
}

export interface MissionSequenceConfig {
  /** First line printed when the exercise begins */
  introMessage:   string;
  steps:          MissionSequenceStep[];
  /** Final line printed after all steps succeed */
  successMessage: string;
}

// ── java-anatomy config ───────────────────────────────────────────────────────

export interface JavaAnatomyPart {
  id:          string;
  /** Token text displayed on the button */
  code:        string;
  /** Tailwind text-color class, e.g. 'text-sky-400' */
  colorClass:  string;
  /** Short label shown below the token */
  label:       string;
  /** Full explanation shown when the student clicks this part */
  explanation: string;
}

export interface JavaAnatomyConfig {
  /** The complete statement shown above the interactive parts */
  fullStatement: string;
  parts: JavaAnatomyPart[];
}

// ── code-fix config ───────────────────────────────────────────────────────────

export interface CodeFixRound {
  id:           string;
  /** Short description of what this snippet tests */
  title:        string;
  /** Multi-line Java code shown in the editor */
  code:         string;
  /** 0-based index of the line containing the bug */
  bugLineIndex: number;
  /** All replacement options shown (one is the correct fix) */
  fixOptions:   string[];
  /** Must match one of fixOptions exactly */
  correctFix:   string;
  /** Explanation shown after the student picks the correct fix */
  explanation:  string;
}

export interface CodeFixConfig {
  rounds: CodeFixRound[];
}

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

  // ── variable-box ────────────────────────────────────────────────────────────
  variableBox?: VariableBoxConfig;

  // ── predict-value ───────────────────────────────────────────────────────────
  predictValue?: PredictValueConfig;

  // ── variable-match ──────────────────────────────────────────────────────────
  variableMatch?: VariableMatchConfig;

  // ── robot-dashboard ─────────────────────────────────────────────────────────
  robotDashboard?: RobotDashboardConfig;

  // ── if-branch ────────────────────────────────────────────────────────────────
  ifBranch?: IfBranchConfig;

  // ── if-simulator ────────────────────────────────────────────────────────────
  ifSimulator?: IfSimulatorConfig;

  // ── java-anatomy ───────────────────────────────────────────────────────────
  javaAnatomy?: JavaAnatomyConfig;

  // ── mission-sequence ────────────────────────────────────────────────────────
  missionSequence?: MissionSequenceConfig;

  // ── code-fix ────────────────────────────────────────────────────────────────
  codeFix?: CodeFixConfig;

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
