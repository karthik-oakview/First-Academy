// ─── ExerciseContent ─────────────────────────────────────────────────────────
// Renders the correct interactive component for a given exercise kind.
// Shared between PlaygroundRunner (legacy) and the new Studio.

import { useEffect } from 'react';
import { JavaHighlight }        from '@/components/playground/JavaHighlight';
import { BlockWorkspace }       from '@/components/playground/BlockWorkspace';
import { FillBlanksEditor }     from '@/components/playground/FillBlanksEditor';
import { EditableCodePanel }    from '@/components/playground/EditableCodePanel';
import { VariableBoxWidget }    from '@/components/playground/VariableBoxWidget';
import { PredictValueWidget }   from '@/components/playground/PredictValueWidget';
import { VariableMatchWidget }  from '@/components/playground/VariableMatchWidget';
import { RobotDashboardWidget } from '@/components/playground/RobotDashboardWidget';
import { IfBranchWidget }       from '@/components/playground/IfBranchWidget';
import { IfSimulatorWidget }      from '@/components/playground/IfSimulatorWidget';
import { JavaAnatomyWidget }      from '@/components/playground/JavaAnatomyWidget';
import { MissionSequenceWidget }  from '@/components/playground/MissionSequenceWidget';
import { CodeFixWidget }          from '@/components/playground/CodeFixWidget';
import type { Exercise } from '@/components/playground/types';

interface ExerciseContentProps {
  exercise: Exercise;
  /** Called with true when the student solves the exercise, false when reverted. */
  onPass:   (passed: boolean) => void;
  /** Increment to hard-reset the exercise (shuffles tray, clears blanks, etc.). */
  resetKey: number;
}

export function ExerciseContent({ exercise, onPass, resetKey }: ExerciseContentProps) {
  // read-only exercises auto-pass on mount / exercise change
  useEffect(() => {
    if (exercise.kind === 'read-only') onPass(true);
  }, [exercise.id, exercise.kind, onPass]);

  switch (exercise.kind) {
    case 'read-only':
      return (
        <JavaHighlight
          code={exercise.code ?? '// (no code)'}
          highlightLines={exercise.highlightLines}
          showLineNumbers
        />
      );

    case 'drag-blocks':
      return (
        <BlockWorkspace
          blocks={exercise.blocks ?? []}
          solution={exercise.solution ?? []}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'fill-blanks':
      return (
        <FillBlanksEditor
          codeTemplate={exercise.codeTemplate ?? ''}
          blanks={exercise.blanks ?? {}}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'editable':
      return (
        <EditableCodePanel
          code={exercise.code ?? ''}
          editableLines={exercise.editableLines ?? []}
          validatePattern={exercise.validatePattern ?? '.*'}
          highlightLines={exercise.highlightLines}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'variable-box':
      return (
        <VariableBoxWidget
          {...(exercise.variableBox ?? { variables: [], actions: [] })}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'predict-value':
      return (
        <PredictValueWidget
          {...(exercise.predictValue ?? { varName: 'x', steps: [], options: [], correct: '' })}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'variable-match':
      return (
        <VariableMatchWidget
          {...(exercise.variableMatch ?? { pairs: [], values: [] })}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'robot-dashboard':
      return (
        <RobotDashboardWidget
          {...(exercise.robotDashboard ?? { variables: [], actions: [] })}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'if-branch':
      return (
        <IfBranchWidget
          {...(exercise.ifBranch ?? {
            code: '', question: '', options: [], correct: '',
            trueBranchLines: [], falseBranchLines: [],
          })}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'if-simulator':
      return (
        <IfSimulatorWidget
          {...(exercise.ifSimulator ?? { sensors: [], rules: [] })}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'java-anatomy':
      return (
        <JavaAnatomyWidget
          {...(exercise.javaAnatomy ?? { fullStatement: '', parts: [] })}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'mission-sequence':
      return (
        <MissionSequenceWidget
          {...(exercise.missionSequence ?? { introMessage: '', steps: [], successMessage: '' })}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    case 'code-fix':
      return (
        <CodeFixWidget
          {...(exercise.codeFix ?? { rounds: [] })}
          onPass={onPass}
          resetKey={resetKey}
        />
      );

    default:
      return (
        <p className="font-mono text-sm text-muted-foreground/60 px-4 py-8 text-center">
          Unknown exercise type.
        </p>
      );
  }
}
