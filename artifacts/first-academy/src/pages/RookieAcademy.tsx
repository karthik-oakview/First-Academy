import { Link, useLocation } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { missions } from '@/data/missions';
import { useProgress } from '@/context/ProgressContext';
import { CornerCard } from '@/components/CornerCard';
import { SectionDivider } from '@/components/SectionDivider';
import { PageTransition } from '@/components/PageTransition';
import {
  Star, Wrench, ChevronLeft, ChevronRight, Clock,
  Lock, PlayCircle, CheckCircle, BookOpen,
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

// All missions that belong to the Rookie track, in display order
const ROOKIE_IDS_ORDERED = ['MSN-001', 'MSN-002', 'MSN-003', 'MSN-004', 'MSN-044', 'MSN-045'];

export default function RookieAcademy() {
  const [, navigate] = useLocation();
  const { getMissionStatus, completedMissions } = useProgress();

  const rookieMissions = ROOKIE_IDS_ORDERED
    .map(id => missions.find(m => m.id === id))
    .filter(Boolean) as typeof missions;

  const completedCount = rookieMissions.filter(m =>
    completedMissions.includes(m.id)
  ).length;


  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-amber-400/30 selection:text-amber-400">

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
              <Star className="h-3 w-3 text-amber-400" />
              <span className="text-amber-400">Rookie Academy</span>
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
              <SectionDivider label="Rookie Academy" />
            </motion.div>

            {/* Overview card */}
            <motion.div variants={fadeUp}>
              <CornerCard>
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="inline-flex items-center rounded-sm border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] text-amber-400 uppercase tracking-widest">
                          Rookie Track
                        </span>
                      </div>
                      <h1 className="font-mono text-2xl md:text-3xl font-bold uppercase tracking-wider mb-3">
                        Rookie Academy
                      </h1>
                      <p className="text-muted-foreground leading-relaxed max-w-xl">
                        Start here. Learn your robot's hardware, power systems, how to drive
                        in competition, and how FTC teams work together.
                        Complete each lesson in order to unlock the next.
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-col gap-3 shrink-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm text-muted-foreground/60">
                          {completedCount} / {rookieMissions.length} complete
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
              </CornerCard>
            </motion.div>

            {/* Lesson list */}
            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">Lessons</span>
                <span className="h-px flex-1 bg-border/40" />
              </div>

              {/* Introductory reference — intentionally outside mission progress */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, type: 'spring', stiffness: 100 }}
              >
                <CornerCard className="hover:!border-amber-400/50">
                  <Link href="/know-your-ftc-robot" className="block p-5 md:p-6 group">
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 rounded border border-amber-400/30 bg-amber-400/10 p-3">
                        <BookOpen className="h-6 w-6 text-amber-400" aria-hidden />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          <span className="inline-flex items-center rounded-sm border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] text-amber-400 uppercase tracking-widest">
                            Starter Reference
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground/60 uppercase tracking-widest">
                            Before R1 · No progress required
                          </span>
                        </div>
                        <h2 className="font-mono text-2xl font-bold uppercase tracking-wider mb-2 group-hover:text-amber-300 transition-colors">
                          Know Your FTC Robot
                        </h2>
                        <p className="text-lg text-foreground/85 leading-relaxed">
                          Meet the parts that make an FTC robot work. Explore real-world robot components
                          and test yourself with a quick identification activity.
                        </p>
                      </div>
                      <ChevronRight className="h-5 w-5 shrink-0 mt-2 text-muted-foreground/50 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all" aria-hidden />
                    </div>
                  </Link>
                </CornerCard>
              </motion.div>

              {rookieMissions.map((mission, idx) => {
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
                    <CornerCard className={isLocked ? 'opacity-60' : isCompleted ? '!border-emerald-400/20 !bg-emerald-400/[0.03]' : 'hover:!border-amber-400/50'}>

                      {/* Completed left accent */}
                      {isCompleted && (
                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400/50" aria-hidden />
                      )}

                      {/* Lesson number badge */}
                      <div className="absolute top-4 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden>
                        R{idx + 1}
                      </div>

                      <div className="p-5 md:p-6 flex flex-col gap-4 relative z-10">
                        {/* Status badges */}
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-amber-400 border-amber-400/30 bg-amber-400/10">
                            {mission.difficulty}
                          </span>
                          <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${
                            isCompleted ? 'text-emerald-400' :
                            isActive    ? 'text-amber-400' :
                                          'text-muted-foreground/40'
                          }`}>
                            {isCompleted ? <CheckCircle className="h-3 w-3" /> :
                             isActive    ? <PlayCircle  className="h-3 w-3" /> :
                                           <Lock        className="h-3 w-3" />}
                            {isCompleted ? 'Completed' : isActive ? (status === 'in-progress' ? 'In Progress' : 'Available') : 'Locked'}
                          </span>
                        </div>

                        {/* Title + description */}
                        <div>
                          <h2 className={`font-mono text-2xl font-bold uppercase tracking-wider mb-2 transition-colors ${
                            isCompleted ? 'text-muted-foreground/60' : ''
                          }`}>
                            {mission.title}
                          </h2>
                          <p className="text-lg text-foreground/85 leading-relaxed">
                            {mission.description}
                          </p>
                        </div>

                        {/* Meta + action */}
                        <div className="flex items-center justify-between flex-wrap gap-3">
                          <div className="flex items-center gap-5">
                            <div className="flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-muted-foreground/60" aria-hidden />
                              <span className="font-mono text-base text-foreground/70">{mission.estimatedTime}</span>
                            </div>
                          </div>

                          <Button
                            size="sm"
                            variant={isCompleted ? 'outline' : isLocked ? 'outline' : 'default'}
                            className={
                              isCompleted
                                ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-emerald-400/30 text-emerald-400/80 hover:border-emerald-400/60 hover:bg-emerald-400/10'
                                : isLocked
                                  ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-border/30 text-muted-foreground/50 hover:border-amber-400/40 hover:text-amber-400/70 hover:bg-amber-400/5'
                                  : 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-amber-500 text-black font-bold hover:brightness-110 hover:shadow-[0_0_18px_rgba(251,191,36,0.35)]'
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
            </motion.div>

            {/* Footer status */}
            <motion.div
              variants={fadeUp}
              className="flex items-center justify-center gap-3 font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest pt-2"
              aria-hidden
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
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
