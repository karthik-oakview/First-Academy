import { Link } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import {
  Wrench, Terminal, Zap, Radio, Star,
  Map, Cpu, Layers, Users, Trophy, Rocket, Code2,
} from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { CornerCard } from '@/components/CornerCard';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const TRACKS = [
  { icon: Star,     color: 'text-amber-400',  bg: 'bg-amber-400/10',  border: 'border-amber-400/20', label: 'Rookie',      desc: 'FTC fundamentals, safety, tool use, and robot anatomy — the perfect starting point for first-year teams.' },
  { icon: Terminal, color: 'text-primary',     bg: 'bg-primary/10',    border: 'border-primary/20',   label: 'Programming', desc: 'Java-based robot control: hardware mapping, motor control, sensor reads, autonomous routines, and OpMode design.' },
  { icon: Wrench,   color: 'text-orange-400',  bg: 'bg-orange-400/10', border: 'border-orange-400/20',label: 'Mechanical',  desc: 'Drivetrain design, power transmission, manipulator engineering, and structural reliability principles.' },
  { icon: Zap,      color: 'text-yellow-400',  bg: 'bg-yellow-400/10', border: 'border-yellow-400/20',label: 'Electrical',  desc: 'Wiring, power distribution, sensor integration, REV Control Hub configuration, and circuit safety.' },
  { icon: Layers,   color: 'text-sky-400',     bg: 'bg-sky-400/10',    border: 'border-sky-400/20',   label: 'CAD',         desc: 'Parametric part design, assembly modeling, tolerancing, and design-for-manufacture using FTC workflows.' },
];

const ROADMAP = [
  { icon: Code2,  status: 'In Progress', label: 'Advanced Programming Series',  desc: 'PID control, state machines, vision pipelines with EasyOpenCV, and Road Runner path planning.' },
  { icon: Trophy, status: 'Planned',     label: 'Competition Strategy Module',   desc: 'Scouting, match strategy, alliance selection, and end-game decision trees.' },
  { icon: Users,  status: 'Planned',     label: 'Team Management Track',         desc: 'Engineering notebooks, gracious professionalism, outreach planning, and judging interview prep.' },
  { icon: Rocket, status: 'Planned',     label: 'Field Simulation Challenges',   desc: 'Season-specific autonomous and tele-op challenges tied to current game elements.' },
  { icon: Cpu,    status: 'Planned',     label: 'Hardware-in-the-Loop Labs',     desc: 'Step-by-step wiring and assembly labs synced with real REV hardware documentation.' },
  { icon: Map,    status: 'Planned',     label: 'Progress Certificates',         desc: 'Printable completion certificates for each academy track — shareable with judges and mentors.' },
];

export default function About() {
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
              <span className="text-primary">About</span>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-4 sm:px-6 py-12 md:py-16 max-w-3xl">
          <motion.div initial="hidden" animate="show" variants={stagger} className="flex flex-col gap-12">

            {/* Mission statement */}
            <motion.section variants={fadeUp} className="flex flex-col gap-4">
              <p className="font-mono text-xs text-primary tracking-widest uppercase">Mission Statement</p>
              <p className="text-base text-foreground/75 leading-relaxed max-w-2xl">
                First Academy is an interactive learning platform that I created specifically for FIRST® Tech Challenge (FTC) students and teams. I believe robotics is learned best by building, experimenting, and solving real problems—not by reading long manuals.
              </p>
              <p className="text-base text-foreground/75 leading-relaxed max-w-2xl">
                Every lesson is designed as a mission where students complete interactive exercises, master key concepts, earn certifications, and develop the confidence to apply those skills during competitions.
              </p>
              <p className="text-base text-foreground/75 leading-relaxed max-w-2xl">
                Whether you're assembling your first robot, writing your first Java program, designing CAD models, or preparing for your next tournament, First Academy provides a structured learning path to help you build knowledge and practical experience.
              </p>
            </motion.section>

            <motion.div variants={fadeUp} className="border-t border-border/30" />

            {/* Academy tracks */}
            <motion.section variants={fadeUp} className="flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <p className="font-mono text-xs text-primary tracking-widest uppercase">What You'll Learn</p>
                <h2 className="text-xl font-bold tracking-tight">Five Academy Tracks</h2>
                <p className="text-sm text-foreground/60">Each track is a self-contained curriculum with progressive missions, exercises, and checkpoints.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TRACKS.map(({ icon: Icon, color, bg, border, label, desc }) => (
                  <CornerCard key={label} className="p-5 flex flex-col gap-3">
                    <div className={`h-9 w-9 rounded ${bg} border ${border} flex items-center justify-center`}>
                      <Icon className={`h-4 w-4 ${color}`} aria-hidden />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-mono font-bold text-sm tracking-widest uppercase">{label} Academy</h3>
                      <p className="text-sm text-foreground/65 leading-relaxed">{desc}</p>
                    </div>
                  </CornerCard>
                ))}
              </div>
            </motion.section>

            <motion.div variants={fadeUp} className="border-t border-border/30" />

            {/* Why I Built First Academy */}
            <motion.section variants={fadeUp} className="flex flex-col gap-4">
              <p className="font-mono text-xs text-primary tracking-widest uppercase">Why I Built First Academy</p>
              <p className="text-base text-foreground/75 leading-relaxed max-w-2xl">
                As both an FTC mentor and an FRC student leader, I wanted to create a learning platform that makes robotics education more engaging and accessible. Instead of relying only on manuals or videos, students learn by completing interactive missions and applying concepts through hands-on exercises.
              </p>
              <p className="text-base text-foreground/75 leading-relaxed max-w-2xl">
                My goal is to help FTC students gain the confidence and skills they need to contribute to their teams, compete successfully, and develop a strong foundation in engineering and robotics.
              </p>
            </motion.section>

            <motion.div variants={fadeUp} className="border-t border-border/30" />

            {/* Roadmap */}
            <motion.section variants={fadeUp} className="flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <p className="font-mono text-xs text-primary tracking-widest uppercase">What's Coming</p>
                <h2 className="text-xl font-bold tracking-tight">Future Roadmap</h2>
                <p className="text-sm text-foreground/60">We're constantly expanding First Academy. Here's what we're working on next.</p>
              </div>
              <div className="flex flex-col gap-3">
                {ROADMAP.map(({ icon: Icon, status, label, desc }) => (
                  <CornerCard key={label} className="p-4 flex items-start gap-4">
                    <div className="h-8 w-8 rounded bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="h-4 w-4 text-primary" aria-hidden />
                    </div>
                    <div className="flex flex-col gap-1 flex-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-mono font-bold text-sm tracking-wide">{label}</span>
                        <span className={`font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border ${
                          status === 'In Progress'
                            ? 'text-primary border-primary/30 bg-primary/10'
                            : 'text-muted-foreground border-border/40 bg-muted/10'
                        }`}>{status}</span>
                      </div>
                      <p className="text-sm text-foreground/60 leading-relaxed">{desc}</p>
                    </div>
                  </CornerCard>
                ))}
              </div>
            </motion.section>

            <motion.div variants={fadeUp} className="border-t border-border/30" />

            {/* About the Creator */}
            <motion.section variants={fadeUp} className="flex flex-col gap-4">
              <p className="font-mono text-xs text-primary tracking-widest uppercase">About the Creator</p>
              <p className="text-base text-foreground/75 leading-relaxed max-w-2xl">
                Hi, I'm Karthik.
              </p>
              <p className="text-base text-foreground/75 leading-relaxed max-w-2xl">
                I'm a high school student passionate about robotics, engineering, and STEM education. As an FRC student leader and FTC mentor, I've worked with students of different experience levels and saw how difficult it can be for new members to find structured, interactive learning resources.
              </p>
              <p className="text-base text-foreground/75 leading-relaxed max-w-2xl">
                I created First Academy to make FTC learning more engaging through hands-on missions, interactive exercises, and real-world robotics concepts. My goal is to help students build confidence, develop practical engineering skills, and contribute to their teams from day one.
              </p>
            </motion.section>

            <motion.div variants={fadeUp} className="border-t border-border/30" />

            {/* CTA */}
            <motion.section
              variants={fadeUp}
              className="border border-primary/20 rounded-sm bg-primary/5 p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="flex flex-col gap-1">
                <p className="font-mono font-bold text-sm tracking-widest uppercase">Ready to start?</p>
                <p className="text-sm text-foreground/60">Jump into Mission Control and pick your first track.</p>
              </div>
              <Link
                href="/mission-control"
                className="shrink-0 font-mono text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Enter Mission Control
              </Link>
            </motion.section>

          </motion.div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border/40 bg-[#070b14] py-8 mt-8">
          <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center border border-primary/30" aria-hidden>
                <Wrench className="h-3 w-3 text-primary" />
              </div>
              <span className="font-mono font-bold text-sm tracking-widest uppercase text-foreground/90">First Academy</span>
            </div>
            <nav className="flex gap-4 font-mono text-xs text-muted-foreground tracking-widest" aria-label="Footer navigation">
              <Link href="/about"    className="hover:text-primary transition-colors">ABOUT</Link>
              <Link href="/contact"  className="hover:text-primary transition-colors">CONTACT</Link>
              <Link href="/feedback" className="hover:text-primary transition-colors">FEEDBACK</Link>
            </nav>
            <p className="text-xs text-muted-foreground/60 font-mono tracking-widest">
              &copy; {new Date().getFullYear()} ALL SYSTEMS NOMINAL.
            </p>
          </div>
        </footer>

      </div>
    </PageTransition>
  );
}
