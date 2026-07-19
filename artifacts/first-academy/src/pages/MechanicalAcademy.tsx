import { Link, useLocation } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { missions } from '@/data/missions';
import { useProgress } from '@/context/ProgressContext';
import { CornerCard } from '@/components/CornerCard';
import { SectionDivider } from '@/components/SectionDivider';
import { PageTransition } from '@/components/PageTransition';
import {
  Wrench, Radio, ChevronLeft, ChevronRight, Zap, Clock,
  Lock, PlayCircle, CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.1 } },
};

// All missions that belong to the Mechanical track, in display order
const MECHANICAL_IDS = ['MSN-024', 'MSN-025', 'MSN-026', 'MSN-027', 'MSN-028', 'MSN-029', 'MSN-030', 'MSN-031', 'MSN-032', 'MSN-033'];

export default function MechanicalAcademy() {
  const [, navigate] = useLocation();
  const { getMissionStatus, completedMissions } = useProgress();

  const mechanicalMissions = MECHANICAL_IDS
    .map(id => missions.find(m => m.id === id))
    .filter(Boolean) as typeof missions;

  const completedCount = mechanicalMissions.filter(m =>
    completedMissions.includes(m.id)
  ).length;

  const totalXP = mechanicalMissions.reduce((sum, m) => sum + m.xp, 0);
  const earnedXP = mechanicalMissions
    .filter(m => completedMissions.includes(m.id))
    .reduce((sum, m) => sum + m.xp, 0);

  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">

        {/* Navbar */}
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto flex h-16 items-center justify-between px-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-8 w-8 rounded bg-primary flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.3)]">
                <Wrench className="h-4 w-4 text-primary-foreground" aria-hidden />
              </div>
              <span className="font-mono font-bold text-lg tracking-widest uppercase group-hover:text-primary transition-colors">
                First Academy
              </span>
            </Link>
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-wider" aria-hidden>
              <Radio className="h-3 w-3 text-primary animate-pulse" />
              <span className="text-primary">Mechanical Academy</span>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-4 sm:px-6 py-12 md:py-16 max-w-3xl">
          <motion.div initial="hidden" animate="show" variants={stagger} className="flex flex-col gap-8">

            {/* Back link */}
            <motion.div variants={fadeUp}>
              <Link
                href="/mission-control"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-widest hover:text-primary transition-colors group"
              >
                <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />
                Back to Mission Control
              </Link>
            </motion.div>

            {/* Header */}
            <motion.div variants={fadeUp}>
              <SectionDivider label="Mechanical Academy" />
            </motion.div>

            {/* Overview card */}
            <motion.div variants={fadeUp}>
              <CornerCard>
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="inline-flex items-center rounded-sm border border-orange-400/30 bg-orange-400/10 px-2.5 py-1 font-mono text-[10px] text-orange-400 uppercase tracking-widest">
                          Mechanical Track
                        </span>
                      </div>
                      <h1 className="font-mono text-2xl md:text-3xl font-bold uppercase tracking-wider mb-3">
                        Mechanical Academy
                      </h1>
                      <p className="text-muted-foreground leading-relaxed max-w-xl">
                        Design, build, and iterate on robot mechanisms. Master chassis geometry,
                        structural rigidity, and drivetrain design.
                        Complete each lesson in order to unlock the next.
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-col gap-3 shrink-0">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-orange-400" aria-hidden />
                        <span className="font-mono text-sm text-orange-400 font-medium">
                          {earnedXP} / {totalXP} XP
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Wrench className="h-4 w-4 text-muted-foreground/60" aria-hidden />
                        <span className="font-mono text-sm text-muted-foreground/60">
                          {completedCount} / {mechanicalMissions.length} complete
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* XP progress bar */}
                  {totalXP > 0 && (
                    <div className="mt-6">
                      <div className="flex justify-between font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                        <span>Track Progress</span>
                        <span className="text-orange-400">{Math.round((earnedXP / totalXP) * 100)}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-orange-400/10 border border-orange-400/20 overflow-hidden">
                        <motion.div
                          className="h-full bg-orange-400 rounded-full shadow-[0_0_8px_rgba(251,146,60,0.5)]"
                          initial={{ width: 0 }}
                          animate={{ width: `${(earnedXP / totalXP) * 100}%` }}
                          transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </CornerCard>
            </motion.div>

            {/* Lesson list */}
            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">Lessons</span>
                <span className="h-px flex-1 bg-border/40" />
              </div>

              {mechanicalMissions.map((mission, idx) => {
                const status = getMissionStatus(mission.id);
                const isLocked    = status === 'locked';
                const isCompleted = status === 'completed';
                const isActive    = status === 'in-progress' || status === 'available';

                return (
                  <motion.div
                    key={mission.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + idx * 0.08, type: 'spring', stiffness: 100 }}
                  >
                    <CornerCard className={isLocked ? 'opacity-60' : isCompleted ? '!border-emerald-400/20 !bg-emerald-400/[0.03]' : 'hover:!border-orange-400/50'}>

                      {/* Completed left accent */}
                      {isCompleted && (
                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400/50" aria-hidden />
                      )}

                      {/* Lesson number badge */}
                      <div className="absolute top-4 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden>
                        {mission.id}
                      </div>

                      <div className="p-5 md:p-6 flex flex-col gap-4 relative z-10">
                        {/* Status badges */}
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest ${
                            mission.difficulty === 'Intermediate'
                              ? 'text-amber-400 border-amber-400/30 bg-amber-400/10'
                              : 'text-orange-400 border-orange-400/30 bg-orange-400/10'
                          }`}>
                            {mission.difficulty}
                          </span>
                          <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${
                            isCompleted ? 'text-emerald-400' :
                            isActive    ? 'text-orange-400' :
                                          'text-muted-foreground/40'
                          }`}>
                            {isCompleted ? <CheckCircle className="h-3 w-3" /> :
                             isActive    ? <PlayCircle  className="h-3 w-3" /> :
                                           <Lock        className="h-3 w-3" />}
                            {isCompleted ? 'Completed' : isActive ? status === 'in-progress' ? 'In Progress' : 'Available' : 'Locked'}
                          </span>
                        </div>

                        {/* Title + description */}
                        <div>
                          <h2 className={`font-mono text-lg font-bold uppercase tracking-wider mb-2 transition-colors ${
                            isCompleted ? 'text-muted-foreground/60' : ''
                          }`}>
                            {mission.title}
                          </h2>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {mission.description}
                          </p>
                        </div>

                        {/* Meta + action */}
                        <div className="flex items-center justify-between flex-wrap gap-3">
                          <div className="flex items-center gap-5">
                            <div className="flex items-center gap-1.5">
                              <Zap className={`h-3.5 w-3.5 ${isCompleted ? 'text-emerald-400' : 'text-orange-400'}`} aria-hidden />
                              <span className={`font-mono text-xs font-medium ${isCompleted ? 'text-emerald-400' : 'text-orange-400'}`}>
                                {mission.xp} XP {isCompleted && '✓'}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-muted-foreground/60" aria-hidden />
                              <span className="font-mono text-xs text-muted-foreground/60">{mission.estimatedTime}</span>
                            </div>
                          </div>

                          <Button
                            size="sm"
                            variant={isCompleted ? 'outline' : isLocked ? 'outline' : 'default'}
                            className={
                              isCompleted
                                ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-emerald-400/30 text-emerald-400/80 hover:border-emerald-400/60 hover:bg-emerald-400/10'
                                : isLocked
                                  ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-border/30 text-muted-foreground/50 hover:border-orange-400/40 hover:text-orange-400/70 hover:bg-orange-400/5'
                                  : 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-orange-500 text-white hover:brightness-110 hover:shadow-[0_0_18px_rgba(251,146,60,0.35)]'
                            }
                            onClick={() => navigate(`/mission-player?id=${mission.id}`)}
                          >
                            {isCompleted ? 'Replay' : isLocked ? 'Preview' : status === 'in-progress' ? 'Continue' : 'Start'}
                            <ChevronRight className="h-3.5 w-3.5 ml-1.5" aria-hidden />
                          </Button>
                        </div>
                      </div>
                    </CornerCard>
                  </motion.div>
                );
              })}

              {/* Coming-soon M3 teaser */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + mechanicalMissions.length * 0.08, type: 'spring', stiffness: 100 }}
              >
                <CornerCard className="opacity-40 cursor-not-allowed">
                  <div className="absolute top-4 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden>
                    COMING SOON
                  </div>
                  <div className="p-5 md:p-6 flex flex-col gap-3 relative z-10">
                    <div className="flex items-center gap-2">
                      <Lock className="h-3.5 w-3.5 text-muted-foreground/30" aria-hidden />
                      <span className="font-mono text-[10px] text-muted-foreground/30 uppercase tracking-widest">More Lessons — Coming Soon</span>
                    </div>
                    <p className="text-xs text-muted-foreground/30">
                      Additional Mechanical Academy lessons are on the way.
                      Complete M10 to earn your Mechanical Academy Certificate.
                    </p>
                  </div>
                </CornerCard>
              </motion.div>
            </motion.div>

            {/* Footer status */}
            <motion.div
              variants={fadeUp}
              className="flex items-center justify-center gap-3 font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest pt-2"
              aria-hidden
            >
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
              <span>All Systems Nominal</span>
              <span>—</span>
              <span>FTC Season Active</span>
            </motion.div>

          </motion.div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border/40 bg-[#070b14] py-8 mt-8">
          <div className="container mx-auto px-6 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center border border-primary/30" aria-hidden>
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
    </PageTransition>
  );
}
