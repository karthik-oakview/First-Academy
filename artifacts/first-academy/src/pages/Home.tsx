import { Link, useLocation } from 'wouter';
import { motion, type Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Terminal, Cpu, Zap, Target, BookOpen, Layers, Users, Wrench, Menu, Star, X } from 'lucide-react';
import { useState, useEffect, useId } from 'react';
import { ComingSoonDialog } from '@/components/ComingSoonDialog';
import { PageTransition } from '@/components/PageTransition';

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [comingSoon, setComingSoon]         = useState(false);
  const menuId                              = useId();

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileMenuOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  return (
    <>
      <ComingSoonDialog open={comingSoon} onClose={() => setComingSoon(false)} />
      <nav
        className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
        aria-label="Main navigation"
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

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 font-mono text-sm uppercase tracking-wider" role="list">
            <Link href="/#lessons"     className="text-muted-foreground hover:text-primary transition-colors rounded-sm" role="listitem">Lessons</Link>
            <Link href="/#simulations" className="text-muted-foreground hover:text-primary transition-colors rounded-sm" role="listitem">Simulations</Link>
            <Link href="/#training"    className="text-muted-foreground hover:text-primary transition-colors rounded-sm" role="listitem">Training</Link>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="outline" size="sm"
              className="font-mono uppercase text-xs h-9 border-primary/30 hover:bg-primary/10 hover:text-primary"
              onClick={() => setComingSoon(true)}
            >
              Sign In
            </Button>
            <Button
              size="sm"
              className="font-mono uppercase text-xs h-9 bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_15px_rgba(0,255,255,0.4)] transition-all"
              onClick={() => setComingSoon(true)}
            >
              Join
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-muted-foreground hover:text-foreground transition-colors p-1 rounded-sm"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-controls={menuId}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen
              ? <X    className="h-6 w-6" aria-hidden="true" />
              : <Menu className="h-6 w-6" aria-hidden="true" />
            }
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav
            id={menuId}
            aria-label="Mobile navigation"
            className="md:hidden border-t border-border/40 bg-background px-6 py-4 flex flex-col gap-4 font-mono text-sm uppercase tracking-wider"
          >
            <Link href="/#lessons"     className="text-muted-foreground hover:text-primary transition-colors py-2 rounded-sm" onClick={() => setMobileMenuOpen(false)}>Lessons</Link>
            <Link href="/#simulations" className="text-muted-foreground hover:text-primary transition-colors py-2 rounded-sm" onClick={() => setMobileMenuOpen(false)}>Simulations</Link>
            <Link href="/#training"    className="text-muted-foreground hover:text-primary transition-colors py-2 rounded-sm" onClick={() => setMobileMenuOpen(false)}>Training</Link>
            <div className="flex flex-col gap-2 pt-2 border-t border-border/40">
              <Button variant="outline" className="w-full font-mono uppercase text-xs border-primary/30 hover:bg-primary/10 hover:text-primary" onClick={() => { setComingSoon(true); setMobileMenuOpen(false); }}>
                Sign In
              </Button>
              <Button className="w-full font-mono uppercase text-xs bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => { setComingSoon(true); setMobileMenuOpen(false); }}>
                Join
              </Button>
            </div>
          </nav>
        )}
      </nav>
    </>
  );
}

function Hero() {
  const [, navigate]  = useLocation();
  const [comingSoon, setComingSoon] = useState(false);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-border/50 bg-background" aria-label="Hero">
      <ComingSoonDialog open={comingSoon} onClose={() => setComingSoon(false)} />

      {/* Decorative background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" aria-hidden="true" />
      <div className="absolute left-0 right-0 top-1/4 -z-10 m-auto h-[400px] w-[400px] rounded-full bg-primary/10 opacity-30 blur-[100px] pointer-events-none" aria-hidden="true" />

      {/* Tech corner markers */}
      <div className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-primary/30 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-primary/30 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-primary/30 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-primary/30 pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto relative z-10 px-6 py-20 md:py-32 flex flex-col items-center text-center">
        <motion.div
          initial="hidden" animate="show" variants={staggerContainer}
          className="flex flex-col items-center max-w-4xl"
        >
          <motion.div variants={fadeUp} className="mb-8 flex items-center gap-2 rounded bg-primary/10 border border-primary/30 px-4 py-1.5 text-sm font-medium text-primary shadow-[0_0_15px_rgba(0,255,255,0.15)]">
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono tracking-widest uppercase text-xs">Systems Online</span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="font-mono text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground mb-6 uppercase flex flex-col md:flex-row gap-2 md:gap-6">
            <span>First</span>
            <span className="text-primary relative">
              Academy
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-primary shadow-[0_0_15px_rgba(0,255,255,0.5)]" aria-hidden="true" />
            </span>
          </motion.h1>

          <motion.h2 variants={fadeUp} className="text-2xl md:text-4xl font-mono font-medium text-muted-foreground mb-6 uppercase tracking-wider">
            Learn. <span className="text-foreground">Build.</span> Compete.
          </motion.h2>

          <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground/80 mb-12 max-w-2xl leading-relaxed">
            Interactive robotics training for FIRST Tech Challenge students and teams.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button
              size="lg"
              className="h-14 px-8 text-sm md:text-base font-mono uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary hover:brightness-110 hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] transition-all duration-300 rounded-sm"
              onClick={() => navigate('/mission-control')}
            >
              Start Learning
            </Button>
            <Button
              size="lg" variant="outline"
              className="h-14 px-8 text-sm md:text-base font-mono uppercase tracking-widest border-primary/50 text-primary hover:bg-primary/10 hover:border-primary transition-all duration-300 rounded-sm"
              onClick={() => setComingSoon(true)}
            >
              Create Team
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { title: 'Interactive Lessons',  description: 'Learn robotics through guided challenges.',      icon: BookOpen, delay: 0.1 },
    { title: 'Robot Simulations',    description: 'Practice engineering decisions virtually.',       icon: Layers,   delay: 0.2 },
    { title: 'Team Training',        description: 'Help mentors train new students.',                icon: Users,    delay: 0.3 },
  ];

  return (
    <section id="lessons" className="py-24 md:py-32 bg-background relative border-b border-border/50" aria-label="Features">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: feature.delay, type: 'spring', stiffness: 100, damping: 20 }}
            >
              <Card className="h-full bg-card/40 border-border/40 hover:border-primary/50 transition-colors duration-300 relative overflow-hidden group rounded-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
                <div className="absolute top-0 right-0 w-16 h-16 bg-[linear-gradient(45deg,transparent_50%,rgba(0,255,255,0.1)_50%)]" aria-hidden="true" />
                <div className="absolute bottom-4 right-4 font-mono text-[10px] text-muted-foreground/30" aria-hidden="true">
                  SEC_{String(i + 1).padStart(2, '0')}
                </div>
                <div className="p-8 relative z-10 flex flex-col items-start text-left h-full">
                  <div className="h-12 w-12 bg-primary/10 border border-primary/30 flex items-center justify-center mb-8 group-hover:bg-primary/20 group-hover:shadow-[0_0_15px_rgba(0,255,255,0.2)] transition-all duration-300 rounded-sm" aria-hidden="true">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-mono text-xl font-bold mb-4 uppercase tracking-widest">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Paths() {
  const paths = [
    { title: 'Rookie Training',        icon: Star,     id: 'RKT-01'  },
    { title: 'Mechanical Engineering', icon: Target,   id: 'MECH-02' },
    { title: 'Programming',            icon: Terminal, id: 'PRG-03'  },
    { title: 'Electrical',             icon: Zap,      id: 'ELEC-04' },
    { title: 'Strategy & Notebook',    icon: Cpu,      id: 'STR-05'  },
  ];

  return (
    <section id="training" className="py-24 md:py-32 bg-background relative overflow-hidden" aria-label="Career tracks">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[600px] w-[600px] rounded-full bg-primary/5 opacity-30 blur-[150px] pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-4 mb-6" aria-hidden="true">
            <span className="h-px w-12 bg-primary/50" />
            <span className="font-mono text-sm text-primary uppercase tracking-[0.3em]">Career Tracks</span>
            <span className="h-px w-12 bg-primary/50" />
          </div>
          <h2 className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter">
            Become an FTC Engineer
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {paths.map((path, i) => (
            <motion.div
              key={path.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, type: 'spring', stiffness: 100 }}
            >
              <Card className="group relative h-48 bg-card border-border/40 overflow-hidden cursor-pointer hover:border-primary/50 transition-all duration-300 rounded-sm">
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" aria-hidden="true" />
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary/0 group-hover:border-primary/50 transition-colors" aria-hidden="true" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/0 group-hover:border-primary/50 transition-colors" aria-hidden="true" />
                <div className="absolute top-4 right-4 font-mono text-[10px] text-muted-foreground/40 tracking-wider" aria-hidden="true">{path.id}</div>
                <div className="p-6 relative z-10 flex flex-col items-center justify-center text-center h-full">
                  <path.icon className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors duration-300 mb-4" aria-hidden="true" />
                  <h3 className="font-mono text-lg font-bold uppercase tracking-widest group-hover:text-primary transition-colors">{path.title}</h3>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/40 bg-[#070b14] py-12 md:py-16">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center border border-primary/30" aria-hidden="true">
            <Wrench className="h-3 w-3 text-primary" />
          </div>
          <span className="font-mono font-bold text-lg tracking-widest uppercase text-foreground/90">First Academy</span>
        </div>
        <nav className="flex gap-4 font-mono text-xs text-muted-foreground tracking-widest" aria-label="Footer navigation">
          <Link href="#" className="hover:text-primary transition-colors">TERMS</Link>
          <Link href="#" className="hover:text-primary transition-colors">PRIVACY</Link>
          <Link href="#" className="hover:text-primary transition-colors">STATUS</Link>
        </nav>
        <p className="text-xs text-muted-foreground/60 font-mono tracking-widest">
          &copy; {new Date().getFullYear()} ALL SYSTEMS NOMINAL.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Paths />
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}
