import { Link, useLocation } from 'wouter';
import { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ComponentIdentificationChallenge } from '@/components/challenges/ComponentIdentificationChallenge';
import { PowerYourRobotChallenge } from '@/components/challenges/PowerYourRobotChallenge';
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

// ─── Mission catalogue ────────────────────────────────────────────────────────

interface MissionBriefing {
  id: string;
  title: string;
  description: string;
  xp: number;
  estimatedTime: string;
  difficulty: string;
  category: string;
  objectives: { id: number; label: string }[];
}

const MISSIONS: Record<string, MissionBriefing> = {
  'MSN-001': {
    id: 'MSN-001',
    title: 'Meet Your FTC Robot',
    description:
      'Get acquainted with the FIRST Tech Challenge robot kit. Identify the Control Hub, motors, servos, and sensors. Understand how each component contributes to the robot system before your team builds its first mechanism.',
    xp: 100,
    estimatedTime: '30 min',
    difficulty: 'Beginner',
    category: 'Rookie Training',
    objectives: [
      { id: 1, label: 'Identify the Control Hub and Expansion Hub' },
      { id: 2, label: 'Locate and name all four drive motors' },
      { id: 3, label: 'Connect a servo and test its range of motion' },
      { id: 4, label: 'Complete the robot component checklist' },
    ],
  },
  'MSN-002': {
    id: 'MSN-002',
    title: 'Power Your Robot',
    description:
      'Learn how to safely power your FTC robot. Master the battery system, read Control Hub LED indicators, and practice the correct startup and shutdown sequences.',
    xp: 100,
    estimatedTime: '30 min',
    difficulty: 'Beginner',
    category: 'Rookie Training',
    objectives: [
      { id: 1, label: 'Understand the robot battery system' },
      { id: 2, label: 'Power on the robot correctly' },
      { id: 3, label: 'Read Control Hub LED status indicators' },
      { id: 4, label: 'Complete the startup sequence challenge' },
    ],
  },
};

// ─── Challenge renderer ───────────────────────────────────────────────────────

function ChallengeScreen({ missionId }: { missionId: string }) {
  const mission = MISSIONS[missionId] ?? MISSIONS['MSN-001'];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-7 w-7 rounded bg-primary flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.3)]">
              <Wrench className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="font-mono font-bold text-base tracking-widest uppercase group-hover:text-primary transition-colors">
              First Academy
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/mission-control"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground/60 uppercase tracking-widest hover:text-primary transition-colors group"
            >
              <ChevronLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
              Mission Control
            </Link>
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-wider">
              <Radio className="h-3 w-3 text-primary animate-pulse" />
              <span className="text-primary">{mission.id}</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-5 max-w-5xl">
        {missionId === 'MSN-002'
          ? <PowerYourRobotChallenge />
          : <ComponentIdentificationChallenge />}
      </main>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MissionPlayer() {
  const [, navigate] = useLocation();

  // Read mission ID from URL query param (?id=MSN-002)
  const missionId = new URLSearchParams(window.location.search).get('id') ?? 'MSN-001';
  const mission   = MISSIONS[missionId] ?? MISSIONS['MSN-001'];

  const [challengeStarted, setChallengeStarted] = useState(false);

  const completedCount  = 0;
  const progressPercent = Math.round((completedCount / mission.objectives.length) * 100);

  if (challengeStarted) {
    return <ChallengeScreen missionId={missionId} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-8 w-8 rounded bg-primary flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.3)]">
              <Wrench className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-mono font-bold text-lg tracking-widest uppercase group-hover:text-primary transition-colors">
              First Academy
            </span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-wider">
            <Radio className="h-3 w-3 text-primary animate-pulse" />
            <span className="text-primary">Mission Player</span>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-12 md:py-16 max-w-4xl">
        <motion.div initial="hidden" animate="show" variants={staggerContainer} className="flex flex-col gap-8">

          {/* Back link */}
          <motion.div variants={fadeUp}>
            <Link
              href="/mission-control"
              className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-widest hover:text-primary transition-colors group"
            >
              <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              Back to Mission Control
            </Link>
          </motion.div>

          {/* Page divider */}
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="h-px flex-1 bg-border/40" />
            <span className="font-mono text-xs text-primary uppercase tracking-[0.3em]">
              &gt;_ Mission Player
            </span>
            <span className="h-px flex-1 bg-border/40" />
          </motion.div>

          {/* Mission header card */}
          <motion.div variants={fadeUp}>
            <Card className="relative overflow-hidden rounded-sm border-border/40 bg-card/40">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/40" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/40" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/40" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/40" />
              <div className="absolute top-4 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider">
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
                    <Zap className="h-4 w-4 text-primary" />
                    <span className="font-mono text-sm text-primary font-medium">{mission.xp} XP</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground/60" />
                    <span className="font-mono text-sm text-muted-foreground/60">{mission.estimatedTime}</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Objectives card */}
          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">Objectives</span>
              <span className="h-px flex-1 bg-border/40" />
              <span className="font-mono text-xs text-muted-foreground/50 uppercase tracking-wider">
                {completedCount} of {mission.objectives.length} completed
              </span>
            </div>
            <Card className="relative overflow-hidden rounded-sm border-border/40 bg-card/40">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/40" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/40" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/40" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/40" />
              <div className="p-6 md:p-8 flex flex-col gap-6 relative z-10">
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                    <span>Progress</span>
                    <span className="text-primary">{progressPercent}%</span>
                  </div>
                  <div className="flex gap-1.5">
                    {mission.objectives.map((_, i) => (
                      <motion.div key={i}
                        className={`h-2 flex-1 rounded-[2px] ${i < completedCount ? 'bg-primary shadow-[0_0_6px_rgba(0,255,255,0.5)]' : 'bg-primary/10 border border-primary/20'}`}
                        initial={{ opacity: 0, scaleY: 0 }}
                        animate={{ opacity: 1, scaleY: 1 }}
                        transition={{ delay: 0.4 + i * 0.06, duration: 0.3 }}
                      />
                    ))}
                  </div>
                </div>
                <ul className="flex flex-col gap-3">
                  {mission.objectives.map((obj, i) => {
                    const done = i < completedCount;
                    return (
                      <motion.li key={obj.id} className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.07, type: 'spring', stiffness: 120 }}
                      >
                        {done
                          ? <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          : <Circle       className="h-4 w-4 text-muted-foreground/30 mt-0.5 shrink-0" />}
                        <span className={`font-mono text-sm leading-relaxed ${done ? 'text-muted-foreground/50 line-through' : 'text-muted-foreground'}`}>
                          {obj.label}
                        </span>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>
            </Card>
          </motion.div>

          {/* Action buttons */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
            <Button size="lg"
              className="h-14 flex-1 sm:flex-none sm:px-10 font-mono uppercase tracking-widest text-sm rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_28px_rgba(0,255,255,0.4)] transition-all duration-300 group"
              onClick={() => setChallengeStarted(true)}
            >
              <PlayCircle className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
              Begin Challenge
            </Button>
            <Button size="lg" variant="outline"
              className="h-14 flex-1 sm:flex-none sm:px-8 font-mono uppercase tracking-widest text-sm rounded-sm border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all duration-300 group"
              onClick={() => navigate('/mission-control')}
            >
              <ChevronLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              Back to Mission Control
            </Button>
          </motion.div>

          {/* System status */}
          <motion.div variants={fadeUp}
            className="flex items-center justify-center gap-3 font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest pt-2"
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
        <div className="container mx-auto px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center border border-primary/30">
              <Wrench className="h-3 w-3 text-primary" />
            </div>
            <span className="font-mono font-bold text-sm tracking-widest uppercase text-foreground/90">
              First Academy
            </span>
          </div>
          <p className="text-xs text-muted-foreground/60 font-mono tracking-widest">
            &copy; {new Date().getFullYear()} ALL SYSTEMS NOMINAL.
          </p>
        </div>
      </footer>
    </div>
  );
}
