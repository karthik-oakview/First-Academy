import { Link } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Terminal, Wrench, Zap, Shield, Star, Radio } from 'lucide-react';
import { MissionCard } from '@/components/MissionCard';
import { missions } from '@/data/missions';
import { useProgress } from '@/hooks/useProgress';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const XP_PER_LEVEL = 500;

export default function MissionControl() {
  const { xp } = useProgress();
  const level = 1 + Math.floor(xp / XP_PER_LEVEL);
  const xpIntoLevel = xp % XP_PER_LEVEL;
  const xpPercent = Math.round((xpIntoLevel / XP_PER_LEVEL) * 100);

  const student = {
    name: 'Cadet',
    rank: level === 1 ? 'Rookie' : 'Engineer',
    level,
    xp: xpIntoLevel,
    xpToNext: XP_PER_LEVEL,
  };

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

          {/* Student status card */}
          <motion.div variants={fadeUp}>
            <Card className="bg-card/40 border-border/40 rounded-sm overflow-hidden relative">
              {/* Corner accents */}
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
                      {student.name}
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
                    <span className="font-mono text-xl font-bold">{student.xp}</span>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                      XP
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

          {/* Current mission */}
          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">
                Current Mission
              </span>
              <span className="h-px flex-1 bg-border/40" />
            </div>

            <MissionCard mission={missions[0]} />
          </motion.div>

          {/* System status footer */}
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-3 font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest pt-4"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span>All Systems Nominal</span>
            <span>—</span>
            <span>FTC Season Active</span>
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
