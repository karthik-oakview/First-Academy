import { useState } from 'react';
import { Link } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Terminal, Wrench, Zap, Shield, Star, Radio,
  Target, Award, RotateCcw, AlertTriangle,
} from 'lucide-react';
import { MissionCard } from '@/components/MissionCard';
import { missions } from '@/data/missions';
import { useProgress } from '@/context/ProgressContext';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const XP_PER_LEVEL = 500;

export default function MissionControl() {
  const { xp, completedMissions, badges, currentObjective, getMissionStatus, resetProgress } =
    useProgress();

  const [confirmReset, setConfirmReset] = useState(false);

  const level        = 1 + Math.floor(xp / XP_PER_LEVEL);
  const xpIntoLevel  = xp % XP_PER_LEVEL;
  const xpPercent    = Math.round((xpIntoLevel / XP_PER_LEVEL) * 100);
  const totalXP      = xp;

  const student = {
    rank:     level === 1 ? 'Rookie' : 'Engineer',
    level,
    xp:       xpIntoLevel,
    xpToNext: XP_PER_LEVEL,
  };

  function handleReset() {
    resetProgress();
    setConfirmReset(false);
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
            <span className="text-primary">Mission Control</span>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-12 md:py-16 max-w-5xl">
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerContainer}
          className="flex flex-col gap-8"
        >
          {/* Page header */}
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="h-px flex-1 bg-border/40" />
            <span className="font-mono text-xs text-primary uppercase tracking-[0.3em]">
              &gt;_ Mission Control
            </span>
            <span className="h-px flex-1 bg-border/40" />
          </motion.div>

          {/* ── Student Progress section ── */}
          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">
                Student Progress
              </span>
              <span className="h-px flex-1 bg-border/40" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {/* Total XP */}
              <Card className="relative rounded-sm border-border/40 bg-card/40 overflow-hidden group">
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/30" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/30" />
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Zap className="h-3.5 w-3.5 text-primary" />
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                      Total XP
                    </span>
                  </div>
                  <span className="font-mono text-2xl font-bold text-primary tabular-nums">
                    {totalXP}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider">
                    Level {level} · {xpPercent}% to next
                  </span>
                </div>
              </Card>

              {/* Completed Missions */}
              <Card className="relative rounded-sm border-border/40 bg-card/40 overflow-hidden">
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/30" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/30" />
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5 text-primary" />
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                      Missions
                    </span>
                  </div>
                  <span className="font-mono text-2xl font-bold tabular-nums">
                    {completedMissions.length}
                    <span className="text-muted-foreground/40 text-base font-normal">
                      /{missions.length}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider">
                    Completed
                  </span>
                </div>
              </Card>

              {/* Badges */}
              <Card className="relative rounded-sm border-border/40 bg-card/40 overflow-hidden">
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/30" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/30" />
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Award className="h-3.5 w-3.5 text-amber-400" />
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                      Badges
                    </span>
                  </div>
                  {badges.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {badges.map((b) => (
                        <span
                          key={b.id}
                          title={b.label}
                          className="inline-flex items-center gap-1 rounded-sm border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-400 uppercase tracking-wider"
                        >
                          <span>{b.icon}</span>
                          {b.label}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="font-mono text-2xl font-bold text-muted-foreground/30 tabular-nums">—</span>
                  )}
                  <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider">
                    {badges.length} earned
                  </span>
                </div>
              </Card>

              {/* Current Objective */}
              <Card className="relative rounded-sm border-primary/20 bg-primary/5 overflow-hidden">
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/40" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/40" />
                <div className="absolute top-0 left-0 right-0 h-px bg-primary/30" />
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Target className="h-3.5 w-3.5 text-primary" />
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                      Objective
                    </span>
                  </div>
                  <p className="font-mono text-xs font-semibold text-primary leading-snug">
                    {currentObjective}
                  </p>
                </div>
              </Card>
            </div>
          </motion.div>

          {/* ── Student status card ── */}
          <motion.div variants={fadeUp}>
            <Card className="bg-card/40 border-border/40 rounded-sm overflow-hidden relative">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/40" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/40" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/40" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/40" />

              <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
                {/* Left: avatar + name */}
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <div className="h-16 w-16 rounded-sm bg-primary/10 border border-primary/30 flex items-center justify-center shadow-[0_0_20px_rgba(0,255,255,0.15)]">
                      <Shield className="h-8 w-8 text-primary" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-sm bg-primary flex items-center justify-center">
                      <span className="font-mono text-[10px] font-bold text-primary-foreground leading-none">
                        {student.level}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      {student.rank}
                    </p>
                    <h1 className="font-mono text-2xl font-bold uppercase tracking-widest">
                      Cadet
                    </h1>
                  </div>
                </div>

                {/* Right: stats */}
                <div className="flex gap-6 md:gap-10">
                  <div className="flex flex-col items-center gap-1">
                    <Star className="h-4 w-4 text-primary mb-1" />
                    <span className="font-mono text-xl font-bold">{student.level}</span>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                      Level
                    </span>
                  </div>
                  <div className="w-px bg-border/40" />
                  <div className="flex flex-col items-center gap-1">
                    <Zap className="h-4 w-4 text-primary mb-1" />
                    <span className="font-mono text-xl font-bold">{totalXP}</span>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                      Total XP
                    </span>
                  </div>
                  <div className="w-px bg-border/40" />
                  <div className="flex flex-col items-center gap-1 min-w-[80px]">
                    <Terminal className="h-4 w-4 text-primary mb-1" />
                    <span className="font-mono text-xl font-bold">{xpPercent}%</span>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                      To Next
                    </span>
                  </div>
                </div>
              </div>

              {/* XP bar */}
              <div className="px-6 md:px-8 pb-6">
                <div className="flex justify-between font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                  <span>XP Progress</span>
                  <span>
                    {student.xp} / {student.xpToNext}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-primary/10 border border-primary/20 overflow-hidden">
                  <motion.div
                    className="h-full bg-primary rounded-full shadow-[0_0_8px_rgba(0,255,255,0.5)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${xpPercent}%` }}
                    transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </Card>
          </motion.div>

          {/* ── Mission list ── */}
          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">
                Missions
              </span>
              <span className="h-px flex-1 bg-border/40" />
              <span className="font-mono text-[10px] text-muted-foreground/50 uppercase tracking-wider tabular-nums">
                {completedMissions.length}/{missions.length} complete
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {missions.map((mission) => (
                <MissionCard
                  key={mission.id}
                  mission={mission}
                  status={getMissionStatus(mission.id)}
                />
              ))}
            </div>
          </motion.div>

          {/* ── System status + Reset ── */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center gap-4 pt-4"
          >
            <div className="flex items-center justify-center gap-3 font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              <span>All Systems Nominal</span>
              <span>—</span>
              <span>FTC Season Active</span>
            </div>

            {/* Reset Progress */}
            {!confirmReset ? (
              <button
                onClick={() => setConfirmReset(true)}
                className="font-mono text-[10px] text-muted-foreground/30 uppercase tracking-widest hover:text-red-400/60 transition-colors duration-200 flex items-center gap-1.5"
              >
                <RotateCcw className="h-2.5 w-2.5" />
                Reset Progress
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-3 rounded-sm border border-red-400/25 bg-red-400/5 px-6 py-4 max-w-sm w-full"
              >
                <div className="flex items-center gap-2 text-red-400">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase tracking-wider font-semibold">
                    Reset all progress?
                  </span>
                </div>
                <p className="font-mono text-[10px] text-muted-foreground/60 text-center uppercase tracking-wider">
                  This will erase XP, badges, and mission completions.
                </p>
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setConfirmReset(false)}
                    className="h-8 px-4 font-mono text-[11px] uppercase tracking-widest rounded-sm"
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleReset}
                    className="h-8 px-4 font-mono text-[11px] uppercase tracking-widest rounded-sm bg-red-500 hover:bg-red-600 text-white border-0"
                  >
                    Confirm Reset
                  </Button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-[#070b14] py-8 mt-12">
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
