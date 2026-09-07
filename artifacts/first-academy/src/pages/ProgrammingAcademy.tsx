import { Link, useLocation } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { missions } from '@/data/missions';
import { useProgress } from '@/context/ProgressContext';
import { CornerCard } from '@/components/CornerCard';
import { SectionDivider } from '@/components/SectionDivider';
import { PageTransition } from '@/components/PageTransition';
import {
  Wrench, Radio, ChevronLeft, ChevronRight, Clock,
  Lock, PlayCircle, CheckCircle, Terminal, Braces,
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

// Core Programming track (P1–P16 + Final Challenge), in display order
const CORE_PROG_IDS = ['MSN-007', 'MSN-008', 'MSN-009', 'MSN-010', 'MSN-011', 'MSN-012', 'MSN-013', 'MSN-014', 'MSN-015', 'MSN-016', 'MSN-017', 'MSN-018', 'MSN-019', 'MSN-020', 'MSN-021', 'MSN-022', 'MSN-023'];
// Advanced Programming track (unlocked after the Final Challenge)
const ADVANCED_PROG_IDS = ['MSN-056', 'MSN-057', 'MSN-058', 'MSN-059', 'MSN-060', 'MSN-061'];
// All programming missions combined (used for overall completedCount)
const PROGRAMMING_IDS = [...CORE_PROG_IDS, ...ADVANCED_PROG_IDS];

export default function ProgrammingAcademy() {
  const [, navigate] = useLocation();
  const { getMissionStatus, completedMissions } = useProgress();

  const coreMissions = CORE_PROG_IDS
    .map(id => missions.find(m => m.id === id))
    .filter(Boolean) as typeof missions;

  const advancedMissions = ADVANCED_PROG_IDS
    .map(id => missions.find(m => m.id === id))
    .filter(Boolean) as typeof missions;

  const allProgrammingMissions = [...coreMissions, ...advancedMissions];

  const completedCount = allProgrammingMissions.filter(m =>
    completedMissions.includes(m.id)
  ).length;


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
              <span className="text-primary">Programming Academy</span>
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
              <SectionDivider label="Programming Academy" />
            </motion.div>

            {/* Overview card */}
            <motion.div variants={fadeUp}>
              <CornerCard>
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="inline-flex items-center rounded-sm border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[10px] text-primary uppercase tracking-widest">
                          Programming Track
                        </span>
                      </div>
                      <h1 className="font-mono text-2xl md:text-3xl font-bold uppercase tracking-wider mb-3">
                        Programming Academy
                      </h1>
                      <p className="text-muted-foreground leading-relaxed max-w-xl">
                        Learn to think like a programmer and write real FTC Java code.
                        Complete each lesson in order to unlock the next.
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-col gap-3 shrink-0">
                      <div className="flex items-center gap-2">
                        <Terminal className="h-4 w-4 text-muted-foreground/60" aria-hidden />
                        <span className="font-mono text-sm text-muted-foreground/60">
                          {completedCount} / {allProgrammingMissions.length} complete
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
              </CornerCard>
            </motion.div>

            {/* ── Optional programming practice ───────────────────────── */}
            <motion.div variants={fadeUp}>
              <CornerCard className="hover:!border-primary/50">
                <div className="p-5 md:p-6 flex items-start gap-4">
                  <div className="shrink-0 rounded border border-primary/30 bg-primary/10 p-3">
                    <Braces className="h-6 w-6 text-primary" aria-hidden />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="inline-flex rounded-sm border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-primary mb-2">
                      Optional Practice
                    </span>
                    <h2 className="font-mono text-xl font-bold uppercase tracking-wider mb-2">Programming Practice</h2>
                    <p className="text-base text-foreground/75 leading-relaxed">
                      Practice Java and FTC programming by solving short interactive challenges.
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => navigate('/programming-practice')}
                    className="shrink-0 h-9 px-5 font-mono uppercase tracking-widest text-xs"
                  >
                    Practice <ChevronRight className="h-3.5 w-3.5 ml-1.5" aria-hidden />
                  </Button>
                </div>
              </CornerCard>
            </motion.div>

            {/* ── Core Programming ─────────────────────────────────────── */}
            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-base font-bold uppercase tracking-wider text-foreground">Core Programming</span>
                <span className="h-px flex-1 bg-border/40" />
              </div>

              {coreMissions.map((mission, idx) => {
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
                    <CornerCard className={isLocked ? 'opacity-60' : isCompleted ? '!border-emerald-400/20 !bg-emerald-400/[0.03]' : 'hover:!border-primary/50'}>
                      {isCompleted && (
                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400/50" aria-hidden />
                      )}
                      <div className="absolute top-4 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden>
                        {mission.id}
                      </div>
                      <div className="p-5 md:p-6 flex flex-col gap-4 relative z-10">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest ${
                            mission.difficulty === 'Intermediate' ? 'text-amber-400 border-amber-400/30 bg-amber-400/10' :
                            mission.difficulty === 'Advanced'     ? 'text-rose-400 border-rose-400/30 bg-rose-400/10' :
                                                                    'text-primary border-primary/30 bg-primary/10'
                          }`}>
                            {mission.difficulty}
                          </span>
                          <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${
                            isCompleted ? 'text-emerald-400' : isActive ? 'text-primary' : 'text-muted-foreground/40'
                          }`}>
                            {isCompleted ? <CheckCircle className="h-3 w-3" /> :
                             isActive    ? <PlayCircle  className="h-3 w-3" /> :
                                           <Lock        className="h-3 w-3" />}
                            {isCompleted ? 'Completed' : isActive ? status === 'in-progress' ? 'In Progress' : 'Available' : 'Locked'}
                          </span>
                        </div>
                        <div>
                          <h2 className={`font-mono text-xl font-bold uppercase tracking-wider mb-2 transition-colors ${
                            isCompleted ? 'text-muted-foreground/60' : 'group-hover:text-primary'
                          }`}>
                            {mission.title}
                          </h2>
                          <p className="text-base text-foreground/75 leading-relaxed">{mission.description}</p>
                        </div>
                        <div className="flex items-center justify-between flex-wrap gap-3">
                          <div className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-muted-foreground/60" aria-hidden />
                            <span className="font-mono text-sm text-muted-foreground/80">{mission.estimatedTime}</span>
                          </div>
                          <Button
                            size="sm"
                            variant={isCompleted ? 'outline' : isLocked ? 'outline' : 'default'}
                            className={
                              isCompleted ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-emerald-400/30 text-emerald-400/80 hover:border-emerald-400/60 hover:bg-emerald-400/10'
                              : isLocked  ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-border/30 text-muted-foreground/50 hover:border-primary/40 hover:text-primary/70 hover:bg-primary/5'
                                          : 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_18px_rgba(0,255,255,0.35)]'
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

            {/* ── Advanced Programming ─────────────────────────────────── */}
            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-base font-bold uppercase tracking-wider text-foreground">Advanced Programming</span>
                <span className="h-px flex-1 bg-border/40" />
              </div>
              <p className="font-mono text-[11px] text-muted-foreground/45 uppercase tracking-wider -mt-1">
                Unlocks after completing the Programming Academy Final Challenge
              </p>

              {advancedMissions.map((mission, idx) => {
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
                    <CornerCard className={isLocked ? 'opacity-60' : isCompleted ? '!border-emerald-400/20 !bg-emerald-400/[0.03]' : 'hover:!border-primary/50'}>
                      {isCompleted && (
                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400/50" aria-hidden />
                      )}
                      <div className="absolute top-4 right-4 font-mono text-[10px] text-muted-foreground/30 tracking-wider" aria-hidden>
                        {mission.id}
                      </div>
                      <div className="p-5 md:p-6 flex flex-col gap-4 relative z-10">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest ${
                            mission.difficulty === 'Intermediate' ? 'text-amber-400 border-amber-400/30 bg-amber-400/10' :
                            mission.difficulty === 'Advanced'     ? 'text-rose-400 border-rose-400/30 bg-rose-400/10' :
                                                                    'text-primary border-primary/30 bg-primary/10'
                          }`}>
                            {mission.difficulty}
                          </span>
                          <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest ${
                            isCompleted ? 'text-emerald-400' : isActive ? 'text-primary' : 'text-muted-foreground/40'
                          }`}>
                            {isCompleted ? <CheckCircle className="h-3 w-3" /> :
                             isActive    ? <PlayCircle  className="h-3 w-3" /> :
                                           <Lock        className="h-3 w-3" />}
                            {isCompleted ? 'Completed' : isActive ? status === 'in-progress' ? 'In Progress' : 'Available' : 'Locked'}
                          </span>
                        </div>
                        <div>
                          <h2 className={`font-mono text-xl font-bold uppercase tracking-wider mb-2 transition-colors ${
                            isCompleted ? 'text-muted-foreground/60' : 'group-hover:text-primary'
                          }`}>
                            {mission.title}
                          </h2>
                          <p className="text-base text-foreground/75 leading-relaxed">{mission.description}</p>
                        </div>
                        <div className="flex items-center justify-between flex-wrap gap-3">
                          <div className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-muted-foreground/60" aria-hidden />
                            <span className="font-mono text-sm text-muted-foreground/80">{mission.estimatedTime}</span>
                          </div>
                          <Button
                            size="sm"
                            variant={isCompleted ? 'outline' : isLocked ? 'outline' : 'default'}
                            className={
                              isCompleted ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-emerald-400/30 text-emerald-400/80 hover:border-emerald-400/60 hover:bg-emerald-400/10'
                              : isLocked  ? 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm border-border/30 text-muted-foreground/50 hover:border-primary/40 hover:text-primary/70 hover:bg-primary/5'
                                          : 'h-9 px-5 font-mono uppercase tracking-widest text-xs rounded-sm bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_0_18px_rgba(0,255,255,0.35)]'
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
