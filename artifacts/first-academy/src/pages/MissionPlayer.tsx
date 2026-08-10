import { Link, useLocation } from 'wouter';
import { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CornerCard } from '@/components/CornerCard';
import { cn } from '@/lib/utils';
import { SectionDivider } from '@/components/SectionDivider';
import { PageTransition } from '@/components/PageTransition';
import { ComponentIdentificationChallenge } from '@/components/challenges/ComponentIdentificationChallenge';
import { PowerYourRobotChallenge } from '@/components/challenges/PowerYourRobotChallenge';
import { ConnectAndDriveChallenge } from '@/components/challenges/ConnectAndDriveChallenge';
import { DrivingAcademyChallenge } from '@/components/challenges/DrivingAcademyChallenge';
import { ProgrammingAcademyChallenge } from '@/components/challenges/ProgrammingAcademyChallenge';
import { ThinkLikeAProgrammerChallenge } from '@/components/challenges/ThinkLikeAProgrammerChallenge';
import { CommandsAndSequencesChallenge } from '@/components/challenges/CommandsAndSequencesChallenge';
import { VariablesChallenge }            from '@/components/challenges/VariablesChallenge';
import { DecisionsChallenge }           from '@/components/challenges/DecisionsChallenge';
import { LoopsChallenge }               from '@/components/challenges/LoopsChallenge';
import { JavaBasicsChallenge }          from '@/components/challenges/JavaBasicsChallenge';
import { JavaVariablesChallenge }       from '@/components/challenges/JavaVariablesChallenge';
import { MethodsChallenge }            from '@/components/challenges/MethodsChallenge';
import { ClassesChallenge }            from '@/components/challenges/ClassesChallenge';
import { OpModesChallenge }            from '@/components/challenges/OpModesChallenge';
import { MotorsChallenge }             from '@/components/challenges/MotorsChallenge';
import { ServosChallenge }             from '@/components/challenges/ServosChallenge';
import { GamepadChallenge }            from '@/components/challenges/GamepadChallenge';
import { SensorsChallenge }            from '@/components/challenges/SensorsChallenge';
import { TeleOpChallenge }             from '@/components/challenges/TeleOpChallenge';
import { AutonomousChallenge }         from '@/components/challenges/AutonomousChallenge';
import { ArraysChallenge }            from '@/components/challenges/ArraysChallenge';
import { StateMachinesChallenge }    from '@/components/challenges/StateMachinesChallenge';
import { ImuSensorsChallenge }       from '@/components/challenges/ImuSensorsChallenge';
import { ComputerVisionChallenge }   from '@/components/challenges/ComputerVisionChallenge';
import { PidControlChallenge }              from '@/components/challenges/PidControlChallenge';
import { AutonomousIntegrationChallenge }  from '@/components/challenges/AutonomousIntegrationChallenge';
import { BearingsShaftsChallenge }                   from '@/components/challenges/BearingsShaftsChallenge';
import { TorqueMechanicalAdvantageChallenge }        from '@/components/challenges/TorqueMechanicalAdvantageChallenge';
import { FinalChallengeChallenge }    from '@/components/challenges/FinalChallengeChallenge';
import { MechanicalChassisChallenge }    from '@/components/challenges/MechanicalChassisChallenge';
import { MechanicalFastenersChallenge }  from '@/components/challenges/MechanicalFastenersChallenge';
import { MechanicalDrivetrainChallenge } from '@/components/challenges/MechanicalDrivetrainChallenge';
import { MechanicalGearsChallenge }      from '@/components/challenges/MechanicalGearsChallenge';
import { MechanicalPowerTransmissionChallenge } from '@/components/challenges/MechanicalPowerTransmissionChallenge';
import { MechanicalArmsLiftsChallenge }          from '@/components/challenges/MechanicalArmsLiftsChallenge';
import { MechanicalEndEffectorsChallenge }       from '@/components/challenges/MechanicalEndEffectorsChallenge';
import { MechanicalReliabilityChallenge }        from '@/components/challenges/MechanicalReliabilityChallenge';
import { MechanicalDesignStrategyChallenge }    from '@/components/challenges/MechanicalDesignStrategyChallenge';
import { MechanicalFinalChallengeChallenge }    from '@/components/challenges/MechanicalFinalChallengeChallenge';
import { ElectricalSafetyChallenge }           from '@/components/challenges/ElectricalSafetyChallenge';
import { ControlSystemChallenge }              from '@/components/challenges/ControlSystemChallenge';
import { MotionControlChallenge }              from '@/components/challenges/MotionControlChallenge';
import { SensorAwarenessChallenge }            from '@/components/challenges/SensorAwarenessChallenge';
import { WiringExpertChallenge }               from '@/components/challenges/WiringExpertChallenge';
import { PowerSystemsChallenge }              from '@/components/challenges/PowerSystemsChallenge';
import { ElectricalTroubleshooterChallenge } from '@/components/challenges/ElectricalTroubleshooterChallenge';
import { ElectricalInspectorChallenge }     from '@/components/challenges/ElectricalInspectorChallenge';
import { ElectricalDesignerChallenge }      from '@/components/challenges/ElectricalDesignerChallenge';
import { ElectricalFundamentalsChallenge }   from '@/components/challenges/ElectricalFundamentalsChallenge';
import { MultimeterTestingChallenge }        from '@/components/challenges/MultimeterTestingChallenge';
import { ElectricalFinalChallengeChallenge } from '@/components/challenges/ElectricalFinalChallengeChallenge';
import { TeamRolesChallenge }                from '@/components/challenges/TeamRolesChallenge';
import { RookieFinalChallengeChallenge }    from '@/components/challenges/RookieFinalChallengeChallenge';
import { CadIntroChallenge }               from '@/components/challenges/CadIntroChallenge';
import { CadSketchesChallenge }            from '@/components/challenges/CadSketchesChallenge';
import { CadPartsChallenge }              from '@/components/challenges/CadPartsChallenge';
import { CadAssemblyChallenge }           from '@/components/challenges/CadAssemblyChallenge';
import { CadPartsLibraryChallenge }       from '@/components/challenges/CadPartsLibraryChallenge';
import { CadDfmChallenge }               from '@/components/challenges/CadDfmChallenge';
import { CadMechanismChallenge }         from '@/components/challenges/CadMechanismChallenge';
import { CadIntegrationChallenge }       from '@/components/challenges/CadIntegrationChallenge';
import { CadReviewChallenge }            from '@/components/challenges/CadReviewChallenge';
import { CadFinalChallengeChallenge }    from '@/components/challenges/CadFinalChallengeChallenge';
import { missions } from '@/data/missions';
import {
  Wrench, Radio, Zap, Clock, ChevronLeft, PlayCircle, Circle, CheckCircle2,
} from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.1 } },
};

// ─── Academy back-link helper ─────────────────────────────────────────────────
const ROOKIE_IDS       = new Set(['MSN-001','MSN-002','MSN-003','MSN-004','MSN-044','MSN-045']);
const PROGRAMMING_IDS  = new Set(['MSN-006','MSN-007','MSN-008','MSN-009','MSN-010','MSN-011','MSN-012','MSN-013','MSN-014','MSN-015','MSN-016','MSN-017','MSN-018','MSN-019','MSN-020','MSN-021','MSN-022','MSN-056','MSN-057','MSN-058','MSN-059','MSN-060','MSN-061','MSN-023']);
const MECHANICAL_IDS   = new Set(['MSN-024','MSN-025','MSN-026','MSN-027','MSN-028','MSN-029','MSN-030','MSN-031','MSN-032','MSN-062','MSN-063','MSN-033']);
const ELECTRICAL_IDS   = new Set(['MSN-034','MSN-035','MSN-036','MSN-037','MSN-038','MSN-039','MSN-040','MSN-041','MSN-042','MSN-064','MSN-065','MSN-043']);
const CAD_IDS          = new Set(['MSN-046','MSN-047','MSN-048','MSN-049','MSN-050','MSN-051','MSN-052','MSN-053','MSN-054','MSN-055']);

function getAcademyBack(missionId: string): { path: string; label: string } {
  if (ROOKIE_IDS.has(missionId))      return { path: '/rookie-academy',      label: 'Rookie Academy' };
  if (PROGRAMMING_IDS.has(missionId)) return { path: '/programming-academy', label: 'Programming Academy' };
  if (MECHANICAL_IDS.has(missionId))  return { path: '/mechanical-academy',  label: 'Mechanical Academy' };
  if (ELECTRICAL_IDS.has(missionId))  return { path: '/electrical-academy',  label: 'Electrical Academy' };
  if (CAD_IDS.has(missionId))         return { path: '/cad-academy',         label: 'CAD Academy' };
  return { path: '/mission-control', label: 'Mission Control' };
}

// ─── Shared nav bar used in both the briefing and challenge screens ───────────

function MissionNav({ missionId, label }: { missionId: string; label: string }) {
  const back = getAcademyBack(missionId);
  return (
    <nav
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
      aria-label="Mission navigation"
    >
      <div className="container mx-auto flex h-14 items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-7 w-7 rounded bg-primary flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.3)]">
            <Wrench className="h-3.5 w-3.5 text-primary-foreground" aria-hidden="true" />
          </div>
          <span className="font-mono font-bold text-base tracking-widest uppercase group-hover:text-primary transition-colors">
            First Academy
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href={back.path}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground/60 uppercase tracking-widest hover:text-primary transition-colors group"
          >
            <ChevronLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            {back.label}
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-wider" aria-hidden="true">
            <Radio className="h-3 w-3 text-primary animate-pulse" />
            <span className="text-primary">{label}</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

// ─── Challenge screen (after "Begin Challenge" is clicked) ────────────────────

function ChallengeScreen({ missionId }: { missionId: string }) {
  const mission = missions.find((m) => m.id === missionId) ?? missions[0];

  // Studio missions use a fixed viewport layout (no page scroll; exercises scroll internally).
  // Other challenges use a normal scrollable page.
  const isStudio = missionId === 'MSN-006' || missionId === 'MSN-007' || missionId === 'MSN-008' || missionId === 'MSN-009' || missionId === 'MSN-010' || missionId === 'MSN-011' || missionId === 'MSN-012' || missionId === 'MSN-013' || missionId === 'MSN-014' || missionId === 'MSN-015' || missionId === 'MSN-016' || missionId === 'MSN-017' || missionId === 'MSN-018' || missionId === 'MSN-019' || missionId === 'MSN-020' || missionId === 'MSN-021' || missionId === 'MSN-022' || missionId === 'MSN-056' || missionId === 'MSN-057' || missionId === 'MSN-058' || missionId === 'MSN-059' || missionId === 'MSN-060' || missionId === 'MSN-061' || missionId === 'MSN-023' || missionId === 'MSN-024' || missionId === 'MSN-025' || missionId === 'MSN-026' || missionId === 'MSN-027' || missionId === 'MSN-028' || missionId === 'MSN-029' || missionId === 'MSN-030' || missionId === 'MSN-031' || missionId === 'MSN-032' || missionId === 'MSN-062' || missionId === 'MSN-063' || missionId === 'MSN-033' || missionId === 'MSN-034' || missionId === 'MSN-035' || missionId === 'MSN-036' || missionId === 'MSN-037' || missionId === 'MSN-038' || missionId === 'MSN-039' || missionId === 'MSN-040' || missionId === 'MSN-041' || missionId === 'MSN-042' || missionId === 'MSN-064' || missionId === 'MSN-065' || missionId === 'MSN-043' || missionId === 'MSN-044' || missionId === 'MSN-045' || missionId === 'MSN-046' || missionId === 'MSN-047' || missionId === 'MSN-048' || missionId === 'MSN-049' || missionId === 'MSN-050' || missionId === 'MSN-051' || missionId === 'MSN-052' || missionId === 'MSN-053' || missionId === 'MSN-054' || missionId === 'MSN-055';

  const challengeContent =
    missionId === 'MSN-002' ? <PowerYourRobotChallenge />
    : missionId === 'MSN-003' ? <ConnectAndDriveChallenge />
    : missionId === 'MSN-004' ? <DrivingAcademyChallenge />
    : missionId === 'MSN-006' ? <ProgrammingAcademyChallenge />
    : missionId === 'MSN-007' ? <ThinkLikeAProgrammerChallenge />
    : missionId === 'MSN-008' ? <CommandsAndSequencesChallenge />
    : missionId === 'MSN-009' ? <VariablesChallenge />
    : missionId === 'MSN-010' ? <DecisionsChallenge />
    : missionId === 'MSN-011' ? <LoopsChallenge />
    : missionId === 'MSN-012' ? <JavaBasicsChallenge />
    : missionId === 'MSN-013' ? <JavaVariablesChallenge />
    : missionId === 'MSN-014' ? <MethodsChallenge />
    : missionId === 'MSN-015' ? <ClassesChallenge />
    : missionId === 'MSN-016' ? <OpModesChallenge />
    : missionId === 'MSN-017' ? <MotorsChallenge />
    : missionId === 'MSN-018' ? <ServosChallenge />
    : missionId === 'MSN-019' ? <GamepadChallenge />
    : missionId === 'MSN-020' ? <SensorsChallenge />
    : missionId === 'MSN-021' ? <TeleOpChallenge />
    : missionId === 'MSN-022' ? <AutonomousChallenge />
    : missionId === 'MSN-056' ? <ArraysChallenge />
    : missionId === 'MSN-057' ? <StateMachinesChallenge />
    : missionId === 'MSN-058' ? <ImuSensorsChallenge />
    : missionId === 'MSN-059' ? <ComputerVisionChallenge />
    : missionId === 'MSN-060' ? <PidControlChallenge />
    : missionId === 'MSN-061' ? <AutonomousIntegrationChallenge />
    : missionId === 'MSN-023' ? <FinalChallengeChallenge />
    : missionId === 'MSN-024' ? <MechanicalChassisChallenge />
    : missionId === 'MSN-025' ? <MechanicalFastenersChallenge />
    : missionId === 'MSN-026' ? <MechanicalDrivetrainChallenge />
    : missionId === 'MSN-027' ? <MechanicalGearsChallenge />
    : missionId === 'MSN-028' ? <MechanicalPowerTransmissionChallenge />
    : missionId === 'MSN-029' ? <MechanicalArmsLiftsChallenge />
    : missionId === 'MSN-030' ? <MechanicalEndEffectorsChallenge />
    : missionId === 'MSN-031' ? <MechanicalReliabilityChallenge />
    : missionId === 'MSN-032' ? <MechanicalDesignStrategyChallenge />
    : missionId === 'MSN-062' ? <BearingsShaftsChallenge />
    : missionId === 'MSN-063' ? <TorqueMechanicalAdvantageChallenge />
    : missionId === 'MSN-033' ? <MechanicalFinalChallengeChallenge />
    : missionId === 'MSN-034' ? <ElectricalSafetyChallenge />
    : missionId === 'MSN-035' ? <ControlSystemChallenge />
    : missionId === 'MSN-036' ? <MotionControlChallenge />
    : missionId === 'MSN-037' ? <SensorAwarenessChallenge />
    : missionId === 'MSN-038' ? <WiringExpertChallenge />
    : missionId === 'MSN-039' ? <PowerSystemsChallenge />
    : missionId === 'MSN-040' ? <ElectricalTroubleshooterChallenge />
  : missionId === 'MSN-041' ? <ElectricalInspectorChallenge />
  : missionId === 'MSN-042' ? <ElectricalDesignerChallenge />
  : missionId === 'MSN-064' ? <ElectricalFundamentalsChallenge />
  : missionId === 'MSN-065' ? <MultimeterTestingChallenge />
  : missionId === 'MSN-043' ? <ElectricalFinalChallengeChallenge />
  : missionId === 'MSN-044' ? <TeamRolesChallenge />
  : missionId === 'MSN-045' ? <RookieFinalChallengeChallenge />
  : missionId === 'MSN-046' ? <CadIntroChallenge />
  : missionId === 'MSN-047' ? <CadSketchesChallenge />
  : missionId === 'MSN-048' ? <CadPartsChallenge />
  : missionId === 'MSN-049' ? <CadAssemblyChallenge />
  : missionId === 'MSN-050' ? <CadPartsLibraryChallenge />
  : missionId === 'MSN-051' ? <CadDfmChallenge />
  : missionId === 'MSN-052' ? <CadMechanismChallenge />
  : missionId === 'MSN-053' ? <CadIntegrationChallenge />
  : missionId === 'MSN-054' ? <CadReviewChallenge />
  : missionId === 'MSN-055' ? <CadFinalChallengeChallenge />
    : <ComponentIdentificationChallenge />;

  return (
    <div
      className={cn(
        'bg-background text-foreground selection:bg-primary/30 selection:text-primary',
        isStudio ? 'h-dvh flex flex-col' : 'min-h-screen',
      )}
    >
      <MissionNav missionId={mission.id} label={mission.id} />

      {isStudio ? (
        /* Fixed-height shell: content fills remaining space, exercises scroll internally */
        <main className="flex-1 min-h-0 overflow-hidden flex flex-col">
          <div className="mx-auto px-4 sm:px-6 py-5 max-w-5xl w-full h-full flex flex-col">
            {/* flex-1 + min-h-0 so h-full inside challenge fills computed height */}
            <div className="flex-1 min-h-0">
              {challengeContent}
            </div>
          </div>
        </main>
      ) : (
        /* Standard scrollable page for non-studio challenges */
        <main className="container mx-auto px-4 sm:px-6 py-5 max-w-5xl">
          {challengeContent}
        </main>
      )}
    </div>
  );
}

// ─── Briefing page ────────────────────────────────────────────────────────────

export default function MissionPlayer() {
  const [, navigate] = useLocation();

  // Read mission ID from URL query param (?id=MSN-002)
  const missionId = new URLSearchParams(window.location.search).get('id') ?? 'MSN-001';
  const mission   = missions.find((m) => m.id === missionId) ?? missions[0];

  const [challengeStarted, setChallengeStarted] = useState(false);

  const completedCount  = 0; // Objectives shown as uncompleted on the briefing screen
  const progressPercent = Math.round((completedCount / mission.objectives.length) * 100);

  if (challengeStarted) {
    return <ChallengeScreen missionId={missionId} />;
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">

        {/* Navbar */}
        <nav
          className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
          aria-label="Mission Player navigation"
        >
          <div className="container mx-auto flex h-16 items-center justify-between px-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-8 w-8 rounded bg-primary flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.3)]">
                <Wrench className="h-4 w-4 text-primary-foreground" aria-hidden="true" />
              </div>
              <span className="font-mono font-bold text-lg tracking-widest uppercase group-hover:text-primary transition-colors">
                First Academy
              </span>
            </Link>
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-wider" aria-hidden="true">
              <Radio className="h-3 w-3 text-primary animate-pulse" />
              <span className="text-primary">Mission Player</span>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-4 sm:px-6 py-12 md:py-16 max-w-4xl">
          <motion.div initial="hidden" animate="show" variants={staggerContainer} className="flex flex-col gap-8">

            {/* Back link */}
            <motion.div variants={fadeUp}>
              <Link
                href={getAcademyBack(missionId).path}
                className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-widest hover:text-primary transition-colors group"
              >
                <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                Back to {getAcademyBack(missionId).label}
              </Link>
            </motion.div>

            {/* Page divider */}
            <motion.div variants={fadeUp}>
              <SectionDivider label="Mission Player" />
            </motion.div>

            {/* Mission briefing card */}
            <motion.div variants={fadeUp}>
              <CornerCard>
                <div className="absolute top-4 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden="true">
                  {mission.id}
                </div>
                <div className="p-6 md:p-8 relative z-10">
                  <div className="flex flex-wrap gap-2 mb-5">
                    <span className="inline-flex items-center rounded-sm border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[10px] text-primary uppercase tracking-widest">
                      {mission.category}
                    </span>
                    <span className="inline-flex items-center rounded-sm border border-border/50 bg-border/20 px-2.5 py-1 font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                      {mission.difficulty}
                    </span>
                  </div>
                  <h1 className="font-mono text-2xl md:text-4xl font-bold uppercase tracking-wider mb-4">
                    {mission.title}
                  </h1>
                  <p className="text-muted-foreground leading-relaxed mb-6 max-w-2xl">
                    {mission.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span className="font-mono text-sm text-primary font-medium">{mission.xp} XP</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground/60" aria-hidden="true" />
                      <span className="font-mono text-sm text-muted-foreground/60">{mission.estimatedTime}</span>
                    </div>
                  </div>
                </div>
              </CornerCard>
            </motion.div>

            {/* Objectives */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">Objectives</span>
                <span className="h-px flex-1 bg-border/40" />
                <span className="font-mono text-xs text-muted-foreground/50 uppercase tracking-wider">
                  {completedCount} of {mission.objectives.length} completed
                </span>
              </div>

              <CornerCard>
                <div className="p-6 md:p-8 flex flex-col gap-6 relative z-10">
                  {/* Progress bars */}
                  <div>
                    <div className="flex justify-between font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                      <span>Progress</span>
                      <span className="text-primary">{progressPercent}%</span>
                    </div>
                    <div
                      className="flex gap-1.5"
                      role="progressbar"
                      aria-valuenow={progressPercent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Mission progress: ${progressPercent}%`}
                    >
                      {mission.objectives.map((_, i) => (
                        <motion.div
                          key={i}
                          className={`h-2 flex-1 rounded-[2px] ${i < completedCount
                            ? 'bg-primary shadow-[0_0_6px_rgba(0,255,255,0.5)]'
                            : 'bg-primary/10 border border-primary/20'}`}
                          initial={{ opacity: 0, scaleY: 0 }}
                          animate={{ opacity: 1, scaleY: 1 }}
                          transition={{ delay: 0.4 + i * 0.06, duration: 0.3 }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Objective list */}
                  <ul className="flex flex-col gap-3" aria-label="Mission objectives">
                    {mission.objectives.map((obj, i) => {
                      const done = i < completedCount;
                      return (
                        <motion.li
                          key={obj.id}
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + i * 0.07, type: 'spring', stiffness: 120 }}
                        >
                          {done
                            ? <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                            : <Circle       className="h-4 w-4 text-muted-foreground/30 mt-0.5 shrink-0" aria-hidden="true" />}
                          <span className={`font-mono text-sm leading-relaxed ${done ? 'text-muted-foreground/50 line-through' : 'text-muted-foreground'}`}>
                            {obj.label}
                          </span>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>
              </CornerCard>
            </motion.div>

            {/* Action buttons */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="h-14 flex-1 sm:flex-none sm:px-10 font-mono uppercase tracking-widest text-sm rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_28px_rgba(0,255,255,0.4)] transition-all duration-300 group"
                onClick={() => setChallengeStarted(true)}
              >
                <PlayCircle className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" aria-hidden="true" />
                Begin Challenge
              </Button>
              <Button
                size="lg" variant="outline"
                className="h-14 flex-1 sm:flex-none sm:px-8 font-mono uppercase tracking-widest text-sm rounded-sm border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all duration-300 group"
                onClick={() => navigate(getAcademyBack(missionId).path)}
              >
                <ChevronLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                Back to {getAcademyBack(missionId).label}
              </Button>
            </motion.div>

            {/* System status */}
            <motion.div
              variants={fadeUp}
              className="flex items-center justify-center gap-3 font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest pt-2"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              <span>All Systems Nominal</span>
              <span>—</span>
              <span>FTC Season Active</span>
            </motion.div>

          </motion.div>
        </main>
        {/* Footer */}
        <footer className="border-t border-border/40 bg-[#070b14] py-8 mt-8">
          <div className="container mx-auto px-6 flex flex-col items-center gap-2 text-center">
            <span className="font-mono font-bold text-sm tracking-widest uppercase text-foreground/90">First Academy</span>
            <p className="font-mono text-xs text-muted-foreground/70 tracking-wide">Interactive FTC Learning Platform</p>
            <p className="font-mono text-xs text-muted-foreground/50 tracking-wide">Created by Karthik Arumugam</p>
            <nav className="flex items-center gap-3 font-mono text-xs text-muted-foreground tracking-widest pt-1" aria-label="Footer navigation">
              <Link href="/contact"   className="hover:text-primary transition-colors">Contact</Link>
              <span className="text-muted-foreground/30" aria-hidden>|</span>
              <Link href="/feedback"  className="hover:text-primary transition-colors">Feedback</Link>
              <span className="text-muted-foreground/30" aria-hidden>|</span>
              <Link href="/resources" className="hover:text-primary transition-colors">Resources</Link>
            </nav>
          </div>
        </footer>

      </div>
    </PageTransition>
  );
}
